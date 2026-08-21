import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { findSpeakerProfile, type SpeakerSession } from '@/data/mockSpeakerData';
import { colors, radius, screenPadding, shadows, spacing, typography } from '@/theme';
import { initialsFor } from '@/utils/initials';

const PORTRAIT_SIZE = 76;

/**
 * Speaker profile, presented modally. One editorial column: the person, the
 * facts (sessions and posters at this meeting), where to hear them speak —
 * each row opens the shared session details — and the biography. Following
 * is the single primary action; the state is local prototype scope.
 */
export default function SpeakerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { name } = useLocalSearchParams<{ name?: string }>();

  const { speaker, profile, sessions } = findSpeakerProfile(name);
  const [following, setFollowing] = useState(false);

  const toggleFollowing = () => {
    Haptics.selectionAsync().catch(() => {});
    setFollowing((current) => !current);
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
            <Text style={styles.eyebrow}>Speaker profile</Text>
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [styles.closeButton, pressed && styles.closePressed]}
              accessibilityRole="button"
              accessibilityLabel="Close speaker profile"
              hitSlop={spacing.md}
            >
              <Feather name="x" size={16} color={colors.textPrimary} />
            </Pressable>
          </View>

          <View style={styles.identity}>
            <View style={styles.portraitSeat}>
              <View style={styles.portraitClip}>
                {speaker.avatar ? (
                  <Image
                    source={speaker.avatar}
                    style={styles.portrait}
                    contentFit="cover"
                    transition={200}
                  />
                ) : (
                  <View style={[styles.portrait, styles.portraitFallback]}>
                    <Text style={styles.portraitInitials}>{initialsFor(speaker.name)}</Text>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.identityText}>
              <Text style={styles.name} accessibilityRole="header">
                {speaker.name}
              </Text>
              <Text style={styles.specialty}>{profile.specialty}</Text>
              {speaker.organization && (
                <Text style={styles.organization}>{speaker.organization}</Text>
              )}
            </View>
          </View>

          <View style={styles.statRow}>
            <StatPill
              icon="calendar"
              label={`${sessions.length} ${sessions.length === 1 ? 'session' : 'sessions'}`}
            />
            {profile.posterCount > 0 && (
              <StatPill
                icon="monitor"
                label={`${profile.posterCount} ${profile.posterCount === 1 ? 'poster' : 'posters'}`}
              />
            )}
          </View>
        </Reveal>

        {sessions.length > 0 && (
          <Reveal index={1}>
            <Text style={styles.sectionHeading}>Speaking at ARRS 2026</Text>
            <View style={styles.sessionGroup}>
              {sessions.map((entry, index) => (
                <SessionRow
                  key={entry.session.id}
                  entry={entry}
                  showDivider={index > 0}
                  onPress={() =>
                    router.navigate({ pathname: '/session', params: { id: entry.session.id } })
                  }
                />
              ))}
            </View>
          </Reveal>
        )}

        <Reveal index={2}>
          <Text style={styles.sectionHeading}>About</Text>
          <Text style={styles.bio}>{profile.bio}</Text>
        </Reveal>

        <Reveal index={3} style={styles.actions}>
          <Button
            label={following ? 'Following' : 'Follow speaker'}
            variant="primary"
            icon={following ? 'check' : 'user-plus'}
            haptic
            onPress={toggleFollowing}
            accessibilityLabel={
              following ? `Unfollow ${speaker.name}` : `Follow ${speaker.name}`
            }
          />
          <Text style={styles.followNote}>
            {following
              ? 'Session reminders and new content from this speaker will reach you.'
              : 'Get session reminders and new content from this speaker.'}
          </Text>
        </Reveal>
      </ScrollView>
    </View>
  );
}

function StatPill({ icon, label }: { icon: 'calendar' | 'monitor'; label: string }) {
  return (
    <View style={styles.statPill}>
      <Feather name={icon} size={13} color={colors.textSecondary} />
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function SessionRow({
  entry,
  showDivider,
  onPress,
}: {
  entry: SpeakerSession;
  showDivider: boolean;
  onPress: () => void;
}) {
  const { session, dayTitle } = entry;
  const completed = session.status === 'completed';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.sessionRow, pressed && styles.sessionRowPressed]}
      accessibilityRole="button"
      accessibilityLabel={`${session.title}, ${dayTitle}, ${session.startTime}, ${session.room}`}
      accessibilityHint="Opens the session details"
    >
      {showDivider && <View style={styles.sessionDivider} />}
      <View style={styles.sessionText}>
        <Text
          style={[styles.sessionTitle, completed && styles.sessionTitleMuted]}
          numberOfLines={2}
        >
          {session.title}
        </Text>
        <Text style={styles.sessionMeta} numberOfLines={1}>
          {`${dayTitle} · ${session.startTime} · ${session.room}`}
        </Text>
      </View>
      {completed ? (
        <View style={styles.completedDot}>
          <Feather name="check" size={10} color={colors.success600} />
        </View>
      ) : (
        <Feather name="chevron-right" size={16} color={colors.textTertiary} />
      )}
    </Pressable>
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
    marginBottom: spacing['2xl'],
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
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  // Shadow on the seat, clip below — iOS cannot shadow a clipped view.
  portraitSeat: {
    width: PORTRAIT_SIZE,
    height: PORTRAIT_SIZE,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    ...shadows.control,
  },
  portraitClip: {
    flex: 1,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.inkHairline,
    overflow: 'hidden',
    backgroundColor: colors.mist,
  },
  portrait: {
    flex: 1,
  },
  portraitFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  portraitInitials: {
    ...typography.title2,
    color: colors.textPrimary,
  },
  identityText: {
    flex: 1,
  },
  name: {
    ...typography.title1,
    color: colors.textPrimary,
  },
  specialty: {
    ...typography.footnote,
    fontWeight: '600',
    color: colors.blue700,
    marginTop: 2,
  },
  organization: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: 1,
  },
  statRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    height: 28,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.mist,
  },
  statLabel: {
    ...typography.label,
    color: colors.textSecondary,
  },
  sectionHeading: {
    ...typography.title2,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  sessionGroup: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    marginBottom: spacing['2xl'],
    ...shadows.card,
  },
  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 60,
  },
  sessionRowPressed: {
    backgroundColor: colors.mist,
  },
  sessionDivider: {
    position: 'absolute',
    top: 0,
    left: spacing.lg,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.hairline,
  },
  sessionText: {
    flex: 1,
  },
  sessionTitle: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  sessionTitleMuted: {
    color: colors.textSecondary,
  },
  sessionMeta: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: 2,
  },
  completedDot: {
    width: 18,
    height: 18,
    borderRadius: radius.pill,
    backgroundColor: colors.successSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bio: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing['2xl'],
  },
  actions: {
    marginTop: spacing.sm,
  },
  followNote: {
    ...typography.footnote,
    color: colors.textTertiary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
