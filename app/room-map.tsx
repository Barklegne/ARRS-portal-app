import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Polyline, Rect, Text as SvgText } from 'react-native-svg';

import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { colors, radius, screenPadding, shadows, spacing, typography } from '@/theme';

/** Design-space size of the mock floorplan; the SVG scales to fit. */
const PLAN_W = 320;
const PLAN_H = 240;
/** The corridor's vertical centre — the walking route runs along it. */
const CORRIDOR_Y = 120;
/** Where the attendee is standing: the corridor's west entrance. */
const ENTRANCE = { x: 22, y: CORRIDOR_Y };

interface Room {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Two banks of rooms either side of one corridor — a legible fiction. */
const ROOMS: Room[] = [
  { id: '201', label: '201', x: 16, y: 16, w: 62, h: 64 },
  { id: '203', label: '203', x: 86, y: 16, w: 62, h: 64 },
  { id: '205', label: '205', x: 156, y: 16, w: 62, h: 64 },
  { id: '302', label: '302', x: 226, y: 16, w: 78, h: 64 },
  { id: '301', label: '301', x: 16, y: 160, w: 70, h: 64 },
  { id: 'ballroom', label: 'Grand Ballroom', x: 94, y: 160, w: 140, h: 64 },
  { id: '210', label: '210', x: 242, y: 160, w: 62, h: 64 },
];

/** "Room 301" → the 301 shape; any ballroom name → the ballroom. */
function findRoom(name: string): Room {
  const lower = name.toLowerCase();
  if (lower.includes('ballroom')) return ROOMS.find((room) => room.id === 'ballroom')!;
  const number = name.match(/\d+/)?.[0];
  return ROOMS.find((room) => room.id === number) ?? ROOMS.find((room) => room.id === '301')!;
}

function levelFor(room: Room): string {
  if (room.id === 'ballroom') return 'Level 1';
  return `Level ${room.id.charAt(0)}`;
}

/**
 * Find a Room — a mock floorplan presented modally from Home's quick action,
 * the hero's "Find Room" action, and Session Details. One drawn level: the
 * destination inked in interaction blue, the attendee as the gold presence
 * dot, and the walking route dashed along the corridor between them.
 * Prototype scope: the plan is illustrative, not survey data.
 */
export default function RoomMapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { room: roomParam } = useLocalSearchParams<{ room?: string }>();

  const roomName = roomParam ?? 'Room 301';
  const room = findRoom(roomName);

  const target = { x: room.x + room.w / 2, y: room.y + room.h / 2 };
  const route = [
    ENTRANCE,
    { x: target.x, y: CORRIDOR_Y },
    { x: target.x, y: target.y },
  ]
    .map((point) => `${point.x},${point.y}`)
    .join(' ');

  const planWidth = width - screenPadding * 2 - spacing.lg * 2;
  const planHeight = (planWidth * PLAN_H) / PLAN_W;

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: Platform.OS === 'ios' ? spacing.xl : insets.top + spacing.md },
      ]}
    >
      <Reveal index={0}>
        <View style={styles.topRow}>
          <Text style={styles.eyebrow}>Find a room</Text>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.closeButton, pressed && styles.closePressed]}
            accessibilityRole="button"
            accessibilityLabel="Close room map"
            hitSlop={spacing.sm}
          >
            <Feather name="x" size={16} color={colors.textPrimary} />
          </Pressable>
        </View>

        <Text style={styles.title} accessibilityRole="header">
          {room.id === 'ballroom' ? 'Grand Ballroom' : `Room ${room.id}`}
        </Text>
        <Text style={styles.subtitle}>
          {`${levelFor(room)} · David L. Lawrence Convention Center`}
        </Text>
      </Reveal>

      <Reveal index={1}>
        <View style={styles.planCard}>
          <Svg
            width={planWidth}
            height={planHeight}
            viewBox={`0 0 ${PLAN_W} ${PLAN_H}`}
            accessibilityLabel={`Floorplan showing the route to ${roomName}`}
          >
            {/* Corridor */}
            <Rect
              x={8}
              y={92}
              width={PLAN_W - 16}
              height={56}
              rx={10}
              fill={colors.mist}
            />

            {ROOMS.map((shape) => {
              const active = shape.id === room.id;
              return (
                <Rect
                  key={shape.id}
                  x={shape.x}
                  y={shape.y}
                  width={shape.w}
                  height={shape.h}
                  rx={10}
                  fill={active ? colors.blueMist : colors.surface}
                  stroke={active ? colors.blue600 : colors.hairline}
                  strokeWidth={active ? 1.5 : 1}
                />
              );
            })}

            {ROOMS.map((shape) => {
              const active = shape.id === room.id;
              return (
                <SvgText
                  key={`label-${shape.id}`}
                  x={shape.x + shape.w / 2}
                  // The active room's label steps up so the destination pin
                  // owns the centre.
                  y={active ? shape.y + 18 : shape.y + shape.h / 2 + 4}
                  textAnchor="middle"
                  fontSize={shape.id === 'ballroom' ? 9 : 11}
                  fontWeight={active ? '600' : '400'}
                  fill={active ? colors.blue700 : colors.textSecondary}
                >
                  {shape.label}
                </SvgText>
              );
            })}

            {/* Walking route along the corridor */}
            <Polyline
              points={route}
              fill="none"
              stroke={colors.blue600}
              strokeWidth={2}
              strokeDasharray="1 6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Destination pin */}
            <Circle cx={target.x} cy={target.y} r={7} fill={colors.blue600} />
            <Circle cx={target.x} cy={target.y} r={2.5} fill={colors.surface} />

            {/* The attendee — the gold presence dot */}
            <Circle cx={ENTRANCE.x} cy={ENTRANCE.y} r={6} fill={colors.gold500} />
            <SvgText
              x={ENTRANCE.x + 12}
              y={ENTRANCE.y - 10}
              fontSize={9}
              fontWeight="500"
              fill={colors.textSecondary}
            >
              You are here
            </SvgText>
          </Svg>
        </View>
      </Reveal>

      <Reveal index={2}>
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.blue600 }]} />
            <Text style={styles.legendLabel}>Your session</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.gold500 }]} />
            <Text style={styles.legendLabel}>You are here</Text>
          </View>
          <View style={styles.legendItem}>
            <Feather name="clock" size={12} color={colors.textTertiary} />
            <Text style={styles.legendLabel}>~3 min walk</Text>
          </View>
        </View>

        <Text style={styles.note}>
          Mock floorplan — live indoor navigation arrives with the meeting app.
        </Text>
      </Reveal>

      <View style={styles.spacer} />

      <Reveal index={3} style={{ paddingBottom: Math.max(insets.bottom, spacing.lg) + spacing.md }}>
        <Button label="Got it" variant="primary" haptic onPress={() => router.back()} />
      </Reveal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
    paddingHorizontal: screenPadding,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  eyebrow: {
    ...typography.label,
    color: colors.textTertiary,
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: colors.mist,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closePressed: {
    backgroundColor: colors.mistPressed,
  },
  title: {
    ...typography.title1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing['2xl'],
  },
  planCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.card,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
    marginTop: spacing.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm - 2,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
  },
  legendLabel: {
    ...typography.footnote,
    color: colors.textSecondary,
  },
  note: {
    ...typography.footnote,
    color: colors.textTertiary,
    marginTop: spacing.md,
  },
  spacer: {
    flex: 1,
  },
});
