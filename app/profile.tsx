import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';

import { Reveal } from '@/components/common/Reveal';
import { surfaceStyles } from '@/components/common/Surface';
import { homeContent } from '@/data/mockMeetingData';
import { unreadNotificationCount } from '@/data/mockNotificationsData';
import { colors, radius, screenPadding, shadows, spacing, typography } from '@/theme';

type FeatherName = React.ComponentProps<typeof Feather>['name'];

const AVATAR_SIZE = 76;

interface ProfileRow {
  id: string;
  title: string;
  detail?: string;
  /** Gold emphasis for the detail — unread/status information only. */
  emphasized?: boolean;
  icon: FeatherName;
}

interface ProfileGroup {
  id: string;
  label: string;
  rows: ProfileRow[];
}

/**
 * The attendee command center, opened from the masthead avatar. More
 * personal in temperature than Search but firmly inside Quiet Ink: the
 * photograph and name lead over a barely-there atmospheric glow, and the
 * portal's utilities sit in four quiet groups — the meeting, its services,
 * the society, the account — instead of one generic settings list.
 */
export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { attendee, meeting, quickAccess, cme } = homeContent;

  const groups: ProfileGroup[] = [
    {
      id: 'meeting',
      label: 'My meeting',
      rows: [
        { id: 'schedule', title: 'My Schedule', detail: quickAccess[0]?.subtitle, icon: 'calendar' },
        { id: 'cme', title: 'CME Credits', detail: `${cme.claimed} of ${cme.total}`, icon: 'award' },
        { id: 'saved', title: 'Saved Items', icon: 'bookmark' },
        {
          id: 'notifications',
          title: 'Notifications',
          detail: unreadNotificationCount > 0 ? `${unreadNotificationCount} new` : undefined,
          emphasized: unreadNotificationCount > 0,
          icon: 'bell',
        },
      ],
    },
    {
      id: 'services',
      label: 'Meeting services',
      rows: [
        { id: 'floorplans', title: 'Floorplans & Venue', icon: 'map-pin' },
        { id: 'claim-credit', title: 'Claim Credit', icon: 'check-circle' },
        { id: 'preferences', title: 'Meeting Preferences', icon: 'sliders' },
      ],
    },
    {
      id: 'society',
      label: 'ARRS',
      rows: [
        { id: 'sponsors', title: 'Sponsors & Exhibitors', icon: 'briefcase' },
        { id: 'awardees', title: 'Awardees', icon: 'star' },
        { id: 'donors', title: 'Donor Wall', icon: 'heart' },
        { id: 'future', title: 'Future Meetings', icon: 'globe' },
      ],
    },
    {
      id: 'account',
      label: 'Account',
      rows: [
        { id: 'settings', title: 'Settings', icon: 'settings' },
        { id: 'help', title: 'Help & Support', icon: 'help-circle' },
        { id: 'sign-out', title: 'Sign Out', icon: 'log-out' },
      ],
    },
  ];

  const openRow = (row: ProfileRow) => {
    if (row.id === 'sign-out') {
      Alert.alert('Sign out?', 'This is a prototype — nothing will actually happen.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive' },
      ]);
      return;
    }

    router.back();
    switch (row.id) {
      case 'schedule':
        router.push('/schedule');
        break;
      case 'notifications':
        router.navigate('/notifications');
        break;
      case 'floorplans':
        router.navigate('/room-map');
        break;
      case 'cme':
      case 'claim-credit':
        router.navigate({ pathname: '/coming-soon', params: { id: 'claim-credit' } });
        break;
      case 'sponsors':
        router.navigate({ pathname: '/coming-soon', params: { id: 'more-sponsors' } });
        break;
      case 'awardees':
        router.navigate({ pathname: '/coming-soon', params: { id: 'more-awardees' } });
        break;
      case 'donors':
        router.navigate({ pathname: '/coming-soon', params: { id: 'more-donors' } });
        break;
      default:
        router.navigate({ pathname: '/coming-soon', params: { title: row.title } });
    }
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
      {/* The faintest cool glow seats the identity block — atmosphere, not
          decoration; the photograph stays the anchor. */}
      <Svg style={styles.glow} pointerEvents="none">
        <Defs>
          <RadialGradient id="profileGlow" cx="50%" cy="42%" r="60%">
            <Stop offset="0%" stopColor="#82ABD3" stopOpacity={0.16} />
            <Stop offset="100%" stopColor="#82ABD3" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Ellipse cx="50%" cy="40%" rx="70%" ry="58%" fill="url(#profileGlow)" />
      </Svg>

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

      {groups.map((group, groupIndex) => (
        <Reveal key={group.id} index={groupIndex + 1} style={styles.section}>
          <Text style={styles.sectionLabel}>{group.label}</Text>
          <View style={[surfaceStyles.elevated, styles.group]}>
            {group.rows.map((row, index) => (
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
                {row.detail && (
                  <Text
                    style={[styles.rowDetail, row.emphasized && styles.rowDetailEmphasized]}
                  >
                    {row.detail}
                  </Text>
                )}
                <Feather name="chevron-right" size={15} color={colors.textTertiary} />
              </Pressable>
            ))}
          </View>
        </Reveal>
      ))}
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
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 340,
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
  section: {
    marginBottom: spacing.xl,
  },
  sectionLabel: {
    ...typography.label,
    color: colors.textTertiary,
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
  },
  group: {
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    minHeight: 52,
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
  // Gold marks status that wants attention (unread count) — never a theme.
  rowDetailEmphasized: {
    color: colors.gold600,
    fontWeight: '600',
  },
  rowPressed: {
    backgroundColor: colors.mist,
  },
});
