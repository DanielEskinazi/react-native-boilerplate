import React from 'react';
import { Pressable, PressableProps, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';
import { Haptics } from 'expo-haptics';

import { THEME_COLORS, ANIMATION_DURATION } from '@/constants';

interface AnimatedButtonProps extends Omit<PressableProps, 'style'> {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  isLoading?: boolean;
  hapticFeedback?: boolean;
  className?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  isLoading = false,
  hapticFeedback = true,
  className = '',
  onPress,
  disabled,
  ...props
}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  const isPressed = useSharedValue(false);

  const triggerHaptics = () => {
    if (hapticFeedback) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: withSpring(scale.value, {
            damping: 15,
            stiffness: 150,
          }),
        },
      ],
      opacity: withTiming(opacity.value, {
        duration: ANIMATION_DURATION.fast,
      }),
    };
  });

  const handlePressIn = () => {
    scale.value = 0.95;
    opacity.value = 0.8;
    isPressed.value = true;
    
    if (hapticFeedback) {
      runOnJS(triggerHaptics)();
    }
  };

  const handlePressOut = () => {
    scale.value = 1;
    opacity.value = 1;
    isPressed.value = false;
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-600 border-blue-600';
      case 'secondary':
        return 'bg-gray-600 border-gray-600';
      case 'outline':
        return 'bg-transparent border-blue-600 border-2';
      case 'ghost':
        return 'bg-transparent border-transparent';
      default:
        return 'bg-blue-600 border-blue-600';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return 'px-3 py-2 rounded-lg';
      case 'medium':
        return 'px-6 py-3 rounded-xl';
      case 'large':
        return 'px-8 py-4 rounded-xl';
      default:
        return 'px-6 py-3 rounded-xl';
    }
  };

  const getTextStyles = () => {
    const baseStyles = 'font-semibold text-center';
    const sizeStyles = size === 'small' ? 'text-sm' : size === 'large' ? 'text-lg' : 'text-base';
    
    let colorStyles = '';
    switch (variant) {
      case 'primary':
      case 'secondary':
        colorStyles = 'text-white';
        break;
      case 'outline':
        colorStyles = 'text-blue-600';
        break;
      case 'ghost':
        colorStyles = 'text-blue-600';
        break;
    }
    
    return `${baseStyles} ${sizeStyles} ${colorStyles}`;
  };

  const isDisabled = disabled || isLoading;

  return (
    <AnimatedPressable
      style={animatedStyle}
      className={`
        items-center justify-center
        ${getVariantStyles()}
        ${getSizeStyles()}
        ${isDisabled ? 'opacity-50' : ''}
        ${className}
      `}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      disabled={isDisabled}
      {...props}
    >
      {isLoading ? (
        <Text className={getTextStyles()}>Loading...</Text>
      ) : (
        <Text className={getTextStyles()}>{title}</Text>
      )}
    </AnimatedPressable>
  );
};