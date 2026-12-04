import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../ThemeContext';
import { FONT, SHADOW, SIZES } from '../theme';

export default function MeditationCard({ item, isFavorite }) {
  const router = useRouter();
  const { colors } = useTheme();
  const open = () => router.push(`/meditation/${item.id}`);

  return (
    <TouchableOpacity onPress={open} style={[styles.card, SHADOW, { backgroundColor: colors.card }]}>
      <View style={[styles.thumb, { backgroundColor: item.color }]}>
        <Ionicons name={item.icon} size={28} color="#FFFFFF" />
      </View>
      <View style={styles.info}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={[styles.meta, { color: colors.textMuted }]}>
          {item.category} · {item.duration} min · {item.level}
        </Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={13} color="#F2B84B" />
          <Text style={[styles.rating, { color: colors.textMuted }]}>{item.rating}</Text>
          {isFavorite && <Ionicons name="heart" size={13} color={colors.danger} style={{ marginLeft: 8 }} />}
        </View>
      </View>
      <View
        accessibilityLabel={`Open ${item.title} details`}
        style={[styles.navIcon, { backgroundColor: colors.primary }]}
      >
        <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
      </View>
    </TouchableOpacity>
  );
}

export function FeaturedCard({ item }) {
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() => router.push(`/meditation/${item.id}`)}
      style={[styles.featured, { backgroundColor: item.color }]}
    >
      <Ionicons name={item.icon} size={30} color="#FFFFFF" />
      <Text style={styles.featuredTitle} numberOfLines={2}>
        {item.title}
      </Text>
      <View style={styles.featuredFooter}>
        <Text style={styles.featuredMeta}>{item.duration} min</Text>
        <Ionicons name="play-circle" size={26} color="#FFFFFF" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: SIZES.radius,
    padding: 12,
    marginBottom: 12,
    gap: 12,
  },
  thumb: { width: 58, height: 58, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1 },
  title: { fontSize: SIZES.medium, fontWeight: FONT.bold },
  meta: { fontSize: SIZES.small, marginTop: 3 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 5 },
  rating: { fontSize: SIZES.xSmall, fontWeight: FONT.bold },
  navIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  featured: { width: 150, height: 160, borderRadius: 20, padding: 16, marginRight: 12, justifyContent: 'space-between' },
  featuredTitle: { color: '#FFFFFF', fontSize: SIZES.medium, fontWeight: FONT.heavy },
  featuredFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  featuredMeta: { color: '#FFFFFF', fontSize: SIZES.small, fontWeight: FONT.bold, opacity: 0.9 },
});
