import { useState } from 'react';
import { Alert, Pressable, Text, useColorScheme, View } from 'react-native';

import { CardOverflowMenu, type OverflowAction } from '@/components/CardOverflowMenu';
import { ConfirmDangerModal } from '@/components/ConfirmDangerModal';
import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';

import type { IdentityWithProgress } from '../types';
import { IdentityCardAvatar } from './IdentityCardAvatar';
import { IdentityCardStats } from './IdentityCardStats';

function withAlpha(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const value = parseInt(clean, 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

interface IdentityCardProps {
  item: IdentityWithProgress;
  onEdit: () => void;
  onArchive?: () => void;
  onReactivate?: () => void;
  onDelete?: () => void;
}

export function IdentityCard({ item, onEdit, onArchive, onReactivate, onDelete }: IdentityCardProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const { identity, bucketName, progress, stats } = item;
  const [confirmDeleteVisible, setConfirmDeleteVisible] = useState(false);

  const statusColor: Record<string, string> = {
    Active: colors.accent.identity,
    Next: colors.accent.pending,
    Later: palette.textSecondary,
    Done: colors.accent.progress,
  };
  const statusTint = statusColor[identity.status] ?? palette.textSecondary;

  const confirmArchive = () =>
    Alert.alert(
      'Archivar identidad',
      `"${identity.title}" se ocultará de Vision. No se borra, y no cambia su estado (${identity.status}). Puedes reactivarla cuando quieras.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Archivar', style: 'destructive', onPress: onArchive },
      ]
    );

  const overflowActions: OverflowAction[] = [];
  if (identity.archived) {
    if (onReactivate) overflowActions.push({ label: 'Reactivar', onPress: onReactivate });
  } else if (onArchive) {
    overflowActions.push({ label: 'Archivar', onPress: confirmArchive });
  }
  if (onDelete) {
    overflowActions.push({
      label: 'Eliminar',
      onPress: () => setConfirmDeleteVisible(true),
      destructive: true,
    });
  }

  return (
    <Pressable
      onPress={onEdit}
      style={{
        backgroundColor: palette.surface,
        borderColor: palette.border,
        borderWidth: 1,
        borderRadius: radii.card,
        padding: spacing.lg,
        gap: spacing.md,
        opacity: identity.archived ? 0.6 : 1,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View
          style={{
            borderRadius: radii.pill,
            backgroundColor: withAlpha(statusTint, 0.12),
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.xs,
          }}
        >
          <Text style={{ color: statusTint, fontFamily: fonts.body, fontSize: fontSizes.xs }}>
            {identity.status}
          </Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
          {bucketName && (
            <View
              style={{
                borderRadius: radii.pill,
                backgroundColor: palette.border,
                paddingHorizontal: spacing.md,
                paddingVertical: spacing.xs,
              }}
            >
              <Text style={{ color: palette.textSecondary, fontFamily: fonts.body, fontSize: fontSizes.xs }}>
                {bucketName}
              </Text>
            </View>
          )}
          <CardOverflowMenu actions={overflowActions} />
        </View>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <IdentityCardAvatar photoUrl={identity.photo_url} />
        <Text
          style={{
            flex: 1,
            color: palette.textPrimary,
            fontFamily: fonts.serif,
            fontSize: fontSizes.lg,
          }}
        >
          {identity.core_shift || identity.title}
        </Text>
      </View>

      {progress.hasGoals ? (
        <View style={{ gap: spacing.xs }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: palette.textSecondary, fontFamily: fonts.body, fontSize: fontSizes.sm }}>
              Progreso
            </Text>
            <Text style={{ color: palette.textPrimary, fontFamily: fonts.mono, fontSize: fontSizes.sm }}>
              {progress.percent}%
            </Text>
          </View>
          <View
            style={{
              height: 4,
              borderRadius: radii.pill,
              backgroundColor: palette.border,
              overflow: 'hidden',
            }}
          >
            <View
              style={{
                height: 4,
                width: `${progress.percent}%`,
                borderRadius: radii.pill,
                backgroundColor: colors.accent.progress,
              }}
            />
          </View>
        </View>
      ) : (
        <Text style={{ color: palette.textTertiary, fontFamily: fonts.body, fontSize: fontSizes.sm }}>
          Sin metas vinculadas aún
        </Text>
      )}

      <IdentityCardStats stats={stats} />

      {onDelete && (
        <ConfirmDangerModal
          visible={confirmDeleteVisible}
          title="Eliminar identidad"
          message={`"${identity.title}" se eliminará permanentemente. Esta acción no se puede deshacer.`}
          confirmLabel="Eliminar"
          onCancel={() => setConfirmDeleteVisible(false)}
          onConfirm={() => {
            setConfirmDeleteVisible(false);
            onDelete();
          }}
        />
      )}
    </Pressable>
  );
}
