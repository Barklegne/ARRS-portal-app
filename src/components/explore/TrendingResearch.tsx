import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { colors, radius, screenPadding, shadows, spacing, typography } from '@/theme';
import type { ResearchHighlight } from '@/types/meeting';

/** Fraction of the content width one card occupies — the next card peeks. */
const CARD_FRACTION = 0.9;
const THUMB_SIZE = 72;

interface TrendingResearchProps {
  items: ResearchHighlight[];
  onItemPress: (item: ResearchHighlight) => void;
}

/**
 * Compact editorial research cards. The supplied research artwork bakes its
 * own typography into one half, so the square thumbnail crops to the imagery
 * side only (`artworkFocus`) — native UI carries every readable word.
 */
export function TrendingResearch({ items, onItemPress }: TrendingResearchProps) {
  const { width } = useWindowDimensions();
  const cardWidth = Math.round((width - screenPadding * 2) * CARD_FRACTION);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.content}
      snapToInterval={cardWidth + spacing.md}
      decelerationRate="fast"
      disableIntervalMomentum
    >
      {items.map((item) => (
        <ResearchCard
          key={item.id}
          item={item}
          width={cardWidth}
          onPress={() => onItemPress(item)}
        />
      ))}
    </ScrollView>
  );
}

function ResearchCard({
  item,
  width,
  onPress,
}: {
  item: ResearchHighlight;
  width: number;
  onPress: () => void;
}) {
  return (
    <PressableScale
      onPress={onPress}
      style={[styles.card, { width }]}
      accessibilityRole="button"
      accessibilityLabel={`${item.flag}: ${item.title}. ${item.kind}, ${item.topic}`}
      accessibilityHint="Opens the poster"
    >
      <View style={styles.thumb}>
        {item.artwork && (
          // The image box is twice the thumbnail's width, anchored to the
          // focus side, so the square crop zooms into that half of the
          // artwork — the other half (baked-in poster copy) never shows.
          <Image
            source={item.artwork}
            style={[
              styles.thumbImage,
              (item.artworkFocus ?? 'right') === 'right'
                ? styles.thumbImageRight
                : styles.thumbImageLeft,
            ]}
            contentFit="cover"
            contentPosition={`${item.artworkFocus ?? 'right'} center`}
            transition={250}
            accessible={false}
          />
        )}
      </View>

      <View style={styles.copy}>
        <Text style={styles.flag}>{item.flag}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <View style={styles.metaRow}>
          {/* The kind never wraps; a long topic absorbs the ellipsis. */}
          <Text style={styles.metaKind} numberOfLines={1}>
            {item.kind}
          </Text>
          <View style={styles.metaSeparator} />
          <Text style={styles.metaTopic} numberOfLines={1}>
            {item.topic}
          </Text>
        </View>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  scroll: {
    marginHorizontal: -screenPadding,
  },
  content: {
    paddingHorizontal: screenPadding,
    gap: spacing.md,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    padding: spacing.md,
    ...shadows.card,
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: radius.sm,
    overflow: 'hidden',
    backgroundColor: colors.ink900,
  },
  thumbImage: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: '200%',
  },
  thumbImageRight: {
    right: 0,
  },
  thumbImageLeft: {
    left: 0,
  },
  copy: {
    flex: 1,
    paddingRight: spacing.xs,
  },
  flag: {
    ...typography.label,
    color: colors.gold600,
  },
  title: {
    ...typography.headline,
    color: colors.textPrimary,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  metaKind: {
    ...typography.footnote,
    color: colors.textSecondary,
    flexShrink: 0,
  },
  metaTopic: {
    ...typography.footnote,
    color: colors.textSecondary,
    flexShrink: 1,
  },
  metaSeparator: {
    width: 3,
    height: 3,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
  },
});
