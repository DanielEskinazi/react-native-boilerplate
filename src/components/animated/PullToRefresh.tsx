import React, { ReactNode } from 'react';
import { ScrollView, ScrollViewProps } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  withSpring,
  runOnJS,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

import { LoadingSpinner } from '../shared/LoadingSpinner';
import { ANIMATION_DURATION } from '@/constants';

interface PullToRefreshProps extends Omit<ScrollViewProps, 'refreshControl'> {
  children: ReactNode;
  onRefresh: () => Promise<void> | void;
  refreshing?: boolean;
  threshold?: number;
  className?: string;
}

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

export const PullToRefresh: React.FC<PullToRefreshProps> = ({
  children,
  onRefresh,
  refreshing = false,
  threshold = 100,
  className = '',
  ...props
}) => {
  const scrollY = useSharedValue(0);
  const isRefreshing = useSharedValue(false);
  const pullDistance = useSharedValue(0);

  const triggerRefresh = async () => {
    isRefreshing.value = true;
    await onRefresh();
    isRefreshing.value = false;
    pullDistance.value = withSpring(0, {
      damping: 15,
      stiffness: 150,
    });
  };

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      if (scrollY.value <= 0 && event.translationY > 0) {
        pullDistance.value = Math.min(event.translationY, threshold * 1.5);
      }
    })
    .onEnd(() => {
      if (pullDistance.value >= threshold && !isRefreshing.value) {
        runOnJS(triggerRefresh)();
      } else {
        pullDistance.value = withSpring(0);
      }
    });

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const refreshIndicatorStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      pullDistance.value,
      [0, threshold],
      [-50, 0],
      Extrapolate.CLAMP
    );

    const opacity = interpolate(
      pullDistance.value,
      [0, threshold * 0.5, threshold],
      [0, 0.5, 1],
      Extrapolate.CLAMP
    );

    const scale = interpolate(
      pullDistance.value,
      [0, threshold * 0.5, threshold],
      [0.5, 0.8, 1],
      Extrapolate.CLAMP
    );

    return {
      transform: [
        { translateY },
        { scale },
      ],
      opacity,
    };
  });

  const scrollViewStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            pullDistance.value,
            [0, threshold],
            [0, 50],
            Extrapolate.CLAMP
          ),
        },
      ],
    };
  });

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View className={`flex-1 ${className}`}>
        {/* Refresh Indicator */}
        <Animated.View
          style={refreshIndicatorStyle}
          className="absolute top-0 left-0 right-0 z-10 items-center justify-center h-12"
        >
          <LoadingSpinner size="small" />
        </Animated.View>

        {/* Scroll View */}
        <AnimatedScrollView
          style={scrollViewStyle}
          onScroll={scrollHandler}
          scrollEventThrottle={16}
          bounces={false}
          {...props}
        >
          {children}
        </AnimatedScrollView>
      </Animated.View>
    </GestureDetector>
  );
};