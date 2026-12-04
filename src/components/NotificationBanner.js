import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { subscribeToAlerts } from '../notifications';
import { useTheme } from '../ThemeContext';
import { FONT, SHADOW, SIZES } from '../theme';

// In-app alert shown when a reminder fires in the web version of the app.
export default function NotificationBanner() {
  const { colors } = useTheme();
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    if (Platform.OS !== 'web') return undefined;
    let timer;
    const unsubscribe = subscribeToAlerts((next) => {
      setAlert(next);
      clearTimeout(timer);
      timer = setTimeout(() => setAlert(null), 8000);
    });
    return () => {
      unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  if (!alert) return null;

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <View style={[styles.banner, SHADOW, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={[styles.icon, { backgroundColor: colors.primary }]}>
          <Ionicons name="notifications" size={20} color="#FFFFFF" />
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.row}>
            <Text style={[styles.app, { color: colors.textMuted }]}>MINDFUL · now</Text>
          </View>
          <Text style={[styles.title, { color: colors.text }]}>{alert.title}</Text>
          <Text style={[styles.body, { color: colors.textMuted }]}>{alert.body}</Text>
        </View>
        <TouchableOpacity accessibilityLabel="Dismiss notification" onPress={() => setAlert(null)}>
          <Ionicons name="close" size={20} color={colors.textMuted} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: 'absolute', top: 10, left: 10, right: 10, zIndex: 100 },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
  },
  icon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  app: { fontSize: SIZES.xSmall, fontWeight: FONT.bold, letterSpacing: 0.5 },
  title: { fontSize: SIZES.medium, fontWeight: FONT.bold, marginTop: 2 },
  body: { fontSize: SIZES.small, marginTop: 2 },
});
