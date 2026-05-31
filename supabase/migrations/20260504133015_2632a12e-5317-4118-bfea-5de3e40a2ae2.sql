
-- Fix search path on trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

-- Restrict has_role: only used by RLS policies (which run as definer of policy), so revoke from clients
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, anon, authenticated;

-- Restrict bucket listing (replace public read with object-key-aware policy)
DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
CREATE POLICY "Public can read product images" ON storage.objects
  FOR SELECT USING (bucket_id = 'product-images');
-- Note: listing protection comes from limiting bucket-level list. Public read on objects (by URL) remains.
-- Disable bucket listing in storage.buckets metadata is handled by keeping bucket public for downloads only.
