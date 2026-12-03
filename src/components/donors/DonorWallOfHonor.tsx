import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";

import { LitSurface } from "@/components/common/LitSurface";
import { useExpanded } from "@/components/program/useExpanded";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { fonts, text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { Donor, DonorsContent } from "@/types/portal";

import { DonorPortrait } from "./DonorPortrait";
import { GiveButton } from "./GiveButton";

const MEDAL = 132;

/**
 * Donor Wall A — "Wall of Honor". The Röntgen medal presides under a warm
 * light, then each contributor's tribute as a lit-edge card that opens to
 * the full words and any dedications.
 */
export function DonorWallOfHonor({ content }: { content: DonorsContent }) {
  const styles = useThemedStyles(makeStyles);
  const expanded = useExpanded();

  return (
    <>
      <View style={styles.hero}>
        <View style={styles.medalWrap}>
          <Svg style={styles.halo} pointerEvents="none">
            <Defs>
              <RadialGradient id="medalHalo" cx="50%" cy="50%" r="50%">
                <Stop offset="0" stopColor="#E8BB63" stopOpacity={0.28} />
                <Stop offset="1" stopColor="#E8BB63" stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#medalHalo)" />
          </Svg>
          <Image
            source={content.medal}
            style={styles.medal}
            contentFit="contain"
            accessible={false}
          />
        </View>
        <Text style={styles.eyebrow}>{content.eyebrow}</Text>
        <Text style={styles.title} accessibilityRole="header">
          {content.title}
        </Text>
        <Text style={styles.thanks}>{content.thanks}</Text>
      </View>

      {content.donors.map((donor) => (
        <Tribute
          key={donor.id}
          donor={donor}
          open={expanded.isOpen(donor.id)}
          onToggle={() => expanded.toggle(donor.id)}
          fund={content.fund}
        />
      ))}

      <GiveButton content={content} />
    </>
  );
}

interface TributeProps {
  donor: Donor;
  fund: string;
  open: boolean;
  onToggle: () => void;
}

function Tribute({ donor, fund, open, onToggle }: TributeProps) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <LitSurface radius={radius.xl} contentStyle={styles.card}>
      <View style={styles.cardHead}>
        <DonorPortrait donor={donor} size={52} />
        <View style={styles.cardHeadText}>
          <Text style={styles.name}>{donor.name}</Text>
          <Text style={styles.role}>{fund} contributor</Text>
        </View>
      </View>

      <Text style={styles.mark} accessible={false}>
        “
      </Text>
      <Text style={styles.quote} numberOfLines={open ? undefined : 4}>
        {donor.quote}
      </Text>

      {open && donor.dedications && (
        <Animated.View
          entering={reduceMotion ? undefined : FadeIn.duration(220)}
          style={styles.dedications}
        >
          {donor.dedications.map((line) => (
            <View key={line} style={styles.dedication}>
              <Feather name="feather" size={12} color={c.goldText} />
              <Text style={styles.dedicationText}>{line}</Text>
            </View>
          ))}
        </Animated.View>
      )}

      <Pressable
        onPress={onToggle}
        style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={
          open
            ? `Show less of ${donor.name}'s tribute`
            : `Read ${donor.name}'s full tribute`
        }
        hitSlop={6}
      >
        <Text style={styles.toggleLabel}>
          {open ? "Show less" : "Read full tribute"}
        </Text>
        <Feather
          name={open ? "chevron-up" : "chevron-down"}
          size={15}
          color={c.heading}
        />
      </Pressable>
    </LitSurface>
  );
}

const HALO = MEDAL * 2.2;

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    hero: {
      alignItems: "center",
      paddingTop: spacing.md,
    },
    medalWrap: {
      width: MEDAL,
      height: MEDAL,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: spacing.xl,
    },
    halo: {
      position: "absolute",
      width: HALO,
      height: HALO,
      left: (MEDAL - HALO) / 2,
      top: (MEDAL - HALO) / 2,
    },
    medal: {
      width: MEDAL,
      height: MEDAL,
    },
    eyebrow: {
      ...text.eyebrow,
      color: c.goldText,
    },
    title: {
      ...text.display,
      color: c.text,
      marginTop: spacing.sm,
    },
    thanks: {
      ...text.callout,
      color: c.textSecondary,
      textAlign: "center",
      marginTop: spacing.sm,
      paddingHorizontal: spacing.md,
    },
    card: {
      padding: spacing.xl,
    },
    cardHead: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
    },
    cardHeadText: {
      flex: 1,
      gap: 2,
    },
    name: {
      ...text.title3,
      color: c.text,
    },
    role: {
      ...text.caption,
      color: c.goldText,
    },
    mark: {
      fontFamily: fonts.display,
      fontSize: 44,
      lineHeight: 44,
      color: c.goldText,
      marginTop: spacing.lg,
      marginBottom: -spacing.md,
    },
    quote: {
      ...text.body,
      lineHeight: 23,
      color: c.text,
    },
    dedications: {
      gap: spacing.sm,
      marginTop: spacing.lg,
    },
    dedication: {
      flexDirection: "row",
      gap: spacing.sm,
    },
    dedicationText: {
      ...text.footnote,
      flex: 1,
      fontStyle: "italic",
      color: c.textSecondary,
    },
    toggle: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "flex-start",
      gap: spacing.xs,
      minHeight: 40,
      marginTop: spacing.sm,
      marginBottom: -spacing.sm,
    },
    toggleLabel: {
      ...text.footnoteStrong,
      color: c.heading,
    },
    pressed: {
      opacity: 0.6,
    },
  });
