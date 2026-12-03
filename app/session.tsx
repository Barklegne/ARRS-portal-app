import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { SpeakerAvatar } from '@/components/schedule/SpeakerAvatar';
import { exploreContent } from '@/data/mockExploreData';
import { scheduleContent } from '@/data/mockScheduleData';
import { colors, radius, screenPadding, shadows, spacing, typography } from '@/theme';
import type { ScheduleSession } from '@/types/meeting';

type FeatherName = React.ComponentProps<typeof Feather>['name'];

const FALLBACK_DESCRIPTION =
  'A focused ARRS 2027 session. The full abstract, learning objectives, and faculty ' +
  'disclosures will appear here when the meeting program is finalized.';

/**
 * Resolves the routed session — from the schedule or from Explore's
 * recommendations, which are schedule-shaped for exactly this reason — plus
 * its editorial day line. Falls back to Up Next for an unknown id.
 */
function findSession(id?: string): { session: ScheduleSession; dayTitle: string } {
  for (const day of scheduleContent.days) {
    const session = day.sessions.find((entry) => entry.id === id);
    if (session) return { session, dayTitle: day.title };
  }
  const recommended = exploreContent.recommended.find((entry) => entry.id === id);
  if (recommended) return { session: recommended, dayTitle: recommended.dayTitle };

  const fallbackDay =
    scheduleContent.days.find((day) => day.id === scheduleContent.defaultDayId) ??
    scheduleContent.days[0];
  const fallbackSession =
    fallbackDay.sessions.find((entry) => entry.status === 'up-next') ?? fallbackDay.sessions[0];
  return { session: fallbackSession, dayTitle: fallbackDay.title };
}

/**
 * Session details, presented modally from the Schedule timeline. One
 * editorial column: status, title, the facts an attendee needs to get to the
 * room, the speaker, and the abstract — with saving as the single primary
 * action. Prototype scope: content is the schedule mock; saving is local.
 */
export default function SessionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const { session, dayTitle } = findSession(id);
  const [saved, setSaved] = useState(session.saved);

  const completed = session.status === 'completed';
  const featured = session.status === 'up-next' || session.status === 'live';

  const toggleSaved = () => {
    Haptics.selectionAsync().catch(() => {});
    setSaved((current) => !current);
  };

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: Platform.OS === 'ios' ? spacing.xl : insets.top + spacing.md },
      ]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, spacing.lg) + spacing.xl },
        ]}
      >
        <Reveal index={0}>
          <View style={styles.topRow}>
            <Text style={styles.eyebrow}>Session details</Text>
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [styles.closeButton, pressed && styles.closePressed]}
              accessibilityRole="button"
              accessibilityLabel="Close session details"
              hitSlop={spacing.sm}
            >
              <Feather name="x" size={16} color={colors.textPrimary} />
            </Pressable>
          </View>

          <View style={styles.statusRow}>
            {featured ? (
              <>
                <View style={styles.statusPillBlue}>
                  <Text style={styles.statusPillBlueLabel}>Up next</Text>
                </View>
                {session.statusDetail && (
                  <Text style={styles.statusDetail}>{session.statusDetail}</Text>
                )}
              </>
            ) : completed ? (
              <View style={styles.statusPillGreen}>
                <Feather name="check" size={11} color={colors.success600} />
                <Text style={styles.statusPillGreenLabel}>Completed</Text>
              </View>
            ) : (
              <View style={styles.statusPillMist}>
                <Text style={styles.statusPillMistLabel}>{session.category}</Text>
              </View>
            )}
          </View>

          <Text style={styles.title} accessibilityRole="header">
            {session.title}
          </Text>
        </Reveal>

        {/* The facts: when and where, in one quiet grouped surface. */}
        <Reveal index={1}>
          <View style={styles.factGroup}>
            <FactRow icon="calendar" label={dayTitle} />
            <FactRow
              icon="clock"
              label={`${session.startTime} · ${session.durationMinutes} min`}
              divider
            />
            <FactRow icon="map-pin" label={session.room} divider />
          </View>
        </Reveal>

        {session.speaker && (
          <Reveal index={2}>
            <Text style={styles.sectionHeading}>Speaker</Text>
            <View style={styles.speakerCard}>
              <SpeakerAvatar speaker={session.speaker} />
              <View style={styles.speakerText}>
                <Text style={styles.speakerName}>{session.speaker.name}</Text>
                {session.speaker.organization && (
                  <Text style={styles.speakerOrg}>{session.speaker.organization}</Text>
                )}
              </View>
            </View>
          </Reveal>
        )}

        <Reveal index={3}>
          <Text style={styles.sectionHeading}>About this session</Text>
          <Text style={styles.description}>{session.description ?? FALLBACK_DESCRIPTION}</Text>
          {session.sponsor && <Text style={styles.sponsor}>{session.sponsor}</Text>}
        </Reveal>

        {session.kind === 'session' && !completed && (
          <Reveal index={4}>
            <View style={styles.cmeRow}>
              <View style={styles.cmeDot} />
              <Text style={styles.cmeText}>Earn 1.00 CME credit for attending this session.</Text>
            </View>
          </Reveal>
        )}

        <Reveal index={5} style={styles.actions}>
          <View style={styles.saveAction}>
            <Button
              label={saved ? 'Saved to schedule' : 'Save to schedule'}
              variant="primary"
              icon={saved ? 'check' : 'bookmark'}
              haptic
              onPress={toggleSaved}
              accessibilityLabel={
                saved ? `Remove ${session.title} from your schedule` : `Save ${session.title}`
              }
            />
          </View>
          <Button
            label="Find room"
            variant="secondary"
            icon="map-pin"
            onPress={() => router.push({ pathname: '/room-map', params: { room: session.room } })}
            accessibilityLabel={`Find ${session.room}`}
          />
        </Reveal>
      </ScrollView>
    </View>
  );
}

function FactRow({
  icon,
  label,
  divider = false,
}: {
  icon: FeatherName;
  label: string;
  divider?: boolean;
}) {
  return (
    <View style={[styles.factRow, divider && styles.factDivider]}>
      <Feather name={icon} size={15} color={colors.textSecondary} />
      <Text style={styles.factLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  content: {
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
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  statusPillBlue: {
    backgroundColor: colors.blue600,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    height: 22,
    justifyContent: 'center',
  },
  statusPillBlueLabel: {
    ...typography.label,
    color: colors.textOnDark,
  },
  statusDetail: {
    ...typography.footnote,
    fontWeight: '600',
    color: colors.blue700,
  },
  statusPillGreen: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.successSoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    height: 22,
  },
  statusPillGreenLabel: {
    ...typography.label,
    color: colors.success600,
  },
  statusPillMist: {
    backgroundColor: colors.mist,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    height: 22,
    justifyContent: 'center',
  },
  statusPillMistLabel: {
    ...typography.label,
    color: colors.textSecondary,
  },
  title: {
    ...typography.title1,
    color: colors.textPrimary,
    marginBottom: spacing['2xl'],
  },
  factGroup: {
    backgroundColor: colors.mist,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  factRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 46,
  },
  factDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.hairline,
  },
  factLabel: {
    ...typography.body,
    color: colors.textPrimary,
  },
  sectionHeading: {
    ...typography.title2,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  speakerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    padding: spacing.lg,
    marginBottom: spacing['2xl'],
    ...shadows.card,
  },
  speakerText: {
    flex: 1,
  },
  speakerName: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  speakerOrg: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: 1,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
  },
  sponsor: {
    ...typography.footnote,
    color: colors.textTertiary,
    marginTop: spacing.sm,
  },
  cmeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
  cmeDot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
  },
  cmeText: {
    ...typography.footnote,
    color: colors.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing['2xl'],
  },
  saveAction: {
    flex: 1,
  },
});
