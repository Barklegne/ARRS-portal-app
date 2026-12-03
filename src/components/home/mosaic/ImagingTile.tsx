import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { ViewportFrame } from '@/components/portal/ViewportFrame';
import { useTheme } from '@/preferences/PreferencesProvider';
import { radius, spacing } from '@/theme';
import { text } from '@/theme/fonts';
import type { DestinationFeature, PortalDestination } from '@/types/portal';

interface ImagingTileProps {
  destination: PortalDestination & { feature: DestinationFeature };
  onPress: (destination: PortalDestination) => void;
  style?: StyleProp<ViewStyle>;
}

/** Panel colour — the black of a reading-room monitor. */
const PANEL = '#03060B';

/**
 * A featured destination as a bento tile: the study fills the tile inside
 * viewer corner marks, and the copy rises out of the black at its foot.
 * Always dark — it is a monitor.
 */
export function ImagingTile({ destination, onPress, style }: ImagingTileProps) {
  const { c } = useTheme();
  const { feature } = destination;

  return (
    <PressableScale
      onPress={() => onPress(destination)}
      scaleTo={0.97}
      style={[styles.tile, style]}
      accessibilityRole="button"
      accessibilityLabel={`${destination.title}. ${destination.subtitle}`}
      accessibilityHint={feature.ctaLabel}
    >
      <Image source={feature.image} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
      <LinearGradient
        colors={[`${PANEL}00`, `${PANEL}CC`, PANEL]}
        locations={[0.2, 0.6, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <ViewportFrame annotations={feature.annotations} />

      <View style={styles.copy}>
        <Text style={[styles.eyebrow, { color: c.tones[destination.tone].fg }]}>{feature.eyebrow}</Text>
        <Text style={styles.title}>{destination.title}</Text>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: PANEL,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(170, 198, 240, 0.3)',
    justifyContent: 'flex-end',
  },
  copy: {
    padding: spacing.lg,
    paddingBottom: spacing.lg + 6,
    gap: spacing.xs,
  },
  eyebrow: {
    ...text.eyebrow,
    fontSize: 10,
  },
  title: {
    ...text.headline,
    color: '#FFFFFF',
  },
});
