import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


import { BrandLogo } from '@/components/portal/BrandLogo';
import { SplashBackdrop } from '@/components/splash/SplashBackdrop';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useThemedStyles } from '@/preferences/PreferencesProvider';
import { easings, spacing } from '@/theme';
import { text } from '@/theme/fonts';
import type { Palette } from '@/theme/palettes';
import type { MeetingEdition } from '@/types/portal';

/**
 * Timeline, in milliseconds.
 *
 * Entry: the night-sky atmosphere settles first, the ARRS Denver mark rises
 * onto it, the event identity follows, and the footer signature closes the
 * scene.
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
  meeting: MeetingEdition;
  /** Fired as the exit begins — Home starts its entry cascade on this. */
  onExitStart: () => void;
  /** Fired once the exit has finished and the splash can unmount. */
  onFinish: () => void;
}

export function BrandedSplash({ meeting, onExitStart, onFinish }: BrandedSplashProps) {
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();
  const styles = useThemedStyles(makeStyles);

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

  // Atmosphere settles with a slow zoom-out; it dissolves first on exit.
  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdrop.value * (1 - contentExit.value),
    transform: reduceMotion ? [] : [{ scale: 1.08 - backdrop.value * 0.08 }],
  }));

  // The mark settles from a slightly smaller scale with a short rise.
  const logoStyle = useAnimatedStyle(() => ({
    opacity: branding.value,
    transform: reduceMotion
      ? []
      : [{ scale: 0.9 + branding.value * 0.1 }, { translateY: (1 - branding.value) * 10 }],
  }));

  const eventStyle = useAnimatedStyle(() => ({
    opacity: event.value * (1 - contentExit.value),
    transform: reduceMotion ? [] : [{ translateY: (1 - event.value) * 10 }],
  }));

  const footerStyle = useAnimatedStyle(() => ({
    opacity: footer.value * (1 - contentExit.value),
    transform: reduceMotion ? [] : [{ translateY: (1 - footer.value) * 6 }],
  }));

  // The canvas and the lockup leave last, lifting gently away as Home rises
  // into place underneath — the two motions read as one gesture.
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
      accessibilityLabel={`${meeting.portalName}. ${meeting.shortName} ${meeting.title}, ${meeting.city}, ${meeting.dateRange}`}
    >
      <Animated.View style={[StyleSheet.absoluteFill, backdropStyle]} pointerEvents="none">
        <SplashBackdrop />
      </Animated.View>

      <Animated.View style={[styles.content, lockupStyle]} pointerEvents="none">
        <Animated.View style={logoStyle}>
          <BrandLogo width={232} />
        </Animated.View>

        <Animated.View style={[styles.event, eventStyle]}>
          {/* The logo carries the city and dates; the splash adds only the portal's name. */}
          <Text style={styles.portalName}>{meeting.portalName}</Text>
        </Animated.View>
      </Animated.View>

      <Animated.View
        style={[styles.footer, { paddingBottom: insets.bottom + spacing['2xl'] }, footerStyle]}
        pointerEvents="none"
      >
        <Text style={styles.footerText}>
          Connect<Text style={styles.eventDot}>{'  ·  '}</Text>Learn
          <Text style={styles.eventDot}>{'  ·  '}</Text>Advance
        </Text>
      </Animated.View>
    </Animated.View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    container: {
      ...StyleSheet.absoluteFill,
      backgroundColor: c.bg,
    },
    content: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingBottom: '12%',
    },
    event: {
      alignItems: 'center',
      marginTop: spacing['3xl'],
    },
    portalName: {
      ...text.title3,
      fontSize: 19,
      lineHeight: 24,
      color: c.text,
    },
    eventDot: {
      color: c.accentText,
    },
    footer: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      alignItems: 'center',
    },
    footerText: {
      ...text.eyebrow,
      color: c.textTertiary,
    },
  });
