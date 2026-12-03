import { useState } from "react";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

import { ContentHero, ContentScreen } from "@/components/content/ContentScreen";
import { DayStrip } from "@/components/program/DayStrip";
import { lunchSymposia, lunchSymposiaIntro } from "@/data/lunchSymposia2027";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";

import { SymposiumCard } from "./SymposiumCard";

/**
 * Lunch Symposia — the website's "Sponsored Lunch Symposia" page as an
 * in-portal screen: a day picker, then that day's symposium as a lit-edge
 * card. Opened from the Home card.
 */
export function LunchSymposiaScreen() {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const reduceMotion = useReducedMotion() ?? false;
  const [dayId, setDayId] = useState(lunchSymposia[0].dayId);

  const days = lunchSymposia.map(({ dayId: id, weekday, shortDate }) => ({
    id,
    weekday,
    shortDate,
  }));
  const symposia = lunchSymposia.filter((s) => s.dayId === dayId);

  return (
    <ContentScreen label="ARRS 2027 · In person" warm>
      <ContentHero
        eyebrow={lunchSymposiaIntro.eyebrow}
        title={lunchSymposiaIntro.title}
        body={lunchSymposiaIntro.body}
        icon={
          <MaterialCommunityIcons
            name="silverware-fork-knife"
            size={14}
            color={c.goldText}
          />
        }
      />

      <DayStrip
        days={days}
        value={dayId}
        onChange={setDayId}
        allowAll={false}
      />

      {symposia.map((symposium) => (
        <Animated.View
          key={symposium.id}
          entering={reduceMotion ? undefined : FadeIn.duration(260)}
        >
          <SymposiumCard symposium={symposium} />
        </Animated.View>
      ))}

      <View style={styles.note}>
        <Feather name="info" size={12} color={c.textTertiary} />
        <Text style={styles.noteText}>{lunchSymposiaIntro.cmeNote}</Text>
      </View>
    </ContentScreen>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    note: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: spacing.sm,
    },
    noteText: {
      ...text.caption,
      color: c.textTertiary,
    },
  });
