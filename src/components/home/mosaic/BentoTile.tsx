import type { ReactNode } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { useTheme, useThemedStyles } from '@/preferences/PreferencesProvider';
import { radius, spacing } from '@/theme';
import type { Palette, Tone } from '@/theme/palettes';

interface BentoTileProps {
  onPress: () => void;
  accessibilityLabel: string;
  accessibilityHint?: string;
  /** Leaks a little of this tone into the tile's top-left corner. */
  tone?: Tone;
  /** Sizing of the tile in its row (flex, minHeight). */
  style?: StyleProp<ViewStyle>;
  /** Layout of the tile's contents (padding, direction, alignment). */
  contentStyle?: StyleProp<ViewStyle>;
  children: ReactNode;
}

/** Width of the lit edge drawn around each tile. */
const EDGE = 1;

/**
 * The Mosaic's building block, built like the destination cards: a 1pt
 * edge lit from the top-left around a dark graded face, with an optional
 * leak of tone in the corner.
 */
export function BentoTile({
  onPress,
  accessibilityLabel,
  accessibilityHint,
  tone,
  style,
  contentStyle,
  children,
}: BentoTileProps) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);

  return (
    <PressableScale
      onPress={onPress}
      scaleTo={0.97}
      style={[styles.tile, style]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
    >
      <LinearGradient
        colors={c.cardEdge}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <LinearGradient colors={c.cardFill} style={[styles.face, contentStyle]}>
        {tone && (
          <LinearGradient
            colors={[c.tones[tone].bg, 'rgba(0, 0, 0, 0)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.75, y: 0.75 }}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
        )}
        {children}
      </LinearGradient>
    </PressableScale>
  );
}

const makeStyles = (_c: Palette) =>
  StyleSheet.create({
    tile: {
      flex: 1,
      borderRadius: radius.lg,
      overflow: 'hidden',
      padding: EDGE,
    },
    face: {
      flex: 1,
      padding: spacing.lg,
      borderRadius: radius.lg - EDGE,
      overflow: 'hidden',
    },
  });
