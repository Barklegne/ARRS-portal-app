import { useMemo, useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/common/Button';
import { PressableScale } from '@/components/common/PressableScale';
import { Reveal } from '@/components/common/Reveal';
import { HomeHeader } from '@/components/home/HomeHeader';
import { MeetingDaySelector } from '@/components/schedule/MeetingDaySelector';
import { ScheduleFilterSheet } from '@/components/schedule/ScheduleFilterSheet';
import { ScheduleTimeline } from '@/components/schedule/ScheduleTimeline';
import {
  defaultScheduleFilters,
  filterSessions,
  isDefaultFilters,
  type ScheduleFilters,
} from '@/components/schedule/scheduleFilters';
import { homeContent } from '@/data/mockMeetingData';
import { unreadNotificationCount } from '@/data/mockNotificationsData';
import { scheduleContent } from '@/data/mockScheduleData';
import {
  colors,
  contentBottomPadding,
  radius,
  screenPadding,
  shadows,
  spacing,
  typography,
} from '@/theme';
import type { ScheduleSession } from '@/types/meeting';

/** Height of the pinned header's content row — matches Home. */
const HEADER_ROW_HEIGHT = 44;
/** Scroll range over which the header's material fades in — matches Home. */
const HEADER_MATERIAL_RANGE: [number, number] = [8, 44];

/**
 * My Schedule — a calm, intelligent timeline of the attendee's day.
 *
 * The screen shares Home's shell exactly (pinned masthead, atmospheric
 * canvas, floating tab bar) and owns only schedule state: the selected day,
 * the applied filters, and local saved toggles. Content comes from the
 * mock schedule module the way Home's comes from its own — one API-shaped
 * object, no literals in JSX.
 */
export default function ScheduleScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { portal, attendee } = homeContent;
  const { days, defaultDayId } = scheduleContent;

  const [selectedDayId, setSelectedDayId] = useState(defaultDayId);
  const [filters, setFilters] = useState<ScheduleFilters>(defaultScheduleFilters);
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<ReadonlySet<string>>(
    () =>
      new Set(
        days.flatMap((day) => day.sessions.filter((s) => s.saved).map((s) => s.id)),
      ),
  );

  const selectedDay = days.find((day) => day.id === selectedDayId) ?? days[0];
  const sessions = useMemo(
    () => filterSessions(selectedDay.sessions, filters, savedIds),
    [filters, savedIds, selectedDay],
  );

  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });
  const materialStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, HEADER_MATERIAL_RANGE, [0, 1], 'clamp'),
  }));

  const headerTopPadding = insets.top + spacing.xs;
  const headerHeight = headerTopPadding + HEADER_ROW_HEIGHT + spacing.sm;

  const toggleSaved = (session: ScheduleSession) => {
    setSavedIds((current) => {
      const next = new Set(current);
      if (next.has(session.id)) next.delete(session.id);
      else next.add(session.id);
      return next;
    });
  };

  const openSession = (session: ScheduleSession) => {
    setSelectedSessionId(session.id);
    router.push({ pathname: '/session', params: { id: session.id } });
  };

  const sessionCount = `${sessions.length} ${sessions.length === 1 ? 'session' : 'sessions'}`;

  return (
    <View style={styles.screen}>
      {/* The same atmospheric canvas as Home: cool air at the top settling
          into paper. Felt, never identified. */}
      <LinearGradient
        colors={[colors.atmosphere, colors.paper, colors.paper, colors.paperWarm]}
        locations={[0, 0.26, 0.72, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <Animated.ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: headerHeight + spacing.lg,
            paddingBottom: contentBottomPadding(insets.bottom),
          },
        ]}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
      >
        <Reveal index={1}>
          <View style={styles.titleRow}>
            <View style={styles.titleBlock}>
              <Text style={styles.title} accessibilityRole="header">
                My Schedule
              </Text>
              <Text style={styles.subtitle}>Your personalized schedule and itinerary</Text>
            </View>

            <PressableScale
              onPress={() => setFilterVisible(true)}
              haptic
              style={styles.filterButton}
              accessibilityRole="button"
              accessibilityLabel="Filter schedule"
              accessibilityState={{ selected: !isDefaultFilters(filters) }}
            >
              <Feather name="filter" size={14} color={colors.textPrimary} />
              <Text style={styles.filterLabel}>Filter</Text>
              {!isDefaultFilters(filters) && <View style={styles.filterActiveDot} />}
            </PressableScale>
          </View>
        </Reveal>

        <Reveal index={2} style={styles.daySelector}>
          <MeetingDaySelector
            days={days}
            selectedDayId={selectedDay.id}
            onSelectDay={(day) => setSelectedDayId(day.id)}
          />
        </Reveal>

        {/* Keyed per day so the daily header and timeline replay their gentle
            entrance when the date changes. */}
        <View key={selectedDay.id} style={styles.dayContent}>
          <Reveal index={0}>
            <View style={styles.dayHeader}>
              <Text style={styles.dayTitle} accessibilityRole="header">
                {selectedDay.title}
              </Text>
              <Text style={styles.dayCount}>{sessionCount}</Text>
            </View>
          </Reveal>

          {sessions.length > 0 ? (
            <ScheduleTimeline
              sessions={sessions}
              savedIds={savedIds}
              selectedSessionId={selectedSessionId}
              onSessionPress={openSession}
              onToggleSaved={toggleSaved}
            />
          ) : (
            <Reveal index={1}>
              <View style={styles.emptyState}>
                <View style={styles.emptyBadge}>
                  <Feather name="filter" size={18} color={colors.textSecondary} />
                </View>
                <Text style={styles.emptyTitle}>No sessions match these filters.</Text>
                <Button
                  label="Clear filters"
                  variant="tertiary"
                  onPress={() => setFilters(defaultScheduleFilters)}
                />
              </View>
            </Reveal>
          )}
        </View>
      </Animated.ScrollView>

      {/* The pinned masthead — identical material behavior to Home. */}
      <View style={[styles.header, { paddingTop: headerTopPadding }]}>
        <Animated.View style={[StyleSheet.absoluteFill, materialStyle]}>
          {Platform.OS === 'ios' && (
            <BlurView intensity={60} tint="extraLight" style={StyleSheet.absoluteFill} />
          )}
          <View style={styles.headerWash} />
          <View style={styles.headerHairline} />
        </Animated.View>

        <Reveal index={0}>
          <HomeHeader
            portal={portal}
            attendee={attendee}
            showsUnread={unreadNotificationCount > 0}
            onSearchPress={() => router.push('/search')}
            onProfilePress={() => router.push('/profile')}
          />
        </Reveal>
      </View>

      <ScheduleFilterSheet
        visible={filterVisible}
        filters={filters}
        onApply={setFilters}
        onClose={() => setFilterVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: screenPadding,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    ...typography.display,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm - 2,
    minHeight: 38,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.82)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    // Optically aligned with the title's cap height.
    marginTop: 2,
    ...shadows.control,
  },
  filterLabel: {
    ...typography.headline,
    fontSize: 14,
    color: colors.textPrimary,
  },
  filterActiveDot: {
    width: 4,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
  },
  daySelector: {
    marginTop: spacing['2xl'],
  },
  dayContent: {
    marginTop: spacing['2xl'],
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  dayTitle: {
    ...typography.title2,
    color: colors.textPrimary,
  },
  dayCount: {
    ...typography.footnote,
    color: colors.textTertiary,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: screenPadding,
    paddingBottom: spacing.sm,
    zIndex: 10,
  },
  headerWash: {
    ...StyleSheet.absoluteFill,
    backgroundColor:
      Platform.OS === 'ios' ? 'rgba(248, 249, 251, 0.72)' : 'rgba(248, 249, 251, 0.96)',
  },
  headerHairline: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.hairline,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing['4xl'],
    gap: spacing.md,
  },
  emptyBadge: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.mist,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
