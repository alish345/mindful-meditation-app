// Notifications: permission request, scheduling, cancelling and test alerts.
// On iOS/Android this uses expo-notifications. In the web build it uses the
// browser Notification API plus an in-app banner, so it can be tested anywhere.
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

const REMINDERS_KEY = 'reminders';
const isWeb = Platform.OS === 'web';
const webTimers = {};
const listeners = new Set();

if (!isWeb) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

// In-app banner listeners (used by the root layout).
export function subscribeToAlerts(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emitAlert(alert) {
  listeners.forEach((listener) => listener(alert));
}

export async function requestNotificationPermission() {
  if (isWeb) {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    if (Notification.permission === 'granted' || Notification.permission === 'denied') {
      return Notification.permission;
    }
    return Notification.requestPermission();
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return 'granted';
  const request = await Notifications.requestPermissionsAsync();
  return request.granted ? 'granted' : 'denied';
}

export async function getPermissionStatus() {
  if (isWeb) {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return Notification.permission === 'default' ? 'not asked' : Notification.permission;
  }
  const current = await Notifications.getPermissionsAsync();
  return current.granted ? 'granted' : current.status;
}

function showWebNotification(title, body) {
  emitAlert({ title, body, time: new Date() });
  if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(title, { body });
    } catch (error) {
      console.error('Browser notification failed:', error);
    }
  }
}

export async function scheduleNotification(reminder) {
  const delayMs = new Date(reminder.triggerDate).getTime() - Date.now();
  const title = 'Mindful reminder';
  const body = reminder.title;

  if (isWeb) {
    webTimers[reminder.id] = setTimeout(() => {
      showWebNotification(title, body);
      delete webTimers[reminder.id];
    }, Math.max(delayMs, 0));
    return reminder.id;
  }

  return Notifications.scheduleNotificationAsync({
    content: { title, body, sound: true },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: new Date(reminder.triggerDate),
    },
  });
}

export async function sendTestNotification(delaySeconds = 3) {
  const title = 'Mindful test notification';
  const body = 'Notifications are working. Time for a mindful breath!';
  if (isWeb) {
    setTimeout(() => showWebNotification(title, body), delaySeconds * 1000);
    return;
  }
  await Notifications.scheduleNotificationAsync({
    content: { title, body, sound: true },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: delaySeconds },
  });
}

export async function cancelNotification(notificationId) {
  if (!notificationId) return;
  if (isWeb) {
    clearTimeout(webTimers[notificationId]);
    delete webTimers[notificationId];
    return;
  }
  await Notifications.cancelScheduledNotificationAsync(notificationId);
}

export async function cancelAllNotifications(reminders) {
  await Promise.all(reminders.map((item) => cancelNotification(item.notificationId)));
}

export async function loadReminders() {
  try {
    const raw = await AsyncStorage.getItem(REMINDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error('Error loading reminders:', error);
    return [];
  }
}

export async function saveReminders(reminders) {
  await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
}

// After an app reload the web timers are lost, so pending reminders are
// scheduled again. Native notifications are kept by the operating system.
export async function restoreWebReminders() {
  if (!isWeb) return;
  const reminders = await loadReminders();
  reminders
    .filter((item) => new Date(item.triggerDate).getTime() > Date.now())
    .forEach((item) => scheduleNotification(item));
}
