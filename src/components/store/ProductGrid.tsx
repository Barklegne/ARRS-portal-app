import { useEffect } from 'react';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Image as RNImage, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { PressableScale } from '@/components/common/PressableScale';
import { StageVignette } from '@/components/store/StageVignette';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors, durations, easings, radius, shadows, spacing, typography } from '@/theme';
import type { StoreProduct } from '@/types/meeting';

/**
 * Two 16px name lines: reserving both on every card keeps grid rows level
 * whether a name wraps or not, so prices always start at the same height.
 */
const NAME_MIN_HEIGHT = 32;
/** Per-card entrance offset — a quiet left-to-right, top-to-bottom cascade. */
const STAGGER_MS = 70;
/**
 * The soft studio falloff grounding each product: the faintest ink shade
 * swelling near the stage floor and dissolving again before the caption, so
 * the photography sits *in* the card without ever drawing a line across it.
 * Derived from ink900, kept below notice.
 */
const GROUND_SHADE = ['rgba(10, 27, 44, 0)', 'rgba(10, 27, 44, 0.045)', 'rgba(10, 27, 44, 0)'] as const;
const GROUND_SHADE_STOPS = [0, 0.72, 1] as const;

interface ProductGridProps {
  products: StoreProduct[];
  onProductPress: (product: StoreProduct) => void;
}

/**
 * The collection grid: minimal two-column product cards — photography, name,
 * price, nothing else. The whole card is the tap target; there are no
 * per-card cart buttons. Each photography stage is square with `contain`
 * on the shared cream backdrop, so differently proportioned assets present
 * at one consistent size without cropping. Cards carry a raised shadow and
 * arrive in a small stagger, so the collection reads as objects settling
 * onto the page rather than a flat printed sheet.
 */
export function ProductGrid({ products, onProductPress }: ProductGridProps) {
  return (
    <View style={styles.grid}>
      {products.map((product, index) => (
        <CardReveal key={product.id} index={index}>
          <ProductCard product={product} onPress={() => onProductPress(product)} />
        </CardReveal>
      ))}
    </View>
  );
}

/**
 * Fraction of the square stage occupied by letterbox on EACH side of a
 * contained image, from the asset's intrinsic ratio. Square assets fill the
 * stage exactly and return 0.
 */
function letterboxFraction(product: StoreProduct): number {
  const source = RNImage.resolveAssetSource(product.image);
  if (!source?.width || !source?.height) return 0;
  const ratio = source.width / source.height;
  return ratio < 1 ? (1 - ratio) / 2 : 0;
}

function ProductCard({ product, onPress }: { product: StoreProduct; onPress: () => void }) {
  // Portrait assets letterbox inside the square stage; a cream vignette
  // sized to the band (plus a feather) dissolves the image boundary. Square
  // assets fill the stage exactly and need nothing.
  const band = letterboxFraction(product);

  return (
    <PressableScale
      onPress={onPress}
      scaleTo={0.98}
      haptic
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${product.price}`}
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
        {band > 0.01 && (
          <StageVignette sides={`${Math.round((band + 0.1) * 100)}%`} top={12} bottom={14} />
        )}
        <LinearGradient
          colors={GROUND_SHADE}
          locations={GROUND_SHADE_STOPS}
          style={styles.groundShade}
          pointerEvents="none"
        />
      </View>
      <View style={styles.caption}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.price}>{product.price}</Text>
      </View>
    </PressableScale>
  );
}

/**
 * One card of the entrance cascade: an 8px rise and fade offset by grid
 * position — the same quiet language as the schedule timeline's reveal.
 * With Reduce Motion the card simply appears in place.
 */
function CardReveal({ index, children }: { index: number; children: React.ReactNode }) {
  const reduceMotion = useReducedMotion() ?? false;
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = reduceMotion
      ? 1
      : withDelay(
          index * STAGGER_MS,
          withTiming(1, { duration: durations.base + 80, easing: easings.enter }),
        );
  }, [index, progress, reduceMotion]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 8 }],
  }));

  // 45% basis + grow lives on the animated wrapper so the cascade never
  // disturbs the two-up layout.
  return <Animated.View style={[styles.cell, animatedStyle]}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  // 45% basis + grow resolves to an even two-up at every supported width.
  cell: {
    flexGrow: 1,
    flexBasis: '45%',
  },
  // One continuous cream surface — the same treatment as the featured card —
  // so the photography's studio backdrop flows into the caption with no
  // tonal cut across the card.
  card: {
    flex: 1,
    backgroundColor: colors.cream,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    ...shadows.raised,
  },
  // The stage clips its own corners so the card can keep its iOS shadow. Its
  // cream fill is sampled from the assets' shared studio backdrop, so the
  // `contain` letterboxing on portrait assets stays effectively invisible.
  stage: {
    aspectRatio: 1,
    backgroundColor: colors.cream,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    overflow: 'hidden',
  },
  groundShade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 48,
  },
  // Horizontal padding sits a step tighter than vertical to buy the name
  // line the width it needs on 390pt-class phones.
  caption: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.md,
  },
  // A step below footnote, with the ramp's slight display tracking, so full
  // names ("ARRS Pittsburgh Event Tee") hold one line at common widths.
  name: {
    ...typography.footnote,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
    color: colors.textPrimary,
    minHeight: NAME_MIN_HEIGHT,
  },
  // Confident ink at body scale — the price is part of the offer, not a
  // metadata afterthought.
  price: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
});
