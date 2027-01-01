-- Run once in Supabase: SQL Editor > New query > paste > Run
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('chat', 'chat', true, 10485760, array[
  'image/png','image/jpeg','image/gif','image/webp','audio/*','video/mp4',
  'application/pdf','text/plain','application/zip','application/x-zip-compressed',
  'application/msword','application/vnd.ms-excel','application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation'])
on conflict (id) do update set public = true,
  file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create or replace function public.chat_booking_exists(p text)
returns boolean language sql security definer set search_path = public as
$$ select exists (select 1 from public.bookings where id::text = p) $$;

drop policy if exists "chat upload" on storage.objects;
create policy "chat upload" on storage.objects for insert to anon, authenticated
with check (bucket_id = 'chat' and public.chat_booking_exists((storage.foldername(name))[1]));
