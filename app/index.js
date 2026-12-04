import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Redirect } from 'expo-router';
import { getCurrentUser } from '../src/auth';

// Entry route: opens Home for a logged-in user, otherwise the Login screen.
export default function Index() {
  const [target, setTarget] = useState(null);

  useEffect(() => {
    getCurrentUser()
      .then((user) => setTarget(user ? '/home' : '/login'))
      .catch(() => setTarget('/login'));
  }, []);

  if (!target) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  return <Redirect href={target} />;
}
