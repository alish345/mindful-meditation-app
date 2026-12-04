// Local persistence for favorites, settings and completed sessions.
import AsyncStorage from '@react-native-async-storage/async-storage';

export const KEYS = {
  favorites: 'favorites',
  settings: 'settings',
  sessions: 'completedSessions',
};

export const DEFAULT_SETTINGS = {
  notificationsEnabled: true,
  dailyReminder: true,
  sessionLength: 10,
  soundEnabled: true,
};

async function readJson(key, fallback) {
  const raw = await AsyncStorage.getItem(key);
  return raw ? JSON.parse(raw) : fallback;
}

export async function getFavorites() {
  return readJson(KEYS.favorites, []);
}

export async function isFavorite(id) {
  const favorites = await getFavorites();
  return favorites.includes(id);
}

export async function toggleFavorite(id) {
  const favorites = await getFavorites();
  const next = favorites.includes(id)
    ? favorites.filter((item) => item !== id)
    : [...favorites, id];
  await AsyncStorage.setItem(KEYS.favorites, JSON.stringify(next));
  return next.includes(id);
}

export async function getSettings() {
  const saved = await readJson(KEYS.settings, {});
  return { ...DEFAULT_SETTINGS, ...saved };
}

export async function saveSettings(settings) {
  await AsyncStorage.setItem(KEYS.settings, JSON.stringify(settings));
  return settings;
}

export async function getCompletedSessions() {
  return readJson(KEYS.sessions, []);
}

export async function addCompletedSession(meditation) {
  const sessions = await getCompletedSessions();
  const entry = {
    id: Date.now().toString(),
    meditationId: meditation.id,
    title: meditation.title,
    minutes: meditation.duration,
    completedAt: new Date().toISOString(),
  };
  const next = [entry, ...sessions].slice(0, 50);
  await AsyncStorage.setItem(KEYS.sessions, JSON.stringify(next));
  return next;
}

// Used by the "Stored data" screen to show what is saved on the device.
export async function getAllStoredData() {
  const keys = await AsyncStorage.getAllKeys();
  const pairs = await AsyncStorage.multiGet([...keys].sort());
  return pairs.map(([key, value]) => {
    let parsed = value;
    try {
      parsed = JSON.parse(value);
    } catch {
      // plain string value
    }
    if (key === 'users' && Array.isArray(parsed)) {
      parsed = parsed.map((user) => ({ ...user, password: '••••••' }));
    }
    return { key, value: parsed };
  });
}
