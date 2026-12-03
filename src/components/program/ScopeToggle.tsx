import { useState } from "react";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

import { LitSurface } from "@/components/common/LitSurface";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useThemedStyles } from "@/preferences/PreferencesProvider";
import { easings, radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";

import type { ScheduleScope } from "./useProgramSchedule";

const SCOPES: { id: ScheduleScope; label: string }[] = [
  { id: "mine", label: "My Schedule" },
  { id: "full", label: "Full Schedule" },
];

/** Inner padding of the track around the sliding thumb. */
const PAD = 3;

interface ScopeToggleProps {
  scope: ScheduleScope;
  onChange: (scope: ScheduleScope) => void;
}

/** My Schedule / Full Schedule, as a glass track with a glossy sliding thumb. */
export function ScopeToggle({ scope, onChange }: ScopeToggleProps) {
  const styles = useThemedStyles(makeStyles);
  const reduceMotion = useReducedMotion() ?? false;
  const [width, setWidth] = useState(0);
  const segment = (width - PAD * 2) / SCOPES.length;
  const index = SCOPES.findIndex((s) => s.id === scope);

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: reduceMotion
          ? index * segment
          : withTiming(index * segment, {
              duration: 240,
              easing: easings.exit,
            }),
      },
    ],
  }));

  return (
    <LitSurface radius={radius.pill}>
      <View
        style={styles.track}
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        accessibilityRole="tablist"
      >
        {width > 0 && (
          <Animated.View style={[styles.thumb, { width: segment }, thumbStyle]}>
            <LinearGradient
              colors={["#3AA6F5", "#1F6FD6", "#1450B4"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.thumbFill}
            />
          </Animated.View>
        )}
        {SCOPES.map((option) => {
          const selected = option.id === scope;
          return (
            <Pressable
              key={option.id}
              onPress={() => {
                if (selected) return;
                Haptics.selectionAsync().catch(() => {});
                onChange(option.id);
              }}
              style={styles.segment}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
            >
              <Text style={[styles.label, selected && styles.labelSelected]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </LitSurface>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    track: {
      flexDirection: "row",
      padding: PAD,
    },
    thumb: {
      position: "absolute",
      top: PAD,
      bottom: PAD,
      left: PAD,
    },
    thumbFill: {
      flex: 1,
      borderRadius: radius.pill,
    },
    segment: {
      flex: 1,
      minHeight: 40,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: spacing.md,
    },
    label: {
      ...text.footnoteStrong,
      color: c.textSecondary,
    },
    labelSelected: {
      color: "#FFFFFF",
    },
  });
