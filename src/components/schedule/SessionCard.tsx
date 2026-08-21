import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { PressableScale } from '@/components/common/PressableScale';
import { SpeakerAvatar } from '@/components/schedule/SpeakerAvatar';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors, durations, radius, shadows, spacing, typography } from '@/theme';
import type { ScheduleSession } from '@/types/meeting';

/** Width of the title-dot lane; metadata and speaker rows indent to match. */
export const DOT_LANE = 16;

export interface SessionCardProps {
  session: ScheduleSession;
  saved: boolean;
  /** The last session the attendee opened — outlined in interaction blue. */
  selected?: boolean;
  onPress: () => void;
  onToggleSaved: () => void;
}

/**
 * The default timeline card: a white elevated surface with the session's
 * title behind a small status dot, its room/duration line, and the speaker
 * row. Completed sessions become quieter — mist containment, muted title,
 * and a "Completed" tag in place of the bookmark.
 */
export function SessionCard({
  session,
  saved,
  selected = false,
  onPress,
  onToggleSaved,
}: SessionCardProps) {
  const completed = session.status === 'completed';

  return (
    <PressableScale
      onPress={onPress}
      style={[styles.card, completed && styles.cardCompleted, selected && styles.cardSelected]}
      accessibilityRole="button"
      accessibilityLabel={sessionAccessibilityLabel(session)}
      accessibilityHint="Opens the session details"
    >
      <View style={styles.headerRow}>
        <SessionTitleRow
          title={session.title}
          dotColor={colors.ink900}
          muted={completed}
          completed={completed}
        />
        {!completed && (
          <BookmarkButton saved={saved} onToggle={onToggleSaved} sessionTitle={session.title} />
        )}
      </View>

      {/* The tag sits on the metadata line, not beside the title — long
          session titles keep the card's full width. */}
      <View style={styles.metaLine}>
        <SessionMetaRow room={session.room} durationMinutes={session.durationMinutes} />
        {completed && <CompletedTag />}
      </View>

      {session.speaker && (
        <View style={styles.speakerRow}>
          <SpeakerAvatar speaker={session.speaker} />
          <View style={styles.speakerText}>
            <Text style={[styles.speakerName, completed && styles.mutedText]} numberOfLines={1}>
              {session.speaker.name}
            </Text>
            {session.speaker.organization && (
              <Text style={styles.speakerOrg} numberOfLines={1}>
                {session.speaker.organization}
              </Text>
            )}
          </View>
          <Feather name="chevron-right" size={18} color={colors.textTertiary} />
        </View>
      )}
    </PressableScale>
  );
}

/* ------------------------------------------------------------------ */
/* Shared card parts                                                   */
/* ------------------------------------------------------------------ */

/** The "Completed" chip: the palette's one semantic green, soft and small. */
export function CompletedTag() {
  return (
    <View style={styles.completedTag}>
      <Feather name="check" size={11} color={colors.success600} />
      <Text style={styles.completedTagLabel}>Completed</Text>
    </View>
  );
}

/** Spoken summary for a whole card: title, time, room, speaker. */
export function sessionAccessibilityLabel(session: ScheduleSession): string {
  const parts = [session.title, session.startTime, session.room];
  if (session.speaker) parts.push(session.speaker.name);
  if (session.status === 'completed') parts.push('Completed');
  return parts.join(', ');
}

/**
 * Title behind its small status indicator — a coloured dot, or the green
 * check-circle once the session has completed.
 */
export function SessionTitleRow({
  title,
  dotColor,
  muted = false,
  completed = false,
}: {
  title: string;
  dotColor: string;
  muted?: boolean;
  completed?: boolean;
}) {
  return (
    <View style={styles.titleRow}>
      {completed ? (
        <View style={styles.titleCheck}>
          <Feather name="check" size={8} color={colors.textOnDark} />
        </View>
      ) : (
        <View style={[styles.titleDot, { backgroundColor: dotColor }]} />
      )}
      <Text style={[styles.title, muted && styles.mutedText]} numberOfLines={2}>
        {title}
      </Text>
    </View>
  );
}

/** "Room 301 · 60 min" — the separator is one of gold's few sanctioned jobs. */
export function SessionMetaRow({
  room,
  durationMinutes,
}: {
  room: string;
  durationMinutes: number;
}) {
  return (
    <View style={styles.metaRow}>
      <Text style={styles.metaText}>{room}</Text>
      <View style={styles.metaSeparator} />
      <Text style={styles.metaText}>{`${durationMinutes} min`}</Text>
    </View>
  );
}

/** The bookmark's settle-pop: a quick 15% swell that settles, no bounce. */
function useSavePop() {
  const reduceMotion = useReducedMotion() ?? false;
  const swell = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + swell.value * 0.15 }],
  }));

  const pop = () => {
    swell.value = reduceMotion
      ? 0
      : withSequence(
          withTiming(1, { duration: durations.fast }),
          withTiming(0, { duration: durations.base }),
        );
  };

  return { animatedStyle, pop };
}

/**
 * The save toggle: an outline bookmark that inks in when saved, marked by a
 * tiny gold presence dot beneath it — never a giant gold fill.
 */
export function BookmarkButton({
  saved,
  onToggle,
  sessionTitle,
}: {
  saved: boolean;
  onToggle: () => void;
  sessionTitle: string;
}) {
  const { animatedStyle, pop } = useSavePop();

  const handlePress = () => {
    pop();
    Haptics.selectionAsync().catch(() => {});
    onToggle();
  };

  return (
    <Pressable
      onPress={handlePress}
      hitSlop={spacing.md}
      style={styles.bookmark}
      accessibilityRole="button"
      accessibilityState={{ selected: saved }}
      accessibilityLabel={saved ? `Remove ${sessionTitle} from saved` : `Save ${sessionTitle}`}
    >
      <Animated.View style={[styles.bookmarkInner, animatedStyle]}>
        <Feather name="bookmark" size={18} color={saved ? colors.ink900 : colors.textTertiary} />
        <View style={[styles.bookmarkDot, !saved && styles.bookmarkDotHidden]} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    padding: spacing.lg,
    gap: spacing.sm - 2,
    ...shadows.card,
  },
  cardCompleted: {
    backgroundColor: colors.mist,
    borderColor: 'transparent',
    shadowOpacity: 0,
    elevation: 0,
  },
  cardSelected: {
    borderWidth: 1,
    borderColor: colors.blueHairline,
    backgroundColor: colors.blueMist,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  titleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  titleDot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
    marginTop: 5,
    marginRight: DOT_LANE - 8,
  },
  titleCheck: {
    width: 12,
    height: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.success600,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 3,
    marginRight: DOT_LANE - 12,
  },
  // The itinerary title voice: a step below `headline` so most titles hold
  // one line at phone widths, two at most — compact, still the card's lead.
  title: {
    ...typography.headline,
    fontSize: 14,
    lineHeight: 18,
    flex: 1,
    color: colors.textPrimary,
  },
  mutedText: {
    color: colors.textSecondary,
  },
  // Wraps when room + duration + badge outgrow the card (long room names),
  // dropping the badge to its own line instead of overflowing the surface.
  metaLine: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm - 2,
    paddingLeft: DOT_LANE,
  },
  metaText: {
    ...typography.footnote,
    color: colors.textSecondary,
  },
  metaSeparator: {
    width: 3,
    height: 3,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
  },
  speakerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingLeft: DOT_LANE,
    marginTop: 2,
  },
  speakerText: {
    flex: 1,
  },
  // Secondary-strong: a step below the title so the two never compete.
  speakerName: {
    ...typography.footnote,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  speakerOrg: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: 1,
  },
  completedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    height: 22,
    borderRadius: radius.pill,
    backgroundColor: colors.successSoft,
  },
  completedTagLabel: {
    ...typography.label,
    color: colors.success600,
  },
  bookmark: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 28,
  },
  bookmarkInner: {
    alignItems: 'center',
  },
  bookmarkDot: {
    width: 4,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
    marginTop: 2,
  },
  bookmarkDotHidden: {
    opacity: 0,
  },
});
