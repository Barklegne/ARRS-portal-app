import { useState } from "react";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn, LinearTransition } from "react-native-reanimated";

import { LitSurface } from "@/components/common/LitSurface";
import { PressableScale } from "@/components/common/PressableScale";
import { ContentHero, ContentScreen } from "@/components/content/ContentScreen";
import { exhibitorsContent } from "@/data/exhibitors2027";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, screenPadding, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { Exhibitor } from "@/types/portal";

import { LogoPlate } from "./LogoPlate";

const ALL = "All";

/**
 * Connection Quad — the exhibit hall. The website's exhibitor list (logo,
 * booth, product-type filter) as lit-edge rows: each exhibitor's logo on a
 * white plate, its product type, and its booth as a mono chip that opens the
 * booth's location.
 */
export function ConnectionQuadScreen() {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const reduceMotion = useReducedMotion() ?? false;
  const [type, setType] = useState(ALL);
  const content = exhibitorsContent;

  const exhibitors = content.exhibitors.filter(
    (e) => type === ALL || e.productType === type,
  );

  return (
    <ContentScreen label="ARRS 2027 · In person">
      <ContentHero
        eyebrow={content.eyebrow}
        title={content.title}
        body={content.intro}
        icon={
          <MaterialCommunityIcons
            name="storefront-outline"
            size={15}
            color={c.goldText}
          />
        }
      />

      <View style={styles.hours}>
        <Feather name="clock" size={12} color={c.heading} />
        <Text style={styles.hoursText}>{content.hours}</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filters}
        contentContainerStyle={styles.filtersRow}
        accessibilityRole="tablist"
      >
        {[ALL, ...content.productTypes].map((option) => {
          const selected = option === type;
          return (
            <Pressable
              key={option}
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setType(option);
              }}
              style={({ pressed }) => [
                styles.chip,
                selected && styles.chipSelected,
                pressed && styles.pressed,
              ]}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
            >
              <Text
                style={[styles.chipLabel, selected && styles.chipLabelSelected]}
              >
                {option === ALL ? "All product types" : option}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Text style={styles.count}>
        {String(exhibitors.length).padStart(2, "0")}{" "}
        {exhibitors.length === 1 ? "exhibitor" : "exhibitors"}
      </Text>

      <View style={styles.list}>
        {exhibitors.map((exhibitor) => (
          <Animated.View
            key={exhibitor.id}
            entering={reduceMotion ? undefined : FadeIn.duration(220)}
            layout={reduceMotion ? undefined : LinearTransition.duration(220)}
          >
            <ExhibitorRow exhibitor={exhibitor} />
          </Animated.View>
        ))}
      </View>
    </ContentScreen>
  );
}

function ExhibitorRow({ exhibitor }: { exhibitor: Exhibitor }) {
  const router = useRouter();
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);

  const openBooth = () =>
    router.push({
      pathname: "/coming-soon",
      params: {
        title: `Booth ${exhibitor.booth}`,
        description: `${exhibitor.name} is at booth ${exhibitor.booth} in the Connection Quad. The interactive hall map arrives before the meeting.`,
      },
    });

  return (
    <PressableScale
      onPress={openBooth}
      scaleTo={0.98}
      accessibilityRole="button"
      accessibilityLabel={`${exhibitor.name}, ${exhibitor.productType}, booth ${exhibitor.booth}`}
      accessibilityHint="Shows where the booth is"
    >
      <LitSurface radius={radius.lg} contentStyle={styles.row}>
        <LogoPlate exhibitor={exhibitor} />
        <View style={styles.rowText}>
          <Text style={styles.name} numberOfLines={2}>
            {exhibitor.name}
          </Text>
          <Text style={styles.type}>{exhibitor.productType}</Text>
          <View style={styles.booth}>
            <Feather name="map-pin" size={11} color={c.heading} />
            <Text style={styles.boothText}>Booth {exhibitor.booth}</Text>
          </View>
        </View>
        <Feather name="chevron-right" size={16} color={c.textTertiary} />
      </LitSurface>
    </PressableScale>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    hours: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
      marginTop: -spacing.sm,
    },
    hoursText: {
      ...text.annotation,
      fontSize: 11,
      color: c.heading,
    },
    filters: {
      marginHorizontal: -screenPadding,
    },
    filtersRow: {
      paddingHorizontal: screenPadding,
      gap: spacing.sm,
    },
    chip: {
      minHeight: 38,
      justifyContent: "center",
      paddingHorizontal: spacing.md + 2,
      borderRadius: radius.pill,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderStrong,
      backgroundColor: c.surfaceGlass,
    },
    chipSelected: {
      backgroundColor: c.text,
      borderColor: c.text,
    },
    chipLabel: {
      ...text.footnoteStrong,
      color: c.textSecondary,
    },
    chipLabelSelected: {
      color: c.bg,
    },
    pressed: {
      opacity: 0.7,
    },
    count: {
      ...text.annotation,
      fontSize: 11,
      textTransform: "uppercase",
      color: c.textTertiary,
      marginBottom: -spacing.sm,
    },
    list: {
      gap: spacing.md,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.lg,
      padding: spacing.md,
      paddingRight: spacing.lg,
    },
    rowText: {
      flex: 1,
      gap: 3,
    },
    name: {
      ...text.headline,
      color: c.text,
    },
    type: {
      ...text.caption,
      color: c.textTertiary,
    },
    booth: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "flex-start",
      gap: 5,
      marginTop: spacing.xs,
      paddingHorizontal: spacing.sm,
      paddingVertical: 3,
      borderRadius: radius.pill,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.accentBorder,
      backgroundColor: c.accentSoft,
    },
    boothText: {
      ...text.annotation,
      fontSize: 10.5,
      textTransform: "uppercase",
      color: c.text,
    },
  });
