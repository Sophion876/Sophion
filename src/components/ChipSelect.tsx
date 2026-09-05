import { Pressable, Text, useColorScheme, View } from 'react-native';

import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';

interface ChipOption<T extends string> {
  value: T;
  label: string;
}

interface ChipSelectProps<T extends string> {
  options: ChipOption<T>[];
  selected: T;
  onSelect: (value: T) => void;
  /** Color del chip activo — default violeta (foco/interacción). */
  accentColor?: string;
}

/**
 * Selector genérico de una opción entre varias, como chips pill — no conoce
 * ninguna feature, se reusa donde haga falta (status, bucket, categorías…).
 * El color de acento es un prop porque /src/components no puede asumir el
 * dorado de Identity — cada feature pasa el suyo.
 */
export function ChipSelect<T extends string>({
  options,
  selected,
  onSelect,
  accentColor,
}: ChipSelectProps<T>) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const activeColor = accentColor ?? colors.accent.focus;

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
      {options.map((option) => {
        const isSelected = option.value === selected;
        return (
          <Pressable
            key={option.value}
            onPress={() => onSelect(option.value)}
            style={{
              borderRadius: radii.pill,
              borderWidth: 1,
              borderColor: isSelected ? activeColor : palette.border,
              paddingHorizontal: spacing.md,
              paddingVertical: spacing.sm,
              minHeight: 44,
              justifyContent: 'center',
            }}
          >
            <Text
              style={{
                color: isSelected ? activeColor : palette.textSecondary,
                fontFamily: fonts.body,
                fontSize: fontSizes.sm,
              }}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
