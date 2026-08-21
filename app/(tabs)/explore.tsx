import { useState } from 'react';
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
import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';

import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ExploreCategoryGrid } from '@/components/explore/ExploreCategoryGrid';
import { ExploreSearchField } from '@/components/explore/ExploreSearchField';
import { FeaturedTopicCard } from '@/components/explore/FeaturedTopicCard';
import { KeyCaseChallengeBanner } from '@/components/explore/KeyCaseChallengeBanner';
import { MoreToExplore } from '@/components/explore/MoreToExplore';
import { PopularSpeakers } from '@/components/explore/PopularSpeakers';
import { RecommendedSessions } from '@/components/explore/RecommendedSessions';
import { TopicChips } from '@/components/explore/TopicChips';
import { TrendingResearch } from '@/components/explore/TrendingResearch';
import { HomeHeader } from '@/components/home/HomeHeader';
import { exploreContent } from '@/data/mockExploreData';
import { homeContent } from '@/data/mockMeetingData';
import { unreadNotificationCount } from '@/data/mockNotificationsData';
import { colors, contentBottomPadding, screenPadding, sectionGap, spacing, typography } from '@/theme';
import type { ExploreRecommendedSession } from '@/types/meeting';

/** Height of the pinned header's content row — matches Home. */
const HEADER_ROW_HEIGHT = 44;
/** Scroll range over which the header's material fades in — matches Home. */
const HEADER_MATERIAL_RANGE: [number, number] = [8, 44];

/**
 * Explore — the discovery hub for the whole meeting.
 *
 * Home is the command center and Schedule the itinerary; Explore is where
 * the attendee goes to browse. It shares their shell exactly (pinned
 * masthead, atmospheric canvas, floating tab bar) and owns only discovery
 * state: the selected topic chip and local bookmark toggles. Everything it
 * renders comes from the explore mock — one API-shaped object, no literals
 * in JSX.
 */
export default function ExploreScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { portal, attendee } = homeContent;
  const {
    title,
    subtitle,
    searchPlaceholder,
    topics,
    featured,
    categories,
    challenge,
    recommended,
    research,
    popularSpeakers,
    more,
  } = exploreContent;

  const [selectedTopicId, setSelectedTopicId] = useState(topics[0].id);
  const [savedIds, setSavedIds] = useState<ReadonlySet<string>>(
    () => new Set(recommended.filter((session) => session.saved).map((session) => session.id)),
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

  /**
   * Unbuilt portal destinations open the designed preview keyed into the
   * coming-soon registry. `navigate` (not `push`) so an eager double-tap
   * can't stack two copies of the same modal.
   */
  const openComingSoon = (id: string) =>
    router.navigate({ pathname: '/coming-soon', params: { id } });

  const openSession = (session: ExploreRecommendedSession) =>
    router.navigate({ pathname: '/session', params: { id: session.id } });

  const toggleSaved = (session: ExploreRecommendedSession) => {
    setSavedIds((current) => {
      const next = new Set(current);
      if (next.has(session.id)) next.delete(session.id);
      else next.add(session.id);
      return next;
    });
  };

  return (
    <View style={styles.screen}>
      {/* The same atmospheric canvas as Home, with the cool air pulled a
          little deeper — Explore's richness comes from content on a quiet
          field, never from the field itself. */}
      <LinearGradient
        colors={[colors.atmosphere, colors.paper, colors.paper, colors.paperWarm]}
        locations={[0, 0.3, 0.72, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <Svg style={styles.glow} pointerEvents="none">
        <Defs>
          <RadialGradient id="exploreGlow" cx="50%" cy="40%" r="65%">
            <Stop offset="0%" stopColor="#82ABD3" stopOpacity={0.1} />
            <Stop offset="100%" stopColor="#82ABD3" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Ellipse cx="50%" cy="38%" rx="75%" ry="55%" fill="url(#exploreGlow)" />
      </Svg>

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
        {/* Intro cluster: title, the discovery search surface, topics. */}
        <View>
          <Reveal index={1}>
            <Text style={styles.title} accessibilityRole="header">
              {title}
            </Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </Reveal>

          <Reveal index={2} style={styles.search}>
            <ExploreSearchField
              placeholder={searchPlaceholder}
              onPress={() => router.push('/search')}
            />
          </Reveal>

          <Reveal index={3} style={styles.chips}>
            <TopicChips
              topics={topics}
              selectedTopicId={selectedTopicId}
              onSelectTopic={(topic) => setSelectedTopicId(topic.id)}
            />
          </Reveal>
        </View>

        <Reveal index={4}>
          <SectionHeading title="Featured today" />
          <FeaturedTopicCard topic={featured} onPress={() => openComingSoon('featured-topic')} />
        </Reveal>

        <Reveal index={5}>
          <SectionHeading
            title="Explore ARRS"
            action={{ label: 'View all', onPress: () => openComingSoon('explore-all') }}
          />
          <ExploreCategoryGrid
            categories={categories}
            onSelect={(category) => openComingSoon(category.id)}
          />
        </Reveal>

        <Reveal index={6}>
          <KeyCaseChallengeBanner
            challenge={challenge}
            onPress={() => openComingSoon('challenge')}
          />
        </Reveal>

        <Reveal index={7}>
          <SectionHeading
            title="Recommended for you"
            subtitle="Based on your schedule and interests"
            action={{ label: 'View all', onPress: () => openComingSoon('recommendations') }}
          />
          <RecommendedSessions
            sessions={recommended}
            savedIds={savedIds}
            onSessionPress={openSession}
            onToggleSaved={toggleSaved}
          />
        </Reveal>

        <Reveal index={8}>
          <SectionHeading
            title="Trending research"
            subtitle="Most viewed by attendees"
            action={{ label: 'View all', onPress: () => openComingSoon('trending') }}
          />
          <TrendingResearch items={research} onItemPress={() => openComingSoon('trending')} />
        </Reveal>

        <Reveal index={9}>
          <SectionHeading
            title="Popular speakers"
            subtitle="Connect with leading experts"
            action={{ label: 'View all', onPress: () => openComingSoon('speakers-all') }}
          />
          <PopularSpeakers
            speakers={popularSpeakers}
            onSpeakerPress={(speaker) =>
              router.navigate({ pathname: '/speaker', params: { name: speaker.name } })
            }
          />
        </Reveal>

        <Reveal index={10}>
          <SectionHeading title="More to explore" />
          <MoreToExplore
            destinations={more}
            onSelect={(destination) =>
              destination.href
                ? router.navigate(destination.href)
                : openComingSoon(destination.id)
            }
          />
        </Reveal>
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
    height: 480,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: screenPadding,
    gap: sectionGap,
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
  search: {
    marginTop: spacing.xl,
  },
  chips: {
    marginTop: spacing.lg,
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
});
