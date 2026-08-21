import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { BookmarkButton } from '@/components/schedule/SessionCard';
import { SpeakerAvatar } from '@/components/schedule/SpeakerAvatar';
import { colors, radius, screenPadding, shadows, spacing, typography } from '@/theme';
import type { ExploreRecommendedSession } from '@/types/meeting';

/** Fraction of the content width one card occupies — the next card peeks. */
const CARD_FRACTION = 0.76;

interface RecommendedSessionsProps {
  sessions: ExploreRecommendedSession[];
  savedIds: ReadonlySet<string>;
  onSessionPress: (session: ExploreRecommendedSession) => void;
  onToggleSaved: (session: ExploreRecommendedSession) => void;
}

/**
 * The Recommended rail: compact discovery cards, deliberately smaller and
 * more browsable than Schedule's chronological cards. Each card is title,
 * meta, speaker, and the shared bookmark — the rail bleeds to the screen
 * edge and always reveals a sliver of the next card.
 */
export function RecommendedSessions({
  sessions,
  savedIds,
  onSessionPress,
  onToggleSaved,
}: RecommendedSessionsProps) {
  const { width } = useWindowDimensions();
  const cardWidth = Math.round((width - screenPadding * 2) * CARD_FRACTION);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.content}
      snapToInterval={cardWidth + spacing.md}
      decelerationRate="fast"
      disableIntervalMomentum
    >
      {sessions.map((session) => (
        <RecommendedCard
          key={session.id}
          session={session}
          width={cardWidth}
          saved={savedIds.has(session.id)}
          onPress={() => onSessionPress(session)}
          onToggleSaved={() => onToggleSaved(session)}
        />
      ))}
    </ScrollView>
  );
}

function RecommendedCard({
  session,
  width,
  saved,
  onPress,
  onToggleSaved,
}: {
  session: ExploreRecommendedSession;
  width: number;
  saved: boolean;
  onPress: () => void;
  onToggleSaved: () => void;
}) {
  const [metaPrimary, metaSecondary] = session.meta;

  return (
    <PressableScale
      onPress={onPress}
      style={[styles.card, { width }]}
      accessibilityRole="button"
      accessibilityLabel={`${session.title}, ${metaPrimary}, ${metaSecondary}${
        session.speaker ? `, ${session.speaker.name}` : ''
      }`}
      accessibilityHint="Opens the session details"
    >
      <View style={styles.headerRow}>
        <Text style={styles.title} numberOfLines={2}>
          {session.title}
        </Text>
        <BookmarkButton saved={saved} onToggle={onToggleSaved} sessionTitle={session.title} />
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.metaText}>{metaPrimary}</Text>
        <View style={styles.metaSeparator} />
        <Text style={styles.metaText}>{metaSecondary}</Text>
      </View>

      {session.speaker && (
        <View style={styles.speakerRow}>
          <SpeakerAvatar speaker={session.speaker} />
          <Text style={styles.speakerName} numberOfLines={1}>
            {session.speaker.name}
          </Text>
        </View>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  scroll: {
    marginHorizontal: -screenPadding,
  },
  content: {
    paddingHorizontal: screenPadding,
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    padding: spacing.lg,
    ...shadows.card,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  title: {
    ...typography.headline,
    color: colors.textPrimary,
    flex: 1,
    // Two lines are always reserved so every card keeps the same height.
    minHeight: 40,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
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
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  speakerName: {
    ...typography.footnote,
    fontWeight: '600',
    color: colors.textPrimary,
    flexShrink: 1,
  },
});
