import { StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import {
  BookmarkButton,
  DOT_LANE,
  SessionMetaRow,
  SessionTitleRow,
  sessionAccessibilityLabel,
  type SessionCardProps,
} from '@/components/schedule/SessionCard';
import { SpeakerAvatar } from '@/components/schedule/SpeakerAvatar';
import { colors, radius, shadows, spacing, typography } from '@/theme';

/**
 * The featured timeline state — the next thing the attendee needs to care
 * about. It stays inside Quiet Ink: the same card anatomy on a blue-tinted
 * atmospheric surface with an interaction-blue hairline, a small "Up next"
 * pill, and the screen's one primary action.
 */
export function UpNextSessionCard({ session, saved, onPress, onToggleSaved }: SessionCardProps) {
  return (
    <PressableScale
      onPress={onPress}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`Up next: ${sessionAccessibilityLabel(session)}`}
      accessibilityHint="Opens the session details"
    >
      <View style={styles.statusRow}>
        <View style={styles.pill}>
          <Text style={styles.pillLabel}>Up next</Text>
        </View>
        {session.statusDetail && (
          <Text style={styles.statusDetail} numberOfLines={1}>
            {session.statusDetail}
          </Text>
        )}
        <BookmarkButton saved={saved} onToggle={onToggleSaved} sessionTitle={session.title} />
      </View>

      <SessionTitleRow title={session.title} dotColor={colors.blue600} />
      <SessionMetaRow room={session.room} durationMinutes={session.durationMinutes} />

      {session.speaker && (
        <View style={styles.speaker}>
          <SpeakerAvatar speaker={session.speaker} />
          <View style={styles.speakerText}>
            <Text style={styles.speakerName} numberOfLines={1}>
              {session.speaker.name}
            </Text>
            {session.speaker.organization && (
              <Text style={styles.speakerOrg} numberOfLines={1}>
                {session.speaker.organization}
              </Text>
            )}
          </View>
        </View>
      )}

      {/* The action sits on its own line so the speaker's name never fights
          the button for width on narrow cards. A deliberately small pill —
          the card itself is the primary surface, the button just names the
          affordance. */}
      <View style={styles.actionRow}>
        <PressableScale
          onPress={onPress}
          haptic
          style={styles.detailsButton}
          accessibilityRole="button"
          accessibilityLabel={`View details, ${session.title}`}
        >
          <Text style={styles.detailsLabel}>View details</Text>
        </PressableScale>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.blueMist,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.blueHairline,
    padding: spacing.lg,
    gap: spacing.sm - 2,
    ...shadows.card,
    shadowColor: colors.blue700,
    shadowOpacity: 0.1,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  pill: {
    backgroundColor: colors.blue600,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    height: 22,
    justifyContent: 'center',
  },
  pillLabel: {
    ...typography.label,
    color: colors.textOnDark,
  },
  statusDetail: {
    ...typography.footnote,
    fontWeight: '600',
    color: colors.blue700,
    flex: 1,
  },
  speaker: {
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
  actionRow: {
    alignItems: 'flex-end',
    marginTop: 2,
  },
  detailsButton: {
    height: 34,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.ink900,
    justifyContent: 'center',
  },
  detailsLabel: {
    ...typography.footnote,
    fontWeight: '600',
    color: colors.textOnDark,
  },
});
