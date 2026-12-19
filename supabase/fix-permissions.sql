-- Admin Panel — secure permissions (run ONCE on existing installs)
-- Supabase Dashboard > SQL Editor > New query > paste > Run.
-- Safe to run more than once. No redeploy needed.
--
-- WHY: earlier schema versions granted anon/authenticated full access
-- ("allow all") so the panel would work even if the wrong key was
-- pasted in Vercel. The anon key is public, so that left content
-- tables writable by anyone holding it. All app database access is
-- server-side with the service_role key, so this locks every table to
-- service_role only and drops the old permissive policies.
--
-- If the panel shows "permission denied for table pages" AFTER this,
-- check Vercel: SUPABASE_SERVICE_ROLE_KEY must hold the service_role
-- key (Supabase Dashboard > Settings > API), not the anon/public key.
-- Fix the key and redeploy — do not re-grant anon access.

alter table pages enable row level security;
alter table sections enable row level security;
alter table variables enable row level security;
alter table languages enable row level security;
alter table admin_users enable row level security;

drop policy if exists "allow all" on pages;
drop policy if exists "allow all" on sections;
drop policy if exists "allow all" on variables;
drop policy if exists "allow all" on languages;

revoke all on table pages, sections, variables, languages, admin_users from anon, authenticated;
grant all on table pages, sections, variables, languages, admin_users to service_role;
revoke all on all sequences in schema public from anon, authenticated;
grant all on all sequences in schema public to service_role;
grant usage on schema public to anon, authenticated, service_role;
