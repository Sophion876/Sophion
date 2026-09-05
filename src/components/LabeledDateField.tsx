import { Feather } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Pressable, Text, useColorScheme, View } from 'react-native';

import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';

type FeatherIconName = React.ComponentProps<typeof Feather>['name'];

interface LabeledDateFieldProps {
  label: string;
  /** Fecha 'AAAA-MM-DD' o cadena vacía — el campo es opcional. */
  value: string;
  onChange: (value: string) => void;
  icon?: FeatherIconName;
  placeholder?: string;
  focusHint?: string;
  example?: string;
  accentColor?: string;
}

function parseDate(value: string): Date {
  if (!value) return new Date();
  const [y, m, d] = value.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Selector nativo de fecha — mismo patrón visual que LabeledTextInput
 * (ícono, estado vacío/foco/lleno, texto de ayuda on-focus, ejemplo), pero
 * el "foco" es el picker abierto en vez del teclado. Sin estado de error:
 * el picker nativo no permite un valor con formato inválido.
 */
export function LabeledDateField({
  label,
  value,
  onChange,
  icon,
  placeholder,
  focusHint,
  example,
  accentColor,
}: LabeledDateFieldProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const [open, setOpen] = useState(false);
  const activeColor = accentColor ?? colors.accent.focus;
  const hasValue = value.trim().length > 0;

  const borderColor = open ? activeColor : palette.border;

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

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
        <Pressable
          onPress={() => setOpen(true)}
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor,
            borderRadius: radii.input,
            padding: spacing.md,
            backgroundColor: hasValue || open ? palette.surface : 'transparent',
          }}
        >
          <Text
            style={{
              color: hasValue ? palette.textPrimary : palette.textTertiary,
              fontFamily: hasValue ? fonts.mono : fonts.body,
              fontSize: fontSizes.base,
            }}
          >
            {hasValue ? value : (placeholder ?? 'AAAA-MM-DD')}
          </Text>
        </Pressable>

        {hasValue && (
          <Pressable onPress={() => onChange('')} hitSlop={8} style={{ padding: spacing.xs }}>
            <Feather name="x" size={16} color={palette.textTertiary} />
          </Pressable>
        )}
      </View>

      {open && (focusHint || example) && (
        <View style={{ marginTop: spacing.xs, gap: 2 }}>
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

      {open && (
        <DateTimePicker
          value={parseDate(value)}
          mode="date"
          themeVariant={scheme}
          onValueChange={(_event, date) => {
            setOpen(false);
            onChange(formatDate(date));
          }}
          onDismiss={() => setOpen(false)}
        />
      )}
    </View>
  );
}
