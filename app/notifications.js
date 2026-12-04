import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import {
  cancelAllNotifications,
  cancelNotification,
  getPermissionStatus,
  loadReminders,
  requestNotificationPermission,
  saveReminders,
  scheduleNotification,
  sendTestNotification,
} from '../src/notifications';
import { getSettings, saveSettings } from '../src/storage';
import { useTheme } from '../src/ThemeContext';
import { EmptyState, ErrorMessage, FormInput, PrimaryButton, ScreenHeader } from '../src/components/ui';
import { FONT, SHADOW, SIZES } from '../src/theme';

const DELAYS = [
  { label: '1 min', minutes: 1 },
  { label: '15 min', minutes: 15 },
  { label: '1 hour', minutes: 60 },
  { label: 'Tomorrow', minutes: 24 * 60 },
];

function formatDate(value) {
  const date = new Date(value);
  return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
}

// Notification screen: enable notifications, request permission, schedule
// reminders, delete them and send a test notification.
export default function NotificationsScreen() {
  const { colors } = useTheme();
  const [enabled, setEnabled] = useState(true);
  const [permission, setPermission] = useState('checking');
  const [reminders, setReminders] = useState([]);
  const [title, setTitle] = useState('Time for your meditation');
  const [delay, setDelay] = useState(DELAYS[0]);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  useFocusEffect(
    useCallback(() => {
      Promise.all([getSettings(), loadReminders(), getPermissionStatus()]).then(([settings, saved, status]) => {
        setEnabled(settings.notificationsEnabled);
        setReminders(saved.filter((item) => new Date(item.triggerDate).getTime() > Date.now()));
        setPermission(status);
      });
    }, []),
  );

  const toggleNotifications = async (value) => {
    setEnabled(value);
    const settings = await getSettings();
    await saveSettings({ ...settings, notificationsEnabled: value });
    if (value) {
      setPermission(await requestNotificationPermission());
      const rescheduled = [];
      for (const item of reminders) {
        rescheduled.push({ ...item, notificationId: await scheduleNotification(item) });
      }
      setReminders(rescheduled);
      await saveReminders(rescheduled);
    } else {
      await cancelAllNotifications(reminders);
    }
  };

  const askPermission = async () => {
    setPermission(await requestNotificationPermission());
  };

  const handleAddReminder = async () => {
    setError('');
    setInfo('');
    if (!enabled) {
      setError('Turn on notifications first.');
      return;
    }
    if (!title.trim()) {
      setError('Please enter a reminder message.');
      return;
    }
    const status = await requestNotificationPermission();
    setPermission(status);
    if (status === 'denied') {
      setError('Notifications are blocked. Allow them in your device or browser settings.');
      return;
    }
    const reminder = {
      id: Date.now().toString(),
      title: title.trim(),
      triggerDate: new Date(Date.now() + delay.minutes * 60 * 1000).toISOString(),
    };
    try {
      reminder.notificationId = await scheduleNotification(reminder);
      const next = [...reminders, reminder].sort((a, b) => new Date(a.triggerDate) - new Date(b.triggerDate));
      setReminders(next);
      await saveReminders(next);
      setInfo(`Reminder scheduled for ${formatDate(reminder.triggerDate)}.`);
    } catch (err) {
      console.error('Error scheduling reminder:', err);
      setError('Could not schedule the reminder.');
    }
  };

  const deleteReminder = async (id) => {
    const reminder = reminders.find((item) => item.id === id);
    if (reminder) await cancelNotification(reminder.notificationId);
    const next = reminders.filter((item) => item.id !== id);
    setReminders(next);
    await saveReminders(next);
  };

  const handleTest = async () => {
    setError('');
    if (!enabled) {
      setError('Turn on notifications first.');
      return;
    }
    const status = await requestNotificationPermission();
    setPermission(status);
    await sendTestNotification(3);
    setInfo('Test notification will appear in 3 seconds.');
  };

  const permissionColor = permission === 'granted' ? colors.accent : colors.danger;

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title="Notifications" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.card, SHADOW, { backgroundColor: colors.card }]}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.rowTitle, { color: colors.text }]}>Enable notifications</Text>
              <Text style={[styles.rowSubtitle, { color: colors.textMuted }]}>
                Turn all Mindful reminders on or off
              </Text>
            </View>
            <Switch
              value={enabled}
              onValueChange={toggleNotifications}
              trackColor={{ true: colors.primary, false: colors.border }}
              thumbColor="#FFFFFF"
              activeThumbColor="#FFFFFF"
            />
          </View>
          <View style={[styles.permission, { borderTopColor: colors.border }]}>
            <Ionicons name="shield-checkmark-outline" size={18} color={permissionColor} />
            <Text style={[styles.permissionText, { color: colors.textMuted }]}>
              Permission: <Text style={{ color: permissionColor, fontWeight: FONT.bold }}>{permission}</Text>
            </Text>
            {permission !== 'granted' && (
              <TouchableOpacity onPress={askPermission}>
                <Text style={[styles.link, { color: colors.primary }]}>Request</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <Text style={[styles.section, { color: colors.text }]}>New reminder</Text>
        <View style={[styles.card, SHADOW, { backgroundColor: colors.card }]}>
          <ErrorMessage message={error} />
          <FormInput label="Message" icon="chatbubble-outline" value={title} onChangeText={setTitle} />
          <Text style={[styles.label, { color: colors.text }]}>Remind me in</Text>
          <View style={styles.delays}>
            {DELAYS.map((item) => {
              const selected = item.label === delay.label;
              return (
                <TouchableOpacity
                  key={item.label}
                  onPress={() => setDelay(item)}
                  style={[styles.delay, { backgroundColor: selected ? colors.primary : colors.primaryLight }]}
                >
                  <Text style={{ color: selected ? colors.white : colors.primary, fontWeight: FONT.bold, fontSize: SIZES.small }}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <PrimaryButton title="Add reminder" icon="alarm-outline" onPress={handleAddReminder} />
          <PrimaryButton
            title="Send test notification"
            icon="notifications-outline"
            variant="secondary"
            onPress={handleTest}
            style={{ marginTop: 10 }}
          />
          {info ? <Text style={[styles.info, { color: colors.accent }]}>{info}</Text> : null}
        </View>

        <Text style={[styles.section, { color: colors.text }]}>Scheduled reminders</Text>
        {reminders.length === 0 ? (
          <EmptyState icon="alarm-outline" title="No reminders yet" text="Add a reminder to get a nudge to meditate." />
        ) : (
          reminders.map((item) => (
            <View key={item.id} style={[styles.reminder, SHADOW, { backgroundColor: colors.card }]}>
              <View style={[styles.reminderIcon, { backgroundColor: colors.primaryLight }]}>
                <Ionicons name="alarm" size={20} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.rowTitle, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.rowSubtitle, { color: colors.textMuted }]}>{formatDate(item.triggerDate)}</Text>
              </View>
              <TouchableOpacity accessibilityLabel="Delete reminder" onPress={() => deleteReminder(item.id)}>
                <Ionicons name="trash-outline" size={20} color={colors.danger} />
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: SIZES.padding, paddingBottom: 40 },
  card: { borderRadius: 20, padding: 16, marginBottom: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowTitle: { fontSize: SIZES.medium, fontWeight: FONT.bold },
  rowSubtitle: { fontSize: SIZES.small, marginTop: 2 },
  permission: { flexDirection: 'row', alignItems: 'center', gap: 8, borderTopWidth: 1, marginTop: 14, paddingTop: 12 },
  permissionText: { flex: 1, fontSize: SIZES.small },
  link: { fontWeight: FONT.heavy, fontSize: SIZES.small },
  section: { fontSize: SIZES.large, fontWeight: FONT.heavy, marginBottom: 10 },
  label: { fontSize: SIZES.small, fontWeight: FONT.bold, marginBottom: 8 },
  delays: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  delay: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  info: { textAlign: 'center', marginTop: 12, fontWeight: FONT.bold, fontSize: SIZES.small },
  reminder: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 16, padding: 14, marginBottom: 10 },
  reminderIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
