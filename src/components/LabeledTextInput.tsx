import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Text, TextInput, TextInputProps, useColorScheme, View } from 'react-native';

import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';

type FeatherIconName = React.ComponentProps<typeof Feather>['name'];

interface LabeledTextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  icon?: FeatherIconName;
  placeholder?: string;
  focusHint?: string;
  example?: string;
  error?: string;
  accentColor?: string;
  keyboardType?: TextInputProps['keyboardType'];
}

/**
 * Versión de una sola línea de LabeledTextArea — mismo patrón de ícono,
 * estado vacío/foco/lleno/error, texto de ayuda on-focus y ejemplo, para
 * campos cortos (título, fechas) donde un textarea multilínea no aplica.
 */
export function LabeledTextInput({
  label,
  value,
  onChangeText,
  icon,
  placeholder,
  focusHint,
  example,
  error,
  accentColor,
  keyboardType,
}: LabeledTextInputProps) {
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
          placeholder={placeholder}
          placeholderTextColor={palette.textTertiary}
          keyboardType={keyboardType}
          style={{
            padding: spacing.md,
            color: palette.textPrimary,
            fontFamily: fonts.body,
            fontSize: fontSizes.base,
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
