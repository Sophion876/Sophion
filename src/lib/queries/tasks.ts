import { supabase } from '@/lib/supabase';

export interface TaskCompletion {
  goal_id: string;
  is_completed: boolean;
}

/**
 * La feature Tasks (SOP-7) todavía no existe — esta query solo lee el estado
 * de completado de tareas vinculadas a metas, para calcular progreso de metas.
 */
export async function listTaskCompletionByGoalIds(goalIds: string[]): Promise<TaskCompletion[]> {
  if (goalIds.length === 0) return [];

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from('tasks')
    .select('goal_id, is_completed')
    .in('goal_id', goalIds)
    .eq('user_id', user.id);

  if (error) throw error;
  return data ?? [];
}
