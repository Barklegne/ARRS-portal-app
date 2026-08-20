import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { ArrsMark } from '@/components/common/ArrsMark';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors, durations, easings, radius, shadows, spacing, typography } from '@/theme';
import type { StoreTeaser } from '@/types/meeting';

/**
 * Feature height relative to width. Deliberately shorter than the Featured
 * Session hero — the Store is a photographic break, not a competing hero.
 */
const STORE_ASPECT = 1.72;

interface StoreBannerProps {
  teaser: StoreTeaser;
  onPress: () => void;
}

/**
 * The Store as a photography-first feature closing the page. The
 * merchandise shot fills the surface; copy sits low on a quiet scrim so the
 * photography stays the hero. On press the image breathes a fraction of a
 * point larger while the card settles — a shop window, not a banner ad.
 */
export function StoreBanner({ teaser, onPress }: StoreBannerProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const pressed = useSharedValue(0);

  const setPressed = (value: number) => {
    pressed.value = reduceMotion
      ? value
      : withTiming(value, { duration: durations.base, easing: easings.enter });
  };

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - pressed.value * 0.012 }],
  }));

  const imageStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pressed.value * 0.03 }],
  }));

  const ctaStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: pressed.value * 3 }],
  }));

  return (
    <Pressable
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        onPress();
      }}
      onPressIn={() => setPressed(1)}
      onPressOut={() => setPressed(0)}
      accessibilityRole="button"
      accessibilityLabel={`${teaser.eyebrow}. ${teaser.headline} ${teaser.subhead}`}
      accessibilityHint="Opens the ARRS store"
    >
      <Animated.View style={[styles.banner, cardStyle]}>
        {teaser.image ? (
          <Animated.View style={[StyleSheet.absoluteFill, imageStyle]}>
            <Image
              source={teaser.image}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              transition={300}
              accessible={false}
            />
          </Animated.View>
        ) : (
          <>
            <LinearGradient
              colors={[colors.ink900, colors.ink800]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.watermark} accessible={false} pointerEvents="none">
              <ArrsMark size={168} color="rgba(255, 255, 255, 0.05)" />
            </View>
          </>
        )}

        {/* A directional scrim anchored in the bottom-left corner, where the
            copy lives, dissolving toward the merchandise in the upper right.
            The photograph is never globally darkened. */}
        <LinearGradient
          colors={[
            'rgba(6, 20, 31, 0.96)',
            'rgba(6, 20, 31, 0.74)',
            'rgba(6, 20, 31, 0.3)',
            'rgba(6, 20, 31, 0)',
          ]}
          locations={[0, 0.42, 0.64, 0.84]}
          start={{ x: 0.05, y: 1 }}
          end={{ x: 0.9, y: 0.08 }}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
        {/* A second vertical band pins the copy zone to ink even where the
            photography behind it runs bright. */}
        <LinearGradient
          colors={['rgba(6, 20, 31, 0)', 'rgba(6, 20, 31, 0.62)']}
          locations={[0.42, 1]}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />

        <View style={styles.copy}>
          <Text style={styles.eyebrow}>{teaser.eyebrow}</Text>
          <Text style={styles.headline}>{teaser.headline}</Text>
          <Text style={styles.subhead}>{teaser.subhead}</Text>
          {/* The CTA is a real pill — the card's one unmistakable tap target.
              The whole surface still presses; the pill is where the eye and
              the thumb land. */}
          <View style={styles.ctaButton}>
            <Text style={styles.ctaLabel}>{teaser.ctaLabel}</Text>
            <Animated.View style={ctaStyle}>
              <Feather name="arrow-right" size={15} color={colors.ink900} />
            </Animated.View>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    aspectRatio: STORE_ASPECT,
    borderRadius: radius.xl,
    overflow: 'hidden',
    backgroundColor: colors.ink900,
    justifyContent: 'flex-end',
    ...shadows.hero,
  },
  watermark: {
    position: 'absolute',
    right: -34,
    bottom: -44,
  },
  copy: {
    padding: spacing.xl,
    paddingRight: '16%',
  },
  eyebrow: {
    ...typography.label,
    letterSpacing: 0.4,
    color: 'rgba(255, 255, 255, 0.75)',
  },
  headline: {
    ...typography.title1,
    fontSize: 21,
    lineHeight: 26,
    color: colors.textOnDark,
    marginTop: spacing.xs,
  },
  subhead: {
    ...typography.footnote,
    color: colors.onDarkSecondary,
    marginTop: 2,
  },
  ctaButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 40,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
  },
  ctaLabel: {
    ...typography.headline,
    fontSize: 14,
    color: colors.ink900,
  },
});
