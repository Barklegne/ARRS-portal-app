import { useEffect } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text } from "react-native";

import { ContentHero, ContentScreen } from "@/components/content/ContentScreen";
import { sponsorsContent } from "@/data/community2027";
import {
  useSponsorsDesign,
  useTheme,
  useThemedStyles,
} from "@/preferences/PreferencesProvider";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { SponsorsDesign } from "@/types/portal";

import { SponsorsDirectory } from "./SponsorsDirectory";
import { SponsorsGallery } from "./SponsorsGallery";

const isSponsorsDesign = (value: string | undefined): value is SponsorsDesign =>
  value === "gallery" || value === "directory";

/**
 * Sponsors, opened from the Home card. Two directions share the hero and
 * content: A "Gallery" and B "Directory" — switch from More, or with
 * `…/--/sponsors?design=directory`.
 */
export function SponsorsScreen() {
  const { design } = useLocalSearchParams<{ design?: string }>();
  const { sponsorsDesign, setSponsorsDesign } = useSponsorsDesign();
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);

  useEffect(() => {
    if (isSponsorsDesign(design)) setSponsorsDesign(design);
    // Apply a link's design once per link.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [design]);

  const count = String(sponsorsContent.sponsors.length).padStart(2, "0");

  return (
    <ContentScreen label="ARRS 2027 · In person">
      <ContentHero
        eyebrow={sponsorsContent.eyebrow}
        title={sponsorsContent.title}
        body={sponsorsContent.thanks}
        icon={
          <MaterialCommunityIcons
            name="handshake-outline"
            size={15}
            color={c.goldText}
          />
        }
      />
      <Text style={styles.count}>{count} partners</Text>
      {sponsorsDesign === "gallery" ? (
        <SponsorsGallery content={sponsorsContent} />
      ) : (
        <SponsorsDirectory content={sponsorsContent} />
      )}
    </ContentScreen>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    count: {
      ...text.annotation,
      fontSize: 11,
      textTransform: "uppercase",
      color: c.heading,
      marginBottom: -8,
    },
  });
