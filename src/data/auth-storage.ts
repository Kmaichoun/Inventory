import * as SecureStore from 'expo-secure-store';

import type { AuthSession } from '@/types/inventory';

const SESSION_KEY = 'inventory-auth-session';

function isAuthSession(value: unknown): value is AuthSession {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const session = value as Partial<AuthSession>;

  return (
    typeof session.token === 'string' &&
    typeof session.user?.id === 'string' &&
    typeof session.user.username === 'string' &&
    (session.user.email === null || typeof session.user.email === 'string') &&
    (session.user.role === 'admin' || session.user.role === 'user')
  );
}

export async function loadAuthSession(): Promise<AuthSession | null> {
  try {
    const stored =
      process.env.EXPO_OS === 'web'
        ? globalThis.sessionStorage?.getItem(SESSION_KEY) ?? null
        : await SecureStore.getItemAsync(SESSION_KEY);

    if (!stored) {
      return null;
    }

    const parsed: unknown = JSON.parse(stored);
    return isAuthSession(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export async function saveAuthSession(session: AuthSession): Promise<void> {
  const serialized = JSON.stringify(session);

  if (process.env.EXPO_OS === 'web') {
    globalThis.sessionStorage?.setItem(SESSION_KEY, serialized);
    return;
  }

  await SecureStore.setItemAsync(SESSION_KEY, serialized);
}

export async function clearAuthSession(): Promise<void> {
  if (process.env.EXPO_OS === 'web') {
    globalThis.sessionStorage?.removeItem(SESSION_KEY);
    return;
  }

  await SecureStore.deleteItemAsync(SESSION_KEY);
}
