import { useState } from 'react';
import { Alert, Pressable, Text, useColorScheme, View } from 'react-native';

import { CardOverflowMenu, type OverflowAction } from '@/components/CardOverflowMenu';
import { ConfirmDangerModal } from '@/components/ConfirmDangerModal';
import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';

import type { GoalWithMeta } from '../types';
import { GoalCardMeta } from './GoalCardMeta';
import { GoalStatusBadge } from './GoalStatusBadge';

interface GoalCardProps {
  item: GoalWithMeta;
  onEdit: () => void;
  onArchive?: () => void;
  onReactivate?: () => void;
  onDelete?: () => void;
}

export function GoalCard({ item, onEdit, onArchive, onReactivate, onDelete }: GoalCardProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const { goal, bucketName, identityTitle } = item;
  const [confirmDeleteVisible, setConfirmDeleteVisible] = useState(false);

  const confirmArchive = () =>
    Alert.alert(
      'Archivar meta',
      `"${goal.title}" se ocultará de Goals. No se borra, y no cambia su status (${goal.status}). Puedes reactivarla cuando quieras.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Archivar', style: 'destructive', onPress: onArchive },
      ]
    );

  const overflowActions: OverflowAction[] = [];
  if (goal.archived) {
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
        opacity: goal.archived ? 0.6 : 1,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <GoalStatusBadge status={goal.status} />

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
              <Text style={{ color: palette.textSecondary, fontSize: fontSizes.xs }}>{bucketName}</Text>
            </View>
          )}
          <CardOverflowMenu actions={overflowActions} />
        </View>
      </View>

      <Text style={{ color: palette.textPrimary, fontFamily: fonts.body, fontSize: fontSizes.lg }}>
        {goal.title}
      </Text>

      <GoalCardMeta goal={goal} identityTitle={identityTitle} />

      <Text style={{ color: palette.textTertiary, fontSize: fontSizes.sm }}>
        Sin tareas aún — el progreso se calculará cuando existan tareas vinculadas.
      </Text>

      {onDelete && (
        <ConfirmDangerModal
          visible={confirmDeleteVisible}
          title="Eliminar meta"
          message={`"${goal.title}" se eliminará permanentemente. Esta acción no se puede deshacer.`}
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
