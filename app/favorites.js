import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { getFavorites } from '../src/storage';
import { MEDITATIONS } from '../src/data/meditations';
import { useTheme } from '../src/ThemeContext';
import { EmptyState, ScreenHeader } from '../src/components/ui';
import MeditationCard from '../src/components/MeditationCard';
import { SIZES } from '../src/theme';

// Favorites screen: reads the saved favorite ids from AsyncStorage.
export default function FavoritesScreen() {
  const { colors } = useTheme();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = useCallback(async () => {
    setLoading(true);
    try {
      const ids = await getFavorites();
      setFavorites(MEDITATIONS.filter((item) => ids.includes(item.id)));
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [loadFavorites]),
  );

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title="Favorites" />
      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MeditationCard item={item} isFavorite />}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            favorites.length > 0 ? (
              <Text style={[styles.count, { color: colors.textMuted }]}>
                {favorites.length} saved {favorites.length === 1 ? 'meditation' : 'meditations'}
              </Text>
            ) : null
          }
          ListEmptyComponent={
            <EmptyState
              icon="heart-outline"
              title="No favorites found"
              text="Tap the heart on any meditation to save it here."
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: SIZES.padding },
  count: { fontSize: SIZES.small, marginBottom: 12 },
});
