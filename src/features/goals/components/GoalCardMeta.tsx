import { Feather } from '@expo/vector-icons';
import { Text, useColorScheme, View } from 'react-native';

import { colors, fonts, fontSizes, spacing } from '@/theme/tokens';
import type { Goal } from '@/types';

interface GoalCardMetaProps {
  goal: Goal;
  identityTitle: string | null;
}

function formatTimeline(start: string | null, end: string | null): string | null {
  if (!start && !end) return null;
  if (start && end) return `${start} → ${end}`;
  return start ? `Desde ${start}` : `Hasta ${end}`;
}

/** Identidad vinculada + timeline — separado para mantener GoalCard dentro del límite de ~150 líneas. */
export function GoalCardMeta({ goal, identityTitle }: GoalCardMetaProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const timeline = formatTimeline(goal.timeline_start, goal.timeline_end);

  return (
    <View style={{ gap: spacing.xs }}>
      {identityTitle && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
          <Feather name="compass" size={12} color={palette.textSecondary} />
          <Text style={{ color: palette.textSecondary, fontSize: fontSizes.sm }}>{identityTitle}</Text>
        </View>
      )}
      {timeline && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
          <Feather name="calendar" size={12} color={palette.textTertiary} />
          <Text style={{ color: palette.textTertiary, fontFamily: fonts.mono, fontSize: fontSizes.xs }}>
            {timeline}
          </Text>
        </View>
      )}
    </View>
  );
}
