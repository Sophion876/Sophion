import { useCallback, useEffect, useState } from 'react';

import { listAffirmationsByIdentity } from '@/lib/queries/affirmations';
import { toError } from '@/lib/errors';
import { listGoalIdsByIdentity } from '@/lib/queries/goals';
import {
  archiveIdentity,
  createIdentity,
  deleteIdentity,
  IdentityInput,
  listIdentities,
  reactivateIdentity,
  updateIdentity,
} from '@/lib/queries/identities';
import { listLifeBuckets } from '@/lib/queries/lifeBuckets';
import { listSkillsByIdentity } from '@/lib/queries/skills';
import { listTaskCompletionByGoalIds } from '@/lib/queries/tasks';
import type { Identity } from '@/types';

import type { IdentityProgress, IdentityStats, IdentityWithProgress } from './types';

/**
 * "Habits deseados" todavía es el campo de texto libre del formulario (la
 * feature Habits, con su propia tabla, no existe todavía) — se cuenta
 * partiendo por líneas/comas en vez de inventar un número.
 */
function countHabits(identity: Identity): number {
  return (identity.habits ?? '')
    .split(/[,\n]/)
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0).length;
}

async function getIdentityStats(identity: Identity): Promise<IdentityStats> {
  const [skills, affirmations] = await Promise.all([
    listSkillsByIdentity(identity.id),
    listAffirmationsByIdentity(identity.id),
  ]);

  return {
    skills: skills.length,
    affirmations: affirmations.length,
    habits: countHabits(identity),
  };
}

/**
 * El progreso de una meta es % de sus tareas completadas, y el progreso de
 * una identidad es el promedio del progreso de sus metas vinculadas. Goals
 * (SOP-6) todavía no tiene UI propia, así que casi siempre esto resuelve en
 * "sin metas vinculadas" — nunca se hardcodea ni se deja editable a mano.
 */
async function getIdentityProgress(identityId: string): Promise<IdentityProgress> {
  const goalIds = await listGoalIdsByIdentity(identityId);
  if (goalIds.length === 0) return { hasGoals: false, percent: 0 };

  const taskCompletions = await listTaskCompletionByGoalIds(goalIds);

  const goalPercents = goalIds.map((goalId) => {
    const goalTasks = taskCompletions.filter((t) => t.goal_id === goalId);
    if (goalTasks.length === 0) return 0;
    const completed = goalTasks.filter((t) => t.is_completed).length;
    return (completed / goalTasks.length) * 100;
  });

  const average = goalPercents.reduce((sum, p) => sum + p, 0) / goalPercents.length;
  return { hasGoals: true, percent: Math.round(average) };
}

export function useIdentities() {
  const [items, setItems] = useState<IdentityWithProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [identities, buckets] = await Promise.all([listIdentities(), listLifeBuckets()]);
      const bucketNameById = new Map(buckets.map((b) => [b.id, b.name]));

      const withProgress = await Promise.all(
        identities.map(async (identity) => ({
          identity,
          bucketName: identity.bucket_id ? (bucketNameById.get(identity.bucket_id) ?? null) : null,
          progress: await getIdentityProgress(identity.id),
          stats: await getIdentityStats(identity),
        }))
      );

      setItems(withProgress);
    } catch (err) {
      setError(toError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const create = useCallback(
    async (input: IdentityInput) => {
      await createIdentity(input);
      await load();
    },
    [load]
  );

  const update = useCallback(
    async (id: string, patch: Partial<IdentityInput>) => {
      await updateIdentity(id, patch);
      await load();
    },
    [load]
  );

  const archive = useCallback(
    async (id: string) => {
      await archiveIdentity(id);
      await load();
    },
    [load]
  );

  const reactivate = useCallback(
    async (id: string) => {
      await reactivateIdentity(id);
      await load();
    },
    [load]
  );

  const remove = useCallback(
    async (id: string) => {
      await deleteIdentity(id);
      await load();
    },
    [load]
  );

  return { items, loading, error, refresh: load, create, update, archive, reactivate, remove };
}
