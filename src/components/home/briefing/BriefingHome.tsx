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
import { homeDestinations } from "@/data/portal2027";
import { useThemedStyles } from "@/preferences/PreferencesProvider";
import { contentBottomPadding, screenPadding, spacing } from "@/theme";
import type { Palette } from "@/theme/palettes";
import type { HomeContent } from "@/types/portal";

import { useHomeActions } from "../useHomeActions";
import { GroupedDestinations } from "./GroupedDestinations";

/**
 * Design B — "Briefing". The same reading room as Summit (studies on the
 * opposite sides), the slim greeting and featured carousel, then the
 * destinations behind Program / In Person / Community tabs as full-width
 * row cards — the most compact, scannable of the three directions: one tab
 * is one screen.
 */
export function BriefingHome({ content }: { content: HomeContent }) {
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(makeStyles);
  const actions = useHomeActions();
  const scrollY = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  return (
    <View style={styles.screen}>
      <ReadingRoomBackdrop scrollY={scrollY} mirrored />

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

          <Reveal index={2}>
            <GroupedDestinations
              groups={content.destinationGroups}
              destinations={homeDestinations}
              onSelect={actions.openDestination}
            />
          </Reveal>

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
