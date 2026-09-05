import { Modal, Pressable, Text, useColorScheme, View } from 'react-native';

import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';

interface ConfirmDangerModalProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  confirming?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Confirmación genérica para acciones irreversibles ("esto no se puede
 * deshacer") — no conoce ninguna feature, se reusa donde haga falta.
 */
export function ConfirmDangerModal({
  visible,
  title,
  message,
  confirmLabel = 'Eliminar',
  confirming = false,
  onConfirm,
  onCancel,
}: ConfirmDangerModalProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.5)',
          justifyContent: 'center',
          padding: spacing.xl,
        }}
      >
        <View
          style={{
            backgroundColor: palette.surface,
            borderColor: palette.border,
            borderWidth: 1,
            borderRadius: radii.card,
            padding: spacing.lg,
            gap: spacing.md,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 20 },
            shadowOpacity: 0.3,
            shadowRadius: 40,
            elevation: 12,
          }}
        >
          <Text style={{ color: palette.textPrimary, fontFamily: fonts.body, fontSize: fontSizes.lg }}>
            {title}
          </Text>
          <Text style={{ color: palette.textSecondary, fontFamily: fonts.body, fontSize: fontSizes.sm }}>
            {message}
          </Text>

          <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.sm }}>
            <Pressable
              onPress={onCancel}
              disabled={confirming}
              style={{
                flex: 1,
                minHeight: 44,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: radii.pill,
                borderWidth: 1,
                borderColor: palette.border,
              }}
            >
              <Text style={{ color: palette.textSecondary, fontFamily: fonts.button, fontSize: fontSizes.base }}>
                Cancelar
              </Text>
            </Pressable>
            <Pressable
              onPress={onConfirm}
              disabled={confirming}
              style={{
                flex: 1,
                minHeight: 44,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: radii.pill,
                backgroundColor: colors.accent.destructive,
                opacity: confirming ? 0.6 : 1,
              }}
            >
              <Text style={{ color: palette.background, fontFamily: fonts.button, fontSize: fontSizes.base }}>
                {confirming ? 'Eliminando…' : confirmLabel}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
