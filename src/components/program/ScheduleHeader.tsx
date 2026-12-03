import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LitSurface } from "@/components/common/LitSurface";
import { topBarHeight } from "@/components/portal/HomeTopBar";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { ProgramContent } from "@/types/program";

import { DayStrip } from "./DayStrip";
import { FilterBar } from "./FilterBar";
import { ScopeToggle } from "./ScopeToggle";
import type { ProgramSchedule } from "./useProgramSchedule";
import { useSessionNavigation } from "./useSessionNavigation";

interface ScheduleHeaderProps {
  program: ProgramContent;
  schedule: ProgramSchedule;
  /** Timeline shows one day at a time. */
  allowAllDays?: boolean;
}

const formatCredits = (credits: number) =>
  Number.isInteger(credits) ? `${credits}` : credits.toFixed(1);

/**
 * Everything above the program that every design shares: the title and a
 * live summary, My / Full Schedule, the days, the filters, and the
 * website's timezone note and speaker-feedback prompt.
 */
export function ScheduleHeader({
  program,
  schedule,
  allowAllDays = true,
}: ScheduleHeaderProps) {
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const { rateSpeakers } = useSessionNavigation();
  const { summary } = schedule;

  return (
    <View
      style={[
        styles.root,
        { paddingTop: topBarHeight(insets.top) + spacing.xs },
      ]}
    >
      <View>
        <Text style={styles.eyebrow}>
          ARRS 2027 · Denver · {program.timezone}
        </Text>
        <Text style={styles.title} accessibilityRole="header">
          {schedule.scopeLocked
            ? "Sessions"
            : schedule.scope === "mine"
              ? "My Schedule"
              : "Full Schedule"}
        </Text>
        <Text style={styles.summary}>
          <Text style={styles.summaryValue}>{summary.sessions}</Text>{" "}
          {summary.sessions === 1 ? "session" : "sessions"} ·{" "}
          <Text style={styles.summaryValue}>
            {formatCredits(summary.credits)}
          </Text>{" "}
          CME credits
        </Text>
      </View>

      {/* Sessions is always the full program, so it has no scope toggle. */}
      {!schedule.scopeLocked && (
        <ScopeToggle scope={schedule.scope} onChange={schedule.setScope} />
      )}
      <DayStrip
        days={program.days}
        value={schedule.dayFilter}
        onChange={schedule.setDayFilter}
        allowAll={allowAllDays}
      />
      <FilterBar schedule={schedule} program={program} />

      <View style={styles.timezone}>
        <Feather name="clock" size={12} color={c.textTertiary} />
        <Text style={styles.timezoneText}>
          {program.timezoneNote}{" "}
          {schedule.scopeLocked ? program.sessionsHint : program.scheduleHint}
        </Text>
      </View>

      <Pressable
        onPress={rateSpeakers}
        style={({ pressed }) => pressed && styles.pressed}
        accessibilityRole="button"
        accessibilityLabel={`${program.feedback.message} ${program.feedback.linkLabel}`}
      >
        <LitSurface radius={radius.md} contentStyle={styles.feedback}>
          <View style={styles.feedbackIcon}>
            <Feather name="star" size={14} color={c.goldText} />
          </View>
          <Text style={styles.feedbackText}>
            {program.feedback.message}{" "}
            <Text style={styles.feedbackLink}>
              {program.feedback.linkLabel}
            </Text>
          </Text>
          <Feather name="chevron-right" size={16} color={c.textTertiary} />
        </LitSurface>
      </Pressable>
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    root: {
      gap: spacing.lg,
      paddingBottom: spacing.xl,
    },
    eyebrow: {
      ...text.eyebrow,
      color: c.heading,
    },
    title: {
      ...text.title1,
      color: c.text,
      marginTop: spacing.sm,
    },
    summary: {
      ...text.footnote,
      color: c.textSecondary,
      marginTop: spacing.xs,
    },
    summaryValue: {
      fontFamily: text.annotation.fontFamily,
      color: c.text,
    },
    timezone: {
      flexDirection: "row",
      gap: spacing.sm,
      paddingRight: spacing.lg,
    },
    timezoneText: {
      ...text.caption,
      flex: 1,
      color: c.textTertiary,
      marginTop: -2,
    },
    pressed: {
      opacity: 0.7,
    },
    feedback: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
    },
    feedbackIcon: {
      width: 30,
      height: 30,
      borderRadius: 15,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: c.goldSoft,
    },
    feedbackText: {
      ...text.footnote,
      flex: 1,
      color: c.textSecondary,
    },
    feedbackLink: {
      ...text.footnoteStrong,
      color: c.text,
    },
  });
