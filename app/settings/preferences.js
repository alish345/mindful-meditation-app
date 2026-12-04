import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { getCurrentUser, updateCurrentUser } from '../../src/auth';
import { getSettings, saveSettings } from '../../src/storage';
import { useTheme } from '../../src/ThemeContext';
import { ErrorMessage, FormInput, PrimaryButton, ScreenHeader } from '../../src/components/ui';
import { FONT, SHADOW, SIZES } from '../../src/theme';

const SESSION_LENGTHS = [5, 10, 15, 20];

// Settings screen: edit the profile, switch dark mode and change preferences.
export default function PreferencesScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [prefs, setPrefs] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      Promise.all([getCurrentUser(), getSettings()]).then(([user, saved]) => {
        if (user) {
          setUsername(user.username);
          setEmail(user.email);
        }
        setPrefs(saved);
      });
    }, []),
  );

  const updatePref = async (key, value) => {
    const next = { ...prefs, [key]: value };
    setPrefs(next);
    await saveSettings(next);
  };

  const saveProfile = async () => {
    setMessage('');
    setError('');
    try {
      await updateCurrentUser({ username });
      setMessage('Profile saved.');
    } catch (err) {
      setError(err.message);
    }
  };

  const Row = ({ title, subtitle, value, onValueChange }) => (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.rowTitle, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.rowSubtitle, { color: colors.textMuted }]}>{subtitle}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ true: colors.primary, false: colors.border }}
        thumbColor="#FFFFFF"
        activeThumbColor="#FFFFFF"
      />
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title="Account & preferences" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.section, { color: colors.textMuted }]}>PROFILE</Text>
        <View style={[styles.card, SHADOW, { backgroundColor: colors.card }]}>
          <ErrorMessage message={error} />
          <FormInput label="Username" icon="person-outline" value={username} onChangeText={setUsername} />
          <FormInput label="Email" icon="mail-outline" value={email} editable={false} />
          <PrimaryButton title="Save profile" icon="checkmark" onPress={saveProfile} />
          {message ? <Text style={[styles.saved, { color: colors.accent }]}>{message}</Text> : null}
        </View>

        <Text style={[styles.section, { color: colors.textMuted }]}>APPEARANCE</Text>
        <View style={[styles.card, SHADOW, { backgroundColor: colors.card }]}>
          <Row title="Dark mode" subtitle={isDark ? 'Dark theme is on' : 'Light theme is on'} value={isDark} onValueChange={toggleTheme} />
        </View>

        {prefs && (
          <>
            <Text style={[styles.section, { color: colors.textMuted }]}>MEDITATION</Text>
            <View style={[styles.card, SHADOW, { backgroundColor: colors.card }]}>
              <Row
                title="Notifications"
                subtitle="Allow reminders from Mindful"
                value={prefs.notificationsEnabled}
                onValueChange={(value) => updatePref('notificationsEnabled', value)}
              />
              <Row
                title="Bell sound"
                subtitle="Play a bell at the end of a session"
                value={prefs.soundEnabled}
                onValueChange={(value) => updatePref('soundEnabled', value)}
              />
              <Text style={[styles.rowTitle, { color: colors.text, marginTop: 14 }]}>Default session length</Text>
              <View style={styles.lengths}>
                {SESSION_LENGTHS.map((length) => {
                  const selected = prefs.sessionLength === length;
                  return (
                    <TouchableOpacity
                      key={length}
                      onPress={() => updatePref('sessionLength', length)}
                      style={[styles.length, { backgroundColor: selected ? colors.primary : colors.primaryLight }]}
                    >
                      <Text style={{ color: selected ? colors.white : colors.primary, fontWeight: FONT.bold }}>
                        {length} min
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: SIZES.padding, paddingBottom: 40 },
  section: { fontSize: SIZES.xSmall, fontWeight: FONT.heavy, letterSpacing: 1, marginBottom: 8, marginTop: 6 },
  card: { borderRadius: 20, padding: 16, marginBottom: 18 },
  saved: { textAlign: 'center', marginTop: 10, fontWeight: FONT.bold },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, gap: 12 },
  rowTitle: { fontSize: SIZES.medium, fontWeight: FONT.bold },
  rowSubtitle: { fontSize: SIZES.small, marginTop: 2 },
  lengths: { flexDirection: 'row', gap: 8, marginTop: 10 },
  length: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
});
