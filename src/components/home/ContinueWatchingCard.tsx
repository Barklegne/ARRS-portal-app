import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { ProgressBar } from '@/components/common/ProgressBar';
import { SectionHeading } from '@/components/common/SectionHeading';
import { surfaceStyles } from '@/components/common/Surface';
import { colors, radius, spacing, typography } from '@/theme';
import type { ContinueWatchingItem } from '@/types/meeting';

const THUMB_WIDTH = 128;
const THUMB_HEIGHT = 86;
/**
 * The supplied still bakes a full player UI (title, controls) into the
 * frame. Rendering it oversized and clipped keeps the crop on the anatomy
 * at the frame's right and lets the app's own UI carry the information.
 */
const THUMB_FOCUS_SCALE = 2;

interface ContinueWatchingCardProps {
  item: ContinueWatchingItem;
  onResume: () => void;
  onOptions: () => void;
}

/**
 * Media, treated as media: the session still leads, with the watch progress
 * living on the image itself rather than in a separate widget row. The whole
 * card resumes playback — the one elevated white surface on Home.
 */
export function ContinueWatchingCard({ item, onResume, onOptions }: ContinueWatchingCardProps) {
  const percent = Math.round(item.progress * 100);

  return (
    <View>
      <SectionHeading title="Continue watching" />

      <PressableScale
        onPress={onResume}
        style={[surfaceStyles.elevated, styles.card]}
        accessibilityRole="button"
        accessibilityLabel={`Resume ${item.title}, ${item.timeRemaining}, ${percent} percent watched`}
      >
        <Thumbnail item={item} />

        <View style={styles.details}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.meta}>{`${item.timeRemaining} · ${percent}% watched`}</Text>
          <View style={styles.resumeRow}>
            <Feather name="play" size={12} color={colors.ink700} />
            <Text style={styles.resume}>Resume</Text>
          </View>
        </View>

        <Pressable
          onPress={onOptions}
          style={({ pressed }) => [styles.optionsButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={`More options for ${item.title}`}
          hitSlop={spacing.sm}
        >
          <Feather name="more-horizontal" size={18} color={colors.textTertiary} />
        </Pressable>
      </PressableScale>
    </View>
  );
}

/**
 * The media still with its progress overlaid along the bottom edge.
 *
 * The supplied artwork bakes a full player UI into its left half, so the
 * crop holds the anatomy on the image's right and lets the app's own UI do
 * the talking. Falls back to a tonal ink plate when no still exists.
 */
function Thumbnail({ item }: { item: ContinueWatchingItem }) {
  return (
    <View style={styles.thumbnail}>
      {item.thumbnail ? (
        <Image
          source={item.thumbnail}
          style={styles.thumbnailImage}
          contentFit="cover"
          transition={250}
          accessible={false}
        />
      ) : (
        <LinearGradient
          colors={[colors.ink800, colors.ink950]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      )}

      {/* Soft floor under the play chip and progress, whatever the still. */}
      <LinearGradient
        colors={['rgba(6, 20, 31, 0)', 'rgba(6, 20, 31, 0.55)']}
        locations={[0.45, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <View style={styles.playChip}>
        <Feather name="play" size={13} color={colors.ink900} style={styles.playGlyph} />
      </View>

      <View style={styles.thumbProgress}>
        <ProgressBar
          progress={item.progress}
          height={3}
          trackColor="rgba(255, 255, 255, 0.28)"
          accessibilityLabel={`${item.title} watch progress`}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md + 2,
  },
  thumbnail: {
    width: THUMB_WIDTH,
    height: THUMB_HEIGHT,
    borderRadius: radius.sm,
    overflow: 'hidden',
    backgroundColor: colors.ink900,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbnailImage: {
    position: 'absolute',
    // Anchored hard right: the clip window sits on the frame's anatomy and
    // fully excludes the baked-in player text at the frame's left.
    right: 0,
    width: THUMB_WIDTH * THUMB_FOCUS_SCALE,
    // 16:9 of the focus width, centred vertically inside the clip.
    height: (THUMB_WIDTH * THUMB_FOCUS_SCALE * 9) / 16,
    top: (THUMB_HEIGHT - (THUMB_WIDTH * THUMB_FOCUS_SCALE * 9) / 16) / 2,
  },
  playChip: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playGlyph: {
    marginLeft: 2,
  },
  thumbProgress: {
    position: 'absolute',
    left: spacing.sm,
    right: spacing.sm,
    bottom: spacing.sm,
  },
  details: {
    flex: 1,
    alignSelf: 'stretch',
    justifyContent: 'center',
    paddingRight: spacing['2xl'],
  },
  title: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  meta: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  resumeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  resume: {
    ...typography.footnote,
    fontWeight: '600',
    color: colors.ink700,
  },
  optionsButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
  },
  pressed: {
    opacity: 0.5,
  },
});
