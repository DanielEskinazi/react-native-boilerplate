// Export all stores
export { useAuthStore } from './authStore';
export { 
  useAppStore, 
  useTheme, 
  useNotificationSettings, 
  useBiometricAuth, 
  useOnboardingStatus 
} from './appStore';

// Store initialization
export const initializeStores = async () => {
  const { useAuthStore } = await import('./authStore');
  
  // Initialize auth store
  await useAuthStore.getState().initializeAuth();
};

// Reset all stores (useful for logout)
export const resetAllStores = async () => {
  const { useAuthStore } = await import('./authStore');
  const { useAppStore } = await import('./appStore');
  
  await useAuthStore.getState().logout();
  // Note: We don't reset app settings on logout as they're user preferences
};