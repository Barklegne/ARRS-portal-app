import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";

import { PressableScale } from "@/components/common/PressableScale";
import { useTheme } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { MerchPromotion } from "@/types/portal";
import { openExternal } from "@/utils/openExternal";

interface MerchFeatureProps {
  merch: MerchPromotion;
  /** Card height; Mosaic uses a shorter tile. */
  height?: number;
  /** Carousel slide: drops the body line and tightens the type. */
  compact?: boolean;
}

/** The navy of Discover Roentgen's stage, so the two carousel cards are a pair. */
const STAGE = "#061230";
const GOLD = "#E8BB63";
/** Share of the card the product display occupies, from the right. */
const DISPLAY_WIDTH = "62%";

/**
 * The give-back promotion: merch bought as a donation to ARRS. It is
 * Discover Roentgen's sibling in the carousel — the same navy stage and
 * gold accents — with the gear as a dusk-lit display on the right that
 * dissolves into the stage instead of meeting it at a seam. The whole card
 * is a single link to the external donation page (no in-app commerce), so
 * the CTA carries an "opens outside" arrow and an accessibility hint.
 */
export function MerchFeature({
  merch,
  height = 236,
  compact = false,
}: MerchFeatureProps) {
  const { c } = useTheme();

  return (
    <PressableScale
      onPress={() => openExternal(merch.url, c)}
      haptic
      scaleTo={0.98}
      style={[styles.card, { height }]}
      accessibilityRole="link"
      accessibilityLabel={`${merch.eyebrow}. ${merch.headline.replace("\n", " ")} ${merch.ctaLabel}`}
      accessibilityHint="Opens the ARRS donation page in your browser"
    >
      <View style={styles.display} pointerEvents="none">
        <Image
          source={merch.heroImage}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessible={false}
        />
        {/* A long feather into the stage — no visible edge where the photo begins. */}
        <LinearGradient
          colors={[STAGE, `${STAGE}CC`, `${STAGE}00`]}
          locations={[0, 0.28, 0.7]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
        {/* Top and foot fall off into shadow, like a lit shelf in a dark room. */}
        <LinearGradient
          colors={[`${STAGE}B3`, `${STAGE}00`, `${STAGE}00`, `${STAGE}D9`]}
          locations={[0, 0.3, 0.68, 1]}
          style={StyleSheet.absoluteFill}
        />
      </View>

      {/* Warm stage light pooling under the display, echoing the Discover card's floor glow. */}
      <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Defs>
          <RadialGradient id="merchGlow" cx="70%" cy="100%" rx="55%" ry="45%">
            <Stop offset="0" stopColor={GOLD} stopOpacity={0.2} />
            <Stop offset="1" stopColor={GOLD} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#merchGlow)" />
      </Svg>

      <View style={[styles.content, compact && styles.contentCompact]}>
        <View style={styles.badge}>
          <Feather name="heart" size={11} color={GOLD} />
          <Text style={styles.badgeLabel}>{merch.eyebrow}</Text>
        </View>
        <Text style={[styles.headline, compact && styles.headlineCompact]}>
          {merch.headline}
        </Text>
        {!compact && (
          <Text style={styles.body} numberOfLines={2}>
            {merch.body}
          </Text>
        )}
        <View style={[styles.cta, compact && styles.ctaCompact]}>
          <Text style={styles.ctaLabel}>{merch.ctaLabel}</Text>
          <Feather name="arrow-up-right" size={15} color="#0B1530" />
        </View>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    overflow: "hidden",
    backgroundColor: STAGE,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(214, 226, 245, 0.28)",
  },
  display: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    width: DISPLAY_WIDTH,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.xl,
    maxWidth: "62%",
  },
  contentCompact: {
    padding: spacing.lg,
  },
  // Outlined in gold — the quieter sibling of Discover's solid "New in the app" badge.
  badge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "rgba(232, 187, 99, 0.55)",
    backgroundColor: "rgba(232, 187, 99, 0.1)",
  },
  badgeLabel: {
    ...text.eyebrow,
    fontSize: 10,
    letterSpacing: 1.1,
    color: GOLD,
  },
  headline: {
    ...text.title1,
    fontSize: 24,
    lineHeight: 28,
    color: "#FFFFFF",
    marginTop: spacing.md,
  },
  headlineCompact: {
    fontSize: 21,
    lineHeight: 25,
    marginTop: spacing.sm + 2,
  },
  body: {
    ...text.footnote,
    color: "rgba(237, 241, 247, 0.78)",
    marginTop: spacing.sm,
  },
  cta: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
    minHeight: 40,
    borderRadius: radius.pill,
    backgroundColor: "#FFFFFF",
  },
  ctaCompact: {
    marginTop: spacing.md,
    minHeight: 34,
  },
  ctaLabel: {
    ...text.footnoteStrong,
    color: "#0B1530",
  },
});
