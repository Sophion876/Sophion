import { supabase } from '@/lib/supabase';
import type { Goal, GoalStatus } from '@/types';

/**
 * Se sigue usando desde Identity (cálculo de progreso) — no tocar su firma.
 */
export async function listGoalIdsByIdentity(identityId: string): Promise<string[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from('goals')
    .select('id')
    .eq('identity_id', identityId)
    .eq('user_id', user.id);

  if (error) throw error;
  return (data ?? []).map((row) => row.id);
}

export interface GoalInput {
  title: string;
  identity_id: string;
  life_bucket_id: string;
  description: string;
  status: GoalStatus;
  /** Fecha ISO 'AAAA-MM-DD' o null — el Timeline es opcional. */
  timeline_start: string | null;
  timeline_end: string | null;
}

export async function listGoals(): Promise<Goal[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function getGoal(id: string): Promise<Goal | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from('goals')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single();

  if (error) throw error;
  return data;
}

export async function createGoal(input: GoalInput): Promise<Goal> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('No hay sesión activa.');

  const { data, error } = await supabase
    .from('goals')
    .insert([{ ...input, user_id: user.id }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateGoal(id: string, patch: Partial<GoalInput>): Promise<Goal> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('No hay sesión activa.');

  const { data, error } = await supabase
    .from('goals')
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/** Independiente de `status` — solo oculta la meta. Reversible, igual que en Identity. */
export async function archiveGoal(id: string): Promise<Goal> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('No hay sesión activa.');

  const { data, error } = await supabase
    .from('goals')
    .update({ archived: true, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function reactivateGoal(id: string): Promise<Goal> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('No hay sesión activa.');

  const { data, error } = await supabase
    .from('goals')
    .update({ archived: false, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Eliminación permanente. A diferencia de `deleteIdentity()`, esta función
 * NO bloquea el borrado por tareas vinculadas: la tabla `tasks` (SOP-7)
 * todavía no existe en la base de datos, así que consultarla aquí rompería
 * el borrado de cualquier meta hoy. Cuando SOP-7 exista, agregar aquí el
 * mismo bloqueo que `deleteIdentity()` ya hace con `goals`.
 */
export async function deleteGoal(id: string): Promise<void> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('No hay sesión activa.');

  const { error } = await supabase.from('goals').delete().eq('id', id).eq('user_id', user.id);

  if (error) throw error;
}
