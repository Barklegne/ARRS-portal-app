import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, type DimensionValue } from 'react-native';

/**
 * colors.cream (#F8EFE4) at full and zero alpha. The vignette must be the
 * exact stage fill or it would introduce its own seam.
 */
const CREAM = 'rgba(248, 239, 228, 1)';
const CREAM_CLEAR = 'rgba(248, 239, 228, 0)';

interface StageVignetteProps {
  /** Width of each side fade (e.g. '30%'). Omit to skip the sides. */
  sides?: DimensionValue;
  /** Height in points of the top fade. Omit to skip. */
  top?: number;
  /** Height in points of the bottom fade. Omit to skip. */
  bottom?: number;
}

/**
 * Cream fades bleeding inward from a photography stage's edges.
 *
 * The product assets share a warm studio backdrop, but it carries a soft
 * vignette — so wherever `contain` letterboxes an image, its rectangular
 * boundary shows against any flat fill. These fades dissolve that boundary
 * into the stage. They are safe because every product sits centered with
 * generous backdrop margins; the fades only ever wash backdrop (or cream
 * garment over cream, which is invisible).
 */
export function StageVignette({ sides, top, bottom }: StageVignetteProps) {
  return (
    <>
      {sides != null && (
        <>
          <LinearGradient
            colors={[CREAM, CREAM_CLEAR]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={[styles.side, { left: 0, width: sides }]}
            pointerEvents="none"
          />
          <LinearGradient
            colors={[CREAM_CLEAR, CREAM]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={[styles.side, { right: 0, width: sides }]}
            pointerEvents="none"
          />
        </>
      )}
      {top != null && (
        <LinearGradient
          colors={[CREAM, CREAM_CLEAR]}
          style={[styles.band, { top: 0, height: top }]}
          pointerEvents="none"
        />
      )}
      {bottom != null && (
        <LinearGradient
          colors={[CREAM_CLEAR, CREAM]}
          style={[styles.band, { bottom: 0, height: bottom }]}
          pointerEvents="none"
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  side: {
    position: 'absolute',
    top: 0,
    bottom: 0,
  },
  band: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
});
