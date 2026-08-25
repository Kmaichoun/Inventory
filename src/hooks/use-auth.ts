import { fetch } from 'expo/fetch';
import { useCallback, useEffect, useState } from 'react';

import { clearAuthSession, loadAuthSession, saveAuthSession } from '@/data/auth-storage';
import { API_BASE_URL } from '@/data/inventory';
import type { AuthSession } from '@/types/inventory';

type LoginResponse = AuthSession & { error?: string };

export function useAuth() {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);

  useEffect(() => {
    let active = true;

    void loadAuthSession().then((storedSession) => {
      if (active) {
        setSession(storedSession);
        setIsRestoring(false);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });
    const result = (await response.json().catch(() => null)) as LoginResponse | null;

    if (!response.ok || !result?.token || !result.user) {
      throw new Error(result?.error ?? `Login failed with HTTP ${response.status}`);
    }

    const nextSession: AuthSession = { token: result.token, user: result.user };
    await saveAuthSession(nextSession);
    setSession(nextSession);
  }, []);

  const logout = useCallback(async () => {
    await clearAuthSession();
    setSession(null);
  }, []);

  return { isRestoring, login, logout, session };
}
