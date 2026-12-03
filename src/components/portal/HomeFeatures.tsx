import { DiscoverRoentgenCard } from '@/components/portal/DiscoverRoentgenCard';
import { FeatureCarousel } from '@/components/portal/FeatureCarousel';
import { MerchFeature } from '@/components/portal/MerchFeature';
import type { HomeContent } from '@/types/portal';

/** Height of the featured carousel's slides. */
const FEATURE_HEIGHT = 172;

/**
 * The featured carousel every Home design leads with: Discover Roentgen and
 * the give-back (donate through merch) promotion.
 */
export function HomeFeatures({ content }: { content: HomeContent }) {
  return (
    <FeatureCarousel height={FEATURE_HEIGHT} accessibilityLabel="Featured">
      <DiscoverRoentgenCard game={content.featuredGame} height={FEATURE_HEIGHT} compact />
      <MerchFeature merch={content.merch} height={FEATURE_HEIGHT} compact />
    </FeatureCarousel>
  );
}
