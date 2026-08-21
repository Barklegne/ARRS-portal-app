import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { AvatarStack } from '@/components/explore/AvatarStack';
import { colors, radius, shadows, spacing, typography } from '@/theme';
import type { ExploreFeaturedTopic } from '@/types/meeting';

interface FeaturedTopicCardProps {
  topic: ExploreFeaturedTopic;
  onPress: () => void;
}

/**
 * The Featured Today editorial hero — Explore's visual centerpiece. The
 * artwork was composed with negative space on its left, so the copy column
 * sits in that quiet field over a directional scrim while the imagery stays
 * dramatic on the right. Same construction as Home's session hero; contrast
 * never depends on text shadows.
 */
export function FeaturedTopicCard({ topic, onPress }: FeaturedTopicCardProps) {
  return (
    <PressableScale
      onPress={onPress}
      haptic
      scaleTo={0.99}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`${topic.eyebrow}: ${topic.title}. ${topic.description}. ${topic.speakerCount}`}
      accessibilityHint="Opens the topic"
    >
      {topic.artwork ? (
        <Image
          source={topic.artwork}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          contentPosition="right center"
          transition={250}
          accessible={false}
          pointerEvents="none"
        />
      ) : (
        <LinearGradient
          colors={[colors.ink950, colors.ink900, colors.ink800]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      )}

      {/* The left half is a guaranteed quiet field for the copy, dissolving
          toward the artwork's focal imagery on the right. */}
      <LinearGradient
        colors={[
          'rgba(4, 13, 22, 0.94)',
          'rgba(4, 13, 22, 0.78)',
          'rgba(4, 13, 22, 0.34)',
          'rgba(4, 13, 22, 0)',
        ]}
        locations={[0, 0.4, 0.66, 0.9]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      {/* A low wash seats the avatar/CTA row on ink at every crop. */}
      <LinearGradient
        colors={['rgba(4, 13, 22, 0)', 'rgba(4, 13, 22, 0.6)']}
        locations={[0.45, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <View style={styles.body}>
        <Text style={styles.eyebrow}>{topic.eyebrow}</Text>
        <Text style={styles.title}>{topic.title}</Text>
        <Text style={styles.description} numberOfLines={1}>
          {topic.description}
        </Text>

        <View style={styles.footer}>
          <View style={styles.presence}>
            <AvatarStack
              speakers={topic.speakers}
              extraCount={topic.extraSpeakers}
              ringColor={colors.ink950}
              onDark
            />
            <Text style={styles.speakerCount} numberOfLines={1}>
              {topic.speakerCount}
            </Text>
          </View>

          {/* The card's unmistakable tap target; the whole surface presses. */}
          <View style={styles.cta}>
            <Text style={styles.ctaLabel}>{topic.ctaLabel}</Text>
            <Feather name="chevron-right" size={15} color={colors.ink900} />
          </View>
        </View>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.hero,
    overflow: 'hidden',
    backgroundColor: colors.ink950,
    ...shadows.hero,
  },
  body: {
    padding: spacing.xl,
  },
  eyebrow: {
    ...typography.label,
    color: colors.gold400,
  },
  title: {
    ...typography.title1,
    color: colors.textOnDark,
    marginTop: spacing.sm,
    // The title stays inside the scrim's quiet field at every width.
    maxWidth: '62%',
  },
  description: {
    ...typography.footnote,
    color: colors.onDarkSecondary,
    marginTop: spacing.sm,
    maxWidth: '74%',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginTop: spacing['2xl'],
  },
  presence: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
  },
  speakerCount: {
    ...typography.footnote,
    color: colors.onDarkSecondary,
    flexShrink: 1,
  },
  // The gold contextual action — same voice as Home's hero CTA.
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 38,
    paddingLeft: spacing.lg,
    paddingRight: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
  },
  ctaLabel: {
    ...typography.headline,
    fontSize: 14,
    color: colors.ink900,
  },
});
