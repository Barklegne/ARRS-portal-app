import { useEffect } from 'react';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text } from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SplashWordmark } from '@/components/splash/SplashWordmark';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors, easings, spacing, typography } from '@/theme';
import type { Meeting } from '@/types/meeting';

import splashBackground from '@/assets/images/splash-background.png';

/**
 * Timeline, in milliseconds.
 *
 * Entry: the Pittsburgh atmosphere settles first, the lockup cascades onto
 * it, the event identity follows, and the footer signature closes the scene.
 *
 * Exit — the signature part: this is a handoff, not a cut. `onExitStart`
 * fires the moment the exit begins so Home's cascade is already running
 * underneath; the artwork, event line and footer dissolve first, then the
 * canvas and lockup lift away, revealing a Home that is mid-motion rather
 * than a finished screen popping in.
 */
const TIMELINE = {
  backdrop: { delay: 0, duration: 900 },
  branding: { delay: 150, duration: 850 },
  event: { delay: 750, duration: 560 },
  footer: { delay: 1150, duration: 500 },
  // ~1.95s of splash, then a ~half-second layered handoff into Home — long
  // enough to land as intentional, never long enough to feel like waiting.
  contentExit: { delay: 1950, duration: 460 },
  canvasExit: { delay: 2130, duration: 520 },
} as const;

/** With Reduce Motion on, content appears immediately, holds, and fades. */
const REDUCED_TIMELINE = { hold: 1400, exit: 280 } as const;

interface BrandedSplashProps {
  meeting: Meeting;
  /** Fired as the exit begins — Home starts its entry cascade on this. */
  onExitStart: () => void;
  /** Fired once the exit has finished and the splash can unmount. */
  onFinish: () => void;
}

export function BrandedSplash({ meeting, onExitStart, onFinish }: BrandedSplashProps) {
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();

  const backdrop = useSharedValue(0);
  const branding = useSharedValue(0);
  const event = useSharedValue(0);
  const footer = useSharedValue(0);
  const contentExit = useSharedValue(0);
  const canvasExit = useSharedValue(0);

  useEffect(() => {
    // Wait for the motion preference so the timeline is chosen exactly once.
    if (reduceMotion === null) return;

    const exitStart = () => onExitStart();
    const finish = () => onFinish();

    if (reduceMotion) {
      backdrop.value = 1;
      branding.value = 1;
      event.value = 1;
      footer.value = 1;
      contentExit.value = withDelay(
        REDUCED_TIMELINE.hold,
        withTiming(1, { duration: REDUCED_TIMELINE.exit }, (done) => {
          if (done) runOnJS(exitStart)();
        }),
      );
      canvasExit.value = withDelay(
        REDUCED_TIMELINE.hold,
        withTiming(1, { duration: REDUCED_TIMELINE.exit }, (done) => {
          if (done) runOnJS(finish)();
        }),
      );
      return;
    }

    const enter = (step: { delay: number; duration: number }) =>
      withDelay(step.delay, withTiming(1, { duration: step.duration, easing: easings.enter }));

    backdrop.value = enter(TIMELINE.backdrop);
    branding.value = enter(TIMELINE.branding);
    event.value = enter(TIMELINE.event);
    footer.value = enter(TIMELINE.footer);

    contentExit.value = withDelay(
      TIMELINE.contentExit.delay,
      withTiming(1, { duration: TIMELINE.contentExit.duration, easing: easings.exit }),
    );
    // Home's reveal is keyed to the very start of the exit, not its end.
    const exitStartTimer = setTimeout(exitStart, TIMELINE.contentExit.delay);

    canvasExit.value = withDelay(
      TIMELINE.canvasExit.delay,
      withTiming(1, { duration: TIMELINE.canvasExit.duration, easing: easings.exit }, (done) => {
        if (done) runOnJS(finish)();
      }),
    );

    return () => clearTimeout(exitStartTimer);
    // Shared values are stable; the sequence runs once on mount.
  }, [backdrop, branding, canvasExit, contentExit, event, footer, onExitStart, onFinish, reduceMotion]);

  // Atmosphere settles with a slow zoom-out and the faintest rise; it
  // dissolves first on exit.
  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdrop.value * (1 - contentExit.value),
    transform: reduceMotion
      ? []
      : [{ scale: 1.05 - backdrop.value * 0.05 }, { translateY: (1 - backdrop.value) * 12 }],
  }));

  const eventStyle = useAnimatedStyle(() => ({
    opacity: event.value * (1 - contentExit.value),
    transform: reduceMotion ? [] : [{ translateY: (1 - event.value) * 10 }],
  }));

  const footerStyle = useAnimatedStyle(() => ({
    opacity: footer.value * (1 - contentExit.value),
    transform: reduceMotion ? [] : [{ translateY: (1 - footer.value) * 6 }],
  }));

  // The paper canvas and the lockup leave last, lifting gently away as Home
  // rises into place underneath — the two motions read as one gesture.
  const canvasStyle = useAnimatedStyle(() => ({
    opacity: 1 - canvasExit.value,
  }));

  const lockupStyle = useAnimatedStyle(() => ({
    transform: reduceMotion ? [] : [{ translateY: canvasExit.value * -24 }],
  }));

  return (
    <Animated.View
      style={[styles.container, canvasStyle]}
      accessibilityViewIsModal
      accessibilityLabel={`ARRS Portal. ${meeting.edition}, ${meeting.city}, ${meeting.dateRange}`}
    >
      <Animated.View style={[StyleSheet.absoluteFill, backdropStyle]}>
        <Image
          source={splashBackground}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessible={false}
          pointerEvents="none"
        />
        {/* Atmosphere: keeps the upper half a clean field for the lockup and
            lets the artwork emerge from the lower half instead of shouting. */}
        <LinearGradient
          colors={[colors.paper, 'rgba(248, 249, 251, 0.94)', 'rgba(248, 249, 251, 0.55)', 'rgba(248, 249, 251, 0)']}
          locations={[0, 0.36, 0.52, 0.68]}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
      </Animated.View>

      <Animated.View style={[styles.content, lockupStyle]} pointerEvents="none">
        <SplashWordmark progress={branding} reduceMotion={!!reduceMotion} />

        <Animated.View style={[styles.event, eventStyle]}>
          <Text style={styles.eventEdition}>{meeting.edition}</Text>
          <Text style={styles.eventDetail}>
            {meeting.city}
            <Text style={styles.eventDot}>{'  ·  '}</Text>
            {meeting.dateRange}
          </Text>
        </Animated.View>
      </Animated.View>

      {/* The finishing moment: the society's promise, held quietly at the
          bottom edge. Gold appears here only as the two separating points. */}
      <Animated.View
        style={[styles.footer, { paddingBottom: insets.bottom + spacing['2xl'] }, footerStyle]}
        pointerEvents="none"
      >
        <Text style={styles.footerText}>
          Connect<Text style={styles.footerDot}>{'  ·  '}</Text>Learn
          <Text style={styles.footerDot}>{'  ·  '}</Text>Advance
        </Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.paper,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    // One centre of gravity in the upper-middle of the screen; the lower
    // half belongs to the artwork and the footer signature.
    paddingTop: '27%',
  },
  event: {
    alignItems: 'center',
    marginTop: spacing['4xl'],
  },
  eventEdition: {
    ...typography.title2,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.1,
    color: colors.textPrimary,
  },
  eventDetail: {
    ...typography.footnote,
    fontSize: 13.5,
    lineHeight: 19,
    letterSpacing: 0.2,
    color: colors.textSecondary,
    marginTop: 6,
  },
  eventDot: {
    color: colors.gold600,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
  },
  footerText: {
    ...typography.label,
    fontSize: 12.5,
    letterSpacing: 1,
    fontWeight: '500',
    color: colors.textSecondary,
    opacity: 0.9,
  },
  footerDot: {
    color: colors.gold600,
  },
});
