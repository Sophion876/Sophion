import { Text, TextInput, useColorScheme, View } from 'react-native';

import { ChipSelect } from '@/components/ChipSelect';
import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';
import type { IdentityStatus, LifeBucket } from '@/types';

import type { IdentityFormValues } from './IdentityForm';

const STATUS_OPTIONS: IdentityStatus[] = ['Later', 'Next', 'Active', 'Done'];

interface IdentityBasicFieldsProps {
  values: IdentityFormValues;
  set: <K extends keyof IdentityFormValues>(key: K, value: IdentityFormValues[K]) => void;
  buckets: LifeBucket[];
}

/**
 * Título, bucket y estado — separado de IdentityForm para mantenerlo dentro
 * del límite de ~150 líneas.
 */
export function IdentityBasicFields({ values, set, buckets }: IdentityBasicFieldsProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];

  const inputStyle = {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radii.input,
    padding: spacing.md,
    color: palette.textPrimary,
    fontFamily: fonts.body,
    fontSize: fontSizes.base,
  };

  const label = (text: string) => (
    <Text
      style={{ color: palette.textSecondary, fontFamily: fonts.body, fontSize: fontSizes.xs, marginBottom: spacing.xs }}
    >
      {text}
    </Text>
  );

  return (
    <>
      <View>
        {label('Título')}
        <TextInput
          value={values.title}
          onChangeText={(t) => set('title', t)}
          placeholder="Ej. El Atleta Disciplinado"
          placeholderTextColor={palette.textTertiary}
          style={inputStyle}
        />
      </View>

      <View>
        {label('Bucket')}
        {buckets.length === 0 ? (
          <Text style={{ color: palette.textTertiary, fontFamily: fonts.body, fontSize: fontSizes.sm }}>
            No hay life buckets todavía.
          </Text>
        ) : (
          <ChipSelect
            options={buckets.map((b) => ({ value: b.id, label: b.name }))}
            selected={values.bucket_id}
            onSelect={(id) => set('bucket_id', id)}
            accentColor={colors.accent.identity}
          />
        )}
      </View>

      <View>
        {label('Estado')}
        <ChipSelect
          options={STATUS_OPTIONS.map((s) => ({ value: s, label: s }))}
          selected={values.status}
          onSelect={(s) => set('status', s)}
          accentColor={colors.accent.identity}
        />
      </View>
    </>
  );
}
