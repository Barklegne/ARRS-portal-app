import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { BottomSheet } from "@/components/common/BottomSheet";
import {
  donorsDesignOptions,
  homeDesignOptions,
  scheduleDesignOptions,
  sponsorsDesignOptions,
  type DesignOption,
} from "@/data/homeDesigns";
import {
  useDonorsDesign,
  useHomeDesign,
  useScheduleDesign,
  useSponsorsDesign,
  useTheme,
  useThemedStyles,
} from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { ColorScheme, Palette } from "@/theme/palettes";
import type { DonorsDesign, HomeDesign, SponsorsDesign } from "@/types/portal";
import type { ScheduleDesign } from "@/types/program";

/**
 * Prototype control for reviewing the three Home and three My Schedule
 * directions (and both schemes). Opened from a long-press on the Home logo, or from More. The
 * full list also lives inline on the More tab via `DesignOptionsList`.
 */
const DesignSwitcherContext = createContext<{ open: () => void }>({
  open: () => {},
});

export function useDesignSwitcher() {
  return useContext(DesignSwitcherContext);
}

export function DesignSwitcherProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const open = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    setVisible(true);
  }, []);
  const value = useMemo(() => ({ open }), [open]);

  return (
    <DesignSwitcherContext.Provider value={value}>
      {children}
      <BottomSheet
        visible={visible}
        onClose={() => setVisible(false)}
        title="Designs"
      >
        <DesignOptionsList onChange={() => setVisible(false)} />
        <SheetLabel>My Schedule</SheetLabel>
        <DesignOptionsList
          target="schedule"
          onChange={() => setVisible(false)}
        />
        <SchemeSegmentedControl />
      </BottomSheet>
    </DesignSwitcherContext.Provider>
  );
}

function SheetLabel({ children }: { children: string }) {
  const styles = useThemedStyles(makeStyles);
  return <Text style={styles.sheetLabel}>{children}</Text>;
}

export type DesignTarget = "home" | "schedule" | "sponsors" | "donors";

interface DesignOptionsListProps {
  /** Which screen's designs to list. */
  target?: DesignTarget;
  onChange?: () => void;
}

/**
 * A screen's designs as a selectable list. Choosing one takes the reviewer
 * straight to that screen, so the new design is on screen without another
 * tap.
 */
export function DesignOptionsList({
  target = "home",
  onChange,
}: DesignOptionsListProps) {
  const router = useRouter();
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const home = useHomeDesign();
  const schedule = useScheduleDesign();
  const sponsors = useSponsorsDesign();
  const donors = useDonorsDesign();

  // Each target: its options, the current choice, and how to apply one.
  const targets = {
    home: {
      options: homeDesignOptions,
      current: home.homeDesign,
      apply: (id: string) => {
        home.setHomeDesign(id as HomeDesign);
        router.navigate("/");
      },
    },
    schedule: {
      options: scheduleDesignOptions,
      current: schedule.scheduleDesign,
      apply: (id: string) => {
        schedule.setScheduleDesign(id as ScheduleDesign);
        router.navigate("/schedule");
      },
    },
    sponsors: {
      options: sponsorsDesignOptions,
      current: sponsors.sponsorsDesign,
      apply: (id: string) => {
        sponsors.setSponsorsDesign(id as SponsorsDesign);
        router.navigate("/sponsors");
      },
    },
    donors: {
      options: donorsDesignOptions,
      current: donors.donorsDesign,
      apply: (id: string) => {
        donors.setDonorsDesign(id as DonorsDesign);
        router.navigate("/donor-wall");
      },
    },
  } satisfies Record<
    DesignTarget,
    {
      options: DesignOption<string>[];
      current: string;
      apply: (id: string) => void;
    }
  >;
  const { options, current, apply: choose } = targets[target];

  return (
    <View style={styles.group} accessibilityRole="radiogroup">
      {options.map((option, index) => {
        const selected = option.id === current;
        return (
          <Pressable
            key={option.id}
            onPress={() => {
              Haptics.selectionAsync().catch(() => {});
              choose(option.id);
              onChange?.();
            }}
            style={({ pressed }) => [
              styles.row,
              index > 0 && styles.divider,
              pressed && styles.pressed,
            ]}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            accessibilityLabel={`Design ${option.letter}, ${option.name}`}
            accessibilityHint={option.description}
          >
            <View style={[styles.badge, selected && styles.badgeSelected]}>
              <Text
                style={[styles.badgeText, selected && styles.badgeTextSelected]}
              >
                {option.letter}
              </Text>
            </View>
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>{option.name}</Text>
              <Text style={styles.rowDescription}>{option.description}</Text>
            </View>
            {selected && (
              <Feather name="check" size={18} color={c.accentText} />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const SCHEMES: { id: ColorScheme; label: string; icon: "moon" | "sun" }[] = [
  { id: "dark", label: "Dark", icon: "moon" },
  { id: "light", label: "Light", icon: "sun" },
];

/** Dark / Light segmented control. */
export function SchemeSegmentedControl() {
  const { c, scheme, setScheme } = useTheme();
  const styles = useThemedStyles(makeStyles);

  return (
    <View style={styles.segmented} accessibilityRole="radiogroup">
      {SCHEMES.map((option) => {
        const selected = option.id === scheme;
        return (
          <Pressable
            key={option.id}
            onPress={() => {
              Haptics.selectionAsync().catch(() => {});
              setScheme(option.id);
            }}
            style={[styles.segment, selected && styles.segmentSelected]}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            accessibilityLabel={`${option.label} theme`}
          >
            <Feather
              name={option.icon}
              size={15}
              color={selected ? c.text : c.textTertiary}
            />
            <Text
              style={[
                styles.segmentLabel,
                selected && styles.segmentLabelSelected,
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    group: {
      backgroundColor: c.surfaceRaised,
      borderRadius: radius.md,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.border,
      overflow: "hidden",
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md + 2,
      minHeight: 64,
    },
    divider: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: c.border,
    },
    pressed: {
      backgroundColor: c.surfacePressed,
    },
    badge: {
      width: 34,
      height: 34,
      borderRadius: radius.sm,
      backgroundColor: c.chip,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderStrong,
      alignItems: "center",
      justifyContent: "center",
    },
    badgeSelected: {
      backgroundColor: c.accent,
      borderColor: c.accent,
    },
    badgeText: {
      ...text.headline,
      color: c.textSecondary,
    },
    badgeTextSelected: {
      color: c.textOnAccent,
    },
    rowText: {
      flex: 1,
      gap: 2,
    },
    rowTitle: {
      ...text.headline,
      color: c.text,
    },
    rowDescription: {
      ...text.footnote,
      color: c.textTertiary,
    },
    sheetLabel: {
      ...text.eyebrow,
      color: c.heading,
      marginTop: spacing.xl,
      marginBottom: spacing.sm,
    },
    segmented: {
      flexDirection: "row",
      marginTop: spacing.lg,
      padding: 3,
      borderRadius: radius.md,
      backgroundColor: c.surfaceRaised,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.border,
    },
    segment: {
      flex: 1,
      minHeight: 44,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: spacing.sm,
      borderRadius: radius.sm,
    },
    segmentSelected: {
      backgroundColor: c.surfacePressed,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderStrong,
    },
    segmentLabel: {
      ...text.footnoteStrong,
      color: c.textTertiary,
    },
    segmentLabelSelected: {
      color: c.text,
    },
  });
