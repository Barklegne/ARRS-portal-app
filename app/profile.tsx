import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Reveal } from '@/components/common/Reveal';
import { surfaceStyles } from '@/components/common/Surface';
import { homeContent } from '@/data/mockMeetingData';
import { colors, radius, screenPadding, shadows, spacing, typography } from '@/theme';

type FeatherName = React.ComponentProps<typeof Feather>['name'];

const AVATAR_SIZE = 76;

interface ProfileRow {
  id: string;
  title: string;
  detail?: string;
  icon: FeatherName;
}

/**
 * The attendee profile, presented as a native modal card. More personal in
 * temperature than Search but firmly inside Quiet Ink: the photograph and
 * name lead, one gold micro-accent marks the attendee's meeting, and the
 * actions are quiet grouped rows. A prototype surface — rows route to the
 * existing placeholder destinations.
 */
export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { attendee, meeting, quickAccess, cme } = homeContent;

  const rows: ProfileRow[] = [
    { id: 'schedule', title: 'My Schedule', detail: quickAccess[0]?.subtitle, icon: 'calendar' },
    { id: 'cme', title: 'CME Credits', detail: `${cme.claimed} of ${cme.total}`, icon: 'award' },
    { id: 'saved', title: 'Saved Items', icon: 'bookmark' },
    { id: 'preferences', title: 'Meeting Preferences', icon: 'sliders' },
    { id: 'settings', title: 'Settings', icon: 'settings' },
  ];

  const openRow = (row: ProfileRow) => {
    router.back();
    if (row.id === 'schedule') {
      router.push('/schedule');
    } else {
      router.navigate({ pathname: '/coming-soon', params: { title: row.title } });
    }
  };

  const confirmSignOut = () => {
    Alert.alert('Sign out?', 'This is a prototype — nothing will actually happen.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive' },
    ]);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: Platform.OS === 'ios' ? spacing['2xl'] : insets.top + spacing.lg,
          paddingBottom: insets.bottom + spacing['3xl'],
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Reveal index={0} style={styles.identity}>
        <View style={styles.avatarSeat}>
          <View style={styles.avatarClip}>
            {attendee.avatar ? (
              <Image
                source={attendee.avatar}
                style={styles.avatar}
                contentFit="cover"
                transition={200}
                accessible={false}
              />
            ) : (
              <View style={[styles.avatar, styles.avatarFallback]}>
                <Text style={styles.avatarInitial}>{attendee.firstName.charAt(0)}</Text>
              </View>
            )}
          </View>
        </View>

        <Text style={styles.name} accessibilityRole="header">
          {attendee.firstName}
        </Text>
        <Text style={styles.role}>{`${meeting.name} Attendee`}</Text>
        <Text style={styles.meetingLine}>
          {meeting.city}
          <Text style={styles.meetingDot}>{'  ·  '}</Text>
          {meeting.dateRange}
        </Text>
      </Reveal>

      <Reveal index={1}>
        <View style={[surfaceStyles.elevated, styles.group]}>
          {rows.map((row, index) => (
            <Pressable
              key={row.id}
              onPress={() => openRow(row)}
              style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
              accessibilityRole="button"
              accessibilityLabel={row.detail ? `${row.title}, ${row.detail}` : row.title}
            >
              {index > 0 && <View style={styles.rowDivider} />}
              <View style={styles.rowIcon}>
                <Feather name={row.icon} size={17} color={colors.ink700} />
              </View>
              <Text style={styles.rowTitle}>{row.title}</Text>
              {row.detail && <Text style={styles.rowDetail}>{row.detail}</Text>}
              <Feather name="chevron-right" size={15} color={colors.textTertiary} />
            </Pressable>
          ))}
        </View>
      </Reveal>

      <Reveal index={2}>
        <Pressable
          onPress={confirmSignOut}
          style={({ pressed }) => [styles.signOut, pressed && styles.signOutPressed]}
          accessibilityRole="button"
          accessibilityLabel="Sign out"
        >
          <Text style={styles.signOutLabel}>Sign Out</Text>
        </Pressable>
      </Reveal>
    </ScrollView>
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
  identity: {
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  avatarSeat: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: radius.pill,
    ...shadows.card,
  },
  avatarClip: {
    flex: 1,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(18, 43, 66, 0.16)',
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  avatar: {
    flex: 1,
  },
  avatarFallback: {
    backgroundColor: colors.mistPressed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    ...typography.title1,
    color: colors.textPrimary,
  },
  name: {
    ...typography.title1,
    color: colors.textPrimary,
    marginTop: spacing.lg,
  },
  role: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: 2,
  },
  meetingLine: {
    ...typography.label,
    color: colors.textTertiary,
    marginTop: spacing.sm,
  },
  meetingDot: {
    color: colors.gold600,
  },
  group: {
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    minHeight: 56,
  },
  rowDivider: {
    position: 'absolute',
    top: 0,
    left: spacing.lg + 22 + spacing.md,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.hairline,
  },
  rowIcon: {
    width: 22,
    alignItems: 'center',
  },
  rowTitle: {
    ...typography.body,
    fontWeight: '500',
    color: colors.textPrimary,
    flex: 1,
  },
  rowDetail: {
    ...typography.footnote,
    color: colors.textTertiary,
    fontVariant: ['tabular-nums'],
  },
  rowPressed: {
    backgroundColor: colors.mist,
  },
  signOut: {
    alignSelf: 'center',
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    marginTop: spacing.lg,
  },
  signOutPressed: {
    opacity: 0.5,
  },
  signOutLabel: {
    ...typography.body,
    fontWeight: '500',
    color: colors.textSecondary,
  },
});
