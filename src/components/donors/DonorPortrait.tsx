import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";

import { useThemedStyles } from "@/preferences/PreferencesProvider";
import { fonts } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { Donor } from "@/types/portal";

/** "Mark S. Parker, MD" → "MP". */
const initials = (name: string) => {
  const parts = name
    .replace(/,.*$/, "")
    .split(" ")
    .filter((p) => !p.endsWith("."));
  return `${parts[0]?.[0] ?? ""}${parts.at(-1)?.[0] ?? ""}`;
};

/** A donor's portrait — or initials until one is supplied — in a gold ring. */
export function DonorPortrait({ donor, size }: { donor: Donor; size: number }) {
  const styles = useThemedStyles(makeStyles);
  const round = { borderRadius: size / 2 };
  return (
    <LinearGradient
      colors={["#F3D58E", "#C9973F", "#8E6A2C"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[{ width: size, height: size, padding: 1.5 }, round]}
    >
      <View style={[styles.inner, round]}>
        {donor.portrait ? (
          <Image
            source={donor.portrait}
            style={[StyleSheet.absoluteFill, styles.photo]}
            contentFit="cover"
            accessible={false}
          />
        ) : (
          <Text
            style={[styles.initials, { fontSize: size * 0.34 }]}
            accessible={false}
          >
            {initials(donor.name)}
          </Text>
        )}
      </View>
    </LinearGradient>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    inner: {
      flex: 1,
      overflow: "hidden",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: c.surface,
    },
    // Slightly over-scaled so sample headshots with baked-in round crops
    // fill the ring without a pale rim.
    photo: {
      transform: [{ scale: 1.16 }],
    },
    initials: {
      fontFamily: fonts.display,
      color: c.goldText,
    },
  });
