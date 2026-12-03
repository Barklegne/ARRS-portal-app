import { useEffect } from 'react';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useTheme, useThemedStyles } from '@/preferences/PreferencesProvider';
import { durations, easings } from '@/theme';
import type { Palette } from '@/theme/palettes';

const SIZE = 40;

/**
 * Sun / moon toggle, as in the Case Catalog header. The two glyphs swap with
 * a quarter turn and cross-fade, so the control explains itself.
 */
export function ThemeToggle() {
  const { c, isDark, toggleScheme } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const reduceMotion = useReducedMotion() ?? false;
  const progress = useSharedValue(isDark ? 1 : 0);

  useEffect(() => {
    const target = isDark ? 1 : 0;
    progress.value = reduceMotion
      ? target
      : withTiming(target, { duration: durations.gentle, easing: easings.enter });
  }, [isDark, progress, reduceMotion]);

  const sunStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ rotate: `${interpolate(progress.value, [0, 1], [-90, 0])}deg` }],
  }));
  const moonStyle = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
    transform: [{ rotate: `${interpolate(progress.value, [0, 1], [0, 90])}deg` }],
  }));

  return (
    <Pressable
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        toggleScheme();
      }}
      hitSlop={4}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      accessibilityRole="switch"
      accessibilityState={{ checked: isDark }}
      accessibilityLabel="Dark theme"
    >
      {/* Shows the destination: the sun offers light while dark is on. */}
      <Animated.View style={[styles.glyph, sunStyle]}>
        <Feather name="sun" size={17} color={c.textSecondary} />
      </Animated.View>
      <Animated.View style={[styles.glyph, moonStyle]}>
        <Feather name="moon" size={17} color={c.textSecondary} />
      </Animated.View>
    </Pressable>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    button: {
      width: SIZE,
      height: SIZE,
      borderRadius: SIZE / 2,
      backgroundColor: c.chip,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderStrong,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pressed: {
      backgroundColor: c.surfacePressed,
    },
    glyph: {
      ...StyleSheet.absoluteFill,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
