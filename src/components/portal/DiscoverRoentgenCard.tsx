import { useEffect } from 'react';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { PressableScale } from '@/components/common/PressableScale';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { easings, radius, spacing } from '@/theme';
import { text } from '@/theme/fonts';
import type { FeaturedGame } from '@/types/portal';

interface DiscoverRoentgenCardProps {
  game: FeaturedGame;
  /** Card height; Mosaic uses it as its anchor tile at a different size. */
  height?: number;
  /** Carousel slide: smaller title and action. */
  compact?: boolean;
}

/** The medal's diameter as a fraction of the card's height. */
const MEDAL_SCALE = 0.64;
/**
 * How much of the stage artwork shows through the navy card. The supplied
 * gold arc is very bright; at full strength it competes with the medal.
 */
const STAGE_OPACITY = 0.5;

/**
 * Discover Roentgen, featured as part of the portal rather than as an app to
 * download. It is deliberately the one surface that does not follow the
 * scheme: a navy stage lit by a gold arc, with the Röntgen medal — the
 * game's prize — standing on its reflection. It stands out through gold and
 * craft rather than through colour noise.
 */
export function DiscoverRoentgenCard({ game, height = 212, compact = false }: DiscoverRoentgenCardProps) {
  const router = useRouter();
  const reduceMotion = useReducedMotion() ?? false;
  const arrival = useSharedValue(reduceMotion ? 1 : 0);
  const medal = Math.round(height * MEDAL_SCALE);

  // The medal settles onto its stage once, shortly after the card appears.
  useEffect(() => {
    arrival.value = reduceMotion
      ? 1
      : withDelay(420, withTiming(1, { duration: 800, easing: easings.enter }));
  }, [arrival, reduceMotion]);

  const medalStyle = useAnimatedStyle(() => ({
    opacity: arrival.value,
    transform: [{ translateY: (1 - arrival.value) * 14 }, { scale: 0.94 + arrival.value * 0.06 }],
  }));

  return (
    <PressableScale
      onPress={() => router.push(game.href)}
      haptic
      scaleTo={0.98}
      style={[styles.card, { height }]}
      accessibilityRole="button"
      accessibilityLabel={`${game.name}. ${game.tagline}`}
      accessibilityHint={game.ctaLabel}
    >
      <Image
        source={game.stage}
        style={[StyleSheet.absoluteFill, { opacity: STAGE_OPACITY }]}
        contentFit="cover"
        contentPosition="right"
        accessible={false}
      />
      {/* Deepens the left of the stage so the copy reads cleanly. */}
      <LinearGradient
        colors={['rgba(6, 16, 36, 0.7)', 'rgba(6, 16, 36, 0)']}
        locations={[0.15, 0.6]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <Animated.View
        style={[styles.medalWrap, { width: medal, height: medal, top: (height - medal) / 2 + 6 }, medalStyle]}
        pointerEvents="none"
      >
        <Image source={game.medal} style={styles.medal} contentFit="contain" accessible={false} />
      </Animated.View>

      <View style={[styles.content, compact && styles.contentCompact]}>
        <View style={styles.badge}>
          <Feather name="star" size={11} color="#1A1203" />
          <Text style={styles.badgeLabel}>{game.badge}</Text>
        </View>

        {/* A row with a fixed spacer gives the copy a definite width (the
            right of the card belongs to the medal), so the tagline wraps. */}
        <View style={styles.copyRow}>
          <View style={styles.copy}>
            <Text
              style={[styles.title, compact && styles.titleCompact]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
            >
              {game.name}
            </Text>
            <Text style={styles.tagline} numberOfLines={compact ? 2 : undefined}>
              {game.tagline}
            </Text>
          </View>
          <View style={{ width: medal - spacing.sm }} />
        </View>

        <View style={[styles.cta, compact && styles.ctaCompact]}>
          <Feather name="play" size={14} color="#0B1530" />
          <Text style={styles.ctaLabel}>{game.ctaLabel}</Text>
        </View>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    overflow: 'hidden',
    // The stage's own navy, so dimming the artwork deepens it rather than greying it.
    backgroundColor: '#061230',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(214, 226, 245, 0.28)',
  },
  medalWrap: {
    position: 'absolute',
    right: spacing.md,
  },
  medal: {
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    padding: spacing.xl,
    justifyContent: 'space-between',
  },
  contentCompact: {
    padding: spacing.lg,
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: radius.pill,
    backgroundColor: '#E8BB63',
  },
  badgeLabel: {
    ...text.eyebrow,
    fontSize: 10,
    letterSpacing: 1.1,
    color: '#1A1203',
  },
  copyRow: {
    flexDirection: 'row',
  },
  copy: {
    flex: 1,
    minWidth: 0,
    gap: spacing.xs + 2,
  },
  title: {
    ...text.title1,
    fontSize: 23,
    lineHeight: 28,
    color: '#FFFFFF',
  },
  titleCompact: {
    fontSize: 19,
    lineHeight: 23,
  },
  tagline: {
    ...text.footnote,
    // Natural line height: with a fixed one, iOS (RN 0.86) lays this text
    // out as two lines but draws only the first.
    lineHeight: undefined,
    color: 'rgba(237, 241, 247, 0.78)',
  },
  cta: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingHorizontal: spacing.lg,
    minHeight: 38,
    borderRadius: radius.pill,
    backgroundColor: '#FFFFFF',
  },
  ctaCompact: {
    minHeight: 34,
  },
  ctaLabel: {
    ...text.footnoteStrong,
    color: '#0B1530',
  },
});
