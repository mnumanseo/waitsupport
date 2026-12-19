-- Run once in Supabase SQL Editor (existing projects only).
-- Allows the author profile page (Admin Panel > Author, slug
-- "author", always draft) to be saved. New projects get this
-- from schema.sql already.
alter table pages drop constraint if exists pages_type_check;
alter table pages add constraint pages_type_check
  check (type in ('tool','foundational','hub','pillar','subpage','blog','author'));
