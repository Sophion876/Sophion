import { Pressable, Text, useColorScheme, View } from 'react-native';

import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';

interface FormFooterButtonsProps {
  onCancel: () => void;
  onSubmit: () => void;
  canSubmit: boolean;
  submitting: boolean;
  submitLabel: string;
  submittingLabel: string;
  /** Color del botón primario — el caller decide para respetar "un acento por vista". */
  accentColor: string;
}

/**
 * Par Cancelar/Guardar de un formulario — genérico, no conoce ninguna
 * feature. Extraído porque Identity y Goals ya repetían este mismo patrón.
 */
export function FormFooterButtons({
  onCancel,
  onSubmit,
  canSubmit,
  submitting,
  submitLabel,
  submittingLabel,
  accentColor,
}: FormFooterButtonsProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];

  return (
    <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.md }}>
      <Pressable
        onPress={onCancel}
        style={{
          flex: 1,
          minHeight: 44,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: radii.pill,
          borderWidth: 1,
          borderColor: palette.border,
        }}
      >
        <Text style={{ color: palette.textSecondary, fontFamily: fonts.button, fontSize: fontSizes.base }}>
          Cancelar
        </Text>
      </Pressable>
      <Pressable
        disabled={!canSubmit}
        onPress={onSubmit}
        style={{
          flex: 1,
          minHeight: 44,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: radii.pill,
          backgroundColor: canSubmit ? accentColor : palette.border,
        }}
      >
        <Text style={{ color: palette.background, fontFamily: fonts.button, fontSize: fontSizes.base }}>
          {submitting ? submittingLabel : submitLabel}
        </Text>
      </Pressable>
    </View>
  );
}
