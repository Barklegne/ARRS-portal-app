import { StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

import { ArrsMark } from '@/components/common/ArrsMark';
import { colors, fontFamily, spacing } from '@/theme';

interface SplashWordmarkProps {
  /** 0 → 1 progress through the branding phase; drives the cascade below. */
  progress: SharedValue<number>;
  reduceMotion: boolean;
}

/**
 * The ARRS lockup: the gold mark above a substantial ink wordmark and the
 * society name. One statement, made once — the splash's single centre of
 * gravity. The three elements settle in a short overlapping cascade rather
 * than arriving as a flat block.
 */
export function SplashWordmark({ progress, reduceMotion }: SplashWordmarkProps) {
  const markStyle = useAnimatedStyle(() => {
    const value = reduceMotion
      ? 1
      : interpolate(progress.value, [0, 0.45], [0, 1], Extrapolation.CLAMP);
    return {
      opacity: value,
      transform: reduceMotion ? [] : [{ scale: 0.92 + value * 0.08 }],
    };
  });

  const wordmarkStyle = useStagger(progress, [0.2, 0.62], reduceMotion);
  const societyStyle = useStagger(progress, [0.45, 0.9], reduceMotion);

  return (
    <View style={styles.container}>
      <Animated.View style={markStyle}>
        <ArrsMark size={68} />
      </Animated.View>

      <Animated.Text style={[styles.wordmark, wordmarkStyle]} accessibilityRole="header">
        ARRS
      </Animated.Text>

      <Animated.Text style={[styles.society, societyStyle]}>
        American Roentgen Ray Society
      </Animated.Text>
    </View>
  );
}

/** Fade + gentle lift, mapped to a slice of the shared branding progress. */
function useStagger(
  progress: SharedValue<number>,
  range: readonly [number, number],
  reduceMotion: boolean,
) {
  return useAnimatedStyle(() => {
    const value = reduceMotion
      ? 1
      : interpolate(progress.value, range, [0, 1], Extrapolation.CLAMP);
    return {
      opacity: value,
      transform: reduceMotion ? [] : [{ translateY: (1 - value) * 10 }],
    };
  });
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  wordmark: {
    fontFamily: fontFamily.sans,
    fontSize: 52,
    lineHeight: 58,
    fontWeight: '700',
    // Institutional tracking — wide enough to read as an identity, short of
    // poster territory; the equal left padding optically re-centres the
    // trailing letter's tracking.
    letterSpacing: 6,
    paddingLeft: 6,
    color: colors.ink900,
    marginTop: spacing.lg,
  },
  society: {
    fontFamily: fontFamily.sans,
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '500',
    letterSpacing: 0.9,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
  },
});
