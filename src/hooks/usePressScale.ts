import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { durations } from '@/theme';

import { useReducedMotion } from './useReducedMotion';

interface PressScale {
  /** Spread onto an Animated.View to apply the press transform. */
  animatedStyle: ReturnType<typeof useAnimatedStyle>;
  onPressIn: () => void;
  onPressOut: () => void;
}

/**
 * Restrained press feedback: a small scale reduction plus a slight opacity
 * drop, on the UI thread. Deliberately no spring — the approved motion
 * language is calm, so presses settle rather than bounce.
 */
export function usePressScale(pressedScale = 0.985): PressScale {
  const pressed = useSharedValue(0);
  const reduceMotion = useReducedMotion() ?? false;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - pressed.value * (1 - pressedScale) }],
    opacity: 1 - pressed.value * 0.12,
  }));

  const setPressed = (value: number) => {
    pressed.value = reduceMotion ? value : withTiming(value, { duration: durations.fast });
  };

  return {
    animatedStyle,
    onPressIn: () => setPressed(1),
    onPressOut: () => setPressed(0),
  };
}
