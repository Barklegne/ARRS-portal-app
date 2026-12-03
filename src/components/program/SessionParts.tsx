import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { CourseFormat, ProgramSession } from "@/types/program";

import { useSessionNavigation } from "./useSessionNavigation";

/** Two-letter format codes for dense layouts. */
export const FORMAT_SHORT: Record<CourseFormat, string> = {
  "Categorical Course": "CC",
  "Instructional Course": "IC",
  "Featured Session": "FS",
  "Scientific Session": "SS",
  Event: "EV",
};

export const formatCredits = (credits: number) =>
  Number.isInteger(credits) ? `${credits}` : credits.toFixed(1);

/** "2 CME" in gold, then the subspecialty codes as mono tags. */
export function CodeTags({ session }: { session: ProgramSession }) {
  const styles = useThemedStyles(makeStyles);
  if (!session.credits && session.subspecialties.length === 0) return null;
  return (
    <View style={styles.tags} accessibilityLabel={describeCodes(session)}>
      {!!session.credits && (
        <View style={styles.credit}>
          <Text style={styles.creditText}>
            {formatCredits(session.credits)} CME
          </Text>
        </View>
      )}
      {session.subspecialties.map((code) => (
        <View key={code} style={styles.tag}>
          <Text style={styles.tagText}>{code}</Text>
        </View>
      ))}
    </View>
  );
}

const describeCodes = (session: ProgramSession) =>
  [
    session.credits ? `${formatCredits(session.credits)} CME credits` : null,
    session.subspecialties.length
      ? `Subspecialties ${session.subspecialties.join(", ")}`
      : null,
  ]
    .filter(Boolean)
    .join(". ");

/** Room · level, tappable through to the room map. */
export function LocationLink({ session }: { session: ProgramSession }) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const { openRoom } = useSessionNavigation();
  return (
    <Pressable
      onPress={() => openRoom(session)}
      style={({ pressed }) => [styles.location, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`${session.location.room}, ${session.location.level}`}
      accessibilityHint="Shows the room on the map"
      hitSlop={6}
    >
      <Feather name="map-pin" size={13} color={c.heading} />
      <Text style={styles.locationText} numberOfLines={1}>
        {session.location.room} · {session.location.level}
      </Text>
      <Feather name="chevron-right" size={14} color={c.textTertiary} />
    </Pressable>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    tags: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.xs + 2,
    },
    credit: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 3,
      borderRadius: radius.pill,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.goldBorder,
      backgroundColor: c.goldSoft,
    },
    creditText: {
      ...text.annotation,
      fontSize: 10.5,
      color: c.goldText,
    },
    tag: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 3,
      borderRadius: radius.pill,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderStrong,
    },
    tagText: {
      ...text.annotation,
      fontSize: 10.5,
      color: c.textSecondary,
    },
    location: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.xs + 2,
      alignSelf: "flex-start",
      minHeight: 32,
    },
    locationText: {
      ...text.footnoteStrong,
      color: c.text,
      flexShrink: 1,
    },
    pressed: {
      opacity: 0.6,
    },
  });
