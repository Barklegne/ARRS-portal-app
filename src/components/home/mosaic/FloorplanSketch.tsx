import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

import { useTheme } from '@/preferences/PreferencesProvider';

/**
 * A decorative venue plan for the In-Person tile: halls as outlined rooms,
 * a corridor, and a "you are here" pin. Drawn in a fixed viewBox and scaled
 * to the tile, so it stays crisp at any size. Purely decorative.
 */
export function FloorplanSketch() {
  const { c } = useTheme();
  const line = c.borderStrong;

  return (
    <Svg width="100%" height="100%" viewBox="0 0 160 132" preserveAspectRatio="xMaxYMid slice" accessible={false}>
      <G stroke={line} strokeWidth={1.4} fill="none">
        <Rect x={18} y={14} width={56} height={40} rx={4} />
        <Rect x={84} y={14} width={64} height={40} rx={4} />
        <Rect x={18} y={78} width={38} height={40} rx={4} />
        <Rect x={66} y={78} width={82} height={40} rx={4} />
        <Path d="M10 66 H156" strokeDasharray="4 4" />
      </G>
      <Rect x={84} y={14} width={64} height={40} rx={4} fill={c.tones.sky.bg} />
      <Circle cx={116} cy={34} r={5} fill={c.tones.sky.fg} />
      <Circle cx={116} cy={34} r={11} fill={c.tones.sky.fg} opacity={0.22} />
    </Svg>
  );
}
