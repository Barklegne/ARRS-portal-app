import * as Haptics from "expo-haptics";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

import { useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, screenPadding, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { ProgramDay } from "@/types/program";

import type { DayFilter } from "./useProgramSchedule";

interface DayStripProps {
  days: Pick<ProgramDay, "id" | "weekday" | "shortDate">[];
  value: DayFilter;
  onChange: (day: DayFilter) => void;
  /** Timeline shows one day at a time, so it hides "All days". */
  allowAll?: boolean;
}

/** All days · Sun May 2 · Mon May 3 … as a row of date pills. Also used by Lunch Symposia. */
export function DayStrip({
  days,
  value,
  onChange,
  allowAll = true,
}: DayStripProps) {
  const styles = useThemedStyles(makeStyles);
  const options = [
    ...(allowAll ? [{ id: "all", top: "All", bottom: "days" }] : []),
    ...days.map((d) => ({ id: d.id, top: d.weekday, bottom: d.shortDate })),
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      style={styles.scroller}
      accessibilityRole="tablist"
    >
      {options.map((option) => {
        const selected = option.id === value;
        return (
          <Pressable
            key={option.id}
            onPress={() => {
              if (selected) return;
              Haptics.selectionAsync().catch(() => {});
              onChange(option.id);
            }}
            style={({ pressed }) => [
              styles.pill,
              selected && styles.pillSelected,
              pressed && styles.pressed,
            ]}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={`${option.top} ${option.bottom}`}
          >
            <Text style={[styles.top, selected && styles.textSelected]}>
              {option.top}
            </Text>
            <Text style={[styles.bottom, selected && styles.textSelected]}>
              {option.bottom}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    scroller: {
      marginHorizontal: -screenPadding,
    },
    row: {
      paddingHorizontal: screenPadding,
      gap: spacing.sm,
    },
    pill: {
      minWidth: 64,
      minHeight: 52,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: spacing.md,
      borderRadius: radius.md,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderStrong,
      backgroundColor: c.surfaceGlass,
    },
    pillSelected: {
      backgroundColor: c.text,
      borderColor: c.text,
    },
    pressed: {
      opacity: 0.7,
    },
    top: {
      ...text.annotation,
      fontSize: 10,
      textTransform: "uppercase",
      color: c.textTertiary,
    },
    bottom: {
      ...text.footnoteStrong,
      color: c.text,
      marginTop: 2,
    },
    textSelected: {
      color: c.bg,
    },
  });
