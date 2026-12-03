import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { PressableScale } from '@/components/common/PressableScale';
import { ViewportFrame } from '@/components/portal/ViewportFrame';
import { useTheme, useThemedStyles } from '@/preferences/PreferencesProvider';
import { radius, spacing } from '@/theme';
import { text } from '@/theme/fonts';
import { brand, type Palette } from '@/theme/palettes';
import type { DestinationFeature, PortalDestination } from '@/types/portal';

interface ImagingFeatureCardProps {
  destination: PortalDestination & { feature: DestinationFeature };
  onPress: (destination: PortalDestination) => void;
}

const CARD_HEIGHT = 172;
/** Gap between the card's edge and the recessed viewer screen. */
const SCREEN_INSET = spacing.md;
/** The viewer's black — a reading-room monitor at rest. */
const SCREEN = '#02050A';

/**
 * A destination featured as a study on a reading-room monitor. The card is
 * the same lit-edge glass as its neighbours; the study sits inside it on a
 * recessed viewer screen with corner marks and annotations, cooled and
 * vignetted so it glows like a monitor rather than a photo, with a soft
 * spill of its light on the glass beside it.
 */
export function ImagingFeatureCard({ destination, onPress }: ImagingFeatureCardProps) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const { feature } = destination;

  return (
    <PressableScale
      onPress={() => onPress(destination)}
      scaleTo={0.98}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`${destination.title}. ${destination.subtitle}`}
      accessibilityHint={feature.ctaLabel}
    >
      <LinearGradient
        colors={c.cardEdge}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.edge}
        pointerEvents="none"
      />
      <LinearGradient
        colors={c.cardFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.face}
      >
        {/* The monitor's light spilling onto the glass around it. */}
        <Svg style={styles.spill} pointerEvents="none">
          <Defs>
            <RadialGradient id="spill" cx="72%" cy="50%" r="60%">
              <Stop offset="0" stopColor={brand.sky} stopOpacity={0.16} />
              <Stop offset="1" stopColor={brand.sky} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#spill)" />
        </Svg>

        <View style={styles.copy}>
          <View style={styles.eyebrowRow}>
            <View style={styles.liveDot} />
            <Text style={styles.eyebrow}>{feature.eyebrow}</Text>
          </View>
          <Text style={styles.title}>{destination.title}</Text>
          <Text style={styles.subtitle}>{destination.subtitle}</Text>
          <View style={styles.cta}>
            <Text style={styles.ctaLabel}>{feature.ctaLabel}</Text>
            <Feather name="arrow-right" size={14} color={c.text} />
          </View>
        </View>

        <View style={styles.screen} pointerEvents="none">
          <Image
            source={feature.image}
            style={[StyleSheet.absoluteFill, styles.study]}
            contentFit="cover"
            accessible={false}
          />
          {/* Cool monitor cast, darkening toward the foot. */}
          <LinearGradient
            colors={['rgba(28, 156, 242, 0.12)', 'rgba(2, 5, 10, 0.45)']}
            style={StyleSheet.absoluteFill}
          />
          {/* Side vignette, so the study falls off into the bezel. */}
          <LinearGradient
            colors={[`${SCREEN}B3`, `${SCREEN}00`, `${SCREEN}00`, `${SCREEN}B3`]}
            locations={[0, 0.22, 0.78, 1]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={StyleSheet.absoluteFill}
          />
          <ViewportFrame annotations={feature.annotations} />
        </View>
      </LinearGradient>
    </PressableScale>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    card: {
      height: CARD_HEIGHT,
      borderRadius: radius.lg,
      padding: 1,
    },
    edge: {
      ...StyleSheet.absoluteFill,
      borderRadius: radius.lg,
    },
    face: {
      flex: 1,
      flexDirection: 'row',
      borderRadius: radius.lg - 1,
      overflow: 'hidden',
    },
    spill: {
      ...StyleSheet.absoluteFill,
    },
    copy: {
      flex: 1,
      paddingLeft: spacing.lg,
      paddingRight: spacing.md,
      justifyContent: 'center',
    },
    eyebrowRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs + 2,
    },
    // The mark's red, kept to a single point: a "live" case, not an alert.
    liveDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: brand.peak,
    },
    eyebrow: {
      ...text.eyebrow,
      fontSize: 10.5,
      color: c.heading,
    },
    title: {
      ...text.title3,
      color: c.text,
      marginTop: spacing.sm,
    },
    subtitle: {
      ...text.footnote,
      lineHeight: undefined,
      color: c.textSecondary,
      marginTop: spacing.xs,
    },
    cta: {
      alignSelf: 'flex-start',
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs + 2,
      marginTop: spacing.lg,
      paddingHorizontal: spacing.md + 2,
      minHeight: 34,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: c.borderStrong,
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    ctaLabel: {
      ...text.footnoteStrong,
      color: c.text,
    },
    screen: {
      width: '44%',
      margin: SCREEN_INSET,
      marginLeft: 0,
      borderRadius: radius.md,
      overflow: 'hidden',
      backgroundColor: SCREEN,
      borderWidth: 1,
      borderColor: 'rgba(170, 198, 240, 0.16)',
    },
    study: {
      opacity: 0.85,
    },
  });
