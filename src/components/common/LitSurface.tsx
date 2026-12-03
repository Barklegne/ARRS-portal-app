import type { ReactNode } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { useTheme } from "@/preferences/PreferencesProvider";

interface LitSurfaceProps {
  children?: ReactNode;
  radius: number;
  /** Outer layout (margins, alignment, width). */
  style?: StyleProp<ViewStyle>;
  /** Inner face (padding, row layout). */
  contentStyle?: StyleProp<ViewStyle>;
}

/**
 * Home's lit-edge card material as a plain container: a hairline of light
 * catching the top-left edge, around the frosted card face. For surfaces
 * that aren't tappable cards — chat bubbles, composers, chips.
 */
export function LitSurface({
  children,
  radius,
  style,
  contentStyle,
}: LitSurfaceProps) {
  const { c } = useTheme();
  return (
    <View style={[styles.edge, { borderRadius: radius }, style]}>
      <LinearGradient
        colors={c.cardEdge}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[StyleSheet.absoluteFill, { borderRadius: radius }]}
        pointerEvents="none"
      />
      <LinearGradient
        colors={c.cardFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[{ borderRadius: radius - 1 }, contentStyle]}
      >
        {children}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  edge: {
    padding: 1,
  },
});
