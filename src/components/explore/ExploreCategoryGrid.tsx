import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { ContourWash } from '@/components/common/ContourWash';
import { PressableScale } from '@/components/common/PressableScale';
import { AvatarStack } from '@/components/explore/AvatarStack';
import { accentPalette, colors, radius, shadows, spacing, typography } from '@/theme';
import type { ExploreCategoryTile } from '@/types/meeting';

interface ExploreCategoryGridProps {
  categories: ExploreCategoryTile[];
  onSelect: (category: ExploreCategoryTile) => void;
}

/**
 * The four primary discovery destinations as a 2-column grid. The tiles share
 * one white-card system; each carries a tinted icon seat and its contour
 * wash — individual character without a rainbow dashboard. Cards in a row
 * stretch to the taller sibling so the grid stays rectangular.
 */
export function ExploreCategoryGrid({ categories, onSelect }: ExploreCategoryGridProps) {
  const rows: ExploreCategoryTile[][] = [];
  for (let i = 0; i < categories.length; i += 2) {
    rows.push(categories.slice(i, i + 2));
  }

  return (
    <View style={styles.grid}>
      {rows.map((row) => (
        <View key={row[0].id} style={styles.row}>
          {row.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={() => onSelect(category)}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

function CategoryCard({
  category,
  onPress,
}: {
  category: ExploreCategoryTile;
  onPress: () => void;
}) {
  const accent = accentPalette[category.accent];

  return (
    <PressableScale
      onPress={onPress}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`${category.title}, ${category.detail}`}
    >
      {/* The wash clips inside its own rounded layer so the card's iOS
          shadow — which overflow:hidden would swallow — stays intact. */}
      <View style={styles.washClip} pointerEvents="none">
        <ContourWash color={accent.glyph} height={36} />
      </View>

      {/* Stacked, not inline: at phone widths the copy needs the full card
          width, so the seat and chevron share the top row and the words own
          the rows below. */}
      <View style={styles.header}>
        <View style={[styles.iconSeat, { backgroundColor: accent.seat }]}>
          <Feather name={category.icon} size={17} color={accent.glyph} />
        </View>
        <Feather name="chevron-right" size={16} color={colors.textTertiary} />
      </View>

      <Text style={styles.title} numberOfLines={1}>
        {category.title}
      </Text>
      <Text style={styles.detail} numberOfLines={1}>
        {category.detail}
      </Text>

      {category.speakers && (
        <View style={styles.speakers}>
          <AvatarStack
            speakers={category.speakers}
            extraCount={category.extraSpeakers}
            size={22}
          />
        </View>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    padding: spacing.lg,
    // The foot is the contour band's reserved lane — the wash stays
    // dominant without ever running through the detail line.
    paddingBottom: spacing['3xl'],
    ...shadows.card,
  },
  washClip: {
    ...StyleSheet.absoluteFill,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  iconSeat: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  detail: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: 1,
  },
  speakers: {
    marginTop: spacing.md,
  },
});
