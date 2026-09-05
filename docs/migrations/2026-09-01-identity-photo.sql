-- SOP-5 follow-up: foto de identidad. APLICADA en Supabase (2026-09-01,
-- corrida manualmente en el SQL Editor con permisos de owner/service_role).
--
-- El código de la app (IdentityPhotoPicker, uploadIdentityPhoto) ya asume
-- que esta migración corrió: columna identities.photo_url, bucket
-- identity-photos y las 4 policies de RLS abajo.

-- 1. Columna nueva en identities -----------------------------------------

alter table public.identities
  add column if not exists photo_url text;

-- 2. Bucket de Supabase Storage --------------------------------------------
-- Público: photo_url guarda la URL pública directa, sin necesitar generar
-- signed URLs en el cliente. Si prefieres privado (con signed URLs), avisa
-- y se ajusta esto y el bucket a public = false.

insert into storage.buckets (id, name, public)
values ('identity-photos', 'identity-photos', true)
on conflict (id) do nothing;

-- 3. RLS en storage.objects para ese bucket --------------------------------
-- Convención de path: {user_id}/{identity_id}.jpg — la carpeta raíz del
-- archivo debe ser el propio user id, y eso es lo que valida la policy.

create policy "identity_photos_select_own" on storage.objects
  for select using (
    bucket_id = 'identity-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "identity_photos_insert_own" on storage.objects
  for insert with check (
    bucket_id = 'identity-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "identity_photos_update_own" on storage.objects
  for update using (
    bucket_id = 'identity-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "identity_photos_delete_own" on storage.objects
  for delete using (
    bucket_id = 'identity-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );
