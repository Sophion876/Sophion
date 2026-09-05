import { Feather } from '@expo/vector-icons';
import { Text, useColorScheme, View } from 'react-native';

import { colors, fonts, fontSizes, spacing } from '@/theme/tokens';

import type { IdentityStats } from '../types';

type FeatherIconName = React.ComponentProps<typeof Feather>['name'];

interface IdentityCardStatsProps {
  stats: IdentityStats;
}

/** Fila de conteos (skills, affirmations, hábitos) al pie de la card — separado para mantener IdentityCard dentro del límite de ~150 líneas. */
export function IdentityCardStats({ stats }: IdentityCardStatsProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];

  const entries: { icon: FeatherIconName; value: number; label: string }[] = [
    { icon: 'zap', value: stats.skills, label: 'Skills' },
    { icon: 'message-square', value: stats.affirmations, label: 'Affirmations' },
    { icon: 'repeat', value: stats.habits, label: 'Hábitos' },
  ];

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: palette.border,
        paddingTop: spacing.md,
      }}
    >
      {entries.map((entry) => (
        <View key={entry.label} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
          <Feather name={entry.icon} size={14} color={palette.textSecondary} />
          <Text style={{ color: palette.textPrimary, fontFamily: fonts.mono, fontSize: fontSizes.sm }}>
            {entry.value}
          </Text>
          <Text style={{ color: palette.textTertiary, fontFamily: fonts.body, fontSize: fontSizes.xs }}>
            {entry.label}
          </Text>
        </View>
      ))}
    </View>
  );
}
