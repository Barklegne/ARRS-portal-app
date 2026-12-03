import { Feather } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { LitSurface } from "@/components/common/LitSurface";
import { PressableScale } from "@/components/common/PressableScale";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { SponsorsContent } from "@/types/portal";
import { openExternal } from "@/utils/openExternal";

import { SponsorMark } from "./SponsorMark";

/**
 * Sponsors A — "Gallery". A two-column wall of lit-edge tiles, each led by
 * the sponsor's mark; tapping one opens the sponsor's site.
 */
export function SponsorsGallery({ content }: { content: SponsorsContent }) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);

  return (
    <View style={styles.grid}>
      {content.sponsors.map((sponsor) => (
        <PressableScale
          key={sponsor.id}
          onPress={() => openExternal(sponsor.url, c)}
          scaleTo={0.97}
          style={styles.cell}
          accessibilityRole="link"
          accessibilityLabel={`${sponsor.name}, ${sponsor.descriptor}`}
          accessibilityHint="Opens the sponsor's website"
        >
          <LitSurface
            radius={radius.lg}
            style={styles.fill}
            contentStyle={styles.tile}
          >
            <View style={styles.tileTop}>
              <SponsorMark sponsor={sponsor} size={52} />
              <Feather name="arrow-up-right" size={16} color={c.textTertiary} />
            </View>
            <View style={styles.tileText}>
              <Text style={styles.name} numberOfLines={3}>
                {sponsor.name}
              </Text>
              <Text style={styles.descriptor} numberOfLines={2}>
                {sponsor.descriptor}
              </Text>
            </View>
          </LitSurface>
        </PressableScale>
      ))}
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      rowGap: spacing.md,
    },
    cell: {
      width: "48.3%",
    },
    fill: {
      flex: 1,
    },
    tile: {
      flex: 1,
      minHeight: 172,
      padding: spacing.lg,
      justifyContent: "space-between",
      gap: spacing.lg,
    },
    tileTop: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
    },
    tileText: {
      gap: spacing.xs,
    },
    name: {
      ...text.headline,
      color: c.text,
    },
    descriptor: {
      ...text.caption,
      color: c.textTertiary,
    },
  });
