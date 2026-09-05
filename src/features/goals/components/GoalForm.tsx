import { useEffect, useState } from 'react';
import { ScrollView, Text, useColorScheme } from 'react-native';

import { FormFooterButtons } from '@/components/FormFooterButtons';
import { LabeledTextArea } from '@/components/LabeledTextArea';
import { listIdentities } from '@/lib/queries/identities';
import { listLifeBuckets } from '@/lib/queries/lifeBuckets';
import { colors, fonts, fontSizes, spacing } from '@/theme/tokens';
import type { Goal, GoalStatus, Identity, LifeBucket } from '@/types';

import { GoalBasicFields } from './GoalBasicFields';
import { GoalLifecycleActions } from './GoalLifecycleActions';
import { GoalTimelineFields } from './GoalTimelineFields';

const CREATE_INTRO_COPY = 'Cada meta es la prueba concreta de en quién te estás convirtiendo.';

export interface GoalFormValues {
  title: string;
  identity_id: string;
  life_bucket_id: string;
  description: string;
  status: GoalStatus;
  timeline_start: string;
  timeline_end: string;
}

const EMPTY_VALUES: GoalFormValues = {
  title: '',
  identity_id: '',
  life_bucket_id: '',
  description: '',
  status: 'planning',
  timeline_start: '',
  timeline_end: '',
};

function fromGoal(goal: Goal): GoalFormValues {
  return {
    title: goal.title,
    identity_id: goal.identity_id,
    life_bucket_id: goal.life_bucket_id,
    description: goal.description,
    status: goal.status,
    timeline_start: goal.timeline_start ?? '',
    timeline_end: goal.timeline_end ?? '',
  };
}

interface GoalFormProps {
  initial?: Goal;
  submitting: boolean;
  onSubmit: (values: GoalFormValues) => void;
  onCancel: () => void;
  onArchive?: () => void;
  onReactivate?: () => void;
  onDelete?: () => void;
}

export function GoalForm({
  initial,
  submitting,
  onSubmit,
  onCancel,
  onArchive,
  onReactivate,
  onDelete,
}: GoalFormProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const goalsAccent = colors.accent.goals[scheme];

  const [values, setValues] = useState<GoalFormValues>(initial ? fromGoal(initial) : EMPTY_VALUES);
  const [identities, setIdentities] = useState<Identity[]>([]);
  const [buckets, setBuckets] = useState<LifeBucket[]>([]);

  useEffect(() => {
    listIdentities()
      .then((all) => setIdentities(all.filter((i) => !i.archived)))
      .catch(() => setIdentities([]));
    listLifeBuckets().then(setBuckets).catch(() => setBuckets([]));
  }, []);

  const set = <K extends keyof GoalFormValues>(key: K, value: GoalFormValues[K]) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const canSubmit =
    values.title.trim().length > 0 &&
    values.identity_id.length > 0 &&
    values.life_bucket_id.length > 0 &&
    !submitting;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: palette.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      {!initial && (
        <Text
          style={{
            color: palette.textSecondary,
            fontFamily: fonts.serif,
            fontStyle: 'italic',
            fontSize: fontSizes.lg,
          }}
        >
          {CREATE_INTRO_COPY}
        </Text>
      )}

      <GoalBasicFields values={values} set={set} identities={identities} buckets={buckets} />

      {initial && (onArchive || onReactivate || onDelete) && (
        <GoalLifecycleActions
          goal={initial}
          status={values.status}
          onArchive={onArchive}
          onReactivate={onReactivate}
          onDelete={onDelete}
        />
      )}

      <LabeledTextArea
        label="Descripción"
        value={values.description}
        onChangeText={(t) => set('description', t)}
        icon="book-open"
        placeholder="Qué significa lograr esto, en tus palabras"
        focusHint="Opcional — el contexto que quieres recordar al revisar esta meta."
        example="Terminar el curso completo y grabar las 12 lecciones antes de fin de año."
        accentColor={goalsAccent}
      />

      <GoalTimelineFields values={values} set={set} />

      <FormFooterButtons
        onCancel={onCancel}
        onSubmit={() => onSubmit(values)}
        canSubmit={canSubmit}
        submitting={submitting}
        submitLabel="Guardar"
        submittingLabel="Guardando…"
        accentColor={goalsAccent}
      />
    </ScrollView>
  );
}
