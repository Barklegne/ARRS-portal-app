import { useEffect, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors, radius } from '@/theme';

interface ProgressBarProps {
  /** Completed fraction, 0–1. Values outside the range are clamped. */
  progress: number;
  height?: number;
  color?: string;
  trackColor?: string;
  /** Describes what the bar measures, e.g. "MSK Intervention Updates". */
  accessibilityLabel: string;
}

/**
 * Horizontal progress indicator used by Continue Watching and CME Progress.
 *
 * The fill is measured in pixels against the track rather than scaled, so the
 * rounded cap keeps its shape at any progress value.
 */
export function ProgressBar({
  progress,
  height = 6,
  color = colors.gold500,
  trackColor = colors.mistPressed,
  accessibilityLabel,
}: ProgressBarProps) {
  const clamped = Math.min(Math.max(progress, 0), 1);
  const [trackWidth, setTrackWidth] = useState(0);
  const fillWidth = useSharedValue(0);
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const target = trackWidth * clamped;
    fillWidth.value = reduceMotion ? target : withTiming(target, { duration: 700 });
  }, [clamped, fillWidth, reduceMotion, trackWidth]);

  const fillStyle = useAnimatedStyle(() => ({ width: fillWidth.value }));

  const onLayout = (event: LayoutChangeEvent) => {
    setTrackWidth(event.nativeEvent.layout.width);
  };

  return (
    <View
      onLayout={onLayout}
      style={[styles.track, { height, borderRadius: radius.pill, backgroundColor: trackColor }]}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
    >
      <Animated.View
        style={[styles.fill, { borderRadius: radius.pill, backgroundColor: color }, fillStyle]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
