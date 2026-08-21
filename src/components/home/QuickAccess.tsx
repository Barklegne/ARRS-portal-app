import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { ContourWash } from '@/components/common/ContourWash';
import { PressableScale } from '@/components/common/PressableScale';
import { surfaceStyles } from '@/components/common/Surface';
import { accentPalette, colors, radius, spacing, typography } from '@/theme';
import type { QuickAccessItem } from '@/types/meeting';

interface QuickAccessProps {
  items: QuickAccessItem[];
  onSelect: (item: QuickAccessItem) => void;
}

/**
 * The attendee's two highest-value shortcuts, sitting directly under the
 * hero without a heading — they read as part of the "right now" cluster.
 * Elevated utility tiles carrying the same accent seats and contour wash as
 * Explore's discovery grid, so the shortcut language is one system app-wide.
 */
export function QuickAccess({ items, onSelect }: QuickAccessProps) {
  return (
    <View style={styles.row}>
      {items.map((item) => (
        <QuickAccessTile key={item.id} item={item} onPress={() => onSelect(item)} />
      ))}
    </View>
  );
}

function QuickAccessTile({ item, onPress }: { item: QuickAccessItem; onPress: () => void }) {
  const accent = accentPalette[item.accent ?? 'blue'];

  return (
    <PressableScale
      onPress={onPress}
      scaleTo={0.98}
      style={[surfaceStyles.elevated, styles.tile]}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}, ${item.subtitle}`}
    >
      {/* The wash clips inside its own rounded layer so the card's iOS
          shadow — which overflow:hidden would swallow — stays intact. */}
      <View style={styles.washClip} pointerEvents="none">
        <ContourWash color={accent.glyph} height={36} />
      </View>

      <View style={[styles.iconSeat, { backgroundColor: accent.seat }]}>
        <Feather name={item.icon} size={17} color={accent.glyph} />
      </View>
      <View>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {item.subtitle}
        </Text>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  tile: {
    flex: 1,
    padding: spacing.lg,
    // The foot is the contour band's reserved lane — the wash stays
    // dominant without ever running through the subtitle.
    paddingBottom: spacing['3xl'],
    gap: spacing.md,
    minHeight: 104,
    justifyContent: 'space-between',
  },
  washClip: {
    ...StyleSheet.absoluteFill,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  iconSeat: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
