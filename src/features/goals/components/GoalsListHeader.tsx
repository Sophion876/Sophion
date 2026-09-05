import { router } from 'expo-router';
import { Pressable, Text, useColorScheme, View } from 'react-native';

import { ChipSelect } from '@/components/ChipSelect';
import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';
import type { LifeBucket } from '@/types';

import { GoalGlow } from './GoalGlow';

const ALL_BUCKETS = '';

interface GoalsListHeaderProps {
  loading: boolean;
  error: Error | null;
  isEmpty: boolean;
  buckets: LifeBucket[];
  bucketFilter: string;
  onBucketFilterChange: (bucketId: string) => void;
  showArchived: boolean;
  onToggleArchived: () => void;
}

/** Título, filtro por bucket y toggle de archivadas — separado para mantener index.tsx dentro del límite de ~150 líneas. */
export function GoalsListHeader({
  loading,
  error,
  isEmpty,
  buckets,
  bucketFilter,
  onBucketFilterChange,
  showArchived,
  onToggleArchived,
}: GoalsListHeaderProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const goalsAccent = colors.accent.goals[scheme];

  return (
    <View style={{ gap: spacing.lg, marginBottom: spacing.lg }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text
          style={{ color: palette.textPrimary, fontFamily: fonts.body, fontWeight: '500', fontSize: fontSizes.xl }}
        >
          Goals
        </Text>
        <GoalGlow color={goalsAccent} borderRadius={radii.pill}>
          <Pressable
            onPress={() => router.push('/goal-form')}
            style={{
              minHeight: 44,
              paddingHorizontal: spacing.md,
              justifyContent: 'center',
              borderRadius: radii.pill,
              borderWidth: 1,
              borderColor: goalsAccent,
            }}
          >
            <Text style={{ color: goalsAccent, fontFamily: fonts.button, fontSize: fontSizes.sm }}>
              + Nueva meta
            </Text>
          </Pressable>
        </GoalGlow>
      </View>

      {buckets.length > 0 && (
        <ChipSelect
          options={[{ value: ALL_BUCKETS, label: 'Todos' }, ...buckets.map((b) => ({ value: b.id, label: b.name }))]}
          selected={bucketFilter}
          onSelect={onBucketFilterChange}
          accentColor={goalsAccent}
        />
      )}

      {loading && <Text style={{ color: palette.textSecondary, fontSize: fontSizes.base }}>Cargando…</Text>}

      {!loading && error && (
        <Text style={{ color: colors.accent.destructive, fontSize: fontSizes.base }}>
          No se pudieron cargar las metas: {error.message}
        </Text>
      )}

      {!loading && !error && isEmpty && (
        <Text style={{ color: palette.textTertiary, fontSize: fontSizes.sm }}>
          {showArchived ? 'No hay metas archivadas.' : 'Sin metas todavía.'}
        </Text>
      )}

      <Pressable
        onPress={onToggleArchived}
        style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}
      >
        <Text style={{ color: palette.textTertiary, fontFamily: fonts.button, fontSize: fontSizes.xs }}>
          {showArchived ? 'Ver activas' : 'Ver archivadas'}
        </Text>
      </Pressable>
    </View>
  );
}
