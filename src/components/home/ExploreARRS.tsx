import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SectionHeading } from '@/components/common/SectionHeading';
import { surfaceStyles } from '@/components/common/Surface';
import { accentPalette, colors, radius, spacing, typography } from '@/theme';
import type { ExploreDestination } from '@/types/meeting';

const ICON_SEAT = 30;

interface ExploreARRSProps {
  destinations: ExploreDestination[];
  onSelect: (destination: ExploreDestination) => void;
  onSeeAll: () => void;
}

/**
 * Meeting content as a quiet grouped list — single-line rows, monochrome
 * glyphs, counts as trailing details. Discovery that invites without
 * shouting.
 */
export function ExploreARRS({ destinations, onSelect, onSeeAll }: ExploreARRSProps) {
  return (
    <View>
      <SectionHeading title="Explore ARRS" action={{ label: 'See all', onPress: onSeeAll }} />

      <View style={[surfaceStyles.inset, styles.group]}>
        {destinations.map((destination, index) => (
          <ExploreRow
            key={destination.id}
            destination={destination}
            showDivider={index > 0}
            onPress={() => onSelect(destination)}
          />
        ))}
      </View>
    </View>
  );
}

function ExploreRow({
  destination,
  showDivider,
  onPress,
}: {
  destination: ExploreDestination;
  showDivider: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      accessibilityRole="button"
      accessibilityLabel={
        destination.detailLabel
          ? `${destination.title}, ${destination.detailLabel}`
          : destination.title
      }
    >
      {/* Inset divider: the rule starts under the copy, not the glyph. */}
      {showDivider && <View style={styles.divider} />}

      <IconSeat destination={destination} />
      <Text style={styles.title}>{destination.title}</Text>
      {destination.detail && <Text style={styles.detail}>{destination.detail}</Text>}
      <Feather name="chevron-right" size={16} color={colors.textTertiary} />
    </Pressable>
  );
}

/** Accented icon seat — the same voice as Explore's discovery tiles. */
function IconSeat({ destination }: { destination: ExploreDestination }) {
  const accent = accentPalette[destination.accent ?? 'blue'];
  return (
    <View style={[styles.iconSeat, { backgroundColor: accent.seat }]}>
      <Feather name={destination.icon} size={15} color={accent.glyph} />
    </View>
  );
}

const DIVIDER_INSET = spacing.lg + ICON_SEAT + spacing.md;

const styles = StyleSheet.create({
  group: {
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    minHeight: 56,
  },
  iconSeat: {
    width: ICON_SEAT,
    height: ICON_SEAT,
    borderRadius: radius.sm - 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    position: 'absolute',
    top: 0,
    left: DIVIDER_INSET,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.hairline,
  },
  title: {
    ...typography.body,
    fontWeight: '500',
    color: colors.textPrimary,
    flex: 1,
  },
  detail: {
    ...typography.footnote,
    color: colors.textTertiary,
    fontVariant: ['tabular-nums'],
  },
  rowPressed: {
    backgroundColor: colors.mistPressed,
  },
});
