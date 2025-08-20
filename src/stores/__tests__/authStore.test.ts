import { act, renderHook } from '@testing-library/react-native';
import { useAuthStore } from '../authStore';

// Mock MMKV
jest.mock('react-native-mmkv', () => ({
  MMKV: jest.fn(() => ({
    set: jest.fn(),
    getString: jest.fn(),
    getNumber: jest.fn(),
    getBoolean: jest.fn(),
    delete: jest.fn(),
    clearAll: jest.fn(),
  })),
}));

// Mock expo-secure-store
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

describe('AuthStore', () => {
  beforeEach(() => {
    // Reset the store before each test
    useAuthStore.getState().logout();
  });

  it('should have initial state', () => {
    const { result } = renderHook(() => useAuthStore());
    
    expect(result.current.user).toBeNull();
    expect(result.current.token).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.isLoading).toBe(false);
  });

  it('should handle login successfully', async () => {
    const { result } = renderHook(() => useAuthStore());
    
    await act(async () => {
      await result.current.login('test@example.com', 'password123');
    });

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user).toBeTruthy();
    expect(result.current.user?.email).toBe('test@example.com');
    expect(result.current.token).toBeTruthy();
    expect(result.current.isLoading).toBe(false);
  });

  it('should handle registration successfully', async () => {
    const { result } = renderHook(() => useAuthStore());
    
    const userData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'password123',
    };

    await act(async () => {
      await result.current.register(userData);
    });

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user).toBeTruthy();
    expect(result.current.user?.firstName).toBe('John');
    expect(result.current.user?.lastName).toBe('Doe');
    expect(result.current.user?.email).toBe('john@example.com');
  });

  it('should handle logout', async () => {
    const { result } = renderHook(() => useAuthStore());
    
    // First login
    await act(async () => {
      await result.current.login('test@example.com', 'password123');
    });

    expect(result.current.isAuthenticated).toBe(true);

    // Then logout
    await act(async () => {
      await result.current.logout();
    });

    expect(result.current.user).toBeNull();
    expect(result.current.token).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
  });

  it('should update user data', async () => {
    const { result } = renderHook(() => useAuthStore());
    
    // First login
    await act(async () => {
      await result.current.login('test@example.com', 'password123');
    });

    const updateData = { firstName: 'Jane' };

    act(() => {
      result.current.updateUser(updateData);
    });

    expect(result.current.user?.firstName).toBe('Jane');
    expect(result.current.user?.updatedAt).toBeTruthy();
  });

  it('should set loading state', () => {
    const { result } = renderHook(() => useAuthStore());
    
    act(() => {
      result.current.setLoading(true);
    });

    expect(result.current.isLoading).toBe(true);

    act(() => {
      result.current.setLoading(false);
    });

    expect(result.current.isLoading).toBe(false);
  });

  it('should handle refresh token', async () => {
    const { result } = renderHook(() => useAuthStore());
    
    // First login
    await act(async () => {
      await result.current.login('test@example.com', 'password123');
    });

    const originalToken = result.current.token;

    await act(async () => {
      await result.current.refreshToken();
    });

    expect(result.current.token).toBeTruthy();
    expect(result.current.token).not.toBe(originalToken);
  });
});