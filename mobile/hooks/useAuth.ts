import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { User, AuthState } from '../types/user';

const STORAGE_KEYS = {
  USER:          'civicseva:user',
  ACCESS_TOKEN:  'civicseva:accessToken',
  REFRESH_TOKEN: 'civicseva:refreshToken',
};

const initialState: AuthState = {
  user:            null,
  accessToken:     null,
  refreshToken:    null,
  isAuthenticated: false,
};

export function useAuth() {
  const [state, setState]     = useState<AuthState>(initialState);
  const [loading, setLoading] = useState(true);

  // ── Load persisted session on app start ──────────────────────────────────
  useEffect(() => {
    const restore = async () => {
      try {
        const [userRaw, accessToken, refreshToken] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.USER),
          AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN),
          AsyncStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN),
        ]);

        if (userRaw && accessToken) {
          setState({
            user:            JSON.parse(userRaw),
            accessToken,
            refreshToken,
            isAuthenticated: true,
          });
        }
      } catch (err) {
        console.error('Failed to restore session:', err);
      } finally {
        setLoading(false);
      }
    };

    restore();
  }, []);

  // ── Login — called after OTP verification ────────────────────────────────
  const login = useCallback(async (
    user: User,
    accessToken: string,
    refreshToken: string
  ) => {
    try {
      await Promise.all([
        AsyncStorage.setItem(STORAGE_KEYS.USER,          JSON.stringify(user)),
        AsyncStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN,  accessToken),
        AsyncStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken),
      ]);

      setState({ user, accessToken, refreshToken, isAuthenticated: true });
      router.replace('/(tabs)');
    } catch (err) {
      console.error('Failed to save session:', err);
    }
  }, []);

  // ── Logout ───────────────────────────────────────────────────────────────
  const logout = useCallback(async () => {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.USER,
        STORAGE_KEYS.ACCESS_TOKEN,
        STORAGE_KEYS.REFRESH_TOKEN,
      ]);
      setState(initialState);
      router.replace('/(auth)/login');
    } catch (err) {
      console.error('Failed to clear session:', err);
    }
  }, []);

  // ── Update user profile locally ──────────────────────────────────────────
  const updateUser = useCallback(async (updates: Partial<User>) => {
    if (!state.user) return;
    const updated = { ...state.user, ...updates };
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
    setState(prev => ({ ...prev, user: updated }));
  }, [state.user]);

  return {
    // State
    user:            state.user,
    accessToken:     state.accessToken,
    isAuthenticated: state.isAuthenticated,
    loading,

    // Actions
    login,
    logout,
    updateUser,
  };
}