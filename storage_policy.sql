-- Allow authenticated users to upload files to the "post_images" bucket
CREATE POLICY "Allow authenticated uploads" 
ON storage.objects 
FOR INSERT 
TO authenticated 
WITH CHECK (bucket_id = 'post_images');

-- Allow authenticated users to update their own files
CREATE POLICY "Allow authenticated updates" 
ON storage.objects 
FOR UPDATE 
TO authenticated 
WITH CHECK (bucket_id = 'post_images' AND auth.uid() = owner);

-- Allow authenticated users to delete their own files
CREATE POLICY "Allow authenticated deletes" 
ON storage.objects 
FOR DELETE
TO authenticated 
USING (bucket_id = 'post_images' AND auth.uid() = owner);
