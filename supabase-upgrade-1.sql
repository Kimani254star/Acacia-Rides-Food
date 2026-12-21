-- Acacia Rides & Food — upgrade 1. Run ONCE in the Supabase SQL Editor, AFTER supabase-setup.sql.
-- Safe to re-run. Adds: server-side price checks, driver/restaurant approval, live driver location,
-- driver "release ride", courier details on food orders, profile editing, strict status transitions.

-- ===== 1. Approval for drivers and restaurants (existing accounts stay approved) =====
alter table arf_profiles add column if not exists approved boolean not null default true;

create or replace function arf_profile_before_insert() returns trigger language plpgsql as $$
begin new.approved := (new.role = 'customer'); return new; end $$;
drop trigger if exists arf_profile_bi on arf_profiles;
create trigger arf_profile_bi before insert on arf_profiles for each row execute function arf_profile_before_insert();

-- An unapproved or suspended driver/restaurant gets the role 'pending', so every existing policy denies them.
create or replace function arf_role() returns text language sql stable security definer set search_path = public
as $$ select case when approved then role else 'pending' end from arf_profiles where id = auth.uid() $$;

create or replace function arf_set_approval(p_user uuid, p_approved boolean) returns void language plpgsql security definer set search_path = public as $$
begin
  if arf_role() is distinct from 'admin' then raise exception 'Admins only'; end if;
  update arf_profiles set approved = p_approved where id = p_user and role in ('driver','restaurant');
  if not found then raise exception 'Only driver and restaurant accounts can be approved or suspended'; end if;
end $$;

create or replace function arf_update_profile(p_name text, p_phone text, p_plate text default null, p_restaurant text default null)
returns arf_profiles language plpgsql security definer set search_path = public as $$
declare r arf_profiles;
begin
  if coalesce(trim(p_name), '') = '' then raise exception 'Name is required'; end if;
  update arf_profiles set full_name = left(trim(p_name), 80), phone = nullif(left(trim(coalesce(p_phone, '')), 20), ''),
    vehicle_plate = case when role = 'driver' then nullif(left(trim(coalesce(p_plate, '')), 20), '') else vehicle_plate end,
    restaurant_name = case when role = 'restaurant' then nullif(left(trim(coalesce(p_restaurant, '')), 80), '') else restaurant_name end
  where id = auth.uid() returning * into r;
  return r;
end $$;

-- ===== 2. Rides: server sets the fare, live location, release, strict status flow =====
alter table arf_rides add column if not exists driver_lat double precision;
alter table arf_rides add column if not exists driver_lng double precision;
alter table arf_rides add column if not exists driver_loc_at timestamptz;

create or replace function arf_ride_before_insert() returns trigger language plpgsql as $$
declare b numeric; k numeric;
begin
  case new.vehicle
    when 'Boda (Motorbike)' then b := 60;  k := 18;
    when 'Economy Car'      then b := 120; k := 32;
    when 'Comfort XL'       then b := 200; k := 45;
    else raise exception 'Unknown vehicle type';
  end case;
  if new.distance_km is null or new.distance_km < 0.5 or new.distance_km > 300 then raise exception 'Invalid trip distance'; end if;
  new.fare := round((b + k * new.distance_km) / 10) * 10;
  new.customer_name := (select full_name from arf_profiles where id = new.customer_id);
  return new;
end $$;
drop trigger if exists arf_ride_bi on arf_rides;
create trigger arf_ride_bi before insert on arf_rides for each row execute function arf_ride_before_insert();

create or replace function arf_ride_guard() returns trigger language plpgsql as $$
begin
  if new.customer_id <> old.customer_id or new.fare <> old.fare or new.destination <> old.destination
     or new.pickup is distinct from old.pickup or new.vehicle is distinct from old.vehicle or new.payment is distinct from old.payment then
    raise exception 'Ride details cannot be changed'; end if;
  if (new.rating is distinct from old.rating or new.review is distinct from old.review) and coalesce(current_setting('arf.rate', true), '') <> '1' then
    raise exception 'Use the rating button to rate a ride'; end if;
  if new.status is distinct from old.status and not (
       (old.status = 'searching'   and new.status in ('accepted','cancelled'))
    or (old.status = 'accepted'    and new.status in ('arrived','cancelled','searching'))
    or (old.status = 'arrived'     and new.status in ('in_progress','searching'))
    or (old.status = 'in_progress' and new.status = 'completed')) then
    raise exception 'That status change is not allowed'; end if;
  if new.status = 'in_progress' and old.status <> 'in_progress' then new.started_at = now(); end if;
  if new.status = 'completed' and old.status <> 'completed' then new.ended_at = now(); end if;
  return new;
end $$;

create or replace function arf_update_location(p_ride uuid, p_lat double precision, p_lng double precision) returns void language plpgsql security definer set search_path = public as $$
begin
  if p_lat not between -90 and 90 or p_lng not between -180 and 180 then raise exception 'Invalid location'; end if;
  update arf_rides set driver_lat = p_lat, driver_lng = p_lng, driver_loc_at = now()
  where id = p_ride and driver_id = auth.uid() and status in ('accepted','arrived','in_progress');
end $$;

create or replace function arf_release_ride(p_ride uuid) returns void language plpgsql security definer set search_path = public as $$
begin
  update arf_rides set status = 'searching', driver_id = null, driver_name = null, driver_plate = null, driver_phone = null,
    customer_phone = null, driver_lat = null, driver_lng = null, driver_loc_at = null
  where id = p_ride and driver_id = auth.uid() and status in ('accepted','arrived');
  if not found then raise exception 'This ride can no longer be released'; end if;
end $$;

-- ===== 3. Food orders: server prices the order, locks totals, courier details, strict status flow =====
alter table arf_food_orders add column if not exists courier_name text;
alter table arf_food_orders add column if not exists courier_phone text;
alter table arf_food_orders alter column delivery_fee set default 100;

create or replace function arf_order_before_insert() returns trigger language plpgsql security definer set search_path = public as $$
declare it jsonb; m arf_menu_items; sub numeric := 0; outl jsonb := '[]'::jsonb; q int; rid uuid; rname text;
begin
  if jsonb_typeof(new.items) <> 'array' or jsonb_array_length(new.items) = 0 then raise exception 'Your order is empty'; end if;
  for it in select value from jsonb_array_elements(new.items) loop
    q := coalesce((it->>'qty')::int, 0);
    if q < 1 or q > 50 then raise exception 'Invalid quantity'; end if;
    select * into m from arf_menu_items where id = (it->>'id')::uuid;
    if m.id is null or not coalesce(m.available, true) then raise exception 'An item in your cart is no longer available'; end if;
    if rid is null then rid := m.restaurant_id; rname := m.restaurant_name;
    elsif rid <> m.restaurant_id then raise exception 'Please order from one restaurant at a time'; end if;
    sub := sub + m.price * q;
    outl := outl || jsonb_build_object('id', m.id, 'name', m.name, 'price', m.price, 'qty', q);
  end loop;
  new.items := outl; new.restaurant_id := rid; new.restaurant_name := rname;
  new.subtotal := sub; new.delivery_fee := 100; new.total := sub + 100;
  new.customer_name := (select full_name from arf_profiles where id = new.customer_id);
  return new;
end $$;
drop trigger if exists arf_order_bi on arf_food_orders;
create trigger arf_order_bi before insert on arf_food_orders for each row execute function arf_order_before_insert();

create or replace function arf_order_guard() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.customer_id <> old.customer_id or new.restaurant_id <> old.restaurant_id or new.items is distinct from old.items
     or new.subtotal <> old.subtotal or new.delivery_fee <> old.delivery_fee or new.total <> old.total or new.payment is distinct from old.payment then
    raise exception 'Order details cannot be changed'; end if;
  if new.status is distinct from old.status and not (
       (old.status = 'placed'    and new.status in ('preparing','cancelled'))
    or (old.status = 'preparing' and new.status in ('ready','cancelled'))
    or (old.status = 'ready'     and new.status = 'on_the_way')
    or (old.status = 'on_the_way' and new.status = 'delivered')) then
    raise exception 'That status change is not allowed'; end if;
  if new.courier_id is not null and new.courier_id is distinct from old.courier_id then
    select full_name, phone into new.courier_name, new.courier_phone from arf_profiles where id = new.courier_id;
  end if;
  return new;
end $$;
drop trigger if exists arf_order_guard_t on arf_food_orders;
create trigger arf_order_guard_t before update on arf_food_orders for each row execute function arf_order_guard();

-- ===== 4. Only approved drivers can accept rides =====
create or replace function arf_accept_ride(p_ride uuid) returns arf_rides language plpgsql security definer set search_path = public as $$
declare d arf_profiles; r arf_rides;
begin
  select * into d from arf_profiles where id = auth.uid();
  if d.role is distinct from 'driver' then raise exception 'Only drivers can accept rides'; end if;
  if not d.approved then raise exception 'Your driver account is waiting for approval'; end if;
  update arf_rides set status = 'accepted', driver_id = d.id, driver_name = d.full_name, driver_plate = d.vehicle_plate, driver_phone = d.phone,
    customer_phone = (select phone from arf_profiles where id = arf_rides.customer_id)
  where id = p_ride and status = 'searching' and driver_id is null returning * into r;
  if r.id is null then raise exception 'Another driver already took this ride'; end if;
  return r;
end $$;

-- Realtime: nothing to add (arf_rides / arf_food_orders are already published by supabase-setup.sql).
