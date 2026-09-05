import { useCallback, useEffect, useState } from 'react';

import { toError } from '@/lib/errors';
import {
  archiveGoal,
  createGoal,
  deleteGoal,
  GoalInput,
  listGoals,
  reactivateGoal,
  updateGoal,
} from '@/lib/queries/goals';
import { listIdentities } from '@/lib/queries/identities';
import { listLifeBuckets } from '@/lib/queries/lifeBuckets';
import type { LifeBucket } from '@/types';

import type { GoalWithMeta } from './types';

export function useGoals() {
  const [items, setItems] = useState<GoalWithMeta[]>([]);
  const [buckets, setBuckets] = useState<LifeBucket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [goals, buckets, identities] = await Promise.all([
        listGoals(),
        listLifeBuckets(),
        listIdentities(),
      ]);
      const bucketNameById = new Map(buckets.map((b) => [b.id, b.name]));
      const identityTitleById = new Map(identities.map((i) => [i.id, i.title]));

      setBuckets(buckets);
      setItems(
        goals.map((goal) => ({
          goal,
          bucketName: bucketNameById.get(goal.life_bucket_id) ?? null,
          identityTitle: identityTitleById.get(goal.identity_id) ?? null,
        }))
      );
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
    async (input: GoalInput) => {
      await createGoal(input);
      await load();
    },
    [load]
  );

  const update = useCallback(
    async (id: string, patch: Partial<GoalInput>) => {
      await updateGoal(id, patch);
      await load();
    },
    [load]
  );

  const archive = useCallback(
    async (id: string) => {
      await archiveGoal(id);
      await load();
    },
    [load]
  );

  const reactivate = useCallback(
    async (id: string) => {
      await reactivateGoal(id);
      await load();
    },
    [load]
  );

  const remove = useCallback(
    async (id: string) => {
      await deleteGoal(id);
      await load();
    },
    [load]
  );

  return { items, buckets, loading, error, refresh: load, create, update, archive, reactivate, remove };
}
