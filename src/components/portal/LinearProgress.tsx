import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { easings, radius } from '@/theme';

interface LinearProgressProps {
  /** 0 → 1. */
  progress: number;
  color: string;
  trackColor: string;
  height?: number;
}

/** A thin progress bar that fills once on mount, via a transform (no layout animation). */
export function LinearProgress({ progress, color, trackColor, height = 6 }: LinearProgressProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const fill = useSharedValue(0);

  useEffect(() => {
    const clamped = Math.min(1, Math.max(0, progress));
    fill.value = reduceMotion
      ? clamped
      : withDelay(200, withTiming(clamped, { duration: 900, easing: easings.enter }));
  }, [fill, progress, reduceMotion]);

  const fillStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: fill.value }],
  }));

  return (
    <View
      style={[styles.track, { height, backgroundColor: trackColor }]}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(progress * 100) }}
    >
      <Animated.View style={[styles.fill, { backgroundColor: color }, fillStyle]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  fill: {
    ...StyleSheet.absoluteFill,
    borderRadius: radius.pill,
    transformOrigin: 'left',
  },
});
