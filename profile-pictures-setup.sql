-- Run once in Supabase: SQL Editor > New query > paste > Run
alter table public.comments add column if not exists pic text
  check (pic is null or (pic like 'data:image/jpeg;base64,%' and length(pic) < 30000));
alter table public.reviews add column if not exists pic text
  check (pic is null or (pic like 'data:image/jpeg;base64,%' and length(pic) < 30000));
