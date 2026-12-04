import { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { getAllStoredData } from '../../src/storage';
import { useTheme } from '../../src/ThemeContext';
import { ScreenHeader } from '../../src/components/ui';
import { FONT, SIZES } from '../../src/theme';

// Shows every key saved with AsyncStorage on this device (passwords hidden).
export default function StoredDataScreen() {
  const { colors } = useTheme();
  const [items, setItems] = useState(null);

  useFocusEffect(
    useCallback(() => {
      getAllStoredData()
        .then(setItems)
        .catch((error) => {
          console.error('Error reading storage:', error);
          setItems([]);
        });
    }, []),
  );

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title="Stored data" />
      {!items ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={[styles.note, { color: colors.textMuted }]}>
            {items.length} keys saved locally with AsyncStorage (localStorage in the web version).
          </Text>
          {items.map((item) => (
            <View key={item.key} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.key, { color: colors.primary }]}>{item.key}</Text>
              <Text style={[styles.value, { color: colors.text }]}>
                {typeof item.value === 'string' ? item.value : JSON.stringify(item.value, null, 2)}
              </Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: SIZES.padding, paddingBottom: 40 },
  note: { fontSize: SIZES.small, marginBottom: 12 },
  card: { borderWidth: 1, borderRadius: 14, padding: 12, marginBottom: 10 },
  key: { fontSize: SIZES.small, fontWeight: FONT.heavy, marginBottom: 6 },
  value: { fontFamily: 'monospace', fontSize: 12, lineHeight: 17 },
});
