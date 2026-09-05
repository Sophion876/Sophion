import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, useColorScheme, View } from 'react-native';

import { listLifeBuckets } from '@/lib/queries/lifeBuckets';
import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';
import type { Identity, IdentityStatus, LifeBucket } from '@/types';

import { IdentityBasicFields } from './IdentityBasicFields';
import { IdentityLifecycleActions } from './IdentityLifecycleActions';
import { IdentityPhotoPicker } from './IdentityPhotoPicker';
import { IdentityTraitFields } from './IdentityTraitFields';

/**
 * Intencionalmente en inglés y sin traducir, aunque el resto del formulario
 * esté en español — decisión de tono tomada para este momento reflexivo.
 */
const CREATE_INTRO_COPY = 'Do not seek to gather the fruit; become the soil that brings it to life.';

export interface IdentityFormValues {
  title: string;
  bucket_id: string;
  status: IdentityStatus;
  core_shift: string;
  traits: string;
  skills: string;
  beliefs: string;
  habits: string;
  limiting_beliefs: string;
  bad_habits: string;
}

const EMPTY_VALUES: IdentityFormValues = {
  title: '',
  bucket_id: '',
  status: 'Later',
  core_shift: '',
  traits: '',
  skills: '',
  beliefs: '',
  habits: '',
  limiting_beliefs: '',
  bad_habits: '',
};

function fromIdentity(identity: Identity): IdentityFormValues {
  return {
    title: identity.title,
    bucket_id: identity.bucket_id ?? '',
    status: identity.status,
    core_shift: identity.core_shift ?? '',
    traits: identity.traits ?? '',
    skills: identity.skills ?? '',
    beliefs: identity.beliefs ?? '',
    habits: identity.habits ?? '',
    limiting_beliefs: identity.limiting_beliefs ?? '',
    bad_habits: identity.bad_habits ?? '',
  };
}

interface IdentityFormProps {
  initial?: Identity;
  submitting: boolean;
  /** pendingPhotoUri: solo en creación — foto elegida antes de que exista el id. */
  onSubmit: (values: IdentityFormValues, pendingPhotoUri?: string) => void;
  onCancel: () => void;
  /** Independiente del status de progreso — solo oculta la identidad. */
  onArchive?: () => void;
  onReactivate?: () => void;
  /** Eliminación permanente — se pide confirmación explícita antes de llamarla. */
  onDelete?: () => void;
}

export function IdentityForm({
  initial,
  submitting,
  onSubmit,
  onCancel,
  onArchive,
  onReactivate,
  onDelete,
}: IdentityFormProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];

  const [values, setValues] = useState<IdentityFormValues>(
    initial ? fromIdentity(initial) : EMPTY_VALUES
  );
  const [buckets, setBuckets] = useState<LifeBucket[]>([]);
  const [pendingPhotoUri, setPendingPhotoUri] = useState<string | undefined>(undefined);

  useEffect(() => {
    listLifeBuckets().then(setBuckets).catch(() => setBuckets([]));
  }, []);

  const set = <K extends keyof IdentityFormValues>(key: K, value: IdentityFormValues[K]) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const canSubmit = values.title.trim().length > 0 && values.bucket_id.length > 0 && !submitting;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: palette.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      {!initial && (
        <Text
          style={{
            color: palette.textSecondary,
            fontFamily: fonts.serif,
            fontSize: fontSizes.lg,
          }}
        >
          {CREATE_INTRO_COPY}
        </Text>
      )}

      <IdentityPhotoPicker
        identityId={initial?.id}
        photoUrl={initial?.photo_url ?? null}
        onPendingPhotoChange={setPendingPhotoUri}
      />

      <IdentityBasicFields values={values} set={set} buckets={buckets} />

      {initial && (onArchive || onReactivate || onDelete) && (
        <IdentityLifecycleActions
          identity={initial}
          status={values.status}
          onArchive={onArchive}
          onReactivate={onReactivate}
          onDelete={onDelete}
        />
      )}

      <IdentityTraitFields values={values} set={set} />

      <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.md }}>
        <Pressable
          onPress={onCancel}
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
          disabled={!canSubmit}
          onPress={() => onSubmit(values, pendingPhotoUri)}
          style={{
            flex: 1,
            minHeight: 44,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: radii.pill,
            backgroundColor: canSubmit ? colors.accent.identity : palette.border,
          }}
        >
          <Text style={{ color: palette.background, fontFamily: fonts.button, fontSize: fontSizes.base }}>
            {submitting ? 'Guardando…' : 'Guardar'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
