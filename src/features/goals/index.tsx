import { router, useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Alert, SectionList, Text, useColorScheme, View } from 'react-native';

import { toErrorMessage } from '@/lib/errors';
import { colors, fonts, fontSizes, spacing } from '@/theme/tokens';

import { GoalCard } from './components/GoalCard';
import { GoalsListHeader } from './components/GoalsListHeader';
import { useGoals } from './hooks';
import type { GoalWithMeta } from './types';

const ALL_BUCKETS = '';

export default function GoalsScreen() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const { items, buckets, loading, error, refresh, archive, reactivate, remove } = useGoals();
  const [showArchived, setShowArchived] = useState(false);
  const [bucketFilter, setBucketFilter] = useState(ALL_BUCKETS);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  const handleArchive = async (id: string) => {
    try {
      await archive(id);
    } catch (err) {
      Alert.alert('No se pudo archivar', toErrorMessage(err));
    }
  };

  const handleReactivate = async (id: string) => {
    try {
      await reactivate(id);
    } catch (err) {
      Alert.alert('No se pudo reactivar', toErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await remove(id);
    } catch (err) {
      Alert.alert('No se pudo eliminar', toErrorMessage(err));
    }
  };

  const visibleItems = items.filter((item) => item.goal.archived === showArchived);
  const filteredItems = bucketFilter
    ? visibleItems.filter((item) => item.goal.life_bucket_id === bucketFilter)
    : visibleItems;

  const sections = useMemo(() => {
    if (bucketFilter) {
      return filteredItems.length > 0
        ? [{ title: filteredItems[0].bucketName ?? 'Sin bucket', data: filteredItems }]
        : [];
    }
    const byBucket = new Map<string, GoalWithMeta[]>();
    filteredItems.forEach((item) => {
      const key = item.bucketName ?? 'Sin bucket';
      byBucket.set(key, [...(byBucket.get(key) ?? []), item]);
    });
    return Array.from(byBucket.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([title, data]) => ({ title, data }));
  }, [filteredItems, bucketFilter]);

  return (
    <SectionList
      style={{ flex: 1, backgroundColor: palette.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
      sections={sections}
      keyExtractor={(item) => item.goal.id}
      stickySectionHeadersEnabled={false}
      ListHeaderComponent={
        <GoalsListHeader
          loading={loading}
          error={error}
          isEmpty={!loading && !error && filteredItems.length === 0}
          buckets={buckets}
          bucketFilter={bucketFilter}
          onBucketFilterChange={setBucketFilter}
          showArchived={showArchived}
          onToggleArchived={() => setShowArchived((prev) => !prev)}
        />
      }
      renderSectionHeader={({ section }) => (
        <Text
          style={{
            color: palette.textSecondary,
            fontFamily: fonts.body,
            fontWeight: '500',
            fontSize: fontSizes.sm,
            marginBottom: spacing.xs,
          }}
        >
          {section.title}
        </Text>
      )}
      renderItem={({ item }) => (
        <View style={{ marginBottom: spacing.md }}>
          <GoalCard
            item={item}
            onEdit={() => router.push({ pathname: '/goal-form', params: { id: item.goal.id } })}
            onArchive={() => handleArchive(item.goal.id)}
            onReactivate={() => handleReactivate(item.goal.id)}
            onDelete={() => handleDelete(item.goal.id)}
          />
        </View>
      )}
    />
  );
}
