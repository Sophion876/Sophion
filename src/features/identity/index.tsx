import { Feather } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, Text, useColorScheme, View } from 'react-native';

import { toErrorMessage } from '@/lib/errors';
import { colors, fonts, fontSizes, radii, spacing } from '@/theme/tokens';

import { IdentityCard } from './components/IdentityCard';
import { useIdentities } from './hooks';

export default function IdentityScreen() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = colors[scheme];
  const { items, loading, error, refresh, archive, reactivate, remove } = useIdentities();
  const [showArchived, setShowArchived] = useState(false);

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

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  const activeItems = items.filter((item) => item.identity.status === 'Active' && !item.identity.archived);
  const visibleItems = items.filter((item) => item.identity.archived === showArchived);

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: palette.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
      data={visibleItems}
      keyExtractor={(item) => item.identity.id}
      ListHeaderComponent={
        <View style={{ gap: spacing.lg, marginBottom: spacing.lg }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text
              style={{
                color: palette.textPrimary,
                fontFamily: fonts.bodySemiBold,
                fontSize: fontSizes.xl,
              }}
            >
              Vision
            </Text>
            <Pressable
              onPress={() => router.push('/identity-form')}
              accessibilityLabel="Nueva identidad"
              style={{
                minWidth: 44,
                minHeight: 44,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: radii.pill,
                borderWidth: 1,
                borderColor: colors.accent.identity,
              }}
            >
              <Feather name="plus" size={20} color={colors.accent.identity} />
            </Pressable>
          </View>

          {loading && (
            <Text style={{ color: palette.textSecondary, fontFamily: fonts.body, fontSize: fontSizes.base }}>
              Cargando…
            </Text>
          )}

          {!loading && error && (
            <Text
              style={{ color: colors.accent.destructive, fontFamily: fonts.body, fontSize: fontSizes.base }}
            >
              No se pudieron cargar las identidades: {error.message}
            </Text>
          )}

          {!loading && !error && activeItems.length === 0 && (
            <Text style={{ color: palette.textSecondary, fontFamily: fonts.body, fontSize: fontSizes.sm }}>
              Sin identidades activas todavía.
            </Text>
          )}

          {!loading && !error && activeItems.length > 0 && (
            <View style={{ gap: spacing.sm }}>
              {activeItems.map(({ identity, bucketName }) => (
                <View key={identity.id} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ color: palette.textPrimary, fontFamily: fonts.body, fontSize: fontSizes.sm }}>
                    {identity.title}
                  </Text>
                  <Text style={{ color: palette.textSecondary, fontFamily: fonts.body, fontSize: fontSizes.sm }}>
                    {bucketName ?? '—'}
                  </Text>
                </View>
              ))}
            </View>
          )}

          <Pressable
            onPress={() => setShowArchived((prev) => !prev)}
            style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}
          >
            <Text style={{ color: palette.textTertiary, fontFamily: fonts.button, fontSize: fontSizes.xs }}>
              {showArchived ? 'Ver activas' : 'Ver archivadas'}
            </Text>
          </Pressable>

          {!loading && !error && showArchived && visibleItems.length === 0 && (
            <Text style={{ color: palette.textTertiary, fontFamily: fonts.body, fontSize: fontSizes.sm }}>
              No hay identidades archivadas.
            </Text>
          )}
        </View>
      }
      renderItem={({ item }) => (
        <IdentityCard
          item={item}
          onEdit={() => router.push({ pathname: '/identity-form', params: { id: item.identity.id } })}
          onArchive={() => handleArchive(item.identity.id)}
          onReactivate={() => handleReactivate(item.identity.id)}
          onDelete={() => handleDelete(item.identity.id)}
        />
      )}
      ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
    />
  );
}
