import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Text, useColorScheme, View } from 'react-native';

import { IdentityForm, IdentityFormValues } from '@/features/identity/components/IdentityForm';
import { toError, toErrorMessage } from '@/lib/errors';
import {
  archiveIdentity,
  createIdentity,
  deleteIdentity,
  getIdentity,
  reactivateIdentity,
  updateIdentity,
} from '@/lib/queries/identities';
import { uploadIdentityPhoto } from '@/lib/queries/identityPhoto';
import { colors, fontSizes, spacing } from '@/theme/tokens';
import type { Identity } from '@/types';

export default function IdentityFormModal() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const { id } = useLocalSearchParams<{ id?: string }>();

  const [initial, setInitial] = useState<Identity | undefined>(undefined);
  const [loading, setLoading] = useState(Boolean(id));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) return;
    getIdentity(id)
      .then((identity) => setInitial(identity ?? undefined))
      .catch((err) => setError(toError(err)))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (values: IdentityFormValues, pendingPhotoUri?: string) => {
    setSubmitting(true);
    setError(null);
    try {
      if (id) {
        await updateIdentity(id, values);
      } else {
        const created = await createIdentity(values);
        if (pendingPhotoUri) {
          try {
            const photoUrl = await uploadIdentityPhoto(created.id, pendingPhotoUri);
            await updateIdentity(created.id, { photo_url: photoUrl });
          } catch (photoErr) {
            Alert.alert(
              'Identidad guardada',
              `La identidad se creó, pero la foto no se pudo subir: ${toErrorMessage(photoErr)}. Puedes intentarlo de nuevo editándola.`
            );
          }
        }
      }
      router.back();
    } catch (err) {
      setError(toError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleArchive = async () => {
    if (!id) return;
    setSubmitting(true);
    setError(null);
    try {
      await archiveIdentity(id);
      router.back();
    } catch (err) {
      setError(toError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleReactivate = async () => {
    if (!id) return;
    setSubmitting(true);
    setError(null);
    try {
      await reactivateIdentity(id);
      router.back();
    } catch (err) {
      setError(toError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    setSubmitting(true);
    setError(null);
    try {
      await deleteIdentity(id);
      router.back();
    } catch (err) {
      setError(toError(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: palette.background, padding: spacing.lg, justifyContent: 'center' }}>
        <Text style={{ color: palette.textSecondary, fontSize: fontSizes.base }}>Cargando…</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      {error && (
        <Text
          style={{
            color: colors.accent.destructive,
            fontSize: fontSizes.sm,
            padding: spacing.lg,
            paddingBottom: 0,
          }}
        >
          {error.message}
        </Text>
      )}
      <IdentityForm
        initial={initial}
        submitting={submitting}
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
        onArchive={id ? handleArchive : undefined}
        onReactivate={id ? handleReactivate : undefined}
        onDelete={id ? handleDelete : undefined}
      />
    </View>
  );
}
