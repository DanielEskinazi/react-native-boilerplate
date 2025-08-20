import React, { ReactNode } from 'react';
import { View, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  withSpring,
  withTiming,
  runOnJS,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { PanGestureHandler, PanGestureHandlerGestureEvent } from 'react-native-gesture-handler';

import { ANIMATION_DURATION } from '@/constants';

const { width: screenWidth } = Dimensions.get('window');

interface AnimatedCardProps {
  children: ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onDismiss?: () => void;
  swipeThreshold?: number;
  className?: string;
  animateOnMount?: boolean;
}

type GestureContext = {
  startX: number;
};

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  children,
  onSwipeLeft,
  onSwipeRight,
  onDismiss,
  swipeThreshold = screenWidth * 0.3,
  className = '',
  animateOnMount = true,
}) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(animateOnMount ? 50 : 0);
  const opacity = useSharedValue(animateOnMount ? 0 : 1);
  const scale = useSharedValue(animateOnMount ? 0.8 : 1);

  React.useEffect(() => {
    if (animateOnMount) {
      translateY.value = withSpring(0, {
        damping: 15,
        stiffness: 150,
      });
      
      opacity.value = withTiming(1, {
        duration: ANIMATION_DURATION.normal,
      });
      
      scale.value = withSpring(1, {
        damping: 15,
        stiffness: 100,
      });
    }
  }, [animateOnMount, translateY, opacity, scale]);

  const dismissCard = () => {
    if (onDismiss) {
      onDismiss();
    }
  };

  const triggerSwipeLeft = () => {
    if (onSwipeLeft) {
      onSwipeLeft();
    }
  };

  const triggerSwipeRight = () => {
    if (onSwipeRight) {
      onSwipeRight();
    }
  };

  const gestureHandler = useAnimatedGestureHandler<
    PanGestureHandlerGestureEvent,
    GestureContext
  >({
    onStart: (_, context) => {
      context.startX = translateX.value;
    },
    onActive: (event, context) => {
      translateX.value = context.startX + event.translationX;
    },
    onEnd: (event) => {
      const velocity = event.velocityX;
      const translation = translateX.value;

      // Determine if swipe was strong enough
      const shouldDismissLeft = translation < -swipeThreshold || velocity < -1000;
      const shouldDismissRight = translation > swipeThreshold || velocity > 1000;

      if (shouldDismissLeft) {
        // Animate out to the left
        translateX.value = withTiming(-screenWidth * 1.5, {
          duration: ANIMATION_DURATION.normal,
        });
        opacity.value = withTiming(0, {
          duration: ANIMATION_DURATION.normal,
        });
        runOnJS(triggerSwipeLeft)();
        setTimeout(() => {
          runOnJS(dismissCard)();
        }, ANIMATION_DURATION.normal);
      } else if (shouldDismissRight) {
        // Animate out to the right
        translateX.value = withTiming(screenWidth * 1.5, {
          duration: ANIMATION_DURATION.normal,
        });
        opacity.value = withTiming(0, {
          duration: ANIMATION_DURATION.normal,
        });
        runOnJS(triggerSwipeRight)();
        setTimeout(() => {
          runOnJS(dismissCard)();
        }, ANIMATION_DURATION.normal);
      } else {
        // Spring back to center
        translateX.value = withSpring(0, {
          damping: 15,
          stiffness: 150,
        });
      }
    },
  });

  const animatedStyle = useAnimatedStyle(() => {
    const rotation = interpolate(
      translateX.value,
      [-screenWidth / 2, 0, screenWidth / 2],
      [-15, 0, 15],
      Extrapolate.CLAMP
    );

    const cardScale = interpolate(
      Math.abs(translateX.value),
      [0, swipeThreshold],
      [1, 0.95],
      Extrapolate.CLAMP
    );

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotation}deg` },
        { scale: scale.value * cardScale },
      ],
      opacity: opacity.value,
    };
  });

  const backgroundStyle = useAnimatedStyle(() => {
    const leftOpacity = interpolate(
      translateX.value,
      [-swipeThreshold, 0],
      [0.8, 0],
      Extrapolate.CLAMP
    );

    const rightOpacity = interpolate(
      translateX.value,
      [0, swipeThreshold],
      [0, 0.8],
      Extrapolate.CLAMP
    );

    return {
      backgroundColor: translateX.value < 0 
        ? `rgba(239, 68, 68, ${leftOpacity})` // Red for left swipe
        : `rgba(34, 197, 94, ${rightOpacity})`, // Green for right swipe
    };
  });

  return (
    <View className={`relative ${className}`}>
      {/* Background color indicator */}
      <Animated.View 
        style={backgroundStyle}
        className="absolute inset-0 rounded-2xl"
      />
      
      {/* Main card */}
      <PanGestureHandler onGestureEvent={gestureHandler}>
        <Animated.View style={animatedStyle}>
          <View className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            {children}
          </View>
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
};