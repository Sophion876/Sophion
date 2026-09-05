import { Text, useColorScheme, View } from 'react-native';

import { colors, fontSizes, radii, spacing } from '@/theme/tokens';
import type { GoalStatus } from '@/types';

import { GoalGlow } from './GoalGlow';

function withAlpha(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const value = parseInt(clean, 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const STATUS_LABEL: Record<GoalStatus, string> = {
  planning: 'Planning',
  active: 'Active',
  paused: 'Paused',
  completed: 'Completed',
};

interface GoalStatusBadgeProps {
  status: GoalStatus;
}

/**
 * Cada status es una categoría distinta, no un acento decorativo — el mismo
 * criterio que ya usa IdentityCard para su chip de status (excepción
 * explícita de design-system.md a "un acento por vista" cuando el color
 * codifica categorías). Active = violeta (foco), Paused = ámbar (pendiente),
 * Completed = verde (progreso, literal en design-system.md), Planning =
 * gris neutro (todavía no hay urgencia). Active usa el cyan exclusivo de
 * Goals (colors.accent.goals), no el violeta general de foco.
 */
export function GoalStatusBadge({ status }: GoalStatusBadgeProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];

  const statusColor: Record<GoalStatus, string> = {
    planning: palette.textSecondary,
    active: colors.accent.goals[scheme],
    paused: colors.accent.pending,
    completed: colors.accent.progress,
  };
  const tint = statusColor[status];

  const badge = (
    <View
      style={{
        borderRadius: radii.pill,
        backgroundColor: withAlpha(tint, 0.12),
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
      }}
    >
      <Text style={{ color: tint, fontSize: fontSizes.xs }}>{STATUS_LABEL[status]}</Text>
    </View>
  );

  if (status !== 'active') return badge;

  return (
    <GoalGlow color={tint} borderRadius={radii.pill}>
      {badge}
    </GoalGlow>
  );
}
