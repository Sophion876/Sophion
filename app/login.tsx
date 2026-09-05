import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  useColorScheme,
  View,
} from 'react-native';

import { supabase } from '@/lib/supabase';
import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';

export default function LoginScreen() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = email.trim().length > 0 && password.length > 0 && !submitting;

  const handleSubmit = async () => {
    setSubmitting(true);
    setError(null);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setError(signInError.message);
      setSubmitting(false);
    }
    // Si funciona, onAuthStateChange actualiza la sesión y el Stack raíz
    // redirige solo — no hace falta navegar a mano aquí.
  };

  const inputStyle = {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radii.input,
    padding: spacing.md,
    color: palette.textPrimary,
    fontSize: fontSizes.base,
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: palette.background,
        padding: spacing.lg,
        justifyContent: 'center',
        gap: spacing.lg,
      }}
    >
      <Text style={{ color: palette.textPrimary, fontSize: fontSizes.xl, marginBottom: spacing.sm }}>
        Sophion
      </Text>

      <View style={{ gap: spacing.xs }}>
        <Text style={{ color: palette.textSecondary, fontSize: fontSizes.xs }}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          placeholder="tu@email.com"
          placeholderTextColor={palette.textTertiary}
          style={inputStyle}
        />
      </View>

      <View style={{ gap: spacing.xs }}>
        <Text style={{ color: palette.textSecondary, fontSize: fontSizes.xs }}>Contraseña</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          placeholder="••••••••"
          placeholderTextColor={palette.textTertiary}
          style={inputStyle}
        />
      </View>

      {error && (
        <Text style={{ color: colors.accent.destructive, fontSize: fontSizes.sm }}>{error}</Text>
      )}

      <Pressable
        disabled={!canSubmit}
        onPress={handleSubmit}
        style={{
          minHeight: 44,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: radii.pill,
          backgroundColor: canSubmit ? colors.accent.focus : palette.border,
        }}
      >
        {submitting ? (
          <ActivityIndicator color={palette.background} />
        ) : (
          <Text style={{ color: palette.background, fontFamily: fonts.button, fontSize: fontSizes.base }}>
            Entrar
          </Text>
        )}
      </Pressable>
    </View>
  );
}
