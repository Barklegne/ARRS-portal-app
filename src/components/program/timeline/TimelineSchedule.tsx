import { useEffect } from "react";
import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

import { LitSurface } from "@/components/common/LitSurface";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import { brand, type Palette } from "@/theme/palettes";
import type { ProgramContent, ProgramSession } from "@/types/program";

import { SaveCheck } from "../SaveCheck";
import { ScheduleHeader } from "../ScheduleHeader";
import { ScheduleScaffold } from "../ScheduleScaffold";
import { SessionActions } from "../SessionActions";
import { CodeTags, formatCredits, LocationLink } from "../SessionParts";
import { useExpanded } from "../useExpanded";
import type { ProgramSchedule } from "../useProgramSchedule";

/** Width of the time column left of the rail. */
const TIME_COLUMN = 62;
const NODE = 11;

interface ScheduleDesignProps {
  program: ProgramContent;
  schedule: ProgramSchedule;
}

/**
 * Design B — "Timeline". One day at a time on a vertical time rail: start
 * and end times in mono on the left, a node per session (lit when it's in
 * My Schedule), and compact cards that open in place to show faculty,
 * codes, room and actions. The calmest read of a single day.
 */
export function TimelineSchedule({ program, schedule }: ScheduleDesignProps) {
  const { dayFilter, setDayFilter } = schedule;
  const expanded = useExpanded();

  // The rail reads one day at a time; "All days" lands on the first.
  useEffect(() => {
    if (dayFilter === "all") setDayFilter(program.days[0].id);
  }, [dayFilter, program.days, setDayFilter]);

  const sessions = schedule.groups.flatMap((g) =>
    g.slots.flatMap((slot) => slot.sessions),
  );

  return (
    <ScheduleScaffold
      schedule={schedule}
      header={
        <ScheduleHeader
          program={program}
          schedule={schedule}
          allowAllDays={false}
        />
      }
      rows={sessions}
      keyOf={(session) => session.id}
      renderRow={({ item, index }) => (
        <TimelineRow
          session={item}
          schedule={schedule}
          first={index === 0}
          last={index === sessions.length - 1}
          open={expanded.isOpen(item.id)}
          onToggle={() => expanded.toggle(item.id)}
        />
      )}
    />
  );
}

interface TimelineRowProps {
  session: ProgramSession;
  schedule: ProgramSchedule;
  first: boolean;
  last: boolean;
  open: boolean;
  onToggle: () => void;
}

function TimelineRow({
  session,
  schedule,
  first,
  last,
  open,
  onToggle,
}: TimelineRowProps) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const reduceMotion = useReducedMotion() ?? false;
  const saved = schedule.isSaved(session.id);

  return (
    <View style={styles.row}>
      <View style={styles.time}>
        <Text style={styles.start}>{session.start.replace(" ", " ")}</Text>
        <Text style={styles.end}>{session.end}</Text>
      </View>

      <View style={styles.rail}>
        <View
          style={[
            styles.line,
            first && styles.lineFirst,
            last && styles.lineLast,
          ]}
        />
        <View style={[styles.node, saved && styles.nodeSaved]} />
      </View>

      <View style={styles.body}>
        <Pressable
          onPress={onToggle}
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          accessibilityLabel={`${session.start} to ${session.end}. ${session.title}. ${session.location.room}`}
          accessibilityHint={
            open ? "Hides details" : "Shows faculty, room and actions"
          }
        >
          <LitSurface radius={radius.md} contentStyle={styles.card}>
            <View style={styles.summary}>
              <View style={styles.summaryText}>
                <Text style={styles.title} numberOfLines={open ? undefined : 2}>
                  {session.title}
                </Text>
                <Text style={styles.meta} numberOfLines={1}>
                  {[
                    session.code,
                    session.location.room,
                    session.credits
                      ? `${formatCredits(session.credits)} CME`
                      : null,
                  ]
                    .filter(Boolean)
                    .join("  ·  ")}
                </Text>
              </View>
              <Feather
                name={open ? "chevron-up" : "chevron-down"}
                size={16}
                color={c.textTertiary}
              />
            </View>

            {open && (
              <Animated.View
                entering={reduceMotion ? undefined : FadeIn.duration(200)}
                style={styles.details}
              >
                <View style={styles.divider} />
                <View style={styles.detailsTop}>
                  <Text style={styles.format}>{session.format}</Text>
                  <View style={styles.saveRow}>
                    <Text style={styles.saveLabel}>My Schedule</Text>
                    <SaveCheck
                      size={22}
                      saved={saved}
                      onToggle={() => schedule.toggleSaved(session.id)}
                      title={session.title}
                    />
                  </View>
                </View>
                {session.faculty.length > 0 && (
                  <Text style={styles.faculty}>
                    {session.faculty.join(", ")}
                  </Text>
                )}
                <CodeTags session={session} />
                <LocationLink session={session} />
                <SessionActions session={session} />
              </Animated.View>
            )}
          </LitSurface>
        </Pressable>
      </View>
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
    },
    time: {
      width: TIME_COLUMN,
      paddingTop: spacing.md,
    },
    start: {
      ...text.annotation,
      fontSize: 11.5,
      color: c.text,
    },
    end: {
      ...text.annotation,
      fontSize: 10,
      color: c.textTertiary,
      marginTop: 3,
    },
    rail: {
      width: 24,
      alignItems: "center",
    },
    line: {
      position: "absolute",
      top: 0,
      bottom: 0,
      width: 1,
      backgroundColor: c.borderStrong,
    },
    lineFirst: {
      top: spacing.md + 4,
    },
    lineLast: {
      bottom: undefined,
      height: spacing.md + 4,
    },
    node: {
      marginTop: spacing.md + 4 - NODE / 2,
      width: NODE,
      height: NODE,
      borderRadius: NODE / 2,
      borderWidth: 1.5,
      borderColor: c.borderStrong,
      backgroundColor: c.bg,
    },
    nodeSaved: {
      borderColor: brand.sky,
      backgroundColor: brand.sky,
      shadowColor: brand.sky,
      shadowOpacity: 0.6,
      shadowRadius: 5,
      shadowOffset: { width: 0, height: 0 },
    },
    body: {
      flex: 1,
      paddingLeft: spacing.sm,
      paddingBottom: spacing.md,
    },
    card: {
      padding: spacing.md + 2,
    },
    summary: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: spacing.sm,
    },
    summaryText: {
      flex: 1,
      gap: spacing.xs + 1,
    },
    title: {
      ...text.headline,
      color: c.text,
    },
    meta: {
      ...text.annotation,
      fontSize: 10.5,
      color: c.textTertiary,
    },
    details: {
      gap: spacing.md,
      marginTop: spacing.md,
    },
    divider: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: c.border,
    },
    detailsTop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    format: {
      ...text.eyebrow,
      fontSize: 10,
      color: c.heading,
    },
    saveRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
    },
    saveLabel: {
      ...text.caption,
      color: c.textSecondary,
    },
    faculty: {
      ...text.footnote,
      color: c.textSecondary,
    },
  });
