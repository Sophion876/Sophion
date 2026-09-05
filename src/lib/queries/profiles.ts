import { supabase } from '@/lib/supabase';
import type { Profile } from '@/types';

/**
 * El prototipo original nunca llamaba a esta query — `profile` se quedaba
 * en `useState(null)` para siempre. Siempre filtrar por el id del usuario
 * autenticado (nunca traer profiles sin filtro de usuario).
 *
 * Como nunca se llamaba, tampoco existía ningún flujo que creara la fila en
 * `profiles` para una cuenta real de Supabase Auth. Si `.single()` no
 * encuentra fila (Postgrest 'PGRST116'), se crea aquí mismo con valores por
 * defecto — es la propia fila del usuario autenticado, permitido por RLS.
 */
export async function getOwnProfile(): Promise<Profile | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (!error) return data;

  if (error.code !== 'PGRST116') throw error;

  const { data: created, error: createError } = await supabase
    .from('profiles')
    .insert([{ id: user.id }])
    .select()
    .single();

  if (createError) throw createError;
  return created;
}
