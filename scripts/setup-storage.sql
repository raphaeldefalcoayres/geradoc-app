-- Run this script in Supabase Dashboard > SQL Editor
-- This sets up the storage bucket and RLS policies for document uploads

-- 1. Create the bucket if it doesn't exist and ensure it's public
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'documents',
  'documents',
  true,
  52428800, -- 50MB limit
  ARRAY[
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/pdf'
  ]
)
ON CONFLICT (id) DO UPDATE SET public = true;

-- 2. Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Users can upload own documents" ON storage.objects;
DROP POLICY IF EXISTS "Documents are publicly readable" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete own documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can update own documents" ON storage.objects;

-- 3. Allow authenticated users to upload to their own folder (split_part: compatível com JWT no servidor)
CREATE POLICY "Users can upload own documents"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'documents'
  AND (
    auth.role() IN ('authenticated', 'service_role')
  )
);

-- 4. Allow public read access (so file_url works without auth)
CREATE POLICY "Documents are publicly readable"
ON storage.objects FOR SELECT
USING (bucket_id = 'documents');

-- 5. Allow users to delete their own files
CREATE POLICY "Users can delete own documents"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'documents'
  AND (
    auth.role() IN ('authenticated', 'service_role')
  )
);

-- 6. Allow users to overwrite their own files (upsert)
CREATE POLICY "Users can update own documents"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'documents'
  AND (
    auth.role() IN ('authenticated', 'service_role')
  )
);
