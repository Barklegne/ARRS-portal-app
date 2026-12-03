import { useEffect } from "react";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LitSurface } from "@/components/common/LitSurface";
import { PressableScale } from "@/components/common/PressableScale";
import { useRevealed } from "@/components/common/Reveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useThemedStyles } from "@/preferences/PreferencesProvider";
import { easings, radius, screenPadding, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import { tabBarMetrics } from "@/theme/layout";
import { brand, type Palette } from "@/theme/palettes";
import type { Mascot } from "@/types/portal";

import { MascotAvatar } from "./MascotAvatar";

/** The medallion's diameter; comfortably above the 44pt touch minimum. */
const SIZE = 58;
/** The chat badge tucked on the medallion's lower-right edge. */
const BADGE = 22;
/** How long the "Ask Rayven" bubble stays before it tucks away. */
const BUBBLE_HOLD_MS = 3200;

interface AssistantFabProps {
  mascot: Mascot;
}

/**
 * Rayven, the ARRS mascot, as Home's floating assistant: a portrait
 * medallion with a small glossy chat badge, resting above the tab bar. He
 * rises in once Home is revealed and a glass "Ask Rayven" bubble introduces
 * him, then tucks away — no looping motion. Reduce Motion skips straight to
 * the resting state.
 */
export function AssistantFab({ mascot }: AssistantFabProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(makeStyles);
  const revealed = useRevealed();
  const reduceMotion = useReducedMotion() ?? false;

  const entry = useSharedValue(0);
  const bubble = useSharedValue(0);

  useEffect(() => {
    if (!revealed) return;
    if (reduceMotion) {
      entry.value = 1;
      return;
    }
    entry.value = withDelay(
      900,
      withTiming(1, { duration: 560, easing: easings.enter }),
    );
    bubble.value = withDelay(
      1500,
      withSequence(
        withTiming(1, { duration: 360, easing: easings.enter }),
        withDelay(
          BUBBLE_HOLD_MS,
          withTiming(0, { duration: 360, easing: easings.exit }),
        ),
      ),
    );
  }, [bubble, entry, reduceMotion, revealed]);

  const fabStyle = useAnimatedStyle(() => ({
    opacity: entry.value,
    transform: [
      { translateY: (1 - entry.value) * 18 },
      { scale: 0.9 + entry.value * 0.1 },
    ],
  }));

  const bubbleStyle = useAnimatedStyle(() => ({
    opacity: bubble.value,
    transform: [{ translateX: (1 - bubble.value) * 10 }],
  }));

  return (
    <View
      style={[
        styles.anchor,
        { bottom: insets.bottom + tabBarMetrics.height + spacing.lg },
      ]}
      pointerEvents="box-none"
    >
      <Animated.View style={bubbleStyle} pointerEvents="none">
        <LitSurface radius={radius.pill} contentStyle={styles.bubble}>
          <Text style={styles.bubbleText}>
            Ask <Text style={styles.bubbleName}>{mascot.name}</Text>
          </Text>
        </LitSurface>
      </Animated.View>

      <Animated.View style={fabStyle}>
        <PressableScale
          onPress={() => router.push("/assistant")}
          haptic
          scaleTo={0.94}
          style={styles.fab}
          accessibilityRole="button"
          accessibilityLabel={`Ask ${mascot.name}`}
          accessibilityHint="Opens the meeting assistant"
        >
          <MascotAvatar mascot={mascot} size={SIZE} />
          <LinearGradient
            colors={["#3AA6F5", "#1F6FD6", "#1450B4"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.badge}
          >
            <Feather name="message-circle" size={11} color="#FFFFFF" />
          </LinearGradient>
        </PressableScale>
      </Animated.View>
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    anchor: {
      position: "absolute",
      right: screenPadding,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm + 2,
    },
    bubble: {
      // Opaque under the frosted face, so the cards it floats over don't show through.
      backgroundColor: c.surface,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm + 1,
    },
    bubbleText: {
      ...text.footnote,
      color: c.textSecondary,
    },
    bubbleName: {
      ...text.footnoteStrong,
      color: c.text,
    },
    fab: {
      width: SIZE,
      height: SIZE,
      borderRadius: SIZE / 2,
      // A grounded, neutral shadow with only a breath of sky — depth, not glow.
      shadowColor: "#02060D",
      shadowOpacity: 0.55,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
    },
    badge: {
      position: "absolute",
      right: -2,
      bottom: -2,
      width: BADGE,
      height: BADGE,
      borderRadius: BADGE / 2,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: c.bg,
      shadowColor: brand.sky,
      shadowOpacity: 0.4,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 2 },
    },
  });
