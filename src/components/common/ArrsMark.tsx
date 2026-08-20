import Svg, { Rect } from 'react-native-svg';

import { colors } from '@/theme';

/**
 * The ARRS bar-chart mark.
 *
 * Reconstructed as vector geometry measured from the approved references
 * (a 93 x 93 box: a rounded cap bar over five bottom-aligned bars). It is
 * isolated here on purpose — when an official ARRS SVG/PNG is supplied, this
 * component's internals are the only thing that changes.
 */

const VIEW_BOX = 93;

/** [x, y, width] — every bar is bottom-aligned on the 93 baseline. */
const BARS: readonly (readonly [number, number, number])[] = [
  [0, 61, 11],
  [19, 42, 15],
  [39, 26, 15],
  [60, 45, 13],
  [80, 65, 13],
];

interface ArrsMarkProps {
  /** Rendered width; height follows the mark's square aspect ratio. */
  size?: number;
  color?: string;
}

export function ArrsMark({ size = 32, color = colors.gold500 }: ArrsMarkProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${VIEW_BOX} ${VIEW_BOX}`}>
      <Rect x={11} y={0} width={82} height={13} rx={6.5} fill={color} />
      {BARS.map(([x, y, width]) => (
        <Rect
          key={x}
          x={x}
          y={y}
          width={width}
          height={VIEW_BOX - y}
          rx={1.5}
          fill={color}
        />
      ))}
    </Svg>
  );
}
