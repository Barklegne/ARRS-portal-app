import type { ReactNode } from "react";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LitSurface } from "@/components/common/LitSurface";
import { AmbientBackdrop } from "@/components/portal/AmbientBackdrop";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { screenPadding, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";

interface ContentScreenProps {
  /** Small mono label in the top bar, e.g. "ARRS 2027 · In person". */
  label: string;
  /** Warm light low on the page, for gold-accented screens. */
  warm?: boolean;
  children: ReactNode;
}

/**
 * The shell of the portal's content screens opened from Home cards (Lunch
 * Symposia, Sponsors, Donor Wall): the ambient backdrop, a mono label with
 * a frosted close button, and a scrolling body with the standard gutters.
 */
export function ContentScreen({
  label,
  warm = false,
  children,
}: ContentScreenProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);

  return (
    <View style={styles.screen}>
      <AmbientBackdrop warm={warm} />

      <View style={styles.topBar}>
        <Text style={styles.label}>{label}</Text>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => pressed && styles.pressed}
          accessibilityRole="button"
          accessibilityLabel="Close"
          hitSlop={8}
        >
          <LitSurface radius={21} contentStyle={styles.close}>
            <Feather name="x" size={18} color={c.text} />
          </LitSurface>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + spacing["3xl"] },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </View>
  );
}

/** Eyebrow, display title and intro line that open each content screen. */
export function ContentHero({
  eyebrow,
  title,
  body,
  icon,
}: {
  eyebrow: string;
  title: string;
  body: string;
  icon?: ReactNode;
}) {
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.hero}>
      <View style={styles.eyebrowRow}>
        {icon}
        <Text style={styles.eyebrow}>{eyebrow}</Text>
      </View>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.body}>{body}</Text>
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: c.bg,
    },
    topBar: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: screenPadding,
      paddingTop: spacing.lg,
    },
    label: {
      ...text.annotation,
      fontSize: 10.5,
      textTransform: "uppercase",
      color: c.textTertiary,
    },
    close: {
      width: 40,
      height: 40,
      alignItems: "center",
      justifyContent: "center",
    },
    pressed: {
      opacity: 0.6,
    },
    content: {
      paddingHorizontal: screenPadding,
      gap: spacing.xl,
    },
    hero: {
      paddingTop: spacing.lg,
    },
    eyebrowRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
    },
    eyebrow: {
      ...text.eyebrow,
      color: c.goldText,
    },
    title: {
      ...text.display,
      color: c.text,
      marginTop: spacing.sm,
    },
    body: {
      ...text.callout,
      color: c.textSecondary,
      marginTop: spacing.sm,
    },
  });
