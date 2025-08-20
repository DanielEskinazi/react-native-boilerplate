import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { THEME_COLORS, SPACING } from '@/constants';

interface SettingItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  type: 'link' | 'toggle' | 'action';
  value?: boolean;
  onPress?: () => void;
  onToggle?: (value: boolean) => void;
  href?: string;
}

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [biometricEnabled, setBiometricEnabled] = React.useState(false);
  const [darkMode, setDarkMode] = React.useState(false);

  const settingsData: SettingItem[] = [
    {
      id: '1',
      title: 'Notifications',
      subtitle: 'Push notifications and alerts',
      icon: 'notifications-outline',
      type: 'toggle',
      value: notificationsEnabled,
      onToggle: setNotificationsEnabled,
    },
    {
      id: '2',
      title: 'Biometric Authentication',
      subtitle: 'Use Touch ID or Face ID',
      icon: 'finger-print-outline',
      type: 'toggle',
      value: biometricEnabled,
      onToggle: setBiometricEnabled,
    },
    {
      id: '3',
      title: 'Dark Mode',
      subtitle: 'Switch to dark theme',
      icon: 'moon-outline',
      type: 'toggle',
      value: darkMode,
      onToggle: setDarkMode,
    },
    {
      id: '4',
      title: 'Privacy Settings',
      subtitle: 'Manage your privacy preferences',
      icon: 'shield-outline',
      type: 'link',
      href: '/settings/privacy',
    },
    {
      id: '5',
      title: 'Help & Support',
      subtitle: 'Get help and contact support',
      icon: 'help-circle-outline',
      type: 'link',
      href: '/support',
    },
    {
      id: '6',
      title: 'About',
      subtitle: 'App version and information',
      icon: 'information-circle-outline',
      type: 'link',
      href: '/about',
    },
  ];

  const renderSettingItem = (item: SettingItem) => {
    const content = (
      <View className="flex-row items-center py-4 px-4">
        <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-4">
          <Ionicons 
            name={item.icon} 
            size={20} 
            color={THEME_COLORS.light.textSecondary} 
          />
        </View>
        <View className="flex-1">
          <Text className="text-lg font-medium text-gray-900">
            {item.title}
          </Text>
          {item.subtitle && (
            <Text className="text-sm text-gray-500 mt-1">
              {item.subtitle}
            </Text>
          )}
        </View>
        {item.type === 'toggle' && (
          <Switch
            value={item.value}
            onValueChange={item.onToggle}
            trackColor={{ 
              false: THEME_COLORS.light.border, 
              true: THEME_COLORS.light.primary 
            }}
            thumbColor={THEME_COLORS.light.background}
          />
        )}
        {item.type === 'link' && (
          <Ionicons 
            name="chevron-forward" 
            size={20} 
            color={THEME_COLORS.light.textSecondary} 
          />
        )}
      </View>
    );

    if (item.type === 'link' && item.href) {
      return (
        <Link key={item.id} href={item.href as any} asChild>
          <TouchableOpacity className="bg-white border-b border-gray-100">
            {content}
          </TouchableOpacity>
        </Link>
      );
    }

    return (
      <TouchableOpacity 
        key={item.id} 
        className="bg-white border-b border-gray-100"
        onPress={item.onPress}
        disabled={item.type === 'toggle'}
      >
        {content}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView 
      style={{ 
        flex: 1, 
        backgroundColor: THEME_COLORS.light.background 
      }}
      className="flex-1 bg-gray-50"
    >
      <ScrollView className="flex-1">
        {/* Profile Header */}
        <View className="bg-white px-4 py-8 mb-6">
          <View className="items-center">
            <View className="w-20 h-20 bg-blue-100 rounded-full items-center justify-center mb-4">
              <Text className="text-2xl font-bold text-blue-600">
                JD
              </Text>
            </View>
            <Text className="text-2xl font-bold text-gray-900 mb-1">
              John Doe
            </Text>
            <Text className="text-gray-500 mb-4">
              john.doe@example.com
            </Text>
            <TouchableOpacity className="bg-blue-500 px-6 py-2 rounded-full">
              <Text className="text-white font-medium">
                Edit Profile
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Settings Section */}
        <View className="bg-white mb-6">
          <View className="px-4 py-3 border-b border-gray-100">
            <Text className="text-lg font-semibold text-gray-900">
              Settings
            </Text>
          </View>
          {settingsData.map(renderSettingItem)}
        </View>

        {/* Auth Section */}
        <View className="bg-white mb-6">
          <Link href="/(auth)/login" asChild>
            <TouchableOpacity className="flex-row items-center py-4 px-4">
              <View className="w-10 h-10 bg-green-100 rounded-full items-center justify-center mr-4">
                <Ionicons 
                  name="log-in-outline" 
                  size={20} 
                  color={THEME_COLORS.light.success} 
                />
              </View>
              <View className="flex-1">
                <Text className="text-lg font-medium text-green-600">
                  View Login Screen
                </Text>
                <Text className="text-sm text-gray-500 mt-1">
                  Test authentication flow
                </Text>
              </View>
              <Ionicons 
                name="chevron-forward" 
                size={20} 
                color={THEME_COLORS.light.textSecondary} 
              />
            </TouchableOpacity>
          </Link>
        </View>

        {/* Danger Zone */}
        <View className="bg-white mb-6">
          <TouchableOpacity className="flex-row items-center py-4 px-4">
            <View className="w-10 h-10 bg-red-100 rounded-full items-center justify-center mr-4">
              <Ionicons 
                name="log-out-outline" 
                size={20} 
                color={THEME_COLORS.light.error} 
              />
            </View>
            <Text className="text-lg font-medium text-red-600">
              Sign Out
            </Text>
          </TouchableOpacity>
        </View>

        <View className="px-4 pb-8">
          <Text className="text-center text-sm text-gray-400">
            React Native Boilerplate v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}