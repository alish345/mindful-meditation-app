import { useCallback, useMemo, useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { getCurrentUser } from '../src/auth';
import { getCompletedSessions, getFavorites } from '../src/storage';
import { CATEGORIES, MEDITATIONS } from '../src/data/meditations';
import { useTheme } from '../src/ThemeContext';
import { IconButton } from '../src/components/ui';
import DailyQuote from '../src/components/DailyQuote';
import MeditationCard, { FeaturedCard } from '../src/components/MeditationCard';
import { FONT, SIZES } from '../src/theme';

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [category, setCategory] = useState('All');

  // Reload user, favorites and progress every time Home comes into focus.
  useFocusEffect(
    useCallback(() => {
      let active = true;
      Promise.all([getCurrentUser(), getFavorites(), getCompletedSessions()])
        .then(([userDetails, favoriteIds, completed]) => {
          if (!active) return;
          setUser(userDetails);
          setFavorites(favoriteIds);
          setSessions(completed);
        })
        .catch((error) => console.error('Error loading home data:', error));
      return () => {
        active = false;
      };
    }, []),
  );

  const filtered = useMemo(
    () => (category === 'All' ? MEDITATIONS : MEDITATIONS.filter((item) => item.category === category)),
    [category],
  );
  const recommended = MEDITATIONS.filter((item) => item.rating >= 4.8);
  const minutes = sessions.reduce((sum, item) => sum + item.minutes, 0);

  const header = (
    <View>
      <Text style={[styles.hello, { color: colors.textMuted }]}>{greeting()},</Text>
      <Text style={[styles.name, { color: colors.text }]}>{user ? user.username : 'friend'}</Text>
      <Text style={[styles.welcome, { color: colors.textMuted }]}>
        Welcome back! Take a few minutes for yourself today.
      </Text>

      <View style={styles.stats}>
        <View style={[styles.stat, { backgroundColor: colors.primaryLight }]}>
          <Text style={[styles.statValue, { color: colors.primary }]}>{sessions.length}</Text>
          <Text style={[styles.statLabel, { color: colors.textMuted }]}>Sessions</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: colors.primaryLight }]}>
          <Text style={[styles.statValue, { color: colors.primary }]}>{minutes}</Text>
          <Text style={[styles.statLabel, { color: colors.textMuted }]}>Minutes</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: colors.primaryLight }]}>
          <Text style={[styles.statValue, { color: colors.primary }]}>{favorites.length}</Text>
          <Text style={[styles.statLabel, { color: colors.textMuted }]}>Favorites</Text>
        </View>
      </View>

      <DailyQuote onPressMore={() => router.push('/inspiration')} />

      <Text style={[styles.section, { color: colors.text }]}>Recommended for you</Text>
      <FlatList
        horizontal
        data={recommended}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <FeaturedCard item={item} />}
        showsHorizontalScrollIndicator={false}
        style={styles.horizontal}
      />

      <Text style={[styles.section, { color: colors.text }]}>All meditations</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
        {CATEGORIES.map((item) => {
          const selected = item === category;
          return (
            <TouchableOpacity
              key={item}
              onPress={() => setCategory(item)}
              style={[
                styles.chip,
                { backgroundColor: selected ? colors.primary : colors.card, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.chipText, { color: selected ? colors.white : colors.textMuted }]}>{item}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.appBar, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={styles.brand}>
          <Image source={require('../assets/logo.png')} style={styles.logo} accessibilityLabel="Mindful logo" />
          <Text style={[styles.brandText, { color: colors.text }]}>Mindful</Text>
        </View>
        <View style={styles.actions}>
          <IconButton icon="heart-outline" label="Favorites" onPress={() => router.push('/favorites')} />
          <IconButton icon="settings-outline" label="Settings menu" onPress={() => router.push('/settings')} />
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MeditationCard item={item} isFavorite={favorites.includes(item.id)} />}
        ListHeaderComponent={header}
        contentContainerStyle={styles.content}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: { width: 38, height: 38 },
  brandText: { fontSize: SIZES.xLarge, fontWeight: FONT.heavy },
  actions: { flexDirection: 'row', gap: 8 },
  content: { padding: SIZES.padding, paddingBottom: 40 },
  hello: { fontSize: SIZES.medium },
  name: { fontSize: SIZES.xxLarge, fontWeight: FONT.heavy, marginTop: 2 },
  welcome: { fontSize: SIZES.small, marginTop: 4, marginBottom: 18 },
  stats: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  stat: { flex: 1, borderRadius: 16, paddingVertical: 12, alignItems: 'center' },
  statValue: { fontSize: SIZES.xLarge, fontWeight: FONT.heavy },
  statLabel: { fontSize: SIZES.xSmall, fontWeight: FONT.bold, marginTop: 2 },
  section: { fontSize: SIZES.large, fontWeight: FONT.heavy, marginBottom: 12 },
  horizontal: { marginBottom: 22, overflow: 'visible' },
  chips: { marginBottom: 14 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1, marginRight: 8 },
  chipText: { fontSize: SIZES.small, fontWeight: FONT.bold },
});
