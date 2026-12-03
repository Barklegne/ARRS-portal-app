import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";

import { radius } from "@/theme";
import { fonts } from "@/theme/fonts";
import type { Sponsor } from "@/types/portal";

/**
 * A sponsor's mark: its logo on a white plate (logos are drawn for white),
 * or — until the file is supplied — a monogram on a gradient of its brand
 * colour.
 */
export function SponsorMark({
  sponsor,
  size,
}: {
  sponsor: Sponsor;
  size: number;
}) {
  const shape = {
    width: size,
    height: size,
    borderRadius: Math.round(size * 0.28),
  };

  if (sponsor.logo) {
    return (
      <View style={[styles.plate, shape]}>
        <Image
          source={sponsor.logo}
          style={styles.logo}
          contentFit="contain"
          accessible={false}
        />
      </View>
    );
  }

  return (
    <LinearGradient
      colors={[sponsor.hue, `${sponsor.hue}99`]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.monogram, shape]}
    >
      <Text
        style={[styles.initials, { fontSize: size * 0.36 }]}
        accessible={false}
      >
        {sponsor.monogram}
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  plate: {
    backgroundColor: "#FFFFFF",
    padding: 6,
  },
  logo: {
    flex: 1,
  },
  monogram: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255, 255, 255, 0.35)",
    borderRadius: radius.md,
  },
  initials: {
    fontFamily: fonts.display,
    letterSpacing: -0.5,
    color: "#FFFFFF",
  },
});
