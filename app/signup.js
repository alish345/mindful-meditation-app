import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { registerUser, loginUser } from '../src/auth';
import { useTheme } from '../src/ThemeContext';
import { ErrorMessage, FormInput, PrimaryButton } from '../src/components/ui';
import { FONT, SIZES } from '../src/theme';

// Sign Up screen: username, email and password fields, a Sign Up button
// and a link to the Login screen.
export default function SignUpScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    setError('');
    setLoading(true);
    try {
      await registerUser({ username, email, password });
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
        <Text style={[styles.title, { color: colors.text }]}>Create account</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Join Mindful and build a calm daily habit.
        </Text>

        <View style={styles.form}>
          <ErrorMessage message={error} />
          <FormInput
            label="Username"
            icon="person-outline"
            placeholder="Enter your username"
            value={username}
            onChangeText={setUsername}
          />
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
            placeholder="At least 6 characters"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            onSubmitEditing={handleSignUp}
          />
          <PrimaryButton title="Sign Up" onPress={handleSignUp} loading={loading} style={{ marginTop: 6 }} />
        </View>

        <View style={styles.footer}>
          <Text style={{ color: colors.textMuted, fontSize: SIZES.small }}>Already have an account?</Text>
          <TouchableOpacity onPress={() => router.replace('/login')}>
            <Text style={[styles.link, { color: colors.primary }]}>Log in</Text>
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
