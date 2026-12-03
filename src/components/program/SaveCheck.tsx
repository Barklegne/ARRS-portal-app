import { useEffect } from "react";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Pressable, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { useTheme } from "@/preferences/PreferencesProvider";
import { radius } from "@/theme";
import { brand } from "@/theme/palettes";

interface SaveCheckProps {
  saved: boolean;
  onToggle: () => void;
  title: string;
  size?: number;
}

/**
 * The website's "in My Schedule" checkbox: a rounded square that fills sky
 * blue with a check. The touch target is 44pt whatever the drawn size.
 */
export function SaveCheck({
  saved,
  onToggle,
  title,
  size = 24,
}: SaveCheckProps) {
  const { c } = useTheme();
  const fill = useSharedValue(saved ? 1 : 0);

  useEffect(() => {
    fill.value = withTiming(saved ? 1 : 0, { duration: 160 });
  }, [fill, saved]);

  const fillStyle = useAnimatedStyle(() => ({
    opacity: fill.value,
    transform: [{ scale: 0.7 + fill.value * 0.3 }],
  }));

  const hit = (44 - size) / 2;

  return (
    <Pressable
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        onToggle();
      }}
      hitSlop={hit}
      style={[
        styles.box,
        { width: size, height: size, borderColor: c.borderStrong },
      ]}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: saved }}
      accessibilityLabel={`In My Schedule: ${title}`}
    >
      <Animated.View style={[StyleSheet.absoluteFill, styles.fill, fillStyle]}>
        <Feather name="check" size={size * 0.62} color="#FFFFFF" />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: radius.sm - 3,
    borderWidth: 1.5,
    overflow: "hidden",
  },
  fill: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: brand.royal,
  },
});
