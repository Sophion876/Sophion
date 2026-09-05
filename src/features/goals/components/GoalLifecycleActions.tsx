import { useState } from 'react';
import { Alert, Pressable, Text, useColorScheme, View } from 'react-native';

import { ConfirmDangerModal } from '@/components/ConfirmDangerModal';
import { colors, fonts, fontSizes, spacing } from '@/theme/tokens';
import type { Goal } from '@/types';

interface GoalLifecycleActionsProps {
  goal: Goal;
  status: string;
  onArchive?: () => void;
  onReactivate?: () => void;
  onDelete?: () => void;
}

/**
 * Archivar/reactivar (reversible) y eliminar (permanente) — mismo patrón
 * que IdentityLifecycleActions, separado para mantener GoalForm dentro del
 * límite de ~150 líneas.
 */
export function GoalLifecycleActions({
  goal,
  status,
  onArchive,
  onReactivate,
  onDelete,
}: GoalLifecycleActionsProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const [confirmDeleteVisible, setConfirmDeleteVisible] = useState(false);

  const confirmArchive = () =>
    Alert.alert(
      'Archivar meta',
      `"${goal.title}" se ocultará de Goals. No se borra, y no cambia su status (${status}). Puedes reactivarla cuando quieras.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Archivar', style: 'destructive', onPress: onArchive },
      ]
    );

  return (
    <View style={{ flexDirection: 'row', gap: spacing.lg }}>
      {goal.archived
        ? onReactivate && (
            <Pressable onPress={onReactivate} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text style={{ color: colors.accent.progress, fontFamily: fonts.button, fontSize: fontSizes.sm }}>
                Reactivar meta
              </Text>
            </Pressable>
          )
        : onArchive && (
            <Pressable onPress={confirmArchive} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text
                style={{ color: palette.textTertiary, fontFamily: fonts.button, fontSize: fontSizes.sm }}
              >
                Archivar esta meta
              </Text>
            </Pressable>
          )}

      {onDelete && (
        <Pressable
          onPress={() => setConfirmDeleteVisible(true)}
          style={{ minHeight: 44, justifyContent: 'center' }}
        >
          <Text
            style={{ color: colors.accent.destructive, fontFamily: fonts.button, fontSize: fontSizes.sm }}
          >
            Eliminar meta
          </Text>
        </Pressable>
      )}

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
    </View>
  );
}
