import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { LitSurface } from "@/components/common/LitSurface";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { fonts, text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { SponsorsContent } from "@/types/portal";
import { openExternal } from "@/utils/openExternal";

import { SponsorMark } from "./SponsorMark";

const LETTER_COLUMN = 30;

/**
 * Sponsors B — "Directory". One refined A–Z list, set like a printed
 * program's acknowledgements: a gold index letter opens each group, and
 * every sponsor is a row with its mark, name and what it does.
 */
export function SponsorsDirectory({ content }: { content: SponsorsContent }) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const sorted = [...content.sponsors].sort((a, b) =>
    a.name.localeCompare(b.name),
  );

  return (
    <LitSurface radius={radius.xl} contentStyle={styles.list}>
      {sorted.map((sponsor, index) => {
        const letter = sponsor.name[0].toUpperCase();
        const opensGroup =
          index === 0 || sorted[index - 1].name[0].toUpperCase() !== letter;
        return (
          <Pressable
            key={sponsor.id}
            onPress={() => openExternal(sponsor.url, c)}
            style={({ pressed }) => [
              styles.row,
              index > 0 && opensGroup && styles.groupDivider,
              pressed && styles.pressed,
            ]}
            accessibilityRole="link"
            accessibilityLabel={`${sponsor.name}, ${sponsor.descriptor}`}
            accessibilityHint="Opens the sponsor's website"
          >
            <Text style={styles.letter} accessible={false}>
              {opensGroup ? letter : ""}
            </Text>
            <SponsorMark sponsor={sponsor} size={40} />
            <View style={styles.text}>
              <Text style={styles.name}>{sponsor.name}</Text>
              <Text style={styles.descriptor}>{sponsor.descriptor}</Text>
            </View>
            <Feather name="external-link" size={14} color={c.textTertiary} />
          </Pressable>
        );
      })}
    </LitSurface>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    list: {
      paddingVertical: spacing.sm,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      minHeight: 68,
      paddingVertical: spacing.md,
      paddingLeft: spacing.md,
      paddingRight: spacing.lg,
    },
    groupDivider: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: c.border,
    },
    pressed: {
      backgroundColor: c.surfacePressed,
    },
    letter: {
      width: LETTER_COLUMN,
      fontFamily: fonts.display,
      fontSize: 22,
      textAlign: "center",
      color: c.goldText,
    },
    text: {
      flex: 1,
      gap: 2,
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
