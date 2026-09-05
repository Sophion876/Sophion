import { Text, useColorScheme, View } from 'react-native';

import { ChipSelect } from '@/components/ChipSelect';
import { LabeledTextInput } from '@/components/LabeledTextInput';
import { colors, fontSizes, spacing } from '@/theme/tokens';
import type { GoalStatus, Identity, LifeBucket } from '@/types';

import type { GoalFormValues } from './GoalForm';

const STATUS_OPTIONS: GoalStatus[] = ['planning', 'active', 'paused', 'completed'];

interface GoalBasicFieldsProps {
  values: GoalFormValues;
  set: <K extends keyof GoalFormValues>(key: K, value: GoalFormValues[K]) => void;
  identities: Identity[];
  buckets: LifeBucket[];
}

/**
 * Título, identidad (obligatoria), bucket y status — separado de GoalForm
 * para mantenerlo dentro del límite de ~150 líneas.
 */
export function GoalBasicFields({ values, set, identities, buckets }: GoalBasicFieldsProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const goalsAccent = colors.accent.goals[scheme];

  const label = (text: string) => (
    <Text style={{ color: palette.textSecondary, fontSize: fontSizes.xs, marginBottom: spacing.xs }}>
      {text}
    </Text>
  );

  return (
    <>
      <LabeledTextInput
        label="Título"
        value={values.title}
        onChangeText={(t) => set('title', t)}
        icon="flag"
        placeholder="Ej. Correr mi primer 10K"
        focusHint="El resultado concreto que buscas, no la tarea del día a día."
        example="Publicar mi primer curso online"
        accentColor={goalsAccent}
      />

      <View>
        {label('Identidad (obligatoria)')}
        {identities.length === 0 ? (
          <Text style={{ color: palette.textTertiary, fontSize: fontSizes.sm }}>
            No hay identidades activas todavía — crea una primero en Vision.
          </Text>
        ) : (
          <ChipSelect
            options={identities.map((i) => ({ value: i.id, label: i.title }))}
            selected={values.identity_id}
            onSelect={(id) => set('identity_id', id)}
            accentColor={goalsAccent}
          />
        )}
      </View>

      <View>
        {label('Bucket')}
        {buckets.length === 0 ? (
          <Text style={{ color: palette.textTertiary, fontSize: fontSizes.sm }}>
            No hay life buckets todavía.
          </Text>
        ) : (
          <ChipSelect
            options={buckets.map((b) => ({ value: b.id, label: b.name }))}
            selected={values.life_bucket_id}
            onSelect={(id) => set('life_bucket_id', id)}
            accentColor={goalsAccent}
          />
        )}
      </View>

      <View>
        {label('Status')}
        <ChipSelect
          options={STATUS_OPTIONS.map((s) => ({ value: s, label: s }))}
          selected={values.status}
          onSelect={(s) => set('status', s)}
          accentColor={goalsAccent}
        />
      </View>
    </>
  );
}
