-- GROWMORE EDTECHNOLOGIES - Supabase Storage Buckets & Policies
-- Version: 0002_storage_buckets.sql

-- 1. Create buckets
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'public-assets',
    'public-assets',
    true,
    5242880, -- 5MB
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
  ),
  (
    'resumes',
    'resumes',
    false,
    5242880, -- 5MB
    ARRAY['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  ),
  (
    'client-documents',
    'client-documents',
    false,
    20971520, -- 20MB
    ARRAY[
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'image/png',
      'image/jpeg',
      'text/plain',
      'application/zip'
    ]
  )
ON CONFLICT (id) DO NOTHING;

-- 2. PUBLIC ASSETS POLICIES
CREATE POLICY "Public can view public-assets"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'public-assets');

CREATE POLICY "Admins can manage public-assets"
  ON storage.objects FOR ALL
  USING (bucket_id = 'public-assets' AND public.is_admin())
  WITH CHECK (bucket_id = 'public-assets' AND public.is_admin());

-- 3. RESUMES POLICIES (Private: public can upload, only admin can read/delete)
CREATE POLICY "Anyone can upload resumes"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'resumes'
    AND (storage.foldername(name))[1] IN ('jobs', 'internships')
  );

CREATE POLICY "Only admins can read or delete resumes"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'resumes' AND public.is_admin());

CREATE POLICY "Only admins can delete resumes"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'resumes' AND public.is_admin());

-- 4. CLIENT DOCUMENTS POLICIES (Private: admins manage all; clients read own folder)
CREATE POLICY "Admins manage client-documents"
  ON storage.objects FOR ALL
  USING (bucket_id = 'client-documents' AND public.is_admin())
  WITH CHECK (bucket_id = 'client-documents' AND public.is_admin());

CREATE POLICY "Clients read own client-documents"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'client-documents'
    AND EXISTS (
      SELECT 1 FROM public.clients c
      WHERE c.user_id = auth.uid()
        AND (storage.foldername(name))[1] = c.id::text
    )
  );
