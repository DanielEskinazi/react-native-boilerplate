import React from 'react';
import { View, Text, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';

import { THEME_COLORS, SPACING } from '@/constants';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  return (
    <SafeAreaView 
      style={{ 
        flex: 1, 
        backgroundColor: THEME_COLORS.light.background 
      }}
      className="flex-1 bg-white"
    >
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        className="flex-1"
        contentContainerStyle={{ padding: SPACING.md }}
      >
        <View className="mb-8">
          <Text className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Home! 🏠
          </Text>
          <Text className="text-lg text-gray-600">
            Your modern React Native app is ready to go.
          </Text>
        </View>

        <View className="bg-blue-50 rounded-2xl p-6 mb-6">
          <Text className="text-xl font-semibold text-blue-900 mb-3">
            🚀 Features Included
          </Text>
          <View className="space-y-2">
            <Text className="text-blue-800">• Expo Router v5 with typed routes</Text>
            <Text className="text-blue-800">• NativeWind (Tailwind CSS)</Text>
            <Text className="text-blue-800">• React Native Reanimated 4</Text>
            <Text className="text-blue-800">• TanStack Query for data fetching</Text>
            <Text className="text-blue-800">• Zustand for state management</Text>
            <Text className="text-blue-800">• TypeScript with strict mode</Text>
          </View>
        </View>

        <View className="bg-green-50 rounded-2xl p-6 mb-6">
          <Text className="text-xl font-semibold text-green-900 mb-3">
            🛠️ Development Tools
          </Text>
          <View className="space-y-2">
            <Text className="text-green-800">• ESLint + Prettier configured</Text>
            <Text className="text-green-800">• Husky git hooks</Text>
            <Text className="text-green-800">• Jest testing setup</Text>
            <Text className="text-green-800">• Path aliases configured</Text>
          </View>
        </View>

        <View className="bg-purple-50 rounded-2xl p-6 mb-6">
          <Text className="text-xl font-semibold text-purple-900 mb-3">
            🧭 Navigation
          </Text>
          <View className="space-y-3">
            <Link 
              href="/explore" 
              className="text-purple-700 text-lg font-medium"
            >
              → Go to Explore Tab
            </Link>
            <Link 
              href="/profile" 
              className="text-purple-700 text-lg font-medium"
            >
              → Go to Profile Tab
            </Link>
            <Link 
              href="/(auth)/login" 
              className="text-purple-700 text-lg font-medium"
            >
              → View Login Screen
            </Link>
          </View>
        </View>

        <View className="items-center mt-8">
          <Text className="text-sm text-gray-500 text-center">
            Built with ❤️ using React Native 0.79 + Expo SDK 53
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}