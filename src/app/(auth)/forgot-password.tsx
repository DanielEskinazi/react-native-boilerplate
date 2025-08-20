import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { validateEmail } from '@/utils';
import { THEME_COLORS } from '@/constants';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const validateForm = () => {
    if (!email) {
      setError('Email is required');
      return false;
    }
    
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return false;
    }

    setError('');
    return true;
  };

  const handleResetPassword = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const handleBackToLogin = () => {
    router.back();
  };

  if (isSubmitted) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 px-6 pt-8">
          {/* Header */}
          <TouchableOpacity 
            onPress={handleBackToLogin}
            className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mb-8"
          >
            <Ionicons name="arrow-back" size={20} color={THEME_COLORS.light.text} />
          </TouchableOpacity>

          {/* Success Content */}
          <View className="flex-1 justify-center items-center px-8">
            <View className="w-20 h-20 bg-green-100 rounded-full items-center justify-center mb-6">
              <Ionicons name="mail" size={32} color={THEME_COLORS.light.success} />
            </View>
            
            <Text className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Check your email
            </Text>
            
            <Text className="text-lg text-gray-600 text-center mb-8 leading-6">
              We've sent a password reset link to{'\n'}
              <Text className="font-medium text-gray-900">{email}</Text>
            </Text>

            <TouchableOpacity
              className="bg-blue-600 rounded-xl py-4 px-8 mb-4"
              onPress={handleBackToLogin}
            >
              <Text className="text-white text-lg font-semibold">
                Back to Sign In
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setIsSubmitted(false)}>
              <Text className="text-blue-600 font-medium">
                Try another email
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View className="px-6 pt-8 pb-6">
          <TouchableOpacity 
            onPress={handleBackToLogin}
            className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mb-6"
          >
            <Ionicons name="arrow-back" size={20} color={THEME_COLORS.light.text} />
          </TouchableOpacity>
          
          <Text className="text-3xl font-bold text-gray-900 mb-2">
            Forgot password?
          </Text>
          <Text className="text-lg text-gray-600">
            No worries, we'll send you reset instructions.
          </Text>
        </View>

        {/* Form */}
        <View className="flex-1 px-6">
          {/* Email Input */}
          <View className="mb-6">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Email
            </Text>
            <TextInput
              className={`border rounded-xl px-4 py-4 text-lg ${
                error ? 'border-red-500' : 'border-gray-200'
              }`}
              placeholder="Enter your email"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (error) setError('');
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            {error && (
              <Text className="text-red-500 text-sm mt-1">{error}</Text>
            )}
          </View>

          {/* Reset Button */}
          <TouchableOpacity
            className={`bg-blue-600 rounded-xl py-4 items-center mb-6 ${
              isLoading ? 'opacity-70' : ''
            }`}
            onPress={handleResetPassword}
            disabled={isLoading}
          >
            <Text className="text-white text-lg font-semibold">
              {isLoading ? 'Sending...' : 'Reset password'}
            </Text>
          </TouchableOpacity>

          {/* Back to Login */}
          <View className="flex-row justify-center">
            <Ionicons 
              name="arrow-back" 
              size={16} 
              color={THEME_COLORS.light.textSecondary}
              style={{ marginRight: 8, marginTop: 2 }}
            />
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text className="text-gray-600 font-medium">
                  Back to sign in
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}