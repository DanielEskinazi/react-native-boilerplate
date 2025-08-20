import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { MMKV } from 'react-native-mmkv';

import { AppSettings, AppTheme } from '@/types';
import { STORAGE_KEYS, THEME_COLORS } from '@/constants';

// Create MMKV instance
const storage = new MMKV();

// MMKV storage adapter for Zustand
const mmkvStorage = {
  getItem: (name: string): string | null => {
    const value = storage.getString(name);
    return value ?? null;
  },
  setItem: (name: string, value: string): void => {
    storage.set(name, value);
  },
  removeItem: (name: string): void => {
    storage.delete(name);
  },
};

interface AppStore extends AppSettings {
  // Computed properties
  currentTheme: AppTheme;
  
  // Actions
  setTheme: (theme: AppTheme['mode']) => void;
  setLanguage: (language: string) => void;
  updateNotificationSettings: (settings: Partial<AppSettings['notifications']>) => void;
  setBiometricAuth: (enabled: boolean) => void;
  resetSettings: () => void;
  
  // UI State
  isOnboardingCompleted: boolean;
  setOnboardingCompleted: (completed: boolean) => void;
  
  // App State
  isAppActive: boolean;
  setAppActive: (active: boolean) => void;
  lastActiveTime: number;
  updateLastActiveTime: () => void;
}

const defaultSettings: AppSettings = {
  theme: 'light',
  language: 'en',
  notifications: {
    push: true,
    email: true,
    inApp: true,
  },
  biometricAuth: false,
};

const lightTheme: AppTheme = {
  mode: 'light',
  colors: THEME_COLORS.light,
};

const darkTheme: AppTheme = {
  mode: 'dark',
  colors: THEME_COLORS.dark,
};

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      ...defaultSettings,
      isOnboardingCompleted: false,
      isAppActive: true,
      lastActiveTime: Date.now(),

      // Computed properties
      get currentTheme(): AppTheme {
        const theme = get().theme;
        return theme === 'dark' ? darkTheme : lightTheme;
      },

      // Actions
      setTheme: (theme) => {
        set({ theme });
      },

      setLanguage: (language) => {
        set({ language });
      },

      updateNotificationSettings: (settings) => {
        const currentNotifications = get().notifications;
        set({
          notifications: {
            ...currentNotifications,
            ...settings,
          },
        });
      },

      setBiometricAuth: (enabled) => {
        set({ biometricAuth: enabled });
      },

      resetSettings: () => {
        set(defaultSettings);
      },

      setOnboardingCompleted: (completed) => {
        set({ isOnboardingCompleted: completed });
      },

      setAppActive: (active) => {
        set({ isAppActive: active });
        if (active) {
          get().updateLastActiveTime();
        }
      },

      updateLastActiveTime: () => {
        set({ lastActiveTime: Date.now() });
      },
    }),
    {
      name: STORAGE_KEYS.APP_SETTINGS,
      storage: createJSONStorage(() => mmkvStorage),
      partialize: (state) => ({
        // Persist user preferences
        theme: state.theme,
        language: state.language,
        notifications: state.notifications,
        biometricAuth: state.biometricAuth,
        isOnboardingCompleted: state.isOnboardingCompleted,
        lastActiveTime: state.lastActiveTime,
        // Don't persist active state
      }),
    }
  )
);

// Selectors for better performance
export const useTheme = () => useAppStore((state) => state.currentTheme);
export const useNotificationSettings = () => useAppStore((state) => state.notifications);
export const useBiometricAuth = () => useAppStore((state) => state.biometricAuth);
export const useOnboardingStatus = () => useAppStore((state) => state.isOnboardingCompleted);