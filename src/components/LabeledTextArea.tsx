import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Text, TextInput, useColorScheme, View } from 'react-native';

import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';

type FeatherIconName = React.ComponentProps<typeof Feather>['name'];

interface LabeledTextAreaProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  minHeight?: number;
  /** Ícono corto que comunica el tipo de campo — no reemplaza al label. */
  icon?: FeatherIconName;
  placeholder?: string;
  /** Explicación breve, visible solo mientras el campo tiene foco (no hay hover en móvil). */
  focusHint?: string;
  /** Ejemplo corto de una buena respuesta, visible junto al focusHint. */
  example?: string;
  error?: string;
  /** Color de foco — el caller decide para respetar "un acento por vista". */
  accentColor?: string;
}

/**
 * Label + textarea multilínea — patrón repetido en formularios largos.
 * Genérico, no conoce ninguna feature.
 */
export function LabeledTextArea({
  label,
  value,
  onChangeText,
  minHeight = 60,
  icon,
  placeholder,
  focusHint,
  example,
  error,
  accentColor,
}: LabeledTextAreaProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const [focused, setFocused] = useState(false);
  const activeColor = accentColor ?? colors.accent.focus;
  const hasValue = value.trim().length > 0;

  const borderColor = error ? colors.accent.destructive : focused ? activeColor : palette.border;

  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginBottom: spacing.xs }}>
        {icon && <Feather name={icon} size={14} color={palette.textSecondary} />}
        <Text
          style={{
            color: hasValue ? palette.textPrimary : palette.textSecondary,
            fontFamily: fonts.body,
            fontSize: fontSizes.xs,
          }}
        >
          {label}
        </Text>
      </View>

      <View
        style={{
          borderWidth: 1,
          borderColor,
          borderRadius: radii.input,
          backgroundColor: hasValue || focused ? palette.surface : 'transparent',
        }}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          multiline
          placeholder={placeholder}
          placeholderTextColor={palette.textTertiary}
          style={{
            padding: spacing.md,
            color: palette.textPrimary,
            fontFamily: fonts.body,
            fontSize: fontSizes.base,
            minHeight,
            textAlignVertical: 'top',
          }}
        />

        {focused && (focusHint || example) && (
          <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.sm, gap: 2 }}>
            {focusHint && (
              <Text style={{ color: palette.textTertiary, fontFamily: fonts.body, fontSize: fontSizes.xs }}>
                {focusHint}
              </Text>
            )}
            {example && (
              <Text
                style={{
                  color: palette.textTertiary,
                  fontFamily: fonts.body,
                  fontSize: fontSizes.xs,
                  fontStyle: 'italic',
                }}
              >
                Ej: {example}
              </Text>
            )}
          </View>
        )}
      </View>

      {error && (
        <Text style={{ color: colors.accent.destructive, fontFamily: fonts.body, fontSize: fontSizes.xs, marginTop: spacing.xs }}>
          {error}
        </Text>
      )}
    </View>
  );
}
