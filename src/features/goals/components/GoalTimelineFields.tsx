import { useColorScheme, View } from 'react-native';

import { LabeledDateField } from '@/components/LabeledDateField';
import { colors, spacing } from '@/theme/tokens';

import type { GoalFormValues } from './GoalForm';

interface GoalTimelineFieldsProps {
  values: GoalFormValues;
  set: <K extends keyof GoalFormValues>(key: K, value: GoalFormValues[K]) => void;
}

/** Timeline (inicio/fin), ambas opcionales — selector nativo de fecha. */
export function GoalTimelineFields({ values, set }: GoalTimelineFieldsProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const goalsAccent = colors.accent.goals[scheme];

  return (
    <View style={{ flexDirection: 'row', gap: spacing.md }}>
      <View style={{ flex: 1 }}>
        <LabeledDateField
          label="Inicio"
          value={values.timeline_start}
          onChange={(v) => set('timeline_start', v)}
          icon="calendar"
          focusHint="Opcional — cuándo arranca esta meta."
          example="2026-09-15"
          accentColor={goalsAccent}
        />
      </View>
      <View style={{ flex: 1 }}>
        <LabeledDateField
          label="Fecha límite"
          value={values.timeline_end}
          onChange={(v) => set('timeline_end', v)}
          icon="flag"
          focusHint="Opcional — cuándo la das por vencida si sigue sin cerrarse."
          example="2026-12-31"
          accentColor={goalsAccent}
        />
      </View>
    </View>
  );
}
