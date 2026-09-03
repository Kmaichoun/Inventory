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
import type { RegistrationDraft } from '@/types/inventory';

type AuthMode = 'signin' | 'signup';

type LoginScreenProps = {
  onLogin: (username: string, password: string) => Promise<void>;
  onRegister: (registration: RegistrationDraft) => Promise<string>;
};

export function LoginScreen({ onLogin, onRegister }: LoginScreenProps) {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const changeMode = (nextMode: AuthMode) => {
    if (nextMode === mode || isSubmitting) {
      return;
    }

    setMode(nextMode);
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setError(null);
    setSuccess(null);
  };

  const submit = async () => {
    const trimmedUsername = username.trim();

    if (mode === 'signin') {
      if (!trimmedUsername || !password) {
        setError('Enter your username and password.');
        setSuccess(null);
        return;
      }
    } else {
      if (name.trim().length < 2) {
        setError('Full name must contain at least 2 characters.');
        setSuccess(null);
        return;
      }

      if (trimmedUsername.length < 3) {
        setError('Username must contain at least 3 characters.');
        setSuccess(null);
        return;
      }

      if (!/^[A-Za-z0-9._-]+$/.test(trimmedUsername)) {
        setError('Username can use only letters, numbers, dots, underscores and hyphens.');
        setSuccess(null);
        return;
      }

      if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError('Enter a valid email address.');
        setSuccess(null);
        return;
      }

      if (password.length < 8) {
        setError('Password must contain at least 8 characters.');
        setSuccess(null);
        return;
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        setSuccess(null);
        return;
      }
    }

    setError(null);
    setSuccess(null);
    setIsSubmitting(true);

    try {
      if (mode === 'signin') {
        await onLogin(trimmedUsername, password);
      } else {
        const message = await onRegister({
          name: name.trim(),
          username: trimmedUsername,
          email: email.trim(),
          password,
        });

        setMode('signin');
        setPassword('');
        setConfirmPassword('');
        setShowPassword(false);
        setSuccess(message);
      }
    } catch (submitError) {
      const fallbackMessage = mode === 'signin' ? 'Unable to sign in.' : 'Unable to create account.';
      setError(submitError instanceof Error ? submitError.message : fallbackMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSignUp = mode === 'signup';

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
          <Text selectable style={styles.title}>
            {isSignUp ? 'Create account' : 'Inventory access'}
          </Text>
          <Text style={styles.subtitle}>
            {isSignUp
              ? 'Create a standard account to search and view the cloud inventory.'
              : 'Sign in to search the cloud catalog. Admin accounts can add, edit and delete products.'}
          </Text>
        </View>

        <View style={styles.formCard}>
          <View accessibilityRole="tablist" style={styles.modeSwitch}>
            <Pressable
              accessibilityRole="tab"
              accessibilityState={{ selected: mode === 'signin' }}
              disabled={isSubmitting}
              onPress={() => changeMode('signin')}
              style={({ pressed }) => [
                styles.modeOption,
                mode === 'signin' && styles.modeOptionActive,
                pressed && styles.pressed,
              ]}>
              <Text
                style={[
                  styles.modeOptionText,
                  mode === 'signin' && styles.modeOptionTextActive,
                ]}>
                Sign in
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="tab"
              accessibilityState={{ selected: mode === 'signup' }}
              disabled={isSubmitting}
              onPress={() => changeMode('signup')}
              style={({ pressed }) => [
                styles.modeOption,
                mode === 'signup' && styles.modeOptionActive,
                pressed && styles.pressed,
              ]}>
              <Text
                style={[
                  styles.modeOptionText,
                  mode === 'signup' && styles.modeOptionTextActive,
                ]}>
                Sign up
              </Text>
            </Pressable>
          </View>

          {isSignUp && (
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Full name</Text>
              <TextInput
                accessibilityLabel="Full name"
                autoCapitalize="words"
                autoComplete="name"
                editable={!isSubmitting}
                value={name}
                onChangeText={setName}
                placeholder="Enter full name"
                placeholderTextColor={Palette.textMuted}
                selectionColor={Palette.accent}
                style={styles.input}
              />
            </View>
          )}

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              accessibilityLabel="Username"
              autoCapitalize="none"
              autoComplete="username"
              editable={!isSubmitting}
              value={username}
              onChangeText={setUsername}
              placeholder="Enter username"
              placeholderTextColor={Palette.textMuted}
              selectionColor={Palette.accent}
              style={styles.input}
            />
          </View>

          {isSignUp && (
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email (optional)</Text>
              <TextInput
                accessibilityLabel="Email"
                autoCapitalize="none"
                autoComplete="email"
                editable={!isSubmitting}
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                placeholder="name@example.com"
                placeholderTextColor={Palette.textMuted}
                selectionColor={Palette.accent}
                style={styles.input}
              />
            </View>
          )}

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordRow}>
              <TextInput
                accessibilityLabel="Password"
                autoCapitalize="none"
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                editable={!isSubmitting}
                value={password}
                onChangeText={setPassword}
                onSubmitEditing={isSignUp ? undefined : () => void submit()}
                placeholder={isSignUp ? 'At least 8 characters' : 'Enter password'}
                placeholderTextColor={Palette.textMuted}
                selectionColor={Palette.accent}
                secureTextEntry={!showPassword}
                returnKeyType={isSignUp ? 'next' : 'go'}
                style={styles.passwordInput}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={showPassword ? 'Hide passwords' : 'Show passwords'}
                disabled={isSubmitting}
                onPress={() => setShowPassword((shown) => !shown)}
                style={({ pressed }) => [styles.showButton, pressed && styles.pressed]}>
                <Text style={styles.showButtonText}>{showPassword ? 'Hide' : 'Show'}</Text>
              </Pressable>
            </View>
          </View>

          {isSignUp && (
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Confirm password</Text>
              <TextInput
                accessibilityLabel="Confirm password"
                autoCapitalize="none"
                autoComplete="new-password"
                editable={!isSubmitting}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                onSubmitEditing={() => void submit()}
                placeholder="Enter password again"
                placeholderTextColor={Palette.textMuted}
                selectionColor={Palette.accent}
                secureTextEntry={!showPassword}
                returnKeyType="go"
                style={styles.input}
              />
            </View>
          )}

          {error && (
            <Text selectable accessibilityLiveRegion="assertive" style={styles.errorText}>
              {error}
            </Text>
          )}

          {success && (
            <Text selectable accessibilityLiveRegion="polite" style={styles.successText}>
              {success}
            </Text>
          )}

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isSignUp ? 'Create account' : 'Sign in'}
            disabled={isSubmitting}
            onPress={() => void submit()}
            style={({ pressed }) => [
              styles.loginButton,
              isSubmitting && styles.disabled,
              pressed && styles.pressed,
            ]}>
            <Text style={styles.loginButtonText}>
              {isSubmitting
                ? isSignUp
                  ? 'Creating account...'
                  : 'Signing in...'
                : isSignUp
                  ? 'Create account'
                  : 'Sign in'}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.securityNote}>
          {isSignUp
            ? 'The API hashes your password before saving it. The app never stores your password.'
            : 'Password is sent only to the API and is never saved in app storage.'}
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
  modeSwitch: {
    flexDirection: 'row',
    gap: Spacing.xs,
    padding: Spacing.xs,
    borderRadius: Radius.sm,
    backgroundColor: Palette.inkRaised,
  },
  modeOption: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
  },
  modeOptionActive: { backgroundColor: Palette.surfacePressed },
  modeOptionText: { color: Palette.textMuted, fontSize: 13, fontWeight: '800' },
  modeOptionTextActive: { color: Palette.accent },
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
  successText: { color: Palette.success, fontSize: 12, lineHeight: 18, fontWeight: '700' },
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
