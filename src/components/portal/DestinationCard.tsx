import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { DestinationGlyph } from '@/components/portal/DestinationGlyph';
import { LinearProgress } from '@/components/portal/LinearProgress';
import { useTheme, useThemedStyles } from '@/preferences/PreferencesProvider';
import { radius, spacing } from '@/theme';
import { text } from '@/theme/fonts';
import type { Palette } from '@/theme/palettes';
import type { PortalDestination } from '@/types/portal';

interface DestinationCardProps {
  destination: PortalDestination;
  onPress: (destination: PortalDestination) => void;
  /** `tile` stacks glyph over text (grids); `row` is a full-width card (lists). */
  layout?: 'tile' | 'row';
  style?: StyleProp<ViewStyle>;
}

/** Width of the lit edge drawn around each card. */
const EDGE = 1;
/** Edge length of the row card's ringed glyph. */
const ROW_GLYPH = 48;

/**
 * A portal destination as a premium card, built like a piece of hardware
 * rather than a list item:
 *
 * - a 1pt edge lit from the top-left (a gradient showing through a 1pt
 *   inset), so each card catches the room's light;
 * - a dark, slightly graded face with a hairline sheen along its top;
 * - a leak of the destination's tone from the left — the only colour on
 *   the card besides its glyph.
 *
 * The full-width `row` card goes further: a ringed glyph, a chevron button,
 * and — when the destination has one — a live highlight such as CME
 * progress.
 */
export function DestinationCard({ destination, onPress, layout = 'tile', style }: DestinationCardProps) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const tone = c.tones[destination.tone];
  const row = layout === 'row';
  const { highlight } = destination;

  return (
    <PressableScale
      onPress={() => onPress(destination)}
      scaleTo={row ? 0.98 : 0.97}
      style={[styles.card, row ? styles.rowCard : styles.tileCard, style]}
      accessibilityRole="button"
      accessibilityLabel={
        highlight ? `${destination.title}. ${highlight.value} ${highlight.label}` : destination.title
      }
      accessibilityHint={destination.subtitle}
    >
      <LinearGradient
        colors={c.cardEdge}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <LinearGradient colors={c.cardFill} style={[styles.face, row ? styles.rowFace : styles.tileFace]}>
        <LinearGradient
          colors={[tone.bg, 'rgba(0, 0, 0, 0)']}
          start={{ x: 0, y: row ? 0.5 : 0 }}
          end={row ? { x: 0.6, y: 0.5 } : { x: 0.75, y: 0.75 }}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
        {c.scheme === 'dark' && (
          <LinearGradient
            colors={['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.12)', 'rgba(255, 255, 255, 0)']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.sheen}
            pointerEvents="none"
          />
        )}

        {row ? (
          <>
            <View style={[styles.ring, { borderColor: `${tone.fg}55` }]}>
              <View style={[styles.ringSeat, { backgroundColor: tone.bg }]}>
                <MaterialCommunityIcons name={destination.icon} size={22} color={tone.fg} />
              </View>
            </View>
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>{destination.title}</Text>
              {highlight ? (
                <>
                  <Text style={styles.subtitle}>
                    <Text style={[styles.highlightValue, { color: tone.fg }]}>{highlight.value}</Text>
                    {'  '}
                    {highlight.label}
                  </Text>
                  {highlight.progress !== undefined && (
                    <View style={styles.progress}>
                      <LinearProgress
                        progress={highlight.progress}
                        color={tone.fg}
                        trackColor={c.hairline}
                        height={3}
                      />
                    </View>
                  )}
                </>
              ) : (
                <Text style={styles.subtitle}>{destination.subtitle}</Text>
              )}
            </View>
            <View style={styles.chevron}>
              <Feather name="chevron-right" size={16} color={c.text} />
            </View>
          </>
        ) : (
          <>
            <View style={styles.tileTop}>
              <DestinationGlyph icon={destination.icon} tone={destination.tone} size={40} />
              <Feather name="arrow-up-right" size={16} color={c.textTertiary} />
            </View>
            <View style={styles.tileText}>
              <Text style={styles.title} numberOfLines={2}>
                {destination.title}
              </Text>
              <Text style={styles.subtitle} numberOfLines={1}>
                {destination.subtitle}
              </Text>
            </View>
          </>
        )}
      </LinearGradient>
    </PressableScale>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    card: {
      borderRadius: radius.lg,
      overflow: 'hidden',
      padding: EDGE,
    },
    tileCard: {
      minHeight: 138,
    },
    rowCard: {
      minHeight: 84,
    },
    face: {
      flex: 1,
      borderRadius: radius.lg - EDGE,
      overflow: 'hidden',
    },
    sheen: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 1,
    },
    tileFace: {
      padding: spacing.lg,
      justifyContent: 'space-between',
    },
    rowFace: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.lg,
      paddingLeft: spacing.md + 2,
      paddingRight: spacing.lg,
      paddingVertical: spacing.md + 2,
    },
    tileTop: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
    },
    tileText: {
      gap: 3,
      marginTop: spacing.lg,
    },
    // The row glyph sits in a hairline ring of its tone, a little apart
    // from the seat — like an instrument dial.
    ring: {
      width: ROW_GLYPH,
      height: ROW_GLYPH,
      borderRadius: ROW_GLYPH / 2,
      borderWidth: 1,
      padding: 3,
    },
    ringSeat: {
      flex: 1,
      borderRadius: ROW_GLYPH / 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    rowText: {
      flex: 1,
      gap: 4,
    },
    title: {
      ...text.headline,
      fontSize: 15.5,
      lineHeight: 20,
      color: c.text,
    },
    rowTitle: {
      ...text.headline,
      fontSize: 16.5,
      lineHeight: 21,
      color: c.text,
    },
    subtitle: {
      ...text.caption,
      color: c.textTertiary,
    },
    highlightValue: {
      ...text.annotation,
      fontSize: 12,
    },
    progress: {
      marginTop: 4,
      marginRight: spacing.lg,
    },
    chevron: {
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: c.chip,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderStrong,
    },
  });
