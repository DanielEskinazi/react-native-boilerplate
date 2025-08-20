# React Native Boilerplate 2025

A modern, production-ready React Native boilerplate featuring the latest 2025 tech stack with Expo, TypeScript, and best practices.

![React Native](https://img.shields.io/badge/React%20Native-0.79-blue.svg)
![Expo](https://img.shields.io/badge/Expo%20SDK-53-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## ✨ Features

### 🏗️ Core Architecture

- **Expo SDK 53** with React Native 0.79
- **TypeScript** with strict mode enabled
- **Expo Router v5** for file-based navigation
- **NativeWind v4** (Tailwind CSS for React Native)
- **React Native Reanimated 4** for smooth animations

### 📱 State Management

- **TanStack Query v5** for server state management
- **Zustand** for client state management
- **MMKV** for high-performance storage
- **Expo Secure Store** for sensitive data

### 🎨 UI & UX

- **Gluestack UI** component library
- **Dark mode** support
- **Responsive design** with Tailwind
- **Smooth animations** and gestures
- **Custom animated components**

### 🛠️ Development Tools

- **ESLint + Prettier** for code quality
- **Husky + lint-staged** for git hooks
- **Jest + React Native Testing Library** for testing
- **Path aliases** for clean imports
- **TypeScript strict mode**

### 🔐 Authentication

- Complete auth flow (login, register, forgot password)
- **Biometric authentication** support
- **Protected routes** with Expo Router
- **Secure token storage**

## 🚀 Quick Start

### Prerequisites

- Node.js 20.x LTS
- npm or yarn
- Expo CLI: `npm install -g @expo/cli`
- iOS Simulator (macOS) or Android Emulator

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd react-native-boilerplate
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Run on your preferred platform**

   ```bash
   # iOS Simulator
   npm run ios

   # Android Emulator
   npm run android

   # Web browser
   npm run web
   ```

## 📱 App Structure

```
src/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation
│   │   ├── _layout.tsx
│   │   ├── index.tsx      # Home screen
│   │   ├── explore.tsx    # Explore screen
│   │   └── profile.tsx    # Profile screen
│   ├── (auth)/            # Authentication flow
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── forgot-password.tsx
│   ├── _layout.tsx        # Root layout
│   ├── modal.tsx          # Modal example
│   └── +not-found.tsx     # 404 page
├── components/            # Reusable components
│   ├── ui/               # UI components
│   ├── animated/         # Animated components
│   └── shared/           # Shared components
├── hooks/                # Custom React hooks
├── stores/               # Zustand stores
│   ├── authStore.ts
│   └── appStore.ts
├── services/             # API services
│   ├── api.ts           # HTTP client
│   └── queries.ts       # TanStack Query hooks
├── utils/               # Utility functions
├── constants/           # App constants
└── types/              # TypeScript types
```

## 🧭 Navigation

This app uses **Expo Router v5** with file-based routing:

- **Tabs**: Main navigation with Home, Explore, and Profile tabs
- **Auth Stack**: Login, register, and forgot password screens
- **Modal**: Example modal screen
- **Protected Routes**: Authentication-based navigation

### Navigation Example

```typescript
import { router } from 'expo-router';

// Navigate to a screen
router.push('/profile');

// Navigate with parameters
router.push('/user/123');

// Replace current screen
router.replace('/login');
```

## 🎨 Styling with NativeWind

This project uses **NativeWind v4** (Tailwind CSS for React Native):

```tsx
import { View, Text } from 'react-native';

export function MyComponent() {
  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold text-gray-900 mb-4">
        Hello NativeWind!
      </Text>
    </View>
  );
}
```

### Custom Theme

The app includes a custom Tailwind theme with:

- Custom color palette
- Typography scale
- Spacing system
- Animation utilities

## 🔄 State Management

### Auth Store (Zustand)

```typescript
import { useAuthStore } from '@/stores';

function LoginScreen() {
  const { login, isLoading } = useAuthStore();

  const handleLogin = async () => {
    await login('email@example.com', 'password');
  };
}
```

### Server State (TanStack Query)

```typescript
import { useUsers, useUpdateProfile } from '@/services';

function UsersScreen() {
  const { data: users, isLoading } = useUsers();
  const updateProfile = useUpdateProfile();

  // Handle optimistic updates, caching, etc.
}
```

## 🎬 Animations

Built with **React Native Reanimated 4**:

### Animated Button

```tsx
import { AnimatedButton } from '@/components/animated';

<AnimatedButton
  title="Press Me"
  onPress={handlePress}
  variant="primary"
  hapticFeedback
/>;
```

### Animated Card with Gestures

```tsx
import { AnimatedCard } from '@/components/animated';

<AnimatedCard
  onSwipeLeft={() => console.log('Swiped left')}
  onSwipeRight={() => console.log('Swiped right')}
  animateOnMount
>
  <CardContent />
</AnimatedCard>;
```

## 🧪 Testing

The project includes a comprehensive testing setup:

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Examples

```typescript
// Component test
import { render, fireEvent } from '@testing-library/react-native';
import { MyComponent } from './MyComponent';

test('renders correctly', () => {
  const { getByText } = render(<MyComponent />);
  expect(getByText('Hello')).toBeTruthy();
});

// Store test
import { useAuthStore } from '@/stores';

test('handles login', async () => {
  const { login } = useAuthStore.getState();
  await login('email', 'password');
  expect(useAuthStore.getState().isAuthenticated).toBe(true);
});
```

## 📝 Scripts

```bash
# Development
npm start                 # Start Expo dev server
npm run android          # Run on Android
npm run ios              # Run on iOS
npm run web              # Run on web

# Code Quality
npm run lint             # Run ESLint
npm run lint:fix         # Fix ESLint issues
npm run format           # Format with Prettier
npm run typecheck        # TypeScript type checking

# Testing
npm test                 # Run tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report
```

## 🏗️ Build & Deploy

### EAS Build

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build for development
eas build --profile development

# Build for production
eas build --profile production
```

## 📱 Environment Configuration

Create environment files:

```bash
# .env.development
API_BASE_URL=http://localhost:3000/api
ENVIRONMENT=development

# .env.production
API_BASE_URL=https://api.yourapp.com
ENVIRONMENT=production
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript strict mode
- Use conventional commits
- Write tests for new features
- Update documentation
- Follow the existing code style

## 📚 Documentation

- [Getting Started Guide](docs/getting-started.md)
- [Architecture Overview](docs/architecture.md)
- [Component Library](docs/components.md)
- [State Management](docs/state-management.md)
- [Navigation Guide](docs/navigation.md)
- [Testing Guide](docs/testing.md)
- [Deployment Guide](docs/deployment.md)

## 🛠️ Tech Stack

| Category             | Technology                         |
| -------------------- | ---------------------------------- |
| **Framework**        | React Native 0.79, Expo SDK 53     |
| **Language**         | TypeScript 5.8                     |
| **Navigation**       | Expo Router v5                     |
| **Styling**          | NativeWind v4, Tailwind CSS        |
| **UI Library**       | Gluestack UI                       |
| **Animations**       | React Native Reanimated 4          |
| **State Management** | Zustand, TanStack Query            |
| **Storage**          | MMKV, Expo Secure Store            |
| **Testing**          | Jest, React Native Testing Library |
| **Code Quality**     | ESLint, Prettier, Husky            |

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Expo Team](https://expo.dev/) for the amazing platform
- [React Native Community](https://reactnative.dev/) for the framework
- [TanStack](https://tanstack.com/) for excellent data fetching tools
- [NativeWind](https://www.nativewind.dev/) for Tailwind CSS support
- [Gluestack](https://gluestack.io/) for UI components

---

Made with ❤️ for the React Native community
