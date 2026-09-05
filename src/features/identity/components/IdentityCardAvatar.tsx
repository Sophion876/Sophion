import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useColorScheme, View } from 'react-native';

import { colors, radii } from '@/theme/tokens';

const SIZE = 40;

interface IdentityCardAvatarProps {
  photoUrl: string | null;
}

/** Miniatura circular en la card — estado vacío consistente si no hay foto, nunca un ícono roto. */
export function IdentityCardAvatar({ photoUrl }: IdentityCardAvatarProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];

  return (
    <View
      style={{
        width: SIZE,
        height: SIZE,
        borderRadius: radii.pill,
        backgroundColor: palette.surface,
        borderWidth: 1,
        borderColor: palette.border,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {photoUrl ? (
        <Image source={{ uri: photoUrl }} style={{ width: SIZE, height: SIZE }} contentFit="cover" />
      ) : (
        <Feather name="user" size={18} color={palette.textTertiary} />
      )}
    </View>
  );
}
