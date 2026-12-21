-- Run in the Supabase SQL Editor to let people who never got their email log in right now.
-- One person:
update auth.users set email_confirmed_at = now() where email = 'person@example.com' and email_confirmed_at is null;
-- Everyone currently stuck (use with care; this app shares Supabase with the other Acacia apps):
-- update auth.users set email_confirmed_at = now() where email_confirmed_at is null;
