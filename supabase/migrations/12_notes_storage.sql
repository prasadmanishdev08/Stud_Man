-- Create Storage Bucket for Notes
insert into storage.buckets (id, name, public) 
values ('notes', 'notes', true)
on conflict (id) do nothing;

-- Storage Policies for Notes Bucket
-- 1. Allow authenticated users to upload files to their own folder
create policy "Users can upload notes"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'notes' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

-- 2. Allow users to view their own uploaded files
create policy "Users can view their own notes"
on storage.objects for select
to authenticated
using (
  bucket_id = 'notes' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

-- 3. Allow users to delete their own uploaded files
create policy "Users can delete their own notes"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'notes' AND
  (storage.foldername(name))[1] = auth.uid()::text
);
