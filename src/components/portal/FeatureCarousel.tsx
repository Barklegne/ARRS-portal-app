import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  type SharedValue,
} from 'react-native-reanimated';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useThemedStyles } from '@/preferences/PreferencesProvider';
import { radius, screenPadding, spacing } from '@/theme';
import type { Palette } from '@/theme/palettes';

/** How much of the neighbouring slide peeks in, hinting that it swipes. */
const PEEK = 18;
const GAP = spacing.md;
/** Time on each slide before auto-advancing. */
const AUTO_ADVANCE_MS = 6000;
/** After a manual swipe, wait this long before auto-advancing again. */
const RESUME_AFTER_TOUCH_MS = 9000;

interface FeatureCarouselProps {
  /** Slide height; every slide receives the full slide width. */
  height: number;
  accessibilityLabel: string;
  children: ReactNode;
}

/**
 * A swipeable, auto-advancing row of featured slides.
 *
 * Slides snap one at a time with the next one peeking in from the edge. As
 * the row moves, slides away from centre ease down to 94% scale and dim, and
 * the page indicator stretches toward the slide that is arriving — all
 * driven by one scroll offset on the UI thread.
 *
 * Auto-advance pauses the moment the attendee touches the row and resumes
 * after a while; with Reduce Motion it never runs.
 */
export function FeatureCarousel({ height, accessibilityLabel, children }: FeatureCarouselProps) {
  const { width } = useWindowDimensions();
  const styles = useThemedStyles(makeStyles);
  const reduceMotion = useReducedMotion() ?? false;
  const slides = Children.toArray(children);

  const slideWidth = width - screenPadding * 2 - PEEK;
  const interval = slideWidth + GAP;

  const scrollX = useSharedValue(0);
  const scrollRef = useRef<Animated.ScrollView>(null);
  const [index, setIndex] = useState(0);
  const [pausedUntil, setPausedUntil] = useState(0);

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollX.value = event.contentOffset.x;
  });

  useEffect(() => {
    if (reduceMotion || slides.length < 2) return;
    const delay = Math.max(AUTO_ADVANCE_MS, pausedUntil - Date.now());
    const timer = setTimeout(() => {
      const next = (index + 1) % slides.length;
      scrollRef.current?.scrollTo({ x: next * interval, animated: true });
      setIndex(next);
    }, delay);
    return () => clearTimeout(timer);
  }, [index, interval, pausedUntil, reduceMotion, slides.length]);

  return (
    <View accessibilityLabel={accessibilityLabel}>
      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={interval}
        disableIntervalMomentum
        onScrollBeginDrag={() => setPausedUntil(Date.now() + RESUME_AFTER_TOUCH_MS)}
        onMomentumScrollEnd={(event) =>
          setIndex(Math.round(event.nativeEvent.contentOffset.x / interval))
        }
        style={styles.scroller}
        contentContainerStyle={styles.track}
      >
        {slides.map((slide, slideIndex) => (
          <Slide
            key={slideIndex}
            index={slideIndex}
            interval={interval}
            scrollX={scrollX}
            style={{ width: slideWidth, height }}
          >
            {slide}
          </Slide>
        ))}
      </Animated.ScrollView>

      <View style={styles.dots} accessible={false} importantForAccessibility="no-hide-descendants">
        {slides.map((_, dotIndex) => (
          <Dot key={dotIndex} index={dotIndex} interval={interval} scrollX={scrollX} />
        ))}
      </View>
    </View>
  );
}

function Slide({
  index,
  interval,
  scrollX,
  style,
  children,
}: {
  index: number;
  interval: number;
  scrollX: SharedValue<number>;
  style: { width: number; height: number };
  children: ReactNode;
}) {
  const animatedStyle = useAnimatedStyle(() => {
    const distance = Math.abs(scrollX.value / interval - index);
    return {
      opacity: interpolate(distance, [0, 1], [1, 0.55], 'clamp'),
      transform: [{ scale: interpolate(distance, [0, 1], [1, 0.94], 'clamp') }],
    };
  });

  return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
}

const DOT = 6;
const DOT_ACTIVE = 20;

function Dot({
  index,
  interval,
  scrollX,
}: {
  index: number;
  interval: number;
  scrollX: SharedValue<number>;
}) {
  const styles = useThemedStyles(makeStyles);
  const animatedStyle = useAnimatedStyle(() => {
    const distance = Math.abs(scrollX.value / interval - index);
    return {
      width: interpolate(distance, [0, 1], [DOT_ACTIVE, DOT], 'clamp'),
      opacity: interpolate(distance, [0, 1], [1, 0.35], 'clamp'),
    };
  });

  return <Animated.View style={[styles.dot, animatedStyle]} />;
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    scroller: {
      // Bleed to the screen edges so slides can peek in from beyond the gutter.
      marginHorizontal: -screenPadding,
    },
    track: {
      paddingLeft: screenPadding,
      // The extra peek lets the last slide snap fully into place.
      paddingRight: screenPadding + PEEK,
      gap: GAP,
    },
    dots: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: spacing.xs + 2,
      marginTop: spacing.md,
    },
    dot: {
      height: DOT,
      borderRadius: radius.pill,
      backgroundColor: c.accentText,
    },
  });
