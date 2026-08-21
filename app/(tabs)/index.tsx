import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';

import { Reveal } from '@/components/common/Reveal';
import { CMEProgressCard } from '@/components/home/CMEProgressCard';
import { ContinueWatchingCard } from '@/components/home/ContinueWatchingCard';
import { ExploreARRS } from '@/components/home/ExploreARRS';
import { FeaturedSessions } from '@/components/home/FeaturedSessions';
import { Greeting } from '@/components/home/Greeting';
import { HomeHeader } from '@/components/home/HomeHeader';
import { QuickAccess } from '@/components/home/QuickAccess';
import { StoreBanner } from '@/components/home/StoreBanner';
import { homeContent } from '@/data/mockMeetingData';
import { unreadNotificationCount } from '@/data/mockNotificationsData';
import { colors, contentBottomPadding, screenPadding, sectionGap, spacing } from '@/theme';
import type { FeaturedSession } from '@/types/meeting';

/** Height of the pinned header's content row (the lockup / actions row). */
const HEADER_ROW_HEIGHT = 44;
/** Scroll range over which the header's material fades in. */
const HEADER_MATERIAL_RANGE: [number, number] = [8, 44];

/**
 * Home — the attendee's daily view of the meeting.
 *
 * A thin composition layer: it owns navigation intent and the entry
 * choreography, nothing else. The header is pinned above the scroll; a
 * blur material fades in behind it as content passes underneath, so the
 * masthead is always present without ever sitting on a visible bar at rest.
 *
 * The page's rhythm is deliberate: bare greeting, the immersive session
 * hero, utility tiles, the photographic store break, one media card, a data
 * strip, and the grouped explore list.
 */
export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { portal, meeting, attendee, featured, quickAccess, continueWatching, cme, explore, store } =
    homeContent;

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

  const openSession = (_session: FeaturedSession) => router.push('/schedule');
  const runPrimaryAction = (session: FeaturedSession) =>
    session.primaryAction.startsWith('Find')
      ? router.push({ pathname: '/room-map', params: { room: session.room } })
      : router.push('/schedule');

  return (
    <View style={styles.screen}>
      {/* The canvas breathes in three zones — cool radiology air at the top,
          paper through the middle, a barely-warm paper at the foot — with a
          soft glow behind the hero region. Felt, never identified. */}
      <LinearGradient
        colors={[colors.atmosphere, colors.paper, colors.paper, colors.paperWarm]}
        locations={[0, 0.26, 0.72, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <Svg style={styles.glow} pointerEvents="none">
        <Defs>
          <RadialGradient id="homeGlow" cx="50%" cy="35%" r="65%">
            <Stop offset="0%" stopColor="#82ABD3" stopOpacity={0.1} />
            <Stop offset="100%" stopColor="#82ABD3" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Ellipse cx="55%" cy="30%" rx="75%" ry="55%" fill="url(#homeGlow)" />
      </Svg>

      <Animated.ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: headerHeight + spacing.md,
            paddingBottom: contentBottomPadding(insets.bottom),
          },
        ]}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
      >
        <Reveal index={1}>
          <Greeting
            firstName={attendee.firstName}
            eventLine={`${meeting.name} Annual Meeting`}
            dayLabel={meeting.dayLabel}
          />
        </Reveal>

        <Reveal index={2}>
          <FeaturedSessions
            sessions={featured}
            onSessionPress={openSession}
            onPrimaryAction={runPrimaryAction}
          />
        </Reveal>

        {/* Quick actions belong to the hero's "right now" cluster, so they sit
            a step closer than the section rhythm below. */}
        <Reveal index={3} style={styles.quickAccess}>
          <QuickAccess items={quickAccess} onSelect={(item) => router.push(item.href)} />
        </Reveal>

        {/* The Store sits early as the page's photographic break between the
            utility cluster and the educational content below. */}
        <Reveal index={4}>
          <StoreBanner teaser={store} onPress={() => router.push('/store')} />
        </Reveal>

        <Reveal index={5}>
          <ContinueWatchingCard
            item={continueWatching}
            onResume={() => router.push('/player')}
            onOptions={() =>
              router.navigate({
                pathname: '/coming-soon',
                params: {
                  title: 'Watch options',
                  description:
                    'Saving, sharing, and playback settings arrive with the full media library.',
                },
              })
            }
          />
        </Reveal>

        <Reveal index={6}>
          <CMEProgressCard
            cme={cme}
            onContinue={() =>
              router.navigate({ pathname: '/coming-soon', params: { id: 'claim-credit' } })
            }
          />
        </Reveal>

        <Reveal index={7}>
          <ExploreARRS
            destinations={explore}
            onSelect={(destination) => router.push(destination.href)}
            onSeeAll={() => router.push('/explore')}
          />
        </Reveal>
      </Animated.ScrollView>

      {/* The pinned masthead. At rest it sits directly on the canvas; once
          content scrolls beneath it, a blur material and hairline fade in. */}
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
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 420,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: screenPadding,
    gap: sectionGap,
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
  quickAccess: {
    marginTop: -spacing.md,
  },
});
