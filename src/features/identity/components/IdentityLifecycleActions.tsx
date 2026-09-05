import { useState } from 'react';
import { Alert, Pressable, Text, useColorScheme, View } from 'react-native';

import { ConfirmDangerModal } from '@/components/ConfirmDangerModal';
import { colors, fonts, fontSizes, spacing } from '@/theme/tokens';
import type { Identity } from '@/types';

interface IdentityLifecycleActionsProps {
  identity: Identity;
  status: string;
  onArchive?: () => void;
  onReactivate?: () => void;
  onDelete?: () => void;
}

/**
 * Archivar/reactivar (reversible) y eliminar (permanente) — separado del
 * resto del formulario para mantenerlo dentro del límite de ~150 líneas.
 */
export function IdentityLifecycleActions({
  identity,
  status,
  onArchive,
  onReactivate,
  onDelete,
}: IdentityLifecycleActionsProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const [confirmDeleteVisible, setConfirmDeleteVisible] = useState(false);

  const confirmArchive = () =>
    Alert.alert(
      'Archivar identidad',
      `"${identity.title}" se ocultará de Vision. No se borra, y no cambia su estado (${status}). Puedes reactivarla cuando quieras.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Archivar', style: 'destructive', onPress: onArchive },
      ]
    );

  return (
    <View style={{ flexDirection: 'row', gap: spacing.lg }}>
      {identity.archived
        ? onReactivate && (
            <Pressable onPress={onReactivate} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text style={{ color: colors.accent.progress, fontFamily: fonts.button, fontSize: fontSizes.sm }}>
                Reactivar identidad
              </Text>
            </Pressable>
          )
        : onArchive && (
            <Pressable onPress={confirmArchive} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text style={{ color: palette.textTertiary, fontFamily: fonts.button, fontSize: fontSizes.sm }}>
                Archivar esta identidad
              </Text>
            </Pressable>
          )}

      {onDelete && (
        <Pressable
          onPress={() => setConfirmDeleteVisible(true)}
          style={{ minHeight: 44, justifyContent: 'center' }}
        >
          <Text style={{ color: colors.accent.destructive, fontFamily: fonts.button, fontSize: fontSizes.sm }}>
            Eliminar identidad
          </Text>
        </Pressable>
      )}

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
    </View>
  );
}
