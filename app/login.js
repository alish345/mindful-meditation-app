import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { loginUser } from '../src/auth';
import { useTheme } from '../src/ThemeContext';
import { ErrorMessage, FormInput, PrimaryButton } from '../src/components/ui';
import { FONT, SIZES } from '../src/theme';

// Login screen: email and password fields, a Login button and a link to Sign Up.
export default function LoginScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await loginUser({ email, password });
      router.replace('/home');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Image source={require('../assets/logo.png')} style={styles.logo} />
        <Text style={[styles.title, { color: colors.text }]}>Welcome back</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Log in to continue your mindfulness journey.
        </Text>

        <View style={styles.form}>
          <ErrorMessage message={error} />
          <FormInput
            label="Email"
            icon="mail-outline"
            placeholder="you@example.com"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <FormInput
            label="Password"
            icon="lock-closed-outline"
            placeholder="Enter your password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            onSubmitEditing={handleLogin}
          />
          <PrimaryButton title="Log In" onPress={handleLogin} loading={loading} style={{ marginTop: 6 }} />
        </View>

        <View style={styles.footer}>
          <Text style={{ color: colors.textMuted, fontSize: SIZES.small }}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => router.replace('/signup')}>
            <Text style={[styles.link, { color: colors.primary }]}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: SIZES.padding + 4 },
  logo: { width: 76, height: 76, alignSelf: 'center', marginBottom: 18 },
  title: { fontSize: SIZES.xxLarge, fontWeight: FONT.heavy, textAlign: 'center' },
  subtitle: { fontSize: SIZES.medium, textAlign: 'center', marginTop: 6, marginBottom: 26 },
  form: { width: '100%' },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 24 },
  link: { fontSize: SIZES.small, fontWeight: FONT.heavy },
});
