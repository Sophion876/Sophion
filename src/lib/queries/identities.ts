import { supabase } from '@/lib/supabase';
import type { Identity, IdentityStatus } from '@/types';

import { listGoalIdsByIdentity } from './goals';

export interface IdentityInput {
  title: string;
  bucket_id: string;
  status: IdentityStatus;
  core_shift: string;
  traits: string;
  skills: string;
  beliefs: string;
  habits: string;
  limiting_beliefs: string;
  bad_habits: string;
  /** Solo se parchea después de subir la foto — nunca viaja en el submit inicial del form. */
  photo_url?: string;
}

export async function listIdentities(): Promise<Identity[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from('identities')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function getIdentity(id: string): Promise<Identity | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from('identities')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single();

  if (error) throw error;
  return data;
}

export async function createIdentity(input: IdentityInput): Promise<Identity> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('No hay sesión activa.');

  const { data, error } = await supabase
    .from('identities')
    .insert([{ ...input, user_id: user.id }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateIdentity(
  id: string,
  patch: Partial<IdentityInput>
): Promise<Identity> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('No hay sesión activa.');

  const { data, error } = await supabase
    .from('identities')
    .update(patch)
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Archivar es independiente del status de progreso (Later/Next/Active/Done)
 * — solo oculta la identidad, nunca cambia en qué etapa iba. Es reversible.
 */
export async function archiveIdentity(id: string): Promise<Identity> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('No hay sesión activa.');

  const { data, error } = await supabase
    .from('identities')
    .update({ archived: true })
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function reactivateIdentity(id: string): Promise<Identity> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('No hay sesión activa.');

  const { data, error } = await supabase
    .from('identities')
    .update({ archived: false })
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Eliminación permanente. Hay una foreign key real de goals.identity_id ->
 * identities.id (verificado contra el esquema real) — en vez de confiar en
 * cómo esté configurado el ON DELETE ahí, se bloquea el borrado del lado de
 * la app si existen metas vinculadas, para nunca perder ni huerfanar datos
 * en silencio.
 */
export async function deleteIdentity(id: string): Promise<void> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('No hay sesión activa.');

  const linkedGoalIds = await listGoalIdsByIdentity(id);
  if (linkedGoalIds.length > 0) {
    throw new Error(
      `No se puede eliminar: tiene ${linkedGoalIds.length} meta(s) vinculada(s). Desvincúlalas o elimínalas primero.`
    );
  }

  const { error } = await supabase.from('identities').delete().eq('id', id).eq('user_id', user.id);

  if (error) throw error;
}
