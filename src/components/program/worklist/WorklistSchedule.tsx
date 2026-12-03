import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import { brand, type Palette } from "@/theme/palettes";
import type { ProgramContent, ProgramSession } from "@/types/program";

import { SaveCheck } from "../SaveCheck";
import { ScheduleHeader } from "../ScheduleHeader";
import { ScheduleScaffold } from "../ScheduleScaffold";
import { SessionActions } from "../SessionActions";
import {
  CodeTags,
  FORMAT_SHORT,
  formatCredits,
  LocationLink,
} from "../SessionParts";
import { useExpanded } from "../useExpanded";
import type { DayGroup, ProgramSchedule } from "../useProgramSchedule";

type Row =
  | { kind: "day"; key: string; group: DayGroup }
  | {
      kind: "session";
      key: string;
      session: ProgramSession;
      first: boolean;
      last: boolean;
      zebra: boolean;
    };

const buildRows = (groups: DayGroup[]): Row[] =>
  groups
    .filter((g) => g.sessionCount > 0)
    .flatMap((group) => {
      const sessions = group.slots.flatMap((slot) => slot.sessions);
      return [
        { kind: "day" as const, key: group.day.id, group },
        ...sessions.map((session, i) => ({
          kind: "session" as const,
          key: session.id,
          session,
          first: i === 0,
          last: i === sessions.length - 1,
          zebra: i % 2 === 1,
        })),
      ];
    });

/** "Room 301" → "301"; ballrooms and named rooms → their first word, short. */
const roomShort = (room: string) =>
  room.match(/\d+/)?.[0] ?? room.split(" ")[0].slice(0, 5).toUpperCase();

const TIME_COLUMN = 56;
const ROOM_COLUMN = 48;

interface ScheduleDesignProps {
  program: ProgramContent;
  schedule: ProgramSchedule;
}

/**
 * Design C — "Worklist". The program as a radiologist's PACS worklist:
 * a dense table per day with mono columns (time, course, room, CME), a lit
 * status bar on the items in My Schedule, zebra rows, and rows that open in
 * place for faculty, room and actions. The fastest scan of the program.
 */
export function WorklistSchedule({ program, schedule }: ScheduleDesignProps) {
  const styles = useThemedStyles(makeStyles);
  const expanded = useExpanded();

  return (
    <ScheduleScaffold
      schedule={schedule}
      header={<ScheduleHeader program={program} schedule={schedule} />}
      rows={buildRows(schedule.groups)}
      keyOf={(row) => row.key}
      renderRow={({ item }) => {
        if (item.kind === "day") {
          const { day, sessionCount } = item.group;
          return (
            <View style={styles.dayBlock}>
              <View style={styles.dayRow}>
                <Text style={styles.dayLabel}>
                  {day.weekday} · {day.shortDate}
                </Text>
                <View style={styles.dayRule} />
                <Text style={styles.dayCount}>
                  {String(sessionCount).padStart(2, "0")}{" "}
                  {sessionCount === 1 ? "item" : "items"}
                </Text>
              </View>
              <View style={styles.columns}>
                <Text style={[styles.columnLabel, { width: TIME_COLUMN }]}>
                  Time
                </Text>
                <Text style={[styles.columnLabel, styles.flex]}>Session</Text>
                <Text
                  style={[
                    styles.columnLabel,
                    styles.right,
                    { width: ROOM_COLUMN },
                  ]}
                >
                  Room
                </Text>
                <Text
                  style={[styles.columnLabel, styles.right, styles.cmeColumn]}
                >
                  CME
                </Text>
              </View>
            </View>
          );
        }
        return (
          <WorklistRow
            row={item}
            schedule={schedule}
            open={expanded.isOpen(item.session.id)}
            onToggle={() => expanded.toggle(item.session.id)}
          />
        );
      }}
    />
  );
}

interface WorklistRowProps {
  row: Extract<Row, { kind: "session" }>;
  schedule: ProgramSchedule;
  open: boolean;
  onToggle: () => void;
}

function WorklistRow({ row, schedule, open, onToggle }: WorklistRowProps) {
  const styles = useThemedStyles(makeStyles);
  const reduceMotion = useReducedMotion() ?? false;
  const { session } = row;
  const saved = schedule.isSaved(session.id);

  return (
    <View
      style={[
        styles.row,
        row.zebra && styles.zebra,
        row.first && styles.rowFirst,
        row.last && styles.rowLast,
        !row.first && styles.rowDivider,
      ]}
    >
      <View style={[styles.status, saved && styles.statusSaved]} />
      <Pressable
        onPress={onToggle}
        style={({ pressed }) => [styles.main, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={`${session.start}. ${session.title}. ${session.location.room}${
          session.credits ? `, ${formatCredits(session.credits)} CME` : ""
        }`}
      >
        <View style={styles.cells}>
          <View style={{ width: TIME_COLUMN }}>
            <Text style={styles.time}>
              {session.start.replace(/ (AM|PM)/, "")}
            </Text>
            <Text style={styles.meridiem}>{session.start.slice(-2)}</Text>
          </View>
          <View style={styles.flex}>
            <Text style={styles.code} numberOfLines={1}>
              <Text style={styles.format}>{FORMAT_SHORT[session.format]}</Text>
              {session.code ? `  ${session.code}` : ""}
            </Text>
            <Text style={styles.title} numberOfLines={open ? undefined : 2}>
              {session.title}
            </Text>
          </View>
          <Text style={[styles.cell, styles.right, { width: ROOM_COLUMN }]}>
            {roomShort(session.location.room)}
          </Text>
          <Text
            style={[
              styles.cell,
              styles.right,
              styles.cmeColumn,
              !session.credits && styles.muted,
            ]}
          >
            {session.credits ? formatCredits(session.credits) : "—"}
          </Text>
        </View>

        {open && (
          <Animated.View
            entering={reduceMotion ? undefined : FadeIn.duration(200)}
            style={styles.details}
          >
            <Text style={styles.detailLine}>
              {session.start} — {session.end} · {session.format}
            </Text>
            {session.faculty.length > 0 && (
              <Text style={styles.faculty}>{session.faculty.join(", ")}</Text>
            )}
            <CodeTags session={session} />
            <View style={styles.detailFoot}>
              <LocationLink session={session} />
              <SaveCheck
                size={22}
                saved={saved}
                onToggle={() => schedule.toggleSaved(session.id)}
                title={session.title}
              />
            </View>
            <SessionActions session={session} />
          </Animated.View>
        )}
      </Pressable>
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    flex: {
      flex: 1,
    },
    right: {
      textAlign: "right",
    },
    cmeColumn: {
      width: 36,
    },
    dayBlock: {
      marginTop: spacing.lg,
    },
    dayRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm + 2,
    },
    dayLabel: {
      ...text.annotation,
      fontSize: 12,
      letterSpacing: 1.2,
      textTransform: "uppercase",
      color: c.text,
    },
    dayRule: {
      flex: 1,
      height: StyleSheet.hairlineWidth,
      backgroundColor: c.borderStrong,
    },
    dayCount: {
      ...text.annotation,
      fontSize: 10.5,
      textTransform: "uppercase",
      color: c.heading,
    },
    columns: {
      flexDirection: "row",
      gap: spacing.sm,
      paddingLeft: spacing.md + 3,
      paddingRight: spacing.md,
      paddingTop: spacing.md,
      paddingBottom: spacing.sm,
    },
    columnLabel: {
      ...text.annotation,
      fontSize: 9.5,
      textTransform: "uppercase",
      color: c.textTertiary,
    },
    row: {
      flexDirection: "row",
      backgroundColor: c.surfaceGlass,
      borderLeftWidth: StyleSheet.hairlineWidth,
      borderRightWidth: StyleSheet.hairlineWidth,
      borderColor: c.border,
      overflow: "hidden",
    },
    zebra: {
      backgroundColor: c.surface,
    },
    rowFirst: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopLeftRadius: radius.md,
      borderTopRightRadius: radius.md,
    },
    rowLast: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomLeftRadius: radius.md,
      borderBottomRightRadius: radius.md,
    },
    rowDivider: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: c.border,
    },
    status: {
      width: 3,
    },
    statusSaved: {
      backgroundColor: brand.sky,
    },
    main: {
      flex: 1,
      paddingVertical: spacing.md,
      paddingLeft: spacing.md,
      paddingRight: spacing.md,
    },
    pressed: {
      backgroundColor: c.surfacePressed,
    },
    cells: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: spacing.sm,
    },
    time: {
      ...text.annotation,
      fontSize: 12.5,
      lineHeight: 16,
      color: c.text,
    },
    meridiem: {
      ...text.annotation,
      fontSize: 9.5,
      color: c.textTertiary,
    },
    code: {
      ...text.annotation,
      fontSize: 10,
      color: c.textTertiary,
    },
    format: {
      color: c.heading,
    },
    title: {
      ...text.footnoteStrong,
      color: c.text,
      marginTop: 3,
    },
    cell: {
      ...text.annotation,
      fontSize: 12,
      lineHeight: 16,
      color: c.text,
    },
    muted: {
      color: c.textTertiary,
    },
    details: {
      gap: spacing.md,
      marginTop: spacing.md,
      paddingLeft: TIME_COLUMN + spacing.sm,
    },
    detailLine: {
      ...text.annotation,
      fontSize: 10.5,
      color: c.heading,
      textTransform: "uppercase",
    },
    faculty: {
      ...text.footnote,
      color: c.textSecondary,
    },
    detailFoot: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: spacing.md,
    },
  });
