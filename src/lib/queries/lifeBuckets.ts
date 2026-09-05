import { supabase } from '@/lib/supabase';
import type { LifeBucket } from '@/types';

/**
 * Los life buckets ya existen y se administran fuera de esta feature —
 * aquí solo se leen para poder asignarle uno a una identidad.
 */
export async function listLifeBuckets(): Promise<LifeBucket[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from('life_buckets')
    .select('id, name')
    .eq('user_id', user.id)
    .order('name', { ascending: true });

  if (error) throw error;
  return data ?? [];
}
