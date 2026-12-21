-- Optional: fill the Food tab right now. Replace the email with your restaurant account's email, then run in the Supabase SQL Editor.
-- (The account must have signed up once as a "Restaurant" so its profile exists.)
-- Needs upgrade-1 (adds this column). Safe if it already exists:
alter table arf_profiles add column if not exists approved boolean not null default true;

update arf_profiles set approved = true, role = 'restaurant', restaurant_name = coalesce(restaurant_name, 'Acacia Kitchen')
  where id = (select id from auth.users where email = 'restaurant@example.com');

insert into arf_menu_items (restaurant_id, restaurant_name, name, category, emoji, price, prep_time, description)
select p.id, p.restaurant_name, d.name, d.category, d.emoji, d.price, d.prep, d.descr
from arf_profiles p,
  (values ('Nyama Choma (500g)','Grill','🍖',850,'25-35 min','Roast goat with kachumbari and ugali'),
          ('Chicken Pilau','Swahili','🍛',450,'15-25 min','Spiced rice with tender chicken'),
          ('Ugali Sukuma','Swahili','🥬',250,'10-15 min','Ugali with sauteed sukuma wiki'),
          ('Chips Kuku','Grill','🍗',600,'20-30 min','Fried chicken and crispy chips'),
          ('Beef Burger','Burgers','🍔',550,'15-20 min','Grilled beef patty, cheese, fries'),
          ('Fresh Passion Juice','Drinks','🥤',150,'5 min','Freshly squeezed, chilled'),
          ('Soda 500ml','Drinks','🥤',80,'2 min','Assorted sodas')) as d(name, category, emoji, price, prep, descr)
where p.id = (select id from auth.users where email = 'restaurant@example.com');
