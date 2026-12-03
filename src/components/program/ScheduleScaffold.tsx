import type { ReactElement } from "react";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from "react-native";
import Animated, {
  LinearTransition,
  useAnimatedScrollHandler,
  useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HomeTopBar } from "@/components/portal/HomeTopBar";
import { AmbientBackdrop } from "@/components/portal/AmbientBackdrop";
import { homeContent } from "@/data/portal2027";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { contentBottomPadding, radius, screenPadding, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";

import type { ProgramSchedule } from "./useProgramSchedule";

interface ScheduleScaffoldProps<Row> {
  schedule: ProgramSchedule;
  header: ReactElement;
  rows: Row[];
  keyOf: (row: Row) => string;
  renderRow: ListRenderItem<Row>;
}

/**
 * The shell every schedule design shares: Home's night atmosphere (without
 * its scans), Home's top bar, and one virtualised list. A design only decides
 * how its rows are built and drawn. Rows glide into place when a session
 * leaves My Schedule or a filter changes.
 */
export function ScheduleScaffold<Row>({
  schedule,
  header,
  rows,
  keyOf,
  renderRow,
}: ScheduleScaffoldProps<Row>) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(makeStyles);
  const reduceMotion = useReducedMotion() ?? false;
  const scrollY = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  return (
    <View style={styles.screen}>
      <AmbientBackdrop />

      <Animated.FlatList
        data={rows}
        keyExtractor={keyOf}
        renderItem={renderRow}
        itemLayoutAnimation={
          reduceMotion ? undefined : LinearTransition.duration(220)
        }
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={[
          styles.content,
          { paddingBottom: contentBottomPadding(insets.bottom) },
        ]}
        ListHeaderComponent={header}
        ListEmptyComponent={<EmptyState schedule={schedule} />}
      />

      <HomeTopBar
        portalName={homeContent.meeting.portalName}
        attendee={homeContent.attendee}
        scrollY={scrollY}
        onSearchPress={() => router.push("/search")}
        onProfilePress={() => router.push("/profile")}
      />
    </View>
  );
}

function EmptyState({ schedule }: { schedule: ProgramSchedule }) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const mine = schedule.scope === "mine";

  return (
    <View style={styles.empty}>
      <Feather name="calendar" size={22} color={c.textTertiary} />
      <Text style={styles.emptyTitle}>
        {schedule.filtered
          ? "No sessions match these filters"
          : "Nothing saved for this day"}
      </Text>
      <Text style={styles.emptyBody}>
        {mine
          ? "Tick sessions in the Full Schedule to build your day."
          : "Try another track or speaker."}
      </Text>
      <Pressable
        onPress={() =>
          schedule.filtered
            ? schedule.resetFilters()
            : schedule.setScope("full")
        }
        style={({ pressed }) => [styles.emptyAction, pressed && styles.pressed]}
        accessibilityRole="button"
      >
        <Text style={styles.emptyActionLabel}>
          {schedule.filtered ? "Reset filters" : "Browse Full Schedule"}
        </Text>
      </Pressable>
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
    empty: {
      alignItems: "center",
      gap: spacing.sm,
      paddingVertical: spacing["4xl"],
    },
    emptyTitle: {
      ...text.headline,
      color: c.text,
      marginTop: spacing.sm,
    },
    emptyBody: {
      ...text.footnote,
      color: c.textSecondary,
      textAlign: "center",
    },
    emptyAction: {
      marginTop: spacing.md,
      minHeight: 40,
      justifyContent: "center",
      paddingHorizontal: spacing.lg,
      borderRadius: radius.pill,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.accentBorder,
      backgroundColor: c.accentSoft,
    },
    emptyActionLabel: {
      ...text.footnoteStrong,
      color: c.text,
    },
    pressed: {
      opacity: 0.6,
    },
  });
