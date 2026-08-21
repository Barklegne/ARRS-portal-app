import { StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

/**
 * The signature contour motif: layered scan-lines breathing along a card's
 * foot, tinted by the surface's accent. Shared by the Explore discovery
 * tiles and Home's quick-access tiles so the pattern reads as one system.
 * Decorative only — always mounted behind content, never announced.
 */
export function ContourWash({ color, height = 46 }: { color: string; height?: number }) {
  return (
    <Svg
      style={[styles.wash, { height }]}
      viewBox="0 0 200 46"
      preserveAspectRatio="none"
      pointerEvents="none"
    >
      <Path
        d="M0 30 C 40 12, 80 44, 120 26 S 180 4, 200 18"
        stroke={color}
        strokeOpacity={0.42}
        strokeWidth={1.4}
        fill="none"
      />
      <Path
        d="M0 39 C 50 24, 90 50, 140 33 S 190 16, 200 28"
        stroke={color}
        strokeOpacity={0.28}
        strokeWidth={1.4}
        fill="none"
      />
      <Path
        d="M0 21 C 45 6, 85 32, 130 16 S 185 -2, 200 9"
        stroke={color}
        strokeOpacity={0.16}
        strokeWidth={1.2}
        fill="none"
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  wash: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
});
