import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { easings } from '@/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface ProgressRingProps {
  /** 0 → 1. */
  progress: number;
  size: number;
  strokeWidth?: number;
  color: string;
  trackColor: string;
  /** Centred content (a number, an icon). */
  children?: ReactNode;
}

/** Circular progress that sweeps in once on mount (static under Reduce Motion). */
export function ProgressRing({
  progress,
  size,
  strokeWidth = 6,
  color,
  trackColor,
  children,
}: ProgressRingProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const sweep = useSharedValue(0);

  useEffect(() => {
    const clamped = Math.min(1, Math.max(0, progress));
    sweep.value = reduceMotion
      ? clamped
      : withDelay(250, withTiming(clamped, { duration: 1100, easing: easings.enter }));
  }, [progress, reduceMotion, sweep]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - sweep.value),
  }));

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} style={styles.rotated}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={trackColor} strokeWidth={strokeWidth} fill="none" />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          animatedProps={animatedProps}
        />
      </Svg>
      <View style={[StyleSheet.absoluteFill, styles.center]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  rotated: {
    transform: [{ rotate: '-90deg' }],
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
