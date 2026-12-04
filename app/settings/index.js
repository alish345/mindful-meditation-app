import { useCallback, useState } from 'react';
import { Platform, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../../src/ThemeContext';
import { ScreenHeader } from '../../src/components/ui';
import { FONT, SHADOW, SIZES } from '../../src/theme';

const settings = [
  { id: 'account', title: 'Account & preferences', subtitle: 'Profile, theme, session length', icon: 'person-circle-outline', route: '/settings/preferences' },
  { id: 'notifications', title: 'Notifications & reminders', subtitle: 'Schedule daily reminders', icon: 'notifications-outline', route: '/notifications' },
  { id: 'favorites', title: 'Favorites', subtitle: 'Your saved meditations', icon: 'heart-outline', route: '/favorites' },
  { id: 'inspiration', title: 'Daily inspiration', subtitle: 'Quotes from the Quotes API', icon: 'sparkles-outline', route: '/inspiration' },
  { id: 'storage', title: 'Stored data', subtitle: 'What is saved on this device', icon: 'server-outline', route: '/settings/storage' },
  { id: 'about', title: 'About Mindful', subtitle: 'Version 1.0.0', icon: 'information-circle-outline', route: null },
];

// Settings menu: list of clickable items that open the related screens.
export default function SettingsMenu() {
  const router = useRouter();
  const { colors } = useTheme();
  const [userDetails, setUserDetails] = useState(null);

  const loadUserDetails = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem('userDetails');
      setUserDetails(raw);
    } catch (error) {
      console.error('Error loading user details:', error);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadUserDetails();
    }, [loadUserDetails]),
  );

  const user = userDetails ? JSON.parse(userDetails) : null;

  const showAbout = () => {
    const text = 'Mindful 1.0.0 — a meditation app built with React Native and Expo.';
    if (Platform.OS === 'web') window.alert(text);
    else Alert.alert('About Mindful', text);
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('userDetails');
      router.replace('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title="Settings" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.profile, { backgroundColor: colors.primary }]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user ? user.username.charAt(0).toUpperCase() : '?'}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.profileName}>{user ? user.username : 'Guest'}</Text>
            <Text style={styles.profileEmail}>{user ? user.email : ''}</Text>
          </View>
        </View>

        <View style={[styles.menu, SHADOW, { backgroundColor: colors.card }]}>
          {settings.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => (item.route ? router.push(item.route) : showAbout())}
              style={[
                styles.item,
                index < settings.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
              ]}
            >
              <View style={[styles.itemIcon, { backgroundColor: colors.primaryLight }]}>
                <Ionicons name={item.icon} size={21} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.itemTitle, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.itemSubtitle, { color: colors.textMuted }]}>{item.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity onPress={handleLogout} style={[styles.logout, { backgroundColor: colors.dangerLight }]}>
          <Ionicons name="log-out-outline" size={20} color={colors.danger} />
          <Text style={[styles.logoutText, { color: colors.danger }]}>Log out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: SIZES.padding, paddingBottom: 40 },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 20, padding: 16, marginBottom: 18 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#FFFFFF', fontSize: SIZES.xLarge, fontWeight: FONT.heavy },
  profileName: { color: '#FFFFFF', fontSize: SIZES.large, fontWeight: FONT.heavy },
  profileEmail: { color: '#FFFFFF', opacity: 0.85, fontSize: SIZES.small, marginTop: 2 },
  menu: { borderRadius: 20, overflow: 'hidden' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  itemIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  itemTitle: { fontSize: SIZES.medium, fontWeight: FONT.bold },
  itemSubtitle: { fontSize: SIZES.small, marginTop: 2 },
  logout: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 52, borderRadius: 14, marginTop: 18 },
  logoutText: { fontSize: SIZES.medium, fontWeight: FONT.bold },
});
