import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, useColorScheme, View } from 'react-native';

import { toErrorMessage } from '@/lib/errors';
import { updateIdentity } from '@/lib/queries/identities';
import { uploadIdentityPhoto } from '@/lib/queries/identityPhoto';
import { colors, radii } from '@/theme/tokens';

const SIZE = 88;

interface IdentityPhotoPickerProps {
  /** Sin id todavía (identidad en creación) — no hay path de storage hasta que exista. */
  identityId?: string;
  photoUrl: string | null;
  /** Solo relevante en creación: la foto elegida se sube después de crear el registro. */
  onPendingPhotoChange?: (uri: string | undefined) => void;
}

/**
 * Selector de foto circular — al elegir una, se ve al instante (optimista).
 * Si ya existe la identidad, sube en segundo plano y persiste photo_url; si
 * falla, revierte a la foto anterior y avisa. Si la identidad se está
 * creando, solo guarda el uri local para que el modal lo suba tras crear.
 */
export function IdentityPhotoPicker({ identityId, photoUrl, onPendingPhotoChange }: IdentityPhotoPickerProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const [displayUri, setDisplayUri] = useState<string | null>(photoUrl);
  const [uploading, setUploading] = useState(false);

  const pickAndHandle = async (source: 'camera' | 'library') => {
    const permission =
      source === 'camera'
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permission.status !== 'granted') {
      Alert.alert('Permiso necesario', 'Sophion necesita ese permiso para elegir la foto.');
      return;
    }

    const pickerOptions: ImagePicker.ImagePickerOptions = {
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    };
    const result =
      source === 'camera'
        ? await ImagePicker.launchCameraAsync(pickerOptions)
        : await ImagePicker.launchImageLibraryAsync(pickerOptions);

    if (result.canceled || !result.assets[0]) return;

    const localUri = result.assets[0].uri;
    const previousUri = displayUri;
    setDisplayUri(localUri);

    if (!identityId) {
      onPendingPhotoChange?.(localUri);
      return;
    }

    setUploading(true);
    try {
      const uploadedUrl = await uploadIdentityPhoto(identityId, localUri);
      await updateIdentity(identityId, { photo_url: uploadedUrl });
      setDisplayUri(uploadedUrl);
    } catch (err) {
      setDisplayUri(previousUri);
      Alert.alert('No se pudo subir la foto', toErrorMessage(err));
    } finally {
      setUploading(false);
    }
  };

  const handlePress = () => {
    Alert.alert('Foto de identidad', undefined, [
      { text: 'Tomar foto', onPress: () => pickAndHandle('camera') },
      { text: 'Elegir de galería', onPress: () => pickAndHandle('library') },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={uploading}
      style={{
        width: SIZE,
        height: SIZE,
        borderRadius: radii.pill,
        alignSelf: 'center',
        backgroundColor: palette.surface,
        borderWidth: 1,
        borderColor: palette.border,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        opacity: uploading ? 0.6 : 1,
      }}
    >
      {displayUri ? (
        <Image source={{ uri: displayUri }} style={{ width: SIZE, height: SIZE }} contentFit="cover" />
      ) : (
        <Feather name="user" size={28} color={palette.textTertiary} />
      )}
      {uploading && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.3)',
          }}
        >
          <ActivityIndicator color="#FFFFFF" />
        </View>
      )}
    </Pressable>
  );
}
