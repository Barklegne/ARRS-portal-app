import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import {
  BookmarkButton,
  CompletedTag,
  DOT_LANE,
  SessionMetaRow,
  SessionTitleRow,
  sessionAccessibilityLabel,
  type SessionCardProps,
} from '@/components/schedule/SessionCard';
import { colors, radius, shadows, spacing, typography } from '@/theme';

/**
 * Special events (lunch symposia, industry events) share the session card
 * anatomy but read differently at a glance: a gold category dot instead of
 * ink, a sponsor line instead of a speaker. The difference stays semantic —
 * no logos, no louder surface.
 */
export function SpecialEventCard({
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
      accessibilityHint="Opens the event details"
    >
      <View style={styles.headerRow}>
        <SessionTitleRow
          title={session.title}
          dotColor={colors.gold500}
          muted={completed}
          completed={completed}
        />
        {!completed && (
          <BookmarkButton saved={saved} onToggle={onToggleSaved} sessionTitle={session.title} />
        )}
      </View>

      {/* Status shares the compact meta line; the sponsor gets the card's
          full width on its own row, so long sponsorship lines never collide
          with the badge or clip behind it. */}
      <View style={styles.metaLine}>
        <SessionMetaRow room={session.room} durationMinutes={session.durationMinutes} />
        {completed ? (
          <CompletedTag />
        ) : (
          <Feather name="chevron-right" size={18} color={colors.textTertiary} />
        )}
      </View>

      {session.sponsor && (
        <Text style={styles.sponsor} numberOfLines={1}>
          {session.sponsor}
        </Text>
      )}
    </PressableScale>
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
  // Wraps when room + duration + badge outgrow the card (long room names),
  // dropping the badge to its own line instead of overflowing the surface.
  metaLine: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  sponsor: {
    ...typography.footnote,
    color: colors.textTertiary,
    paddingLeft: DOT_LANE,
  },
});
