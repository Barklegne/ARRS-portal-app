import { type ReactNode, useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useThemedStyles } from '@/preferences/PreferencesProvider';
import { durations, easings, radius, shadows, spacing, springs } from '@/theme';
import { text } from '@/theme/fonts';
import type { Palette } from '@/theme/palettes';

/** Drag distance past which releasing dismisses the sheet. */
const DISMISS_DISTANCE = 90;
/** Off-screen resting offset before the sheet's height is measured. */
const HIDDEN_OFFSET = 480;

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

/**
 * A native-feeling modal bottom sheet: dimmed backdrop, grabber, soft spring
 * entrance, and drag-to-dismiss. Built on the Reanimated + Gesture Handler
 * already in the project rather than a sheet library. With Reduce Motion on
 * it simply fades.
 */
export function BottomSheet({ visible, onClose, title, children }: BottomSheetProps) {
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion() ?? false;
  const styles = useThemedStyles(makeStyles);

  // Kept mounted through the exit animation, then unmounted. Mounting is a
  // render-time state adjustment so the effect below only drives animation.
  const [mounted, setMounted] = useState(visible);
  if (visible && !mounted) setMounted(true);

  const progress = useSharedValue(0);
  const drag = useSharedValue(0);
  const sheetHeight = useSharedValue(HIDDEN_OFFSET);

  const unmount = useCallback(() => setMounted(false), []);

  useEffect(() => {
    if (visible) {
      progress.value = reduceMotion
        ? withTiming(1, { duration: durations.base })
        : withSpring(1, springs.sheet);
      return;
    }
    progress.value = withTiming(
      0,
      { duration: durations.base, easing: easings.exit },
      (done) => {
        if (done) runOnJS(unmount)();
      },
    );
  }, [progress, reduceMotion, unmount, visible]);

  const pan = Gesture.Pan()
    .onUpdate((event) => {
      drag.value = Math.max(0, event.translationY);
    })
    .onEnd((event) => {
      if (drag.value > DISMISS_DISTANCE || event.velocityY > 900) {
        // Spring the drag home underneath the exit; progress dominates the
        // translation, and the next open starts from a clean offset.
        drag.value = withSpring(0, springs.sheet);
        runOnJS(onClose)();
      } else {
        drag.value = withSpring(0, springs.sheet);
      }
    });

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: progress.value * 0.55,
  }));

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: reduceMotion
          ? 0
          : (1 - progress.value) * sheetHeight.value + drag.value,
      },
    ],
    opacity: reduceMotion ? progress.value : 1,
  }));

  if (!mounted) return null;

  return (
    <View style={styles.overlay} pointerEvents="box-none">
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <View
          style={StyleSheet.absoluteFill}
          onTouchEnd={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close"
        />
      </Animated.View>

      <GestureDetector gesture={pan}>
        <Animated.View
          style={[styles.sheet, { paddingBottom: insets.bottom + spacing.lg }, sheetStyle]}
          onLayout={(event) => {
            sheetHeight.value = event.nativeEvent.layout.height;
          }}
          accessibilityViewIsModal
        >
          <View style={styles.grabber} />
          {title && <Text style={styles.title}>{title}</Text>}
          {children}
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    overlay: {
      ...StyleSheet.absoluteFill,
      justifyContent: 'flex-end',
      zIndex: 100,
    },
    backdrop: {
      ...StyleSheet.absoluteFill,
      backgroundColor: c.scrim,
    },
    sheet: {
      backgroundColor: c.surface,
      borderTopLeftRadius: radius.xl,
      borderTopRightRadius: radius.xl,
      borderWidth: c.scheme === 'dark' ? StyleSheet.hairlineWidth : 0,
      borderColor: c.border,
      paddingTop: spacing.sm,
      paddingHorizontal: spacing.lg,
      ...shadows.sheet,
    },
    grabber: {
      alignSelf: 'center',
      width: 36,
      height: 5,
      borderRadius: radius.pill,
      backgroundColor: c.borderStrong,
      marginBottom: spacing.md,
    },
    title: {
      ...text.eyebrow,
      color: c.textTertiary,
      marginBottom: spacing.md,
      paddingHorizontal: spacing.xs,
    },
  });
