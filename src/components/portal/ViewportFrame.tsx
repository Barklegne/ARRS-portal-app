import { StyleSheet, Text, View } from 'react-native';

import { text } from '@/theme/fonts';

/** Inset of the corner marks from the frame's edges. */
const INSET = 10;
/** Arm length of each corner mark. */
const ARM = 10;
const MARK_COLOR = 'rgba(170, 198, 240, 0.55)';

const CORNERS = [
  { top: INSET, left: INSET, borderTopWidth: 1, borderLeftWidth: 1 },
  { top: INSET, right: INSET, borderTopWidth: 1, borderRightWidth: 1 },
  { bottom: INSET, left: INSET, borderBottomWidth: 1, borderLeftWidth: 1 },
  { bottom: INSET, right: INSET, borderBottomWidth: 1, borderRightWidth: 1 },
] as const;

/**
 * The chrome of an imaging viewport: four corner marks and two small
 * monospace annotations (series, window/level), as a radiologist sees around
 * every study. Purely decorative, so it is hidden from assistive tech.
 */
export function ViewportFrame({ annotations }: { annotations: readonly [string, string] }) {
  return (
    <View
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      {CORNERS.map((corner, index) => (
        <View key={index} style={[styles.corner, corner]} />
      ))}
      <Text style={[styles.annotation, styles.topAnnotation]}>{annotations[0]}</Text>
      <Text style={[styles.annotation, styles.bottomAnnotation]}>{annotations[1]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  corner: {
    position: 'absolute',
    width: ARM,
    height: ARM,
    borderColor: MARK_COLOR,
  },
  annotation: {
    ...text.annotation,
    position: 'absolute',
    right: INSET + ARM + 4,
    color: 'rgba(214, 226, 245, 0.7)',
    textTransform: 'uppercase',
  },
  topAnnotation: {
    top: INSET - 1,
  },
  bottomAnnotation: {
    bottom: INSET - 2,
  },
});
