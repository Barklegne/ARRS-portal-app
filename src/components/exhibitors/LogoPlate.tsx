import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import { radius } from "@/theme";
import { fonts } from "@/theme/fonts";
import type { Exhibitor } from "@/types/portal";

export const LOGO_PLATE = { width: 104, height: 60 } as const;

/**
 * An exhibitor's logo on a white plate — logos are drawn for white, so the
 * plate keeps them true on the dark portal. Until a logo file is supplied,
 * the plate carries a brand-coloured wordmark.
 */
export function LogoPlate({ exhibitor }: { exhibitor: Exhibitor }) {
  return (
    <View style={styles.plate}>
      {exhibitor.logo ? (
        <Image
          source={exhibitor.logo}
          style={styles.logo}
          contentFit="contain"
          accessible={false}
        />
      ) : (
        <Text
          style={[styles.wordmark, { color: exhibitor.hue }]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.6}
          accessible={false}
        >
          {exhibitor.wordmark}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  plate: {
    ...LOGO_PLATE,
    borderRadius: radius.md,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  logo: {
    width: "100%",
    height: "78%",
  },
  wordmark: {
    fontFamily: fonts.display,
    fontSize: 19,
    letterSpacing: -0.4,
  },
});
