export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AppTheme {
  mode: 'light' | 'dark';
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    warning: string;
    success: string;
  };
}

export interface AppSettings {
  theme: AppTheme['mode'];
  language: string;
  notifications: {
    push: boolean;
    email: boolean;
    inApp: boolean;
  };
  biometricAuth: boolean;
}

export interface NavigationProps {
  navigation: any;
  route: any;
}

export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  success: boolean;
  errors?: string[];
}

export interface PaginatedResponse<T = any> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

export type RootStackParamList = {
  '(tabs)': undefined;
  '(auth)': undefined;
  modal: undefined;
  '+not-found': undefined;
};

export type TabParamList = {
  index: undefined;
  explore: undefined;
  profile: undefined;
};

export type AuthParamList = {
  login: undefined;
  register: undefined;
  'forgot-password': undefined;
};