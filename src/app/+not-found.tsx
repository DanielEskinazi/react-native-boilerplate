import { Link, Stack } from 'expo-router';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-8xl mb-4">🚫</Text>
          <Text className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Page Not Found
          </Text>
          <Text className="text-lg text-gray-600 mb-8 text-center">
            Sorry, the page you're looking for doesn't exist.
          </Text>
          
          <Link href="/" className="bg-blue-500 px-6 py-3 rounded-full">
            <Text className="text-white font-semibold text-lg">
              Go to Home
            </Text>
          </Link>
        </View>
      </SafeAreaView>
    </>
  );
}