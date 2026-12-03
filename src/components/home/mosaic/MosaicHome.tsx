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
import { PortalFooter } from "@/components/portal/PortalFooter";
import { ReadingRoomBackdrop } from "@/components/portal/ReadingRoomBackdrop";
import { useThemedStyles } from "@/preferences/PreferencesProvider";
import { contentBottomPadding, screenPadding, spacing } from "@/theme";
import type { Palette } from "@/theme/palettes";
import type { HomeContent } from "@/types/portal";

import { useHomeActions } from "../useHomeActions";
import { MosaicGrid } from "./MosaicGrid";

/**
 * Design C — "Mosaic". The same reading room and featured carousel as
 * Summit, then the destinations as a bento wall where tiles are sized by
 * importance and the richest carry live status — a CME credit ring, the
 * case of the day on a viewer, a venue floorplan. Glanceable first,
 * browsable second: the most "dashboard" of the three directions.
 */
export function MosaicHome({ content }: { content: HomeContent }) {
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(makeStyles);
  const actions = useHomeActions();
  const scrollY = useSharedValue(0);
  const { meeting, attendee } = content;

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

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
          meeting={meeting}
          attendee={attendee}
          title={`${meeting.city} at a glance`}
        />

        <View style={styles.sections}>
          <Reveal index={1}>
            <HomeFeatures content={content} />
          </Reveal>

          <MosaicGrid
            content={content}
            onSelect={actions.openDestination}
            revealFrom={2}
          />

          <PortalFooter footer={content.footer} meeting={meeting} />
        </View>
      </Animated.ScrollView>

      <HomeTopBar
        portalName={meeting.portalName}
        attendee={attendee}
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
