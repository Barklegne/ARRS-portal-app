import { useCallback, useEffect, useRef, useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  type SharedValue,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

import { Button } from '@/components/common/Button';
import { PressableScale } from '@/components/common/PressableScale';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { initialsFor } from '@/utils/initials';
import { colors, radius, screenPadding, shadows, spacing, typography } from '@/theme';
import type { FeaturedSession } from '@/types/meeting';

const SLIDE_GAP = spacing.md;
/** How long each slide holds before the hero quietly advances. */
const AUTO_ADVANCE_MS = 6000;
/** Horizontal artwork drift across a slide transition, in points. */
const PARALLAX_SHIFT = 22;
const HEADSHOT_SIZE = 28;

interface FeaturedSessionsProps {
  sessions: FeaturedSession[];
  onSessionPress: (session: FeaturedSession) => void;
  onPrimaryAction: (session: FeaturedSession) => void;
}

/**
 * The dynamic hero: the attendee's actual Up Next session first, followed by
 * a small set of editorial picks. It rotates slowly and continuously; a
 * touch only pauses the rotation for one interval, so the attendee always
 * has control without the hero ever going still.
 */
export function FeaturedSessions({
  sessions,
  onSessionPress,
  onPrimaryAction,
}: FeaturedSessionsProps) {
  const { width } = useWindowDimensions();
  const slideWidth = width - screenPadding * 2;
  const interval = slideWidth + SLIDE_GAP;

  const reduceMotion = useReducedMotion() ?? false;
  const scrollX = useSharedValue(0);
  const scrollRef = useRef<Animated.ScrollView>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  // A touch pauses the rotation for one interval; it never stops for good.
  const lastTouch = useRef(0);
  const indexRef = useRef(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const handleBeginDrag = useCallback(() => {
    lastTouch.current = Date.now();
  }, []);

  const handleMomentumEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(event.nativeEvent.contentOffset.x / interval);
      indexRef.current = index;
      lastTouch.current = Date.now();
      setActiveIndex(Math.max(0, Math.min(index, sessions.length - 1)));
    },
    [interval, sessions.length],
  );

  useEffect(() => {
    if (reduceMotion || sessions.length < 2) return;

    const timer = setInterval(() => {
      // Give the attendee a full quiet interval after any touch before the
      // rotation resumes from wherever they left it.
      if (Date.now() - lastTouch.current < AUTO_ADVANCE_MS) return;
      const next = (indexRef.current + 1) % sessions.length;
      indexRef.current = next;
      setActiveIndex(next);
      scrollRef.current?.scrollTo({ x: next * interval, animated: true });
    }, AUTO_ADVANCE_MS);

    return () => clearInterval(timer);
  }, [interval, reduceMotion, sessions.length]);

  return (
    <View>
      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={interval}
        decelerationRate="fast"
        disableIntervalMomentum
        onScroll={scrollHandler}
        onScrollBeginDrag={handleBeginDrag}
        onMomentumScrollEnd={handleMomentumEnd}
        scrollEventThrottle={16}
        // Slides bleed to the physical screen edge while resting aligned to
        // the page gutter, so a swipe feels full-bleed but the layout stays
        // on the grid.
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {sessions.map((session, index) => (
          <FeaturedSessionCard
            key={session.id}
            session={session}
            index={index}
            slideWidth={slideWidth}
            interval={interval}
            scrollX={scrollX}
            reduceMotion={reduceMotion}
            onPress={() => onSessionPress(session)}
            onPrimaryAction={() => onPrimaryAction(session)}
          />
        ))}
      </Animated.ScrollView>

      {sessions.length > 1 && (
        <View style={styles.dots} accessibilityElementsHidden>
          {sessions.map((session, index) => (
            <Dot key={session.id} index={index} interval={interval} scrollX={scrollX} />
          ))}
        </View>
      )}

      {/* Screen-reader users get a plain position announcement instead of dots. */}
      <View accessibilityLiveRegion="polite" style={styles.srOnly}>
        <Text accessibilityLabel={`Featured session ${activeIndex + 1} of ${sessions.length}`} />
      </View>
    </View>
  );
}

interface FeaturedSessionCardProps {
  session: FeaturedSession;
  index: number;
  slideWidth: number;
  interval: number;
  scrollX: SharedValue<number>;
  reduceMotion: boolean;
  onPress: () => void;
  onPrimaryAction: () => void;
}

/**
 * One slide of the hero: an ink surface with the session artwork bleeding in
 * from the right behind a scrim, so the text column always sits on a quiet
 * field. The artwork drifts slightly against the scroll — enough depth to
 * feel alive, not enough to notice as an effect.
 */
function FeaturedSessionCard({
  session,
  index,
  slideWidth,
  interval,
  scrollX,
  reduceMotion,
  onPress,
  onPrimaryAction,
}: FeaturedSessionCardProps) {
  const artworkStyle = useAnimatedStyle(() => {
    if (reduceMotion) return { transform: [] };
    const shift = interpolate(
      scrollX.value,
      [(index - 1) * interval, index * interval, (index + 1) * interval],
      [PARALLAX_SHIFT, 0, -PARALLAX_SHIFT],
      Extrapolation.CLAMP,
    );
    return { transform: [{ translateX: shift }] };
  });

  return (
    <PressableScale
      onPress={onPress}
      haptic
      scaleTo={0.99}
      style={[styles.card, { width: slideWidth }]}
      accessibilityRole="button"
      accessibilityLabel={`${session.flag}: ${session.title}, ${session.startTime}, ${session.room}, ${session.speaker.name}`}
      accessibilityHint="Opens the session details"
    >
      <LinearGradient
        colors={[colors.ink950, colors.ink900, colors.ink800]}
        locations={[0, 0.5, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {session.artwork ? (
        <>
          <Animated.View style={[styles.artwork, artworkStyle]}>
            <Image
              source={session.artwork}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              contentPosition="right center"
              transition={250}
              accessible={false}
              pointerEvents="none"
            />
          </Animated.View>
          {/* The directional scrim: the card's left half is a guaranteed
              quiet field for typography, dissolving toward the artwork's
              focal region so the image stays rich. A low bottom wash seats
              the action row. Contrast never depends on text shadows. */}
          <LinearGradient
            colors={[
              colors.ink950,
              'rgba(6, 20, 31, 0.93)',
              'rgba(6, 20, 31, 0.5)',
              'rgba(6, 20, 31, 0)',
            ]}
            locations={[0, 0.44, 0.66, 0.86]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
          {/* The bottom wash runs deep enough that the divider, Details link
              and action row always sit on ink, not on anatomy. */}
          <LinearGradient
            colors={['rgba(6, 20, 31, 0)', 'rgba(6, 20, 31, 0.55)', 'rgba(6, 20, 31, 0.85)']}
            locations={[0.38, 0.68, 1]}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
        </>
      ) : (
        <Glow />
      )}

      <View style={styles.body}>
        <Text style={styles.flagRow}>
          <Text style={styles.flag}>{session.flag}</Text>
          {session.flagDetail ? (
            <Text style={styles.flagDetail}>{`  ·  ${session.flagDetail}`}</Text>
          ) : null}
        </Text>

        <Text style={styles.title} numberOfLines={2}>
          {session.title}
        </Text>

        <Text style={styles.data}>{`${session.startTime} · ${session.room}`.toUpperCase()}</Text>

        <View style={styles.speakerRow}>
          <SpeakerAvatar speaker={session.speaker} />
          <Text style={styles.speakerName} numberOfLines={1}>
            {session.speaker.name}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.actionRow}>
          {/* The one gold action in the app: the slide's highest-priority
              contextual step, echoing the gold status flag above it. */}
          <Button
            label={session.primaryAction}
            icon={session.primaryAction.startsWith('Find') ? 'map-pin' : 'plus'}
            variant="gold"
            compact
            haptic
            onPress={onPrimaryAction}
          />
          <Pressable
            onPress={onPress}
            style={({ pressed }) => [styles.detailsLink, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={`View details for ${session.title}`}
            hitSlop={spacing.sm}
          >
            <Text style={styles.detailsLabel}>Details</Text>
            <Feather name="chevron-right" size={16} color="rgba(255, 255, 255, 0.92)" />
          </Pressable>
        </View>
      </View>
    </PressableScale>
  );
}

/**
 * Speaker presence: the photograph when one exists, otherwise a typographic
 * initials mark on a muted ink surface — never a generic person glyph. Ready
 * for real headshots as a pure data change.
 */
function SpeakerAvatar({ speaker }: { speaker: FeaturedSession['speaker'] }) {
  if (speaker.avatar) {
    return (
      <Image source={speaker.avatar} style={styles.headshot} contentFit="cover" accessible={false} />
    );
  }

  return (
    <View style={[styles.headshot, styles.headshotFallback]} accessible={false}>
      <Text style={styles.headshotInitials}>{initialsFor(speaker.name)}</Text>
    </View>
  );
}

/** One dot of the page indicator; the active dot stretches and inks in. */
function Dot({
  index,
  interval,
  scrollX,
}: {
  index: number;
  interval: number;
  scrollX: SharedValue<number>;
}) {
  const style = useAnimatedStyle(() => {
    const position = scrollX.value / interval;
    const distance = Math.min(Math.abs(position - index), 1);
    return {
      width: 6 + (1 - distance) * 12,
      opacity: 0.35 + (1 - distance) * 0.65,
    };
  });

  return <Animated.View style={[styles.dot, style]} />;
}

/**
 * Tonal fallback for a session without artwork: a soft radiology-blue field
 * breathing in the card's upper right.
 */
function Glow() {
  return (
    <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <RadialGradient id="featuredGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor="#5E9BD6" stopOpacity={0.34} />
          <Stop offset="100%" stopColor="#5E9BD6" stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Circle cx="82%" cy="8%" r="65%" fill="url(#featuredGlow)" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  scroll: {
    // Counter the page gutter so swiping feels edge-to-edge.
    marginHorizontal: -screenPadding,
  },
  scrollContent: {
    paddingHorizontal: screenPadding,
    gap: SLIDE_GAP,
  },
  card: {
    borderRadius: radius.hero,
    overflow: 'hidden',
    backgroundColor: colors.ink900,
    ...shadows.hero,
  },
  artwork: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: -PARALLAX_SHIFT,
    // Wider than its resting crop so the parallax never exposes an edge.
    left: '30%',
  },
  body: {
    padding: spacing.xl,
  },
  flagRow: {
    ...typography.label,
  },
  flag: {
    color: colors.gold400,
  },
  flagDetail: {
    color: colors.onDarkSecondary,
  },
  title: {
    ...typography.title1,
    fontSize: 19,
    lineHeight: 24,
    color: colors.textOnDark,
    marginTop: spacing.sm,
    // The title lives inside the scrim's quiet field and never reaches the
    // artwork's focal region, at any supported width.
    paddingRight: '22%',
    // Two lines are always reserved so every slide keeps the same height.
    minHeight: 48,
  },
  data: {
    ...typography.data,
    color: colors.onDarkSecondary,
    marginTop: spacing.sm,
  },
  speakerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  headshot: {
    width: HEADSHOT_SIZE,
    height: HEADSHOT_SIZE,
    borderRadius: radius.pill,
  },
  headshotFallback: {
    backgroundColor: 'rgba(94, 155, 214, 0.22)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.onDarkHairline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headshotInitials: {
    ...typography.label,
    fontSize: 10,
    letterSpacing: 0.4,
    color: colors.textOnDark,
  },
  speakerName: {
    ...typography.footnote,
    color: colors.onDarkSecondary,
    flexShrink: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailsLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    minHeight: 44,
    paddingLeft: spacing.sm,
  },
  detailsLabel: {
    ...typography.footnote,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.92)',
  },
  pressed: {
    opacity: 0.5,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm - 2,
    marginTop: spacing.md,
  },
  dot: {
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.ink700,
  },
  srOnly: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
});
