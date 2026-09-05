import { supabase } from '@/lib/supabase';
import type { Skill } from '@/types';

/**
 * Solo lectura por ahora — crear/editar skills es de otra sesión.
 */
export async function listSkillsByIdentity(identityId: string): Promise<Skill[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .eq('identity_id', identityId)
    .eq('user_id', user.id)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return data ?? [];
}
