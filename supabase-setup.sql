-- Acacia Rides & Food (QuickBolt-style) — run once in Supabase SQL Editor.
-- Tables use the arf_ prefix so they never collide with Books / Garden tables.
-- No trigger is placed on auth.users (shared with other apps); profiles are created by the app on first login.

create table if not exists arf_profiles (id uuid primary key references auth.users(id) on delete cascade, created_at timestamptz default now());
alter table arf_profiles add column if not exists full_name text;
alter table arf_profiles add column if not exists phone text;
alter table arf_profiles add column if not exists role text default 'customer';
alter table arf_profiles add column if not exists restaurant_name text;
alter table arf_profiles add column if not exists vehicle_plate text;

create table if not exists arf_rides (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users(id),
  customer_name text, pickup text, destination text not null, vehicle text,
  distance_km numeric, fare numeric not null, payment text default 'Cash',
  status text not null default 'searching' check (status in ('searching','accepted','arrived','in_progress','completed','cancelled')),
  driver_id uuid references auth.users(id), driver_name text, driver_plate text,
  created_at timestamptz default now());

create table if not exists arf_menu_items (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references auth.users(id), restaurant_name text,
  name text not null, category text, emoji text default '🍽️', price numeric not null check (price >= 0),
  available boolean default true, description text, prep_time text, rating text, created_at timestamptz default now());

create table if not exists arf_food_orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users(id), customer_name text,
  restaurant_id uuid not null references auth.users(id), restaurant_name text,
  items jsonb not null, subtotal numeric not null, delivery_fee numeric not null default 120, total numeric not null,
  payment text default 'Cash', address text,
  status text not null default 'placed' check (status in ('placed','preparing','ready','on_the_way','delivered','cancelled')),
  courier_id uuid references auth.users(id), created_at timestamptz default now());

alter table arf_rides add column if not exists driver_plate text;
alter table arf_menu_items add column if not exists description text;
alter table arf_menu_items add column if not exists prep_time text;
alter table arf_menu_items add column if not exists rating text;

create or replace function arf_role() returns text language sql stable security definer set search_path = public
as $$ select role from arf_profiles where id = auth.uid() $$;

alter table arf_profiles enable row level security;
alter table arf_rides enable row level security;
alter table arf_menu_items enable row level security;
alter table arf_food_orders enable row level security;

-- profiles: own row only; role can only be a public role and cannot be changed afterwards
drop policy if exists arf_prof_sel on arf_profiles; create policy arf_prof_sel on arf_profiles for select to authenticated using (id = auth.uid());
drop policy if exists arf_prof_ins on arf_profiles; create policy arf_prof_ins on arf_profiles for insert to authenticated with check (id = auth.uid() and role in ('customer','driver','restaurant'));

-- rides
drop policy if exists arf_ride_sel on arf_rides; create policy arf_ride_sel on arf_rides for select to authenticated
  using (customer_id = auth.uid() or driver_id = auth.uid() or (status = 'searching' and arf_role() = 'driver'));
drop policy if exists arf_ride_ins on arf_rides; create policy arf_ride_ins on arf_rides for insert to authenticated
  with check (customer_id = auth.uid() and status = 'searching' and driver_id is null);
drop policy if exists arf_ride_cus on arf_rides; create policy arf_ride_cus on arf_rides for update to authenticated
  using (customer_id = auth.uid() and status in ('searching','accepted')) with check (customer_id = auth.uid() and status = 'cancelled');
drop policy if exists arf_ride_drv on arf_rides; create policy arf_ride_drv on arf_rides for update to authenticated
  using (arf_role() = 'driver' and (driver_id = auth.uid() or (status = 'searching' and driver_id is null)))
  with check (driver_id = auth.uid());

-- menu: everyone signed in can read; only the owning restaurant writes
drop policy if exists arf_menu_sel on arf_menu_items; create policy arf_menu_sel on arf_menu_items for select to authenticated using (true);
drop policy if exists arf_menu_all on arf_menu_items; create policy arf_menu_all on arf_menu_items for all to authenticated
  using (restaurant_id = auth.uid() and arf_role() = 'restaurant') with check (restaurant_id = auth.uid() and arf_role() = 'restaurant');

-- food orders
drop policy if exists arf_ord_sel on arf_food_orders; create policy arf_ord_sel on arf_food_orders for select to authenticated
  using (customer_id = auth.uid() or restaurant_id = auth.uid() or courier_id = auth.uid() or (status = 'ready' and arf_role() = 'driver'));
drop policy if exists arf_ord_ins on arf_food_orders; create policy arf_ord_ins on arf_food_orders for insert to authenticated
  with check (customer_id = auth.uid() and status = 'placed' and courier_id is null);
drop policy if exists arf_ord_cus on arf_food_orders; create policy arf_ord_cus on arf_food_orders for update to authenticated
  using (customer_id = auth.uid() and status = 'placed') with check (status = 'cancelled');
drop policy if exists arf_ord_res on arf_food_orders; create policy arf_ord_res on arf_food_orders for update to authenticated
  using (restaurant_id = auth.uid() and arf_role() = 'restaurant') with check (restaurant_id = auth.uid());
drop policy if exists arf_ord_drv on arf_food_orders; create policy arf_ord_drv on arf_food_orders for update to authenticated
  using (arf_role() = 'driver' and (courier_id = auth.uid() or (status = 'ready' and courier_id is null))) with check (courier_id = auth.uid());

-- admin: read-only overview of everything (no insert/update rights)
drop policy if exists arf_adm_prof on arf_profiles; create policy arf_adm_prof on arf_profiles for select to authenticated using (arf_role() = 'admin');
drop policy if exists arf_adm_ride on arf_rides; create policy arf_adm_ride on arf_rides for select to authenticated using (arf_role() = 'admin');
drop policy if exists arf_adm_ord on arf_food_orders; create policy arf_adm_ord on arf_food_orders for select to authenticated using (arf_role() = 'admin');

-- To make someone an admin (cannot be done from the app), run this yourself with their email:
-- update arf_profiles set role = 'admin' where id = (select id from auth.users where email = 'you@example.com');

-- ===== ride calling, start/end times, ratings =====
alter table arf_rides add column if not exists customer_phone text;
alter table arf_rides add column if not exists driver_phone text;
alter table arf_rides add column if not exists started_at timestamptz;
alter table arf_rides add column if not exists ended_at timestamptz;
alter table arf_rides add column if not exists rating int check (rating between 1 and 5);
alter table arf_rides add column if not exists review text;
alter table arf_rides add column if not exists rated_at timestamptz;

-- Accepting a ride copies the driver's name/plate/phone and the rider's phone server-side (rider phone stays hidden until accepted).
create or replace function arf_accept_ride(p_ride uuid) returns arf_rides language plpgsql security definer set search_path = public as $$
declare d arf_profiles; r arf_rides;
begin
  select * into d from arf_profiles where id = auth.uid();
  if d.role is distinct from 'driver' then raise exception 'Only drivers can accept rides'; end if;
  update arf_rides set status = 'accepted', driver_id = d.id, driver_name = d.full_name, driver_plate = d.vehicle_plate, driver_phone = d.phone,
    customer_phone = (select phone from arf_profiles where id = arf_rides.customer_id)
  where id = p_ride and status = 'searching' and driver_id is null returning * into r;
  if r.id is null then raise exception 'Another driver already took this ride'; end if;
  return r;
end $$;

-- Only the rider can rate, only after the ride is completed, only once.
create or replace function arf_rate_ride(p_ride uuid, p_stars int, p_review text default null) returns void language plpgsql security definer set search_path = public as $$
begin
  if p_stars < 1 or p_stars > 5 then raise exception 'Rating must be 1 to 5'; end if;
  perform set_config('arf.rate', '1', true);
  update arf_rides set rating = p_stars, review = nullif(left(p_review, 300), ''), rated_at = now()
  where id = p_ride and customer_id = auth.uid() and status = 'completed' and rating is null;
  if not found then raise exception 'This ride cannot be rated'; end if;
end $$;

-- Guard: ride price/route are locked after booking, ratings only change through arf_rate_ride, start/end times are stamped by the server.
create or replace function arf_ride_guard() returns trigger language plpgsql as $$
begin
  if new.customer_id <> old.customer_id or new.fare <> old.fare or new.destination <> old.destination
     or new.pickup is distinct from old.pickup or new.vehicle is distinct from old.vehicle or new.payment is distinct from old.payment then
    raise exception 'Ride details cannot be changed'; end if;
  if (new.rating is distinct from old.rating or new.review is distinct from old.review) and coalesce(current_setting('arf.rate', true), '') <> '1' then
    raise exception 'Use the rating button to rate a ride'; end if;
  if new.status = 'in_progress' and old.status <> 'in_progress' then new.started_at = now(); end if;
  if new.status = 'completed' and old.status <> 'completed' then new.ended_at = now(); end if;
  return new;
end $$;
drop trigger if exists arf_ride_guard_t on arf_rides;
create trigger arf_ride_guard_t before update on arf_rides for each row execute function arf_ride_guard();

-- live updates
do $$ declare t text; begin
  foreach t in array array['arf_rides','arf_food_orders','arf_menu_items'] loop
    begin execute format('alter publication supabase_realtime add table %I', t);
    exception when duplicate_object then null; end;
  end loop;
end $$;
