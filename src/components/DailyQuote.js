import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fetchQuote } from '../api';
import { useTheme } from '../ThemeContext';
import { FONT, SIZES } from '../theme';

// Shows a quote from the external Quotes API on the Home screen.
export default function DailyQuote({ onPressMore }) {
  const { colors } = useTheme();
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadQuote = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setQuote(await fetchQuote());
    } catch (err) {
      console.error('Error fetching quote:', err.message);
      setError('Could not load a quote. Check your internet connection.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQuote();
  }, [loadQuote]);

  return (
    <View style={[styles.card, { backgroundColor: colors.accentLight }]}>
      <View style={styles.top}>
        <Text style={[styles.label, { color: colors.accent }]}>QUOTE OF THE DAY</Text>
        <TouchableOpacity accessibilityLabel="New quote" onPress={loadQuote}>
          <Ionicons name="refresh" size={18} color={colors.accent} />
        </TouchableOpacity>
      </View>
      {loading ? (
        <ActivityIndicator color={colors.accent} style={{ marginVertical: 14 }} />
      ) : error ? (
        <Text style={[styles.error, { color: colors.danger }]}>{error}</Text>
      ) : (
        <>
          <Text style={[styles.quote, { color: colors.text }]}>“{quote.text}”</Text>
          <Text style={[styles.author, { color: colors.textMuted }]}>— {quote.author}</Text>
        </>
      )}
      {onPressMore && (
        <TouchableOpacity onPress={onPressMore} style={styles.more}>
          <Text style={[styles.moreText, { color: colors.accent }]}>More inspiration</Text>
          <Ionicons name="chevron-forward" size={15} color={colors.accent} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 20, padding: 16, marginBottom: 22 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  label: { fontSize: SIZES.xSmall, fontWeight: FONT.heavy, letterSpacing: 1 },
  quote: { fontSize: SIZES.medium, lineHeight: 22, fontStyle: 'italic' },
  author: { fontSize: SIZES.small, marginTop: 8, fontWeight: FONT.bold },
  error: { fontSize: SIZES.small, marginVertical: 8 },
  more: { flexDirection: 'row', alignItems: 'center', marginTop: 10, alignSelf: 'flex-start' },
  moreText: { fontSize: SIZES.small, fontWeight: FONT.bold },
});
