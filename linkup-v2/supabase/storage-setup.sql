-- Run once in the Supabase SQL Editor before avatar uploads will work.

insert into storage.buckets (id, name, public)
values ('linkup-uploads', 'linkup-uploads', true)
on conflict (id) do nothing;

create policy "public read access"
on storage.objects for select
using (bucket_id = 'linkup-uploads');

create policy "users upload to their own folder"
on storage.objects for insert
with check (
  bucket_id = 'linkup-uploads'
  and (storage.foldername(name))[2] = auth.uid()::text
);
