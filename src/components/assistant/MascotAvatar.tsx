import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";

import { brand } from "@/theme/palettes";
import type { Mascot } from "@/types/portal";

interface MascotAvatarProps {
  mascot: Mascot;
  size: number;
}

/** Width of the gradient ring around the portrait. */
const RING = 2;

/**
 * Rayven as a portrait medallion: his head-and-shoulders crop on a pale
 * ice-blue ground — so his blue plumage reads instead of disappearing into
 * the navy UI — framed by a ring lit white-to-sky like the cards' edges.
 */
export function MascotAvatar({ mascot, size }: MascotAvatarProps) {
  const inner = size - RING * 2;
  return (
    <LinearGradient
      colors={["#FFFFFF", brand.sky, brand.royal]}
      start={{ x: 0.15, y: 0 }}
      end={{ x: 0.85, y: 1 }}
      style={[
        styles.ring,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <View
        style={[
          styles.face,
          { width: inner, height: inner, borderRadius: inner / 2 },
        ]}
      >
        <LinearGradient
          colors={["#F4F8FD", "#D3E1F3"]}
          start={{ x: 0.3, y: 0 }}
          end={{ x: 0.7, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <Image
          source={mascot.avatar}
          style={styles.portrait}
          contentFit="cover"
          accessible={false}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  ring: {
    padding: RING,
  },
  face: {
    overflow: "hidden",
  },
  portrait: {
    width: "100%",
    height: "100%",
    // Nudged down so the beak and glasses sit at the medallion's centre.
    transform: [{ translateY: 2 }, { scale: 1.04 }],
  },
});
