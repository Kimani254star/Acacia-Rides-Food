-- Acacia Rides & Food — upgrade 2 (Bolt-style features). Run ONCE in the Supabase SQL Editor,
-- AFTER supabase-setup.sql and supabase-upgrade-1.sql. Safe to re-run.
-- Adds: promo codes, trip PIN, raise-your-fare, tips, SOS alerts.

-- ===== columns =====
alter table arf_rides add column if not exists base_fare numeric;
alter table arf_rides add column if not exists promo_code text;
alter table arf_rides add column if not exists discount numeric not null default 0;
alter table arf_rides add column if not exists tip numeric not null default 0;

-- ===== promo codes (nobody can read the table directly; use arf_check_promo) =====
create table if not exists arf_promos (
  code text primary key, percent_off int not null check (percent_off between 1 and 100),
  max_discount numeric not null default 200, active boolean not null default true,
  expires_at timestamptz, max_uses int, used_count int not null default 0, created_at timestamptz default now());
alter table arf_promos enable row level security;
drop policy if exists arf_promo_adm on arf_promos;
create policy arf_promo_adm on arf_promos for select to authenticated using (arf_role() = 'admin');
insert into arf_promos (code, percent_off, max_discount) values ('WELCOME20', 20, 200), ('SAFARI10', 10, 100) on conflict (code) do nothing;
-- To add your own: insert into arf_promos (code, percent_off, max_discount, expires_at) values ('JAMBO15', 15, 150, '2027-03-31');

create or replace function arf_check_promo(p_code text) returns json language plpgsql security definer set search_path = public as $$
declare pr arf_promos;
begin
  select * into pr from arf_promos where code = upper(trim(p_code)) and active and (expires_at is null or expires_at > now()) and (max_uses is null or used_count < max_uses);
  if pr.code is null then return json_build_object('ok', false, 'message', 'This promo code is not valid.'); end if;
  if exists (select 1 from arf_rides where customer_id = auth.uid() and promo_code = pr.code and status <> 'cancelled') then
    return json_build_object('ok', false, 'message', 'You have already used this code.'); end if;
  return json_build_object('ok', true, 'code', pr.code, 'percent', pr.percent_off, 'max', pr.max_discount);
end $$;

-- ===== ride insert: server fare + promo =====
create or replace function arf_ride_before_insert() returns trigger language plpgsql security definer set search_path = public as $$
declare b numeric; k numeric; pr arf_promos;
begin
  case new.vehicle
    when 'Boda (Motorbike)' then b := 60;  k := 18;
    when 'Economy Car'      then b := 120; k := 32;
    when 'Comfort XL'       then b := 200; k := 45;
    else raise exception 'Unknown vehicle type';
  end case;
  if new.distance_km is null or new.distance_km < 0.5 or new.distance_km > 300 then raise exception 'Invalid trip distance'; end if;
  new.fare := round((b + k * new.distance_km) / 10) * 10;
  new.base_fare := new.fare; new.tip := 0; new.discount := 0;
  new.customer_name := (select full_name from arf_profiles where id = new.customer_id);
  if coalesce(trim(new.promo_code), '') <> '' then
    select * into pr from arf_promos where code = upper(trim(new.promo_code)) and active and (expires_at is null or expires_at > now()) and (max_uses is null or used_count < max_uses);
    if pr.code is null then raise exception 'Promo code is not valid'; end if;
    if exists (select 1 from arf_rides where customer_id = new.customer_id and promo_code = pr.code and status <> 'cancelled') then raise exception 'You have already used this promo code'; end if;
    new.promo_code := pr.code;
    new.discount := least(round(new.fare * pr.percent_off / 100.0), pr.max_discount);
    update arf_promos set used_count = used_count + 1 where code = pr.code;
  else new.promo_code := null; end if;
  return new;
end $$;

-- ===== trip PIN (drivers can never read it) =====
create table if not exists arf_ride_pins (ride_id uuid primary key, customer_id uuid not null, pin text not null, attempts int not null default 0);
alter table arf_ride_pins enable row level security;
drop policy if exists arf_pin_sel on arf_ride_pins;
create policy arf_pin_sel on arf_ride_pins for select to authenticated using (customer_id = auth.uid());

create or replace function arf_ride_after_insert() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into arf_ride_pins (ride_id, customer_id, pin) values (new.id, new.customer_id, lpad(floor(random() * 10000)::int::text, 4, '0'));
  return new;
end $$;
drop trigger if exists arf_ride_ai on arf_rides;
create trigger arf_ride_ai after insert on arf_rides for each row execute function arf_ride_after_insert();

create or replace function arf_start_ride(p_ride uuid, p_pin text) returns text language plpgsql security definer set search_path = public as $$
declare pn arf_ride_pins;
begin
  if not exists (select 1 from arf_rides where id = p_ride and driver_id = auth.uid() and status = 'arrived') then return 'notready'; end if;
  select * into pn from arf_ride_pins where ride_id = p_ride;
  if pn.ride_id is null then return 'notready'; end if;
  if pn.attempts >= 5 then return 'locked'; end if;
  if pn.pin <> trim(p_pin) then update arf_ride_pins set attempts = attempts + 1 where ride_id = p_ride; return 'wrong'; end if;
  perform set_config('arf.start', '1', true);
  update arf_rides set status = 'in_progress' where id = p_ride;
  return 'ok';
end $$;

-- ===== guard (replaces upgrade 1's): locks money fields, PIN-gated start =====
create or replace function arf_ride_guard() returns trigger language plpgsql as $$
begin
  if new.customer_id <> old.customer_id or new.destination <> old.destination
     or new.pickup is distinct from old.pickup or new.vehicle is distinct from old.vehicle or new.payment is distinct from old.payment
     or new.promo_code is distinct from old.promo_code or new.discount <> old.discount or new.base_fare is distinct from old.base_fare then
    raise exception 'Ride details cannot be changed'; end if;
  if new.fare <> old.fare and coalesce(current_setting('arf.fare', true), '') <> '1' then raise exception 'Ride details cannot be changed'; end if;
  if new.tip <> old.tip and coalesce(current_setting('arf.tip', true), '') <> '1' then raise exception 'Use the tip button to tip a driver'; end if;
  if (new.rating is distinct from old.rating or new.review is distinct from old.review) and coalesce(current_setting('arf.rate', true), '') <> '1' then
    raise exception 'Use the rating button to rate a ride'; end if;
  if new.status is distinct from old.status then
    if not (
         (old.status = 'searching'   and new.status in ('accepted','cancelled'))
      or (old.status = 'accepted'    and new.status in ('arrived','cancelled','searching'))
      or (old.status = 'arrived'     and new.status in ('in_progress','searching'))
      or (old.status = 'in_progress' and new.status = 'completed')) then raise exception 'That status change is not allowed'; end if;
    if old.status = 'arrived' and new.status = 'in_progress' and coalesce(current_setting('arf.start', true), '') <> '1'
       and exists (select 1 from arf_ride_pins where ride_id = old.id) then
      raise exception 'Enter the rider''s trip PIN to start the ride'; end if;
  end if;
  if new.status = 'in_progress' and old.status <> 'in_progress' then new.started_at = now(); end if;
  if new.status = 'completed' and old.status <> 'completed' then new.ended_at = now(); end if;
  return new;
end $$;

-- ===== raise your fare (while still searching, up to +50%) =====
create or replace function arf_raise_fare(p_ride uuid, p_extra numeric) returns numeric language plpgsql security definer set search_path = public as $$
declare r arf_rides;
begin
  if p_extra < 10 or p_extra > 200 then raise exception 'Invalid amount'; end if;
  select * into r from arf_rides where id = p_ride and customer_id = auth.uid() and status = 'searching';
  if r.id is null then raise exception 'You can only raise the fare while searching for a driver'; end if;
  if r.fare + p_extra > coalesce(r.base_fare, r.fare) * 1.5 then raise exception 'You can raise the fare by at most 50%%'; end if;
  perform set_config('arf.fare', '1', true);
  update arf_rides set fare = fare + p_extra where id = p_ride;
  return r.fare + p_extra;
end $$;

-- ===== tip =====
create or replace function arf_tip_ride(p_ride uuid, p_amount numeric) returns void language plpgsql security definer set search_path = public as $$
begin
  if p_amount < 10 or p_amount > 2000 then raise exception 'Invalid tip'; end if;
  perform set_config('arf.tip', '1', true);
  update arf_rides set tip = p_amount where id = p_ride and customer_id = auth.uid() and status = 'completed' and tip = 0;
  if not found then raise exception 'This ride cannot be tipped'; end if;
end $$;

-- ===== SOS alerts (admin sees them live) =====
create table if not exists arf_alerts (
  id uuid primary key default gen_random_uuid(), user_id uuid not null, user_name text, phone text, ride_id uuid,
  lat double precision, lng double precision, resolved boolean not null default false, created_at timestamptz default now());
alter table arf_alerts enable row level security;
drop policy if exists arf_alert_adm on arf_alerts;
create policy arf_alert_adm on arf_alerts for select to authenticated using (arf_role() = 'admin');

create or replace function arf_send_sos(p_ride uuid, p_lat double precision, p_lng double precision) returns void language plpgsql security definer set search_path = public as $$
declare p arf_profiles;
begin
  select * into p from arf_profiles where id = auth.uid();
  insert into arf_alerts (user_id, user_name, phone, ride_id, lat, lng) values (auth.uid(), p.full_name, p.phone, p_ride, p_lat, p_lng);
end $$;
create or replace function arf_resolve_alert(p_alert uuid) returns void language plpgsql security definer set search_path = public as $$
begin
  if arf_role() is distinct from 'admin' then raise exception 'Admins only'; end if;
  update arf_alerts set resolved = true where id = p_alert;
end $$;

do $$ begin
  begin alter publication supabase_realtime add table arf_alerts; exception when duplicate_object then null; end;
end $$;
