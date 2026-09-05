import { Text, useColorScheme, View } from 'react-native';

import { useProfile } from '@/hooks/useProfile';
import { colors, fontSizes, spacing } from '@/theme/tokens';

export default function DashboardScreen() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const { profile, loading, error } = useProfile();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: palette.background,
        padding: spacing.lg,
        justifyContent: 'center',
      }}
    >
      <Text style={{ color: palette.textPrimary, fontSize: fontSizes.xl, marginBottom: spacing.md }}>
        Sophion
      </Text>
      {loading && (
        <Text style={{ color: palette.textSecondary, fontSize: fontSizes.base }}>
          Cargando perfil…
        </Text>
      )}
      {!loading && error && (
        <Text style={{ color: colors.accent.destructive, fontSize: fontSizes.base }}>
          No se pudo cargar el perfil: {error.message}
        </Text>
      )}
      {!loading && !error && !profile && (
        <Text style={{ color: palette.textSecondary, fontSize: fontSizes.base }}>
          Sin sesión activa — inicia sesión para ver tu perfil.
        </Text>
      )}
      {!loading && profile && (
        <Text style={{ color: palette.textSecondary, fontSize: fontSizes.base }}>
          Hola, {profile.name ?? 'Commander'}
        </Text>
      )}
    </View>
  );
}
