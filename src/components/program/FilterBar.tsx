import { useState } from "react";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

import { BottomSheet } from "@/components/common/BottomSheet";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { ProgramContent, ProgramKeyEntry } from "@/types/program";
import { openExternal } from "@/utils/openExternal";

import type { ProgramSchedule } from "./useProgramSchedule";

type Sheet = "tracks" | "faculty" | "keys" | null;

interface FilterBarProps {
  schedule: ProgramSchedule;
  program: ProgramContent;
}

/**
 * The website's filter row — All Tracks, All Speakers, Reset — plus its
 * Course Key, Subspecialties Key and Disclosures links folded into one
 * "Keys" sheet, so the row fits a phone.
 */
export function FilterBar({ schedule, program }: FilterBarProps) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const { height } = useWindowDimensions();
  const [sheet, setSheet] = useState<Sheet>(null);
  const { filters, setFilters, options } = schedule;

  const trackLabel = options.subspecialties.find(
    (s) => s.code === filters.subspecialty,
  )?.label;
  const close = () => setSheet(null);
  const listMaxHeight = height * 0.55;

  return (
    <View style={styles.row}>
      <FilterChip
        label={trackLabel ?? "All tracks"}
        active={!!trackLabel}
        onPress={() => setSheet("tracks")}
      />
      <FilterChip
        label={filters.faculty ?? "All faculty"}
        active={!!filters.faculty}
        onPress={() => setSheet("faculty")}
      />
      <Pressable
        onPress={() => setSheet("keys")}
        style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel="Course and subspecialty keys, disclosures"
      >
        <Feather name="info" size={16} color={c.text} />
      </Pressable>
      {schedule.filtered && (
        <Pressable
          onPress={schedule.resetFilters}
          style={({ pressed }) => [styles.reset, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Reset filters"
          hitSlop={6}
        >
          <Text style={styles.resetLabel}>Reset</Text>
        </Pressable>
      )}

      <BottomSheet visible={sheet === "tracks"} onClose={close} title="Tracks">
        <ScrollView style={{ maxHeight: listMaxHeight }}>
          <OptionList
            options={[
              { code: "", label: "All tracks" },
              ...options.subspecialties,
            ]}
            selected={filters.subspecialty ?? ""}
            showCodes
            onSelect={(code) => {
              setFilters({ ...filters, subspecialty: code || null });
              close();
            }}
          />
        </ScrollView>
      </BottomSheet>

      <BottomSheet
        visible={sheet === "faculty"}
        onClose={close}
        title="Faculty"
      >
        <ScrollView style={{ maxHeight: listMaxHeight }}>
          <OptionList
            options={[
              { code: "", label: "All faculty" },
              ...options.faculty.map((name) => ({ code: name, label: name })),
            ]}
            selected={filters.faculty ?? ""}
            onSelect={(name) => {
              setFilters({ ...filters, faculty: name || null });
              close();
            }}
          />
        </ScrollView>
      </BottomSheet>

      <BottomSheet
        visible={sheet === "keys"}
        onClose={close}
        title="Program keys"
      >
        <ScrollView style={{ maxHeight: listMaxHeight }}>
          <Text style={styles.keyHeading}>Course key</Text>
          <KeyList entries={program.courseKey} />
          <Text style={[styles.keyHeading, styles.keyHeadingSpaced]}>
            Subspecialties key
          </Text>
          <KeyList entries={program.subspecialtyKey} mono />
          <Pressable
            onPress={() => openExternal(program.disclosuresUrl, c)}
            style={({ pressed }) => [
              styles.disclosures,
              pressed && styles.pressed,
            ]}
            accessibilityRole="link"
            accessibilityHint="Opens faculty disclosures in your browser"
          >
            <Text style={styles.disclosuresLabel}>Faculty disclosures</Text>
            <Feather name="external-link" size={14} color={c.heading} />
          </Pressable>
        </ScrollView>
      </BottomSheet>
    </View>
  );
}

function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        active && styles.chipActive,
        pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Filter: ${label}`}
    >
      <Text
        style={[styles.chipLabel, active && styles.chipLabelActive]}
        numberOfLines={1}
      >
        {label}
      </Text>
      <Feather
        name="chevron-down"
        size={14}
        color={active ? c.text : c.textTertiary}
      />
    </Pressable>
  );
}

interface OptionListProps {
  options: ProgramKeyEntry[];
  selected: string;
  onSelect: (code: string) => void;
  showCodes?: boolean;
}

function OptionList({
  options,
  selected,
  onSelect,
  showCodes = false,
}: OptionListProps) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <View accessibilityRole="radiogroup">
      {options.map((option, index) => {
        const isSelected = option.code === selected;
        return (
          <Pressable
            key={option.code || "all"}
            onPress={() => {
              Haptics.selectionAsync().catch(() => {});
              onSelect(option.code);
            }}
            style={({ pressed }) => [
              styles.option,
              index > 0 && styles.divider,
              pressed && styles.pressed,
            ]}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
          >
            {showCodes && <Text style={styles.code}>{option.code || "—"}</Text>}
            <Text style={styles.optionLabel}>{option.label}</Text>
            {isSelected && (
              <Feather name="check" size={18} color={c.accentText} />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

function KeyList({
  entries,
  mono = false,
}: {
  entries: ProgramKeyEntry[];
  mono?: boolean;
}) {
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.keyList}>
      {entries.map((entry) => (
        <View key={entry.code} style={styles.keyRow}>
          <Text style={mono ? styles.code : styles.keyTerm}>{entry.code}</Text>
          <Text style={styles.keyLabel}>{entry.label}</Text>
        </View>
      ))}
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
    },
    chip: {
      flexShrink: 1,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.xs,
      minHeight: 38,
      paddingHorizontal: spacing.md,
      borderRadius: radius.pill,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderStrong,
      backgroundColor: c.surfaceGlass,
    },
    chipActive: {
      borderColor: c.accentBorder,
      backgroundColor: c.accentSoft,
    },
    chipLabel: {
      ...text.caption,
      flexShrink: 1,
      color: c.textSecondary,
    },
    chipLabelActive: {
      color: c.text,
    },
    iconButton: {
      width: 38,
      height: 38,
      borderRadius: 19,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderStrong,
      backgroundColor: c.surfaceGlass,
    },
    reset: {
      marginLeft: "auto",
      minHeight: 38,
      justifyContent: "center",
      paddingHorizontal: spacing.xs,
    },
    resetLabel: {
      ...text.footnoteStrong,
      color: c.heading,
    },
    pressed: {
      opacity: 0.6,
    },
    option: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      minHeight: 48,
    },
    divider: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: c.border,
    },
    optionLabel: {
      ...text.body,
      flex: 1,
      color: c.text,
    },
    code: {
      ...text.annotation,
      fontSize: 11,
      width: 30,
      color: c.heading,
    },
    keyHeading: {
      ...text.eyebrow,
      color: c.heading,
      marginBottom: spacing.sm,
    },
    keyHeadingSpaced: {
      marginTop: spacing.xl,
    },
    keyList: {
      gap: spacing.sm + 2,
    },
    keyRow: {
      flexDirection: "row",
      gap: spacing.md,
    },
    keyTerm: {
      ...text.footnoteStrong,
      width: 132,
      color: c.text,
    },
    keyLabel: {
      ...text.footnote,
      flex: 1,
      color: c.textSecondary,
    },
    disclosures: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
      minHeight: 44,
      marginTop: spacing.lg,
    },
    disclosuresLabel: {
      ...text.bodyStrong,
      color: c.heading,
    },
  });
