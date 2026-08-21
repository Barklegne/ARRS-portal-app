import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { colors, radius, shadows, spacing, typography } from '@/theme';
import type { CaseChallengeTeaser } from '@/types/meeting';

/** Fraction of the banner the X-ray artwork occupies before dissolving into ink. */
const ARTWORK_WIDTH = '52%';

interface KeyCaseChallengeBannerProps {
  challenge: CaseChallengeTeaser;
  onPress: () => void;
}

/**
 * Key Case Challenge, elevated from a portal menu item into a wide editorial
 * feature. The supplied artwork bakes its own headline into its right half,
 * so only the X-ray photography survives the crop — anchored left, dissolved
 * into ink by a directional scrim — while native UI owns every word. Gold
 * appears twice, exactly: the eyebrow and the CTA.
 */
export function KeyCaseChallengeBanner({ challenge, onPress }: KeyCaseChallengeBannerProps) {
  return (
    <PressableScale
      onPress={onPress}
      haptic
      scaleTo={0.99}
      style={styles.banner}
      accessibilityRole="button"
      accessibilityLabel={`${challenge.eyebrow}. ${challenge.title} ${challenge.subtitle}`}
      accessibilityHint="Opens the challenge"
    >
      {challenge.artwork && (
        <View style={styles.artworkFrame} pointerEvents="none">
          <Image
            source={challenge.artwork}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            contentPosition="left center"
            transition={250}
            accessible={false}
          />
          {/* The X-ray dissolves into the banner's ink field — no hard seam,
              and the asset's baked-in callout circle never reaches the copy. */}
          <LinearGradient
            colors={['rgba(6, 20, 31, 0)', 'rgba(6, 20, 31, 0.72)', colors.ink950]}
            locations={[0.2, 0.62, 0.95]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={StyleSheet.absoluteFill}
          />
        </View>
      )}

      <View style={styles.copy}>
        <Text style={styles.eyebrow}>{challenge.eyebrow}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {challenge.title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={2}>
          {challenge.subtitle}
        </Text>

        <View style={styles.cta}>
          <Text style={styles.ctaLabel}>{challenge.ctaLabel}</Text>
          <Feather name="chevron-right" size={15} color={colors.gold400} />
        </View>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    borderRadius: radius.xl,
    overflow: 'hidden',
    backgroundColor: colors.ink950,
    ...shadows.hero,
  },
  artworkFrame: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: ARTWORK_WIDTH,
  },
  copy: {
    flex: 1,
    // The copy column starts where the artwork begins dissolving, so words
    // always sit on ink rather than on ribs.
    marginLeft: '38%',
    paddingVertical: spacing.xl,
    paddingRight: spacing.xl,
  },
  eyebrow: {
    ...typography.label,
    color: colors.gold400,
  },
  title: {
    ...typography.title2,
    color: colors.textOnDark,
    marginTop: spacing.xs,
  },
  subtitle: {
    ...typography.footnote,
    color: colors.onDarkSecondary,
    marginTop: 2,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
    minHeight: 24,
  },
  ctaLabel: {
    ...typography.headline,
    fontSize: 14,
    color: colors.gold400,
  },
});
