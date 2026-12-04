import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fetchQuotes } from '../src/api';
import { useTheme } from '../src/ThemeContext';
import { EmptyState, PrimaryButton, ScreenHeader } from '../src/components/ui';
import { FONT, SHADOW, SIZES } from '../src/theme';

const PAGE_SIZE = 10;

// External API integration screen: loads quotes from the DummyJSON Quotes API
// with loading, error and "load more" states.
export default function InspirationScreen() {
  const { colors } = useTheme();
  const [quotes, setQuotes] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const loadQuotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchQuotes({ limit: PAGE_SIZE, skip: 0 });
      setQuotes(data.quotes);
      setTotal(data.total);
    } catch (err) {
      setError('Could not load quotes. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMore = async () => {
    if (loadingMore || quotes.length >= total) return;
    setLoadingMore(true);
    try {
      const data = await fetchQuotes({ limit: PAGE_SIZE, skip: quotes.length });
      setQuotes((current) => [...current, ...data.quotes]);
    } catch (err) {
      setError('Could not load more quotes.');
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    loadQuotes();
  }, [loadQuotes]);

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title="Daily Inspiration" />
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.textMuted }]}>Loading quotes from the API…</Text>
        </View>
      ) : error && quotes.length === 0 ? (
        <View style={{ padding: SIZES.padding }}>
          <EmptyState icon="cloud-offline-outline" title="Something went wrong" text={error} />
          <PrimaryButton title="Try again" icon="refresh" onPress={loadQuotes} />
        </View>
      ) : (
        <FlatList
          data={quotes}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <Text style={[styles.source, { color: colors.textMuted }]}>
              Showing {quotes.length} of {total} quotes · source: dummyjson.com/quotes
            </Text>
          }
          renderItem={({ item }) => (
            <View style={[styles.card, SHADOW, { backgroundColor: colors.card }]}>
              <Ionicons name="chatbox-ellipses-outline" size={20} color={colors.accent} />
              <Text style={[styles.quote, { color: colors.text }]}>{item.text}</Text>
              <Text style={[styles.author, { color: colors.primary }]}>— {item.author}</Text>
            </View>
          )}
          ListFooterComponent={
            quotes.length < total ? (
              <PrimaryButton
                title="Load more"
                variant="secondary"
                loading={loadingMore}
                onPress={loadMore}
                style={{ marginTop: 4 }}
              />
            ) : null
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { marginTop: 12, fontSize: SIZES.small },
  content: { padding: SIZES.padding, paddingBottom: 40 },
  source: { fontSize: SIZES.small, marginBottom: 12 },
  card: { borderRadius: SIZES.radius, padding: 16, marginBottom: 12 },
  quote: { fontSize: SIZES.medium, lineHeight: 22, marginTop: 8 },
  author: { fontSize: SIZES.small, fontWeight: FONT.bold, marginTop: 10 },
});
