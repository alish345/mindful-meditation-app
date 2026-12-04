import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../ThemeContext';
import { FONT, SIZES } from '../theme';

export function ScreenHeader({ title, showBack = true, right }) {
  const router = useRouter();
  const { colors } = useTheme();
  return (
    <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.card }]}>
      {showBack ? (
        <TouchableOpacity
          accessibilityLabel="Go back"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))}
          style={[styles.iconButton, { backgroundColor: colors.primaryLight }]}
        >
          <Ionicons name="chevron-back" size={22} color={colors.primary} />
        </TouchableOpacity>
      ) : (
        <View style={styles.iconSpacer} />
      )}
      <Text style={[styles.headerTitle, { color: colors.text }]} numberOfLines={1}>
        {title}
      </Text>
      {right || <View style={styles.iconSpacer} />}
    </View>
  );
}

export function IconButton({ icon, onPress, label, color, background }) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      accessibilityLabel={label}
      onPress={onPress}
      style={[styles.iconButton, { backgroundColor: background || colors.primaryLight }]}
    >
      <Ionicons name={icon} size={21} color={color || colors.primary} />
    </TouchableOpacity>
  );
}

export function FormInput({ label, icon, secureTextEntry, error, ...props }) {
  const { colors } = useTheme();
  const [hidden, setHidden] = useState(Boolean(secureTextEntry));
  return (
    <View style={styles.inputBlock}>
      <Text style={[styles.inputLabel, { color: colors.text }]}>{label}</Text>
      <View
        style={[
          styles.inputRow,
          { backgroundColor: colors.card, borderColor: error ? colors.danger : colors.border },
        ]}
      >
        <Ionicons name={icon} size={19} color={colors.textMuted} />
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={hidden}
          autoCapitalize="none"
          {...props}
        />
        {secureTextEntry && (
          <Pressable accessibilityLabel="Show or hide password" onPress={() => setHidden(!hidden)}>
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={19} color={colors.textMuted} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

export function PrimaryButton({ title, onPress, loading, icon, variant = 'primary', style }) {
  const { colors } = useTheme();
  const palette = {
    primary: { bg: colors.primary, fg: colors.white },
    secondary: { bg: colors.primaryLight, fg: colors.primary },
    danger: { bg: colors.dangerLight, fg: colors.danger },
  }[variant];
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading}
      style={[styles.button, { backgroundColor: palette.bg, opacity: loading ? 0.7 : 1 }, style]}
    >
      {loading ? (
        <ActivityIndicator color={palette.fg} />
      ) : (
        <>
          {icon && <Ionicons name={icon} size={19} color={palette.fg} />}
          <Text style={[styles.buttonText, { color: palette.fg }]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

export function ErrorMessage({ message }) {
  const { colors } = useTheme();
  if (!message) return null;
  return (
    <View style={[styles.errorBox, { backgroundColor: colors.dangerLight, borderColor: colors.danger }]}>
      <Ionicons name="alert-circle" size={20} color={colors.danger} />
      <Text style={[styles.errorText, { color: colors.danger }]}>{message}</Text>
    </View>
  );
}

export function EmptyState({ icon, title, text }) {
  const { colors } = useTheme();
  return (
    <View style={styles.empty}>
      <View style={[styles.emptyIcon, { backgroundColor: colors.primaryLight }]}>
        <Ionicons name={icon} size={34} color={colors.primary} />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>{title}</Text>
      {text ? <Text style={[styles.emptyText, { color: colors.textMuted }]}>{text}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: SIZES.large, fontWeight: FONT.bold, marginHorizontal: 8 },
  iconButton: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  iconSpacer: { width: 40 },
  inputBlock: { marginBottom: 16 },
  inputLabel: { fontSize: SIZES.small, fontWeight: FONT.bold, marginBottom: 6 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
  },
  input: { flex: 1, fontSize: SIZES.medium, height: '100%', outlineStyle: 'none' },
  button: {
    height: 52,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: { fontSize: SIZES.medium, fontWeight: FONT.bold },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  errorText: { flex: 1, fontSize: SIZES.small, fontWeight: FONT.medium },
  empty: { alignItems: 'center', paddingVertical: 60, paddingHorizontal: 30 },
  emptyIcon: { width: 76, height: 76, borderRadius: 38, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: SIZES.large, fontWeight: FONT.bold, marginTop: 16 },
  emptyText: { fontSize: SIZES.small, textAlign: 'center', marginTop: 6, lineHeight: 19 },
});
