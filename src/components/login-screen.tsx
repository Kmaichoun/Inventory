import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Palette, Radius, Spacing } from '@/constants/theme';

type LoginScreenProps = {
  onLogin: (username: string, password: string) => Promise<void>;
};

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    if (!username.trim() || !password) {
      setError('Enter your username and password.');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await onLogin(username.trim(), password);
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Unable to sign in.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}>
        <View style={styles.brandMark}>
          <Text style={styles.brandInitials}>AS</Text>
        </View>

        <View style={styles.headingGroup}>
          <Text style={styles.eyebrow}>AURUM / STOCK</Text>
          <Text selectable style={styles.title}>Inventory access</Text>
          <Text style={styles.subtitle}>
            Sign in to search the cloud catalog. Admin accounts can add, edit and delete products.
          </Text>
        </View>

        <View style={styles.formCard}>
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              accessibilityLabel="Username"
              autoCapitalize="none"
              autoComplete="username"
              value={username}
              onChangeText={setUsername}
              placeholder="Enter username"
              placeholderTextColor={Palette.textMuted}
              selectionColor={Palette.accent}
              style={styles.input}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordRow}>
              <TextInput
                accessibilityLabel="Password"
                autoCapitalize="none"
                autoComplete="current-password"
                value={password}
                onChangeText={setPassword}
                onSubmitEditing={() => void submit()}
                placeholder="Enter password"
                placeholderTextColor={Palette.textMuted}
                selectionColor={Palette.accent}
                secureTextEntry={!showPassword}
                returnKeyType="go"
                style={styles.passwordInput}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                onPress={() => setShowPassword((shown) => !shown)}
                style={({ pressed }) => [styles.showButton, pressed && styles.pressed]}>
                <Text style={styles.showButtonText}>{showPassword ? 'Hide' : 'Show'}</Text>
              </Pressable>
            </View>
          </View>

          {error && (
            <Text selectable accessibilityLiveRegion="assertive" style={styles.errorText}>
              {error}
            </Text>
          )}

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Sign in"
            disabled={isSubmitting}
            onPress={() => void submit()}
            style={({ pressed }) => [
              styles.loginButton,
              isSubmitting && styles.disabled,
              pressed && styles.pressed,
            ]}>
            <Text style={styles.loginButtonText}>{isSubmitting ? 'Signing in...' : 'Sign in'}</Text>
          </Pressable>
        </View>

        <Text style={styles.securityNote}>
          Password is sent only to the API and is never saved in app storage.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Palette.ink },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: Spacing.xl,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xxl,
  },
  brandMark: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: Radius.lg,
    backgroundColor: Palette.accent,
  },
  brandInitials: { color: Palette.ink, fontSize: 20, fontWeight: '900' },
  headingGroup: { alignItems: 'center', gap: Spacing.sm },
  eyebrow: {
    color: Palette.accent,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2.4,
  },
  title: { color: Palette.text, fontSize: 32, lineHeight: 38, fontWeight: '900' },
  subtitle: {
    maxWidth: 390,
    color: Palette.textMuted,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  formCard: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    gap: Spacing.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: Radius.lg,
    backgroundColor: Palette.surface,
  },
  fieldGroup: { gap: Spacing.sm },
  label: { color: Palette.text, fontSize: 12, fontWeight: '800' },
  input: {
    minHeight: 52,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: Radius.sm,
    color: Palette.text,
    backgroundColor: Palette.inkRaised,
    fontSize: 14,
  },
  passwordRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: Radius.sm,
    backgroundColor: Palette.inkRaised,
  },
  passwordInput: {
    flex: 1,
    minHeight: 50,
    paddingHorizontal: Spacing.md,
    color: Palette.text,
    fontSize: 14,
  },
  showButton: {
    minWidth: 58,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  showButtonText: { color: Palette.info, fontSize: 12, fontWeight: '800' },
  errorText: { color: Palette.danger, fontSize: 12, lineHeight: 18, fontWeight: '700' },
  loginButton: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
    backgroundColor: Palette.accent,
  },
  loginButtonText: { color: Palette.ink, fontSize: 14, fontWeight: '900' },
  securityNote: {
    color: Palette.textMuted,
    fontSize: 11,
    lineHeight: 17,
    textAlign: 'center',
  },
  pressed: { opacity: 0.72 },
  disabled: { opacity: 0.55 },
});
