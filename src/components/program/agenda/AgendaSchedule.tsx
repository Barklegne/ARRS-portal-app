import { StyleSheet, Text, View } from "react-native";

import { LitSurface } from "@/components/common/LitSurface";
import { IndexedSectionHeader } from "@/components/portal/IndexedSectionHeader";
import { useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import { brand, type Palette } from "@/theme/palettes";
import type { ProgramContent, ProgramSession } from "@/types/program";

import { SaveCheck } from "../SaveCheck";
import { ScheduleHeader } from "../ScheduleHeader";
import { ScheduleScaffold } from "../ScheduleScaffold";
import { SessionActions } from "../SessionActions";
import { CodeTags, LocationLink } from "../SessionParts";
import type {
  DayGroup,
  ProgramSchedule,
  TimeSlot,
} from "../useProgramSchedule";

type Row =
  | { kind: "day"; key: string; group: DayGroup; index: number }
  | { kind: "slot"; key: string; slot: TimeSlot }
  | { kind: "session"; key: string; session: ProgramSession };

const buildRows = (groups: DayGroup[]): Row[] =>
  groups
    .filter((g) => g.sessionCount > 0)
    .flatMap((group, index) => [
      { kind: "day" as const, key: group.day.id, group, index },
      ...group.slots.flatMap((slot) => [
        { kind: "slot" as const, key: slot.key, slot },
        ...slot.sessions.map((session) => ({
          kind: "session" as const,
          key: session.id,
          session,
        })),
      ]),
    ]);

interface ScheduleDesignProps {
  program: ProgramContent;
  schedule: ProgramSchedule;
}

/**
 * Design A — "Agenda". The website's schedule, reimagined: days as indexed
 * section headers, the yellow time bars as quiet mono slot rules, and each
 * course as a lit-edge card carrying everything the website row did — code,
 * faculty, subspecialties, credit, room, and its three actions.
 */
export function AgendaSchedule({ program, schedule }: ScheduleDesignProps) {
  const styles = useThemedStyles(makeStyles);

  return (
    <ScheduleScaffold
      schedule={schedule}
      header={<ScheduleHeader program={program} schedule={schedule} />}
      rows={buildRows(schedule.groups)}
      keyOf={(row) => row.key}
      renderRow={({ item }) => {
        if (item.kind === "day") {
          return (
            <View style={item.index > 0 && styles.dayGap}>
              <IndexedSectionHeader
                index={item.index + 1}
                title={item.group.day.title.replace(/, \d{4}$/, "")}
                count={item.group.sessionCount}
              />
            </View>
          );
        }
        if (item.kind === "slot") {
          return (
            <View style={styles.slot}>
              <View style={styles.slotTick} />
              <Text style={styles.slotText}>
                {item.slot.start} — {item.slot.end}
              </Text>
              <View style={styles.slotRule} />
            </View>
          );
        }
        return <AgendaCard session={item.session} schedule={schedule} />;
      }}
    />
  );
}

function AgendaCard({
  session,
  schedule,
}: {
  session: ProgramSession;
  schedule: ProgramSchedule;
}) {
  const styles = useThemedStyles(makeStyles);
  return (
    <LitSurface
      radius={radius.lg}
      style={styles.card}
      contentStyle={styles.cardFace}
    >
      <View style={styles.cardTop}>
        <View style={styles.cardTopText}>
          <Text style={styles.format}>
            {session.format}
            {session.code ? (
              <Text style={styles.code}>{`  ${session.code}`}</Text>
            ) : null}
          </Text>
          <Text style={styles.title}>{session.title}</Text>
        </View>
        <SaveCheck
          saved={schedule.isSaved(session.id)}
          onToggle={() => schedule.toggleSaved(session.id)}
          title={session.title}
        />
      </View>

      {session.faculty.length > 0 && (
        <Text style={styles.faculty} numberOfLines={2}>
          {session.faculty.join(", ")}
        </Text>
      )}
      <CodeTags session={session} />

      <View style={styles.divider} />
      <LocationLink session={session} />
      <SessionActions session={session} />
    </LitSurface>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    dayGap: {
      marginTop: spacing["2xl"],
    },
    slot: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
      marginTop: spacing.xs,
      marginBottom: spacing.md,
    },
    slotTick: {
      width: 3,
      height: 14,
      borderRadius: 2,
      backgroundColor: brand.sky,
    },
    slotText: {
      ...text.annotation,
      fontSize: 11.5,
      color: c.text,
    },
    slotRule: {
      flex: 1,
      height: StyleSheet.hairlineWidth,
      backgroundColor: c.border,
    },
    card: {
      marginBottom: spacing.lg,
    },
    cardFace: {
      padding: spacing.lg,
      gap: spacing.md,
    },
    cardTop: {
      flexDirection: "row",
      gap: spacing.md,
    },
    cardTopText: {
      flex: 1,
      gap: spacing.xs + 2,
    },
    format: {
      ...text.eyebrow,
      fontSize: 10,
      color: c.heading,
    },
    code: {
      fontFamily: text.annotation.fontFamily,
      letterSpacing: 0.4,
      color: c.textTertiary,
    },
    title: {
      ...text.headline,
      fontSize: 16,
      lineHeight: 21,
      color: c.text,
    },
    faculty: {
      ...text.footnote,
      color: c.textSecondary,
      marginTop: -spacing.xs,
    },
    divider: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: c.border,
    },
  });
