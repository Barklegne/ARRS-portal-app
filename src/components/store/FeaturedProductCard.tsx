import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { PressableScale } from '@/components/common/PressableScale';
import { StageVignette } from '@/components/store/StageVignette';
import { colors, radius, shadows, spacing, typography } from '@/theme';
import type { StoreFeaturedProduct } from '@/types/meeting';

/**
 * Height of the photography stage. Tall enough for the hoodie to stay the
 * screen's hero, short enough that the collection grid peeks above the fold
 * — the attendee should always sense there is more below. `contain` keeps
 * the product uncropped; the cream card matches the asset's studio backdrop
 * so the letterboxing stays effectively invisible.
 */
const STAGE_HEIGHT = 280;

interface FeaturedProductCardProps {
  product: StoreFeaturedProduct;
  onPress: () => void;
}

/**
 * The store's hero merchandise item — an editorial feature, not a product
 * tile. The photography does the visual work; beneath it sits a quiet
 * caption row — collection eyebrow, name, price, and the card's single
 * compact ink CTA. The whole card is tappable; the button just names the
 * affordance.
 */
export function FeaturedProductCard({ product, onPress }: FeaturedProductCardProps) {
  return (
    <PressableScale
      onPress={onPress}
      haptic
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`${product.eyebrow}. ${product.name}, ${product.price}`}
      accessibilityHint="Opens the product details"
    >
      <View style={styles.stage}>
        <Image
          source={product.image}
          style={StyleSheet.absoluteFill}
          contentFit="contain"
          transition={300}
          accessible={false}
        />
        {/* Dissolves the contained image's letterbox boundary into the
            stage — the asset's vignetted backdrop can't be matched by any
            flat fill. Generous widths are safe: the hoodie is cream. */}
        <StageVignette sides="30%" top={28} bottom={44} />
      </View>

      <View style={styles.caption}>
        <View style={styles.captionText}>
          <Text style={styles.eyebrow}>{product.eyebrow}</Text>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>{product.price}</Text>
        </View>
        <Button
          label={product.ctaLabel}
          onPress={onPress}
          variant="primary"
          compact
          accessibilityLabel={`${product.ctaLabel}, ${product.price}`}
        />
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    // Matches the photography's warm studio field while it streams in and
    // carries the caption area beneath the image.
    backgroundColor: colors.cream,
    borderRadius: radius.xl,
    overflow: 'hidden',
    ...shadows.hero,
  },
  stage: {
    height: STAGE_HEIGHT,
  },
  caption: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    paddingTop: spacing.xs,
  },
  captionText: {
    flex: 1,
  },
  // The store's one tracked eyebrow — the collection label, in the gold that
  // survives light backgrounds.
  eyebrow: {
    ...typography.label,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: colors.gold600,
  },
  name: {
    ...typography.title2,
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  // Confident ink, a step below the name — the price is part of the offer,
  // not a metadata afterthought.
  price: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
});
