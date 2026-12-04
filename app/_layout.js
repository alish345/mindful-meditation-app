import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeProvider, useTheme } from '../src/ThemeContext';
import NotificationBanner from '../src/components/NotificationBanner';
import { restoreWebReminders } from '../src/notifications';

export const unstable_settings = {
  initialRouteName: 'index',
};

const PUBLIC_ROUTES = ['login', 'signup'];

function RootNavigator() {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const segments = useSegments();
  const [checking, setChecking] = useState(true);

  // Checks AsyncStorage to see whether a user is logged in and protects
  // every screen except Login and Sign Up.
  const checkLoginState = useCallback(async () => {
    try {
      const userDetails = await AsyncStorage.getItem('userDetails');
      const route = segments[0];
      const isPublic = PUBLIC_ROUTES.includes(route);
      if (!userDetails && !isPublic && route !== undefined) {
        router.replace('/login');
      } else if (userDetails && isPublic) {
        router.replace('/home');
      }
    } catch (error) {
      console.error('Error checking login state:', error);
    } finally {
      setChecking(false);
    }
  }, [segments, router]);

  useEffect(() => {
    checkLoginState();
  }, [checkLoginState]);

  useEffect(() => {
    restoreWebReminders();
  }, []);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <View style={styles.frame}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
            animation: 'slide_from_right',
          }}
        />
        <NotificationBanner />
        {checking && (
          <View style={[styles.loader, { backgroundColor: colors.background }]}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <RootNavigator />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  frame: { flex: 1, width: '100%', maxWidth: 520, alignSelf: 'center' },
  loader: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
});
