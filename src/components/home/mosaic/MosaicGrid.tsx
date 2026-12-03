import { StyleSheet, Text, View } from 'react-native';

import { Reveal } from '@/components/common/Reveal';
import { DestinationGlyph } from '@/components/portal/DestinationGlyph';
import { IndexedSectionHeader } from '@/components/portal/IndexedSectionHeader';
import { ProgressRing } from '@/components/portal/ProgressRing';
import { homeDestinations } from '@/data/portal2027';
import { useTheme, useThemedStyles } from '@/preferences/PreferencesProvider';
import { spacing } from '@/theme';
import { text } from '@/theme/fonts';
import type { Palette } from '@/theme/palettes';
import type { HomeContent, PortalDestination } from '@/types/portal';

import { BentoTile } from './BentoTile';
import { FloorplanSketch } from './FloorplanSketch';
import { ImagingTile } from './ImagingTile';

const GAP = spacing.md;

interface MosaicGridProps {
  content: HomeContent;
  onSelect: (destination: PortalDestination) => void;
  /** Cascade offset so the grid continues the page's entry sequence. */
  revealFrom: number;
}

/**
 * The Home destinations as a bento wall in three sections, each tile sized
 * by importance: the richest carry live status or imagery (a CME credit
 * ring, the case of the day on a viewer, a venue floorplan), the rest are
 * compact glyph tiles. Rows are plain flex rows — no absolute positioning —
 * so the mosaic reflows with width and Dynamic Type.
 */
export function MosaicGrid({ content, onSelect, revealFrom }: MosaicGridProps) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const byId = (id: string) => {
    const destination = homeDestinations.find((d) => d.id === id);
    if (!destination) throw new Error(`Unknown destination "${id}"`);
    return destination;
  };
  const countOf = (group: PortalDestination['group']) =>
    homeDestinations.filter((d) => d.group === group).length;
  const label = (group: PortalDestination['group']) =>
    content.destinationGroups.find((g) => g.id === group)?.label ?? group;

  const credit = byId('claim-credit');
  const keyCase = byId('key-case');
  const inPerson = byId('in-person');
  const { credits } = content;
  const percent = Math.round((credits.claimed / credits.available) * 100);

  const tile = (destination: PortalDestination) => (
    <CompactTile key={destination.id} destination={destination} onSelect={onSelect} />
  );

  return (
    <View style={styles.sections}>
      <View style={styles.grid}>
        <Reveal index={revealFrom}>
          <IndexedSectionHeader index={1} title={label('program')} count={countOf('program')} />
        </Reveal>
        <Reveal index={revealFrom + 1} style={styles.row}>
          <BentoTile
            tone="gold"
            onPress={() => onSelect(credit)}
            accessibilityLabel={`${credit.title}. ${credits.claimed.toFixed(2)} of ${credits.available} credits claimed`}
            style={styles.feature}
            contentStyle={styles.spread}
          >
            <ProgressRing
              progress={credits.claimed / credits.available}
              size={58}
              strokeWidth={5}
              color={c.gold}
              trackColor={c.goldSoft}
            >
              <Text style={styles.ringText}>{percent}%</Text>
            </ProgressRing>
            <View style={styles.foot}>
              <Text style={styles.bigValue}>{credits.claimed.toFixed(2)}</Text>
              <Text style={styles.title}>{credit.title}</Text>
              <Text style={styles.meta}>CME · {credits.source}</Text>
            </View>
          </BentoTile>
          {keyCase.feature && (
            <ImagingTile
              destination={{ ...keyCase, feature: keyCase.feature }}
              onPress={onSelect}
              style={styles.feature}
            />
          )}
        </Reveal>
        <Reveal index={revealFrom + 2} style={styles.row}>
          {['posters', 'abstracts'].map(byId).map(tile)}
        </Reveal>
      </View>

      <View style={styles.grid}>
        <Reveal index={revealFrom + 3}>
          <IndexedSectionHeader index={2} title={label('onsite')} count={countOf('onsite')} />
        </Reveal>
        <Reveal index={revealFrom + 4} style={styles.row}>
          <BentoTile
            tone={inPerson.tone}
            onPress={() => onSelect(inPerson)}
            accessibilityLabel={inPerson.title}
            accessibilityHint={inPerson.subtitle}
            style={styles.twoThirds}
            contentStyle={styles.spread}
          >
            <View style={styles.sketch} pointerEvents="none">
              <FloorplanSketch />
            </View>
            <DestinationGlyph icon={inPerson.icon} tone={inPerson.tone} size={38} />
            <View style={styles.foot}>
              <Text style={styles.title}>{inPerson.title}</Text>
              <Text style={styles.meta}>{inPerson.subtitle}</Text>
            </View>
          </BentoTile>
          {tile(byId('sponsors'))}
        </Reveal>
        <Reveal index={revealFrom + 5} style={styles.row}>
          {['lunch-symposia', 'connection-quad'].map(byId).map(tile)}
        </Reveal>
      </View>

      <View style={styles.grid}>
        <Reveal index={revealFrom + 6}>
          <IndexedSectionHeader index={3} title={label('community')} count={countOf('community')} />
        </Reveal>
        <Reveal index={revealFrom + 7} style={styles.row}>
          {['awardees', 'donor-wall'].map(byId).map(tile)}
        </Reveal>
      </View>
    </View>
  );
}

function CompactTile({
  destination,
  onSelect,
}: {
  destination: PortalDestination;
  onSelect: (destination: PortalDestination) => void;
}) {
  const styles = useThemedStyles(makeStyles);
  return (
    <BentoTile
      onPress={() => onSelect(destination)}
      accessibilityLabel={destination.title}
      accessibilityHint={destination.subtitle}
      tone={destination.tone}
      style={styles.compact}
      contentStyle={styles.spread}
    >
      <DestinationGlyph icon={destination.icon} tone={destination.tone} size={36} />
      <View style={styles.foot}>
        <Text style={styles.title} numberOfLines={2}>
          {destination.title}
        </Text>
        <Text style={styles.meta} numberOfLines={2}>
          {destination.subtitle}
        </Text>
      </View>
    </BentoTile>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    sections: {
      gap: spacing['3xl'],
    },
    grid: {
      gap: GAP,
    },
    row: {
      flexDirection: 'row',
      gap: GAP,
    },
    spread: {
      justifyContent: 'space-between',
    },
    feature: {
      minHeight: 188,
    },
    twoThirds: {
      flex: 2,
      minHeight: 132,
    },
    compact: {
      minHeight: 124,
    },
    foot: {
      gap: 2,
      marginTop: spacing.md,
    },
    bigValue: {
      ...text.numeral,
      color: c.goldText,
    },
    title: {
      ...text.headline,
      fontSize: 15.5,
      lineHeight: 20,
      color: c.text,
    },
    meta: {
      ...text.caption,
      color: c.textTertiary,
    },
    ringText: {
      ...text.annotation,
      fontSize: 12,
      color: c.goldText,
    },
    sketch: {
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      width: '58%',
      opacity: c.scheme === 'dark' ? 0.55 : 0.8,
    },
  });
