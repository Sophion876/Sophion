import { supabase } from '@/lib/supabase';

const BUCKET = 'identity-photos';

/**
 * Sube la foto al bucket público en el path {user_id}/{identity_id}.jpg
 * (convención validada por las policies de RLS en storage.objects — ver
 * docs/migrations/2026-09-01-identity-photo.sql). `upsert: true` porque
 * reemplazar la foto reusa el mismo path.
 *
 * El query `?v=timestamp` en la URL evita que el CDN/cache del navegador
 * sirva la imagen vieja después de reemplazar una foto en el mismo path.
 */
export async function uploadIdentityPhoto(identityId: string, localUri: string): Promise<string> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('No hay sesión activa.');

  const response = await fetch(localUri);
  const blob = await response.blob();
  const path = `${user.id}/${identityId}.jpg`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(path, blob, { contentType: 'image/jpeg', upsert: true });

  if (uploadError) throw uploadError;

  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKET).getPublicUrl(path);

  return `${publicUrl}?v=${Date.now()}`;
}
