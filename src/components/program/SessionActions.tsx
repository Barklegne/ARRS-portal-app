import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { ProgramSession, SessionAction } from "@/types/program";

import { useSessionNavigation } from "./useSessionNavigation";

const ACTIONS: Record<
  SessionAction,
  { label: string; icon: React.ComponentProps<typeof Feather>["name"] }
> = {
  "on-demand": { label: "On-Demand", icon: "play-circle" },
  "claim-credit": { label: "Claim Credit", icon: "award" },
  ebook: { label: "eBook", icon: "book-open" },
};

interface SessionActionsProps {
  session: ProgramSession;
  /** `icons` keeps only the glyphs, for the dense Worklist row. */
  variant?: "chips" | "icons";
}

/**
 * The website's three blue buttons — On-Demand, Claim Credit, eBook — as a
 * row of quiet glass chips, so a card full of them stays calm.
 */
export function SessionActions({
  session,
  variant = "chips",
}: SessionActionsProps) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const { runAction } = useSessionNavigation();
  if (session.actions.length === 0) return null;

  return (
    <View style={styles.row}>
      {session.actions.map((action) => {
        const { label, icon } = ACTIONS[action];
        return (
          <Pressable
            key={action}
            onPress={() => runAction(action, session)}
            style={({ pressed }) => [
              styles.chip,
              variant === "icons" && styles.iconChip,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={`${label}, ${session.title}`}
            hitSlop={variant === "icons" ? 4 : 0}
          >
            <Feather name={icon} size={14} color={c.heading} />
            {variant === "chips" && <Text style={styles.label}>{label}</Text>}
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.sm,
    },
    chip: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.xs + 2,
      minHeight: 36,
      paddingHorizontal: spacing.md,
      borderRadius: radius.pill,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.accentBorder,
      backgroundColor: c.accentSoft,
    },
    iconChip: {
      width: 36,
      paddingHorizontal: 0,
      justifyContent: "center",
    },
    pressed: {
      opacity: 0.6,
    },
    label: {
      ...text.caption,
      color: c.text,
    },
  });
