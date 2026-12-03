import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text } from "react-native";

import { PressableScale } from "@/components/common/PressableScale";
import { useTheme } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { DonorsContent } from "@/types/portal";
import { openExternal } from "@/utils/openExternal";

/** The gold "Give to the Roentgen Fund" action — opens the giving page. */
export function GiveButton({ content }: { content: DonorsContent }) {
  const { c } = useTheme();
  return (
    <PressableScale
      onPress={() => openExternal(content.giveUrl, c)}
      haptic
      scaleTo={0.98}
      accessibilityRole="link"
      accessibilityLabel={content.giveLabel}
      accessibilityHint="Opens the ARRS giving page in your browser"
    >
      <LinearGradient
        colors={["#F3D58E", "#E2B45A", "#C9973F"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.button}
      >
        <Feather name="heart" size={16} color="#2A1C05" />
        <Text style={styles.label}>{content.giveLabel}</Text>
      </LinearGradient>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    borderRadius: radius.pill,
  },
  label: {
    ...text.button,
    color: "#2A1C05",
  },
});
