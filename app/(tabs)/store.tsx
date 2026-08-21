import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { HomeHeader } from '@/components/home/HomeHeader';
import { CollectionFooter } from '@/components/store/CollectionFooter';
import { FeaturedProductCard } from '@/components/store/FeaturedProductCard';
import { ProductGrid } from '@/components/store/ProductGrid';
import { homeContent } from '@/data/mockMeetingData';
import { unreadNotificationCount } from '@/data/mockNotificationsData';
import { storeContent } from '@/data/mockStoreData';
import { colors, contentBottomPadding, screenPadding, sectionGap, spacing, typography } from '@/theme';
import type { StoreProduct } from '@/types/meeting';

/** Height of the pinned header's content row — matches Home. */
const HEADER_ROW_HEIGHT = 44;
/** Scroll range over which the header's material fades in — matches Home. */
const HEADER_MATERIAL_RANGE: [number, number] = [8, 44];

/**
 * Store — the official ARRS 2026 meeting collection.
 *
 * A deliberately simpler page than Home: the merchandise photography carries
 * the visual interest, so the screen is just an intro, one editorial feature,
 * a two-up grid, and a quiet exclusivity note — all on the exact shared
 * shell (pinned masthead, atmospheric canvas, floating tab bar). The canvas
 * settles into the warm paper a little sooner here, meeting the photography's
 * cream studio tone halfway.
 */
export default function StoreScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { portal, attendee } = homeContent;
  const { title, subtitle, featured, collectionTitle, products, footer } = storeContent;

  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });
  const materialStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, HEADER_MATERIAL_RANGE, [0, 1], 'clamp'),
  }));

  const headerTopPadding = insets.top + spacing.xs;
  const headerHeight = headerTopPadding + HEADER_ROW_HEIGHT + spacing.sm;

  /**
   * Prototype product interaction: the designed store preview from the
   * coming-soon registry, titled per product. `navigate` (not `push`) so an
   * eager double-tap can't stack two copies of the same modal.
   */
  const openProduct = (product: StoreProduct) =>
    router.navigate({
      pathname: '/coming-soon',
      params: {
        id: 'store-product',
        title: product.name,
        description: `${product.price} — part of the official ARRS 2026 Pittsburgh collection.`,
      },
    });

  return (
    <View style={styles.screen}>
      {/* The shared atmospheric canvas, warmed slightly earlier than Home so
          the page and the cream product photography feel continuous. */}
      <LinearGradient
        colors={[colors.atmosphere, colors.paper, colors.paperWarm]}
        locations={[0, 0.34, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <Animated.ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: headerHeight + spacing.lg,
            paddingBottom: contentBottomPadding(insets.bottom),
          },
        ]}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
      >
        <Reveal index={1}>
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </Reveal>

        <Reveal index={2}>
          <FeaturedProductCard product={featured} onPress={() => openProduct(featured)} />
        </Reveal>

        <Reveal index={3}>
          <SectionHeading title={collectionTitle} />
          <ProductGrid products={products} onProductPress={openProduct} />
        </Reveal>

        {/* The closing note sits a step inside the section rhythm so it reads
            as part of the collection, not a stray element below it. */}
        <Reveal index={4} style={styles.footer}>
          <CollectionFooter footer={footer} />
        </Reveal>
      </Animated.ScrollView>

      {/* The pinned masthead — identical material behavior to Home. */}
      <View style={[styles.header, { paddingTop: headerTopPadding }]}>
        <Animated.View style={[StyleSheet.absoluteFill, materialStyle]}>
          {Platform.OS === 'ios' && (
            <BlurView intensity={60} tint="extraLight" style={StyleSheet.absoluteFill} />
          )}
          <View style={styles.headerWash} />
          <View style={styles.headerHairline} />
        </Animated.View>

        <Reveal index={0}>
          <HomeHeader
            portal={portal}
            attendee={attendee}
            showsUnread={unreadNotificationCount > 0}
            onSearchPress={() => router.push('/search')}
            onProfilePress={() => router.push('/profile')}
          />
        </Reveal>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: screenPadding,
    gap: sectionGap,
  },
  title: {
    ...typography.display,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  footer: {
    marginTop: -spacing.md,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: screenPadding,
    paddingBottom: spacing.sm,
    zIndex: 10,
  },
  headerWash: {
    ...StyleSheet.absoluteFill,
    backgroundColor:
      Platform.OS === 'ios' ? 'rgba(248, 249, 251, 0.72)' : 'rgba(248, 249, 251, 0.96)',
  },
  headerHairline: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.hairline,
  },
});
