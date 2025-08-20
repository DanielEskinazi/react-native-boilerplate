import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { THEME_COLORS, SPACING } from '@/constants';

interface ExploreItem {
  id: string;
  title: string;
  description: string;
  category: string;
  color: string;
}

const EXPLORE_DATA: ExploreItem[] = [
  {
    id: '1',
    title: 'Animations with Reanimated',
    description: 'Explore smooth animations and gestures',
    category: 'Animation',
    color: 'bg-blue-500',
  },
  {
    id: '2',
    title: 'State Management',
    description: 'Learn about Zustand stores',
    category: 'State',
    color: 'bg-green-500',
  },
  {
    id: '3',
    title: 'Data Fetching',
    description: 'TanStack Query examples',
    category: 'API',
    color: 'bg-purple-500',
  },
  {
    id: '4',
    title: 'UI Components',
    description: 'Gluestack UI components showcase',
    category: 'UI',
    color: 'bg-orange-500',
  },
  {
    id: '5',
    title: 'Navigation Patterns',
    description: 'Expo Router navigation examples',
    category: 'Navigation',
    color: 'bg-red-500',
  },
  {
    id: '6',
    title: 'Form Handling',
    description: 'Form validation and submission',
    category: 'Forms',
    color: 'bg-indigo-500',
  },
];

export default function ExploreScreen() {
  const renderItem = ({ item }: { item: ExploreItem }) => (
    <TouchableOpacity 
      className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100"
      activeOpacity={0.7}
    >
      <View className="flex-row items-start">
        <View className={`w-12 h-12 ${item.color} rounded-xl mr-4 items-center justify-center`}>
          <Text className="text-white text-lg font-bold">
            {item.category.charAt(0)}
          </Text>
        </View>
        <View className="flex-1">
          <View className="flex-row items-center justify-between mb-1">
            <Text className="text-lg font-semibold text-gray-900">
              {item.title}
            </Text>
            <View className="bg-gray-100 px-2 py-1 rounded-full">
              <Text className="text-xs text-gray-600 font-medium">
                {item.category}
              </Text>
            </View>
          </View>
          <Text className="text-gray-600 text-sm leading-5">
            {item.description}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView 
      style={{ 
        flex: 1, 
        backgroundColor: THEME_COLORS.light.background 
      }}
      className="flex-1 bg-gray-50"
    >
      <View className="px-4 py-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          Explore 🔍
        </Text>
        <Text className="text-lg text-gray-600 mb-6">
          Discover features and components
        </Text>

        <FlatList
          data={EXPLORE_DATA}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 100, // Space for tab bar
          }}
        />
      </View>
    </SafeAreaView>
  );
}