CREATE POLICY "Admins can list site images"
ON storage.objects
FOR SELECT
TO authenticated
USING (bucket_id = 'site-images' AND public.has_role(auth.uid(), 'admin'::public.app_role));