import React, { useState } from 'react';
import { Pressable, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Haptics } from 'expo-haptics';

import { THEME_COLORS, ANIMATION_DURATION } from '@/constants';

interface FABAction {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  color?: string;
}

interface FloatingActionButtonProps {
  icon?: keyof typeof Ionicons.glyphMap;
  actions?: FABAction[];
  onPress?: () => void;
  size?: 'small' | 'medium' | 'large';
  position?: 'bottom-right' | 'bottom-left' | 'bottom-center';
  className?: string;
  hapticFeedback?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  icon = 'add',
  actions = [],
  onPress,
  size = 'medium',
  position = 'bottom-right',
  className = '',
  hapticFeedback = true,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const expandAnimation = useSharedValue(0);

  const triggerHaptics = () => {
    if (hapticFeedback) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  };

  const toggleExpanded = () => {
    const newExpanded = !isExpanded;
    setIsExpanded(newExpanded);
    
    expandAnimation.value = withSpring(newExpanded ? 1 : 0, {
      damping: 15,
      stiffness: 150,
    });
    
    rotation.value = withSpring(newExpanded ? 45 : 0, {
      damping: 15,
      stiffness: 150,
    });

    if (hapticFeedback) {
      runOnJS(triggerHaptics)();
    }
  };

  const handleMainPress = () => {
    if (actions.length > 0) {
      toggleExpanded();
    } else if (onPress) {
      onPress();
      if (hapticFeedback) {
        runOnJS(triggerHaptics)();
      }
    }
  };

  const handleActionPress = (action: FABAction) => {
    action.onPress();
    setIsExpanded(false);
    expandAnimation.value = withSpring(0);
    rotation.value = withSpring(0);
    
    if (hapticFeedback) {
      runOnJS(triggerHaptics)();
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return { width: 48, height: 48, borderRadius: 24 };
      case 'medium':
        return { width: 56, height: 56, borderRadius: 28 };
      case 'large':
        return { width: 64, height: 64, borderRadius: 32 };
      default:
        return { width: 56, height: 56, borderRadius: 28 };
    }
  };

  const getIconSize = () => {
    switch (size) {
      case 'small':
        return 20;
      case 'medium':
        return 24;
      case 'large':
        return 28;
      default:
        return 24;
    }
  };

  const getPositionStyles = () => {
    const baseStyles = 'absolute bottom-6';
    switch (position) {
      case 'bottom-right':
        return `${baseStyles} right-6`;
      case 'bottom-left':
        return `${baseStyles} left-6`;
      case 'bottom-center':
        return `${baseStyles} self-center`;
      default:
        return `${baseStyles} right-6`;
    }
  };

  const mainButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: withSpring(scale.value) },
        { rotate: `${rotation.value}deg` },
      ],
    };
  });

  const overlayStyle = useAnimatedStyle(() => {
    return {
      opacity: withTiming(expandAnimation.value * 0.5, {
        duration: ANIMATION_DURATION.fast,
      }),
      pointerEvents: isExpanded ? 'auto' : 'none' as any,
    };
  });

  return (
    <>
      {/* Overlay */}
      <Animated.View
        style={overlayStyle}
        className="absolute inset-0 bg-black z-40"
        onTouchStart={() => {
          setIsExpanded(false);
          expandAnimation.value = withSpring(0);
          rotation.value = withSpring(0);
        }}
      />

      {/* Action Buttons */}
      {actions.map((action, index) => {
        const actionStyle = useAnimatedStyle(() => {
          const translateY = interpolate(
            expandAnimation.value,
            [0, 1],
            [0, -(60 * (index + 1))],
          );

          const actionScale = interpolate(
            expandAnimation.value,
            [0, 0.5, 1],
            [0, 0.8, 1],
          );

          const opacity = interpolate(
            expandAnimation.value,
            [0, 0.3, 1],
            [0, 0, 1],
          );

          return {
            transform: [
              { translateY },
              { scale: actionScale },
            ],
            opacity,
          };
        });

        return (
          <AnimatedPressable
            key={action.label}
            style={[actionStyle, getSizeStyles()]}
            className={`${getPositionStyles()} bg-white shadow-lg items-center justify-center z-50`}
            onPress={() => handleActionPress(action)}
            onPressIn={() => { scale.value = 0.95; }}
            onPressOut={() => { scale.value = 1; }}
          >
            <Ionicons
              name={action.icon}
              size={getIconSize()}
              color={action.color || THEME_COLORS.light.text}
            />
          </AnimatedPressable>
        );
      })}

      {/* Action Labels */}
      {actions.map((action, index) => {
        const labelStyle = useAnimatedStyle(() => {
          const translateY = interpolate(
            expandAnimation.value,
            [0, 1],
            [0, -(60 * (index + 1))],
          );

          const opacity = interpolate(
            expandAnimation.value,
            [0, 0.5, 1],
            [0, 0, 1],
          );

          return {
            transform: [{ translateY }],
            opacity,
          };
        });

        const labelPosition = position === 'bottom-right' ? 'right-20' : 'left-20';

        return (
          <Animated.View
            key={`${action.label}-label`}
            style={labelStyle}
            className={`absolute bottom-6 ${labelPosition} z-50`}
          >
            <Text className="bg-gray-800 text-white px-3 py-2 rounded-lg text-sm font-medium">
              {action.label}
            </Text>
          </Animated.View>
        );
      })}

      {/* Main Button */}
      <AnimatedPressable
        style={[mainButtonStyle, getSizeStyles()]}
        className={`${getPositionStyles()} bg-blue-600 shadow-lg items-center justify-center z-50 ${className}`}
        onPress={handleMainPress}
        onPressIn={() => { scale.value = 0.95; }}
        onPressOut={() => { scale.value = 1; }}
      >
        <Ionicons
          name={icon}
          size={getIconSize()}
          color="white"
        />
      </AnimatedPressable>
    </>
  );
};