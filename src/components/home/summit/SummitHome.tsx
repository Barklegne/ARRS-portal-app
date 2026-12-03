import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Reveal } from "@/components/common/Reveal";
import { HomeFeatures } from "@/components/portal/HomeFeatures";
import { HomeGreeting } from "@/components/portal/HomeGreeting";
import { HomeTopBar } from "@/components/portal/HomeTopBar";
import { IndexedSectionHeader } from "@/components/portal/IndexedSectionHeader";
import { PortalFooter } from "@/components/portal/PortalFooter";
import { PortalGrid, portalGridRowCount } from "@/components/portal/PortalGrid";
import { ReadingRoomBackdrop } from "@/components/portal/ReadingRoomBackdrop";
import { homeDestinations } from "@/data/portal2027";
import { useThemedStyles } from "@/preferences/PreferencesProvider";
import { contentBottomPadding, screenPadding, spacing } from "@/theme";
import type { Palette } from "@/theme/palettes";
import type {
  DestinationGroupInfo,
  HomeContent,
  PortalDestination,
} from "@/types/portal";

import { useHomeActions } from "../useHomeActions";

/**
 * Design A — "Summit". Set in a radiology reading room: a near-black
 * backdrop lit by faint studies on the "monitors", a slim greeting, the
 * featured carousel, then every destination as a lit-edge card grouped
 * Program, In Person, Community — with Key Case Challenge featured as a
 * study on a viewer. The most open, scrollable of the three directions.
 */
export function SummitHome({ content }: { content: HomeContent }) {
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(makeStyles);
  const actions = useHomeActions();
  const scrollY = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  // Each group's destinations, plus where it starts in the entry cascade
  // (a header step, then one step per row of cards).
  const sections = content.destinationGroups.reduce<
    {
      group: DestinationGroupInfo;
      destinations: PortalDestination[];
      revealFrom: number;
    }[]
  >((acc, group) => {
    const previous = acc[acc.length - 1];
    const revealFrom = previous
      ? previous.revealFrom + 1 + portalGridRowCount(previous.destinations)
      : 2;
    const destinations = homeDestinations.filter((d) => d.group === group.id);
    return [...acc, { group, destinations, revealFrom }];
  }, []);

  return (
    <View style={styles.screen}>
      <ReadingRoomBackdrop scrollY={scrollY} />

      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={[
          styles.content,
          { paddingBottom: contentBottomPadding(insets.bottom) },
        ]}
      >
        <HomeGreeting
          meeting={content.meeting}
          attendee={content.attendee}
        />

        <View style={styles.sections}>
          <Reveal index={1}>
            <HomeFeatures content={content} />
          </Reveal>

          {sections.map(({ group, destinations, revealFrom }, index) => (
            <View key={group.id}>
              <Reveal index={revealFrom}>
                <IndexedSectionHeader
                  index={index + 1}
                  title={group.label}
                  count={destinations.length}
                />
              </Reveal>
              <PortalGrid
                destinations={destinations}
                onSelect={actions.openDestination}
                revealFrom={revealFrom + 1}
              />
            </View>
          ))}

          <PortalFooter footer={content.footer} meeting={content.meeting} />
        </View>
      </Animated.ScrollView>

      <HomeTopBar
        portalName={content.meeting.portalName}
        attendee={content.attendee}
        scrollY={scrollY}
        onSearchPress={actions.openSearch}
        onProfilePress={actions.openProfile}
      />
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: c.bg,
    },
    content: {
      paddingHorizontal: screenPadding,
    },
    sections: {
      gap: spacing["3xl"],
      marginTop: spacing["2xl"],
    },
  });
