import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import { ContentHero } from "@/components/content/ContentScreen";
import { useThemedStyles } from "@/preferences/PreferencesProvider";
import { spacing } from "@/theme";
import { fonts, text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { Donor, DonorsContent } from "@/types/portal";

import { DonorPortrait } from "./DonorPortrait";
import { GiveButton } from "./GiveButton";

/** Splits a tribute into its opening sentence (the pull quote) and the rest. */
const splitQuote = (quote: string) => {
  const match = quote.match(/^(.+?[.!?]["”]?)\s+(.*)$/s);
  return match ? { pull: match[1], rest: match[2] } : { pull: quote, rest: "" };
};

/**
 * Donor Wall B — "Editorial". Tributes set like a magazine feature rather
 * than cards: an oversized gold quote mark, the opening sentence as a large
 * pull quote, the remaining words as body text, and a signed gold rule.
 */
export function DonorEditorial({ content }: { content: DonorsContent }) {
  const styles = useThemedStyles(makeStyles);

  return (
    <>
      <ContentHero
        eyebrow={content.eyebrow}
        title={content.title}
        body={content.thanks}
        icon={
          <Image
            source={content.medal}
            style={styles.medalIcon}
            contentFit="contain"
            accessible={false}
          />
        }
      />
      {content.donors.map((donor, index) => (
        <Feature key={donor.id} donor={donor} first={index === 0} />
      ))}
      <GiveButton content={content} />
    </>
  );
}

function Feature({ donor, first }: { donor: Donor; first: boolean }) {
  const styles = useThemedStyles(makeStyles);
  const { pull, rest } = splitQuote(donor.quote);

  return (
    <View
      style={[styles.feature, !first && styles.featureDivider]}
      accessible
      accessibilityLabel={`${donor.name}: ${donor.quote}`}
    >
      <Text style={styles.mark}>“</Text>
      <Text style={styles.pull}>{pull}</Text>
      {!!rest && <Text style={styles.rest}>{rest}</Text>}
      {donor.dedications?.map((line) => (
        <Text key={line} style={styles.dedication}>
          {line}
        </Text>
      ))}
      <View style={styles.signature}>
        <View style={styles.rule} />
        <DonorPortrait donor={donor} size={34} />
        <Text style={styles.name}>{donor.name}</Text>
      </View>
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    medalIcon: {
      width: 22,
      height: 22,
    },
    feature: {
      paddingTop: spacing.lg,
    },
    featureDivider: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: c.border,
      paddingTop: spacing["2xl"],
    },
    mark: {
      fontFamily: fonts.display,
      fontSize: 72,
      lineHeight: 72,
      color: c.goldText,
      marginBottom: -spacing["2xl"],
      marginLeft: -4,
    },
    pull: {
      ...text.title2,
      fontSize: 22,
      lineHeight: 29,
      color: c.text,
    },
    rest: {
      ...text.body,
      lineHeight: 23,
      color: c.textSecondary,
      marginTop: spacing.md,
    },
    dedication: {
      ...text.footnote,
      fontStyle: "italic",
      color: c.textSecondary,
      marginTop: spacing.md,
    },
    signature: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      marginTop: spacing.xl,
    },
    rule: {
      width: 28,
      height: 1.5,
      backgroundColor: c.goldText,
    },
    name: {
      ...text.headline,
      color: c.text,
    },
  });
