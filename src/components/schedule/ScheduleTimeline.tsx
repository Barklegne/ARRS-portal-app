import { useEffect, type ReactNode } from 'react';
import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { SessionCard } from '@/components/schedule/SessionCard';
import { SpecialEventCard } from '@/components/schedule/SpecialEventCard';
import { UpNextSessionCard } from '@/components/schedule/UpNextSessionCard';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors, durations, easings, radius, spacing, typography } from '@/theme';
import type { ScheduleSession } from '@/types/meeting';

/** Fixed left column for start times; tabular numerals keep it a grid. */
const TIME_COL_WIDTH = 62;
/** Column holding the rail and its markers. */
const MARKER_COL_WIDTH = 20;
/** Vertical space between timeline rows; the rail runs through it. */
const ROW_GAP = spacing.lg;
/**
 * Distance from a row's top to its marker's centre — aligned with the centre
 * of a default card's first title line (card padding 16 + half an 18px
 * line). Time labels centre on the same axis; this shared constant is the
 * alignment.
 */
const MARKER_CENTER = 25;
const RAIL_WIDTH = 1;

interface ScheduleTimelineProps {
  sessions: ScheduleSession[];
  savedIds: ReadonlySet<string>;
  /** The last session the attendee opened, kept highlighted on return. */
  selectedSessionId?: string | null;
  onSessionPress: (session: ScheduleSession) => void;
  onToggleSaved: (session: ScheduleSession) => void;
}

/**
 * The heart of Schedule: a vertical chronological rail with a state-encoding
 * marker per session and the session's card to its right. Entries reveal in
 * chronological order — a quicker, quieter cascade than Home's hero
 * choreography — and replay when the day changes (the parent remounts the
 * timeline per day).
 */
export function ScheduleTimeline({
  sessions,
  savedIds,
  selectedSessionId,
  onSessionPress,
  onToggleSaved,
}: ScheduleTimelineProps) {
  return (
    <View style={styles.list}>
      {sessions.map((session, index) => (
        <TimelineEntry
          key={session.id}
          session={session}
          index={index}
          isFirst={index === 0}
          isLast={index === sessions.length - 1}
          saved={savedIds.has(session.id)}
          selected={selectedSessionId === session.id}
          onPress={() => onSessionPress(session)}
          onToggleSaved={() => onToggleSaved(session)}
        />
      ))}
    </View>
  );
}

function TimelineEntry({
  session,
  index,
  isFirst,
  isLast,
  saved,
  selected,
  onPress,
  onToggleSaved,
}: {
  session: ScheduleSession;
  index: number;
  isFirst: boolean;
  isLast: boolean;
  saved: boolean;
  selected: boolean;
  onPress: () => void;
  onToggleSaved: () => void;
}) {
  const featured = session.status === 'up-next' || session.status === 'live';

  const Card =
    session.kind === 'event' ? SpecialEventCard : featured ? UpNextSessionCard : SessionCard;

  return (
    <TimelineReveal index={index}>
      <View style={styles.row}>
        <Text
          style={[
            styles.time,
            featured && styles.timeFeatured,
            session.status === 'completed' && styles.timeCompleted,
          ]}
        >
          {session.startTime}
        </Text>

        <View style={styles.markerCol}>
          {!isFirst && <View style={[styles.rail, styles.railTop]} />}
          {!isLast && <View style={[styles.rail, styles.railBottom]} />}
          <TimelineMarker session={session} />
        </View>

        <View style={styles.cardCol}>
          <Card
            session={session}
            saved={saved}
            selected={selected}
            onPress={onPress}
            onToggleSaved={onToggleSaved}
          />
        </View>
      </View>
    </TimelineReveal>
  );
}

/**
 * State, encoded in the marker — outline for upcoming, filled blue with a
 * halo ring for the featured session, an ink check for completed, gold for
 * special events. Cards restate every state in text, so the marker is never
 * the only signal.
 */
function TimelineMarker({ session }: { session: ScheduleSession }) {
  if (session.status === 'completed') {
    return (
      <View style={[styles.marker, styles.markerCompleted]}>
        <Feather name="check" size={10} color={colors.textOnDark} />
      </View>
    );
  }
  if (session.status === 'up-next' || session.status === 'live') {
    return (
      <View style={[styles.marker, styles.markerHalo]}>
        <View style={styles.markerFeatured} />
      </View>
    );
  }
  if (session.kind === 'event') {
    return <View style={[styles.marker, styles.markerEvent]} />;
  }
  return <View style={[styles.marker, styles.markerUpcoming]} />;
}

/**
 * One row of the entry cascade: an 8px rise and fade with a small stagger.
 * With Reduce Motion the row simply appears in place.
 */
function TimelineReveal({ index, children }: { index: number; children: ReactNode }) {
  const reduceMotion = useReducedMotion() ?? false;
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = reduceMotion
      ? 1
      : withDelay(
          index * 35,
          withTiming(1, { duration: durations.base + 80, easing: easings.enter }),
        );
  }, [index, progress, reduceMotion]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 8 }],
  }));

  return <Animated.View style={animatedStyle}>{children}</Animated.View>;
}

const markerSeat = (size: number): ViewStyle => ({
  position: 'absolute',
  top: MARKER_CENTER - size / 2,
  left: (MARKER_COL_WIDTH - size) / 2,
  width: size,
  height: size,
  borderRadius: size / 2,
  alignItems: 'center',
  justifyContent: 'center',
});

const styles = StyleSheet.create({
  list: {
    gap: ROW_GAP,
  },
  row: {
    flexDirection: 'row',
  },
  time: {
    ...typography.label,
    fontVariant: ['tabular-nums'],
    color: colors.textSecondary,
    width: TIME_COL_WIDTH,
    marginTop: MARKER_CENTER - 8,
  },
  timeFeatured: {
    color: colors.blue700,
    fontWeight: '600',
  },

  timeCompleted: {
    color: colors.textTertiary,
  },
  markerCol: {
    width: MARKER_COL_WIDTH,
    marginRight: spacing.sm,
  },
  rail: {
    position: 'absolute',
    left: (MARKER_COL_WIDTH - RAIL_WIDTH) / 2,
    width: RAIL_WIDTH,
    backgroundColor: colors.inkHairline,
  },
  railTop: {
    top: 0,
    height: MARKER_CENTER,
  },
  railBottom: {
    top: MARKER_CENTER,
    bottom: -ROW_GAP,
  },
  marker: {
    ...markerSeat(12),
    backgroundColor: colors.paper,
  },
  markerUpcoming: {
    borderWidth: 1.5,
    borderColor: colors.textTertiary,
  },
  markerHalo: {
    ...markerSeat(20),
    borderWidth: 1.5,
    borderColor: colors.blueHairline,
  },
  markerFeatured: {
    width: 10,
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.blue600,
  },
  markerCompleted: {
    ...markerSeat(16),
    backgroundColor: colors.ink900,
  },
  markerEvent: {
    backgroundColor: colors.gold500,
  },
  cardCol: {
    flex: 1,
  },
});
