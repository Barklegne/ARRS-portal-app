import { useEffect, useMemo } from 'react';
import {
  Canvas,
  Circle,
  ColorMatrix,
  Group,
  Image,
  LinearGradient,
  Mask,
  Paint,
  Path,
  RadialGradient,
  Rect,
  Skia,
  useImage,
  vec,
} from '@shopify/react-native-skia';
import { StyleSheet, useWindowDimensions } from 'react-native';
import {
  Easing,
  interpolate,
  useDerivedValue,
  useSharedValue,
  withDelay,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { useRevealed } from '@/components/common/Reveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useTheme } from '@/preferences/PreferencesProvider';
import { brand } from '@/theme/palettes';

/** How far the studies drift relative to the page as it scrolls. */
const PARALLAX = 0.1;
/** Duration of the one-time acquisition sweep (`acquire`). */
const SWEEP_MS = 2600;
/** Height of the soft light trailing above the scan line. */
const SWEEP_TRAIL = 90;

/**
 * Renders a study the way a reading-room monitor does: luminance only, with
 * the faint cool cast of a medical-grade display.
 */
const MONITOR_GRAYSCALE = [
  0.15, 0.5, 0.05, 0, 0,
  0.18, 0.6, 0.06, 0, 0,
  0.21, 0.71, 0.07, 0, 0,
  0, 0, 0, 1, 0,
];

const brainStudy = require('@/assets/images/imaging/brain-axial-mri.jpg');
const chestStudy = require('@/assets/images/imaging/chest-xray.jpg');

interface StudyLayout {
  /** Centre of the study on screen. */
  cx: number;
  cy: number;
  /** Drawn width; height follows the image's aspect ratio. */
  width: number;
  /** Radius of the soft vignette that fades the study into the room. */
  fade: number;
}

/**
 * Home is set in a radiology reading room:
 *
 * - a near-black ground, a touch cooler at the top;
 * - two studies glowing faintly as if on monitors in the dark — an axial
 *   MRI behind the header and a chest radiograph lower down on the other
 *   side (`mirrored` swaps the sides) — rendered in luminance only and dissolved into the room by soft
 *   vignettes, so they read as atmosphere, never as content;
 * - the cool spill of light those monitors cast around them;
 * - a millimetre scale in the left gutter, like the one on every study.
 *
 * The studies parallax gently against the scroll. Everything is a shader or
 * a static path, so the canvas stays cheap to redraw.
 *
 * With `acquire`, the studies are acquired as the screen is revealed: a thin
 * scan line sweeps down once, drawing them in line by line like a scanner
 * building an image, then fades. Reduce Motion shows them at once.
 */
interface ReadingRoomBackdropProps {
  /** Page scroll, for parallax. Omit on screens that don't scroll the backdrop. */
  scrollY?: SharedValue<number>;
  /** Swap the studies to the opposite sides, so each Home design feels its own. */
  mirrored?: boolean;
  /** Play the one-time acquisition sweep when the screen is revealed. */
  acquire?: boolean;
  /** Brighten the studies, for hero screens like Sign In. */
  vivid?: boolean;
}

export function ReadingRoomBackdrop({
  scrollY,
  mirrored = false,
  acquire = false,
  vivid = false,
}: ReadingRoomBackdropProps) {
  const { width, height } = useWindowDimensions();
  const { c, isDark } = useTheme();
  const revealed = useRevealed();
  const reduceMotion = useReducedMotion() ?? false;
  const sweep = useSharedValue(acquire ? 0 : 1);

  useEffect(() => {
    if (!acquire) return;
    if (reduceMotion) {
      sweep.value = 1;
      return;
    }
    if (!revealed) return;
    sweep.value = 0;
    sweep.value = withDelay(
      200,
      withTiming(1, { duration: SWEEP_MS, easing: Easing.inOut(Easing.cubic) }),
    );
  }, [acquire, reduceMotion, revealed, sweep]);
  const brain = useImage(brainStudy);
  const chest = useImage(chestStudy);

  const layout = useMemo(() => {
    const x = (fraction: number) => width * (mirrored ? 1 - fraction : fraction);
    const top: StudyLayout = { cx: x(0.84), cy: height * 0.1, width: width * 0.92, fade: width * 0.62 };
    const low: StudyLayout = { cx: x(0.22), cy: height * 0.66, width: width * 1.05, fade: width * 0.72 };
    return { top, low, scale: millimetreScale(height * 0.24, height * 0.94) };
  }, [height, mirrored, width]);

  const lift = useDerivedValue(() => [
    { translateY: -Math.min(Math.max(scrollY?.value ?? 0, 0), height) * PARALLAX },
  ]);

  // The acquired region grows with the sweep; the line rides its lower edge.
  const acquired = useDerivedValue(() => ({ x: 0, y: 0, width, height: sweep.value * height }));
  const lineY = useDerivedValue(() => sweep.value * height);
  const trailY = useDerivedValue(() => sweep.value * height - SWEEP_TRAIL);
  const sweepOpacity = useDerivedValue(() => interpolate(sweep.value, [0, 0.85, 1], [1, 1, 0]));
  const lineStart = useDerivedValue(() => vec(0, lineY.value));
  const lineEnd = useDerivedValue(() => vec(width, lineY.value));
  const trailStart = useDerivedValue(() => vec(0, trailY.value));
  const trailEnd = useDerivedValue(() => vec(0, lineY.value));

  const studyOpacity = isDark ? 1 : 0.35;
  const brainOpacity = vivid ? 0.88 : 0.7;
  const chestOpacity = vivid ? 0.62 : 0.5;

  return (
    <Canvas style={StyleSheet.absoluteFill} pointerEvents="none">
      <Rect x={0} y={0} width={width} height={height}>
        <LinearGradient
          start={vec(0, 0)}
          end={vec(0, height)}
          colors={[c.heroTop, c.bg, c.bg]}
          positions={[0, 0.4, 1]}
        />
      </Rect>

      <Group clip={acquired}>
        <Group transform={lift} opacity={studyOpacity}>
          <MonitorSpill study={layout.top} color="rgba(64, 120, 200, 0.3)" />
          <MonitorSpill study={layout.low} color="rgba(64, 120, 200, 0.22)" />
          {brain && <Study image={brain} study={layout.top} opacity={brainOpacity} />}
          {chest && <Study image={chest} study={layout.low} opacity={chestOpacity} />}
        </Group>
      </Group>

      {acquire && (
        <Group opacity={sweepOpacity}>
          <Rect x={0} y={trailY} width={width} height={SWEEP_TRAIL}>
            <LinearGradient
              start={trailStart}
              end={trailEnd}
              colors={[`${brand.sky}00`, `${brand.sky}1F`]}
            />
          </Rect>
          <Rect x={0} y={lineY} width={width} height={1.5}>
            <LinearGradient
              start={lineStart}
              end={lineEnd}
              colors={[`${brand.sky}00`, `${brand.sky}D9`, `${brand.sky}00`]}
            />
          </Rect>
        </Group>
      )}

      <Path path={layout.scale} style="stroke" strokeWidth={1} color={c.hairline} />
    </Canvas>
  );
}

/** The cool light a monitor throws onto the room around it. */
function MonitorSpill({ study, color }: { study: StudyLayout; color: string }) {
  const centre = vec(study.cx, study.cy);
  const r = study.fade * 1.35;
  return (
    <Circle c={centre} r={r}>
      <RadialGradient c={centre} r={r} colors={[color, 'rgba(64, 120, 200, 0)']} />
    </Circle>
  );
}

function Study({
  image,
  study,
  opacity,
}: {
  image: NonNullable<ReturnType<typeof useImage>>;
  study: StudyLayout;
  opacity: number;
}) {
  const imageHeight = (study.width * image.height()) / image.width();
  const centre = vec(study.cx, study.cy);

  return (
    <Group
      opacity={opacity}
      layer={
        <Paint>
          <ColorMatrix matrix={MONITOR_GRAYSCALE} />
        </Paint>
      }
    >
      <Mask
        mask={
          <Circle c={centre} r={study.fade}>
            <RadialGradient
              c={centre}
              r={study.fade}
              colors={['#FFFFFFFF', '#FFFFFF99', '#FFFFFF00']}
              positions={[0, 0.55, 1]}
            />
          </Circle>
        }
      >
        <Image
          image={image}
          x={study.cx - study.width / 2}
          y={study.cy - imageHeight / 2}
          width={study.width}
          height={imageHeight}
          fit="cover"
        />
      </Mask>
    </Group>
  );
}

/** A vertical millimetre scale: a tick every 6pt, a long tick every fifth. */
function millimetreScale(from: number, to: number) {
  const builder = Skia.PathBuilder.Make();
  const x = 5;
  for (let y = from, i = 0; y <= to; y += 6, i += 1) {
    builder.moveTo(x, y).lineTo(x + (i % 5 === 0 ? 7 : 3), y);
  }
  return builder.build();
}
