import { View, Text, TouchableOpacity } from 'react-native';
import { router, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { THEME_COLORS } from '@/constants';

export default function ModalScreen() {
  return (
    <>
      <Stack.Screen 
        options={{ 
          title: 'Modal Example',
          headerShown: true,
          presentation: 'modal',
        }} 
      />
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 items-center justify-center px-8">
          <View className="w-20 h-20 bg-blue-100 rounded-full items-center justify-center mb-6">
            <Ionicons name="information-circle" size={40} color={THEME_COLORS.light.primary} />
          </View>
          
          <Text className="text-2xl font-bold text-gray-900 mb-4 text-center">
            Modal Screen Example
          </Text>
          
          <Text className="text-lg text-gray-600 text-center mb-8 leading-6">
            This is an example of a modal screen using Expo Router. 
            Modal screens are presented on top of the current stack.
          </Text>

          <TouchableOpacity
            className="bg-blue-600 rounded-xl py-4 px-8 mb-4"
            onPress={() => router.back()}
          >
            <Text className="text-white text-lg font-semibold">
              Close Modal
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/(tabs)')}>
            <Text className="text-blue-600 font-medium">
              Go to Home
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}