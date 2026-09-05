import { supabase } from '@/lib/supabase';
import type { Affirmation } from '@/types';

/**
 * Solo lectura por ahora — crear/editar affirmations es de otra sesión.
 */
export async function listAffirmationsByIdentity(identityId: string): Promise<Affirmation[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from('affirmations')
    .select('*')
    .eq('identity_id', identityId)
    .eq('user_id', user.id)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return data ?? [];
}
