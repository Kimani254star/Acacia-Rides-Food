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

-- live updates
do $$ declare t text; begin
  foreach t in array array['arf_rides','arf_food_orders','arf_menu_items'] loop
    begin execute format('alter publication supabase_realtime add table %I', t);
    exception when duplicate_object then null; end;
  end loop;
end $$;
