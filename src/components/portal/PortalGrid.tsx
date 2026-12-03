import { StyleSheet, View } from 'react-native';

import { Reveal } from '@/components/common/Reveal';
import { DestinationCard } from '@/components/portal/DestinationCard';
import { ImagingFeatureCard } from '@/components/portal/ImagingFeatureCard';
import { spacing } from '@/theme';
import type { DestinationFeature, PortalDestination } from '@/types/portal';

interface PortalGridProps {
  destinations: PortalDestination[];
  onSelect: (destination: PortalDestination) => void;
  /** Cascade offset so the grid continues the page's entry sequence. */
  revealFrom?: number;
}

type Featured = PortalDestination & { feature: DestinationFeature };

const isFeatured = (destination: PortalDestination): destination is Featured =>
  destination.feature !== undefined;

/** Splits a group into its rows: featured cards alone, the rest in pairs. */
function toRows(destinations: PortalDestination[]) {
  const featured = destinations.filter(isFeatured);
  const rest = destinations.filter((destination) => !isFeatured(destination));
  const pairs: PortalDestination[][] = [];
  for (let i = 0; i < rest.length; i += 2) pairs.push(rest.slice(i, i + 2));
  return { featured, pairs };
}

/** How many cascade steps a grid takes — one per row. */
export function portalGridRowCount(destinations: PortalDestination[]): number {
  const { featured, pairs } = toRows(destinations);
  return featured.length + pairs.length;
}

/**
 * A group's destinations: any featured destination first as a full-width
 * imaging card, then a two-column grid. An odd last card spans the full
 * width as a row, so a grid never ends on a lonely half-tile.
 */
export function PortalGrid({ destinations, onSelect, revealFrom = 0 }: PortalGridProps) {
  const { featured, pairs } = toRows(destinations);

  return (
    <View style={styles.grid}>
      {featured.map((destination, index) => (
        <Reveal key={destination.id} index={revealFrom + index}>
          <ImagingFeatureCard destination={destination} onPress={onSelect} />
        </Reveal>
      ))}
      {pairs.map((pair, index) => (
        <Reveal key={pair[0].id} index={revealFrom + featured.length + index} style={styles.row}>
          {pair.length === 2 ? (
            pair.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                onPress={onSelect}
                style={styles.half}
              />
            ))
          ) : (
            <DestinationCard destination={pair[0]} onPress={onSelect} layout="row" style={styles.half} />
          )}
        </Reveal>
      ))}
    </View>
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
  half: {
    flex: 1,
  },
});
