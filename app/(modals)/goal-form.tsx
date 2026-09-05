import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text, useColorScheme, View } from 'react-native';

import { GoalForm, GoalFormValues } from '@/features/goals/components/GoalForm';
import { toError } from '@/lib/errors';
import {
  archiveGoal,
  createGoal,
  deleteGoal,
  getGoal,
  reactivateGoal,
  updateGoal,
} from '@/lib/queries/goals';
import { colors, fontSizes, spacing } from '@/theme/tokens';
import type { Goal } from '@/types';

function toGoalInput(values: GoalFormValues) {
  return {
    ...values,
    timeline_start: values.timeline_start.trim() || null,
    timeline_end: values.timeline_end.trim() || null,
  };
}

export default function GoalFormModal() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const { id } = useLocalSearchParams<{ id?: string }>();

  const [initial, setInitial] = useState<Goal | undefined>(undefined);
  const [loading, setLoading] = useState(Boolean(id));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) return;
    getGoal(id)
      .then((goal) => setInitial(goal ?? undefined))
      .catch((err) => setError(toError(err)))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (values: GoalFormValues) => {
    setSubmitting(true);
    setError(null);
    try {
      if (id) {
        await updateGoal(id, toGoalInput(values));
      } else {
        await createGoal(toGoalInput(values));
      }
      router.back();
    } catch (err) {
      setError(toError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleArchive = async () => {
    if (!id) return;
    setSubmitting(true);
    setError(null);
    try {
      await archiveGoal(id);
      router.back();
    } catch (err) {
      setError(toError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleReactivate = async () => {
    if (!id) return;
    setSubmitting(true);
    setError(null);
    try {
      await reactivateGoal(id);
      router.back();
    } catch (err) {
      setError(toError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    setSubmitting(true);
    setError(null);
    try {
      await deleteGoal(id);
      router.back();
    } catch (err) {
      setError(toError(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: palette.background, padding: spacing.lg, justifyContent: 'center' }}>
        <Text style={{ color: palette.textSecondary, fontSize: fontSizes.base }}>Cargando…</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      {error && (
        <Text
          style={{
            color: colors.accent.destructive,
            fontSize: fontSizes.sm,
            padding: spacing.lg,
            paddingBottom: 0,
          }}
        >
          {error.message}
        </Text>
      )}
      <GoalForm
        initial={initial}
        submitting={submitting}
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
        onArchive={id ? handleArchive : undefined}
        onReactivate={id ? handleReactivate : undefined}
        onDelete={id ? handleDelete : undefined}
      />
    </View>
  );
}
