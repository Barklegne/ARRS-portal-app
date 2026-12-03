import { Feather } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useDevMenu } from "@/components/dev/DevMenu";
import {
  DesignOptionsList,
  SchemeSegmentedControl,
} from "@/components/portal/DesignSwitcher";
import { homeContent } from "@/data/portal2027";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { contentBottomPadding, radius, screenPadding, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import { initialsFor } from "@/utils/initials";
import { openExternal } from "@/utils/openExternal";

type FeatherName = React.ComponentProps<typeof Feather>["name"];

interface LinkRow {
  label: string;
  icon: FeatherName;
  href?: Href;
  url?: string;
}

const MEETING_LINKS: LinkRow[] = [
  { label: "Notifications", icon: "bell", href: "/notifications" },
  {
    label: "Claim credit",
    icon: "award",
    href: { pathname: "/coming-soon", params: { id: "claim-credit" } },
  },
  { label: "Floorplans", icon: "map", href: "/room-map" },
  {
    label: "Terms of Use",
    icon: "file-text",
    url: homeContent.footer.links[0].url,
  },
];

/**
 * More — account, preferences, and the remaining meeting utilities. During
 * the design review it is also the permanent home of every screen's design picker.
 */
export function MoreScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const devMenu = useDevMenu();
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const { attendee, meeting } = homeContent;

  const openLink = (row: LinkRow) => {
    if (row.href) router.push(row.href);
    else if (row.url) openExternal(row.url, c);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{
        paddingTop: insets.top + spacing.lg,
        paddingBottom: contentBottomPadding(insets.bottom),
        paddingHorizontal: screenPadding,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title} accessibilityRole="header">
        More
      </Text>

      <Pressable
        onPress={() => router.push("/profile")}
        style={({ pressed }) => [styles.profile, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel={`Profile, ${attendee.fullName}`}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {initialsFor(attendee.fullName)}
          </Text>
        </View>
        <View style={styles.profileText}>
          <Text style={styles.profileName}>{attendee.fullName}</Text>
          <Text style={styles.profileMeta}>
            {meeting.shortName} · {meeting.city}
          </Text>
        </View>
        <Feather name="chevron-right" size={18} color={c.textTertiary} />
      </Pressable>

      <Text style={styles.sectionLabel}>Home design</Text>
      <DesignOptionsList />

      <Text style={styles.sectionLabel}>My Schedule design</Text>
      <DesignOptionsList target="schedule" />

      <Text style={styles.sectionLabel}>Sponsors design</Text>
      <DesignOptionsList target="sponsors" />

      <Text style={styles.sectionLabel}>Donor Wall design</Text>
      <DesignOptionsList target="donors" />

      <Text style={styles.sectionLabel}>Appearance</Text>
      <SchemeSegmentedControl />

      <Text style={styles.sectionLabel}>Meeting</Text>
      <View style={styles.group}>
        {MEETING_LINKS.map((row, index) => (
          <Pressable
            key={row.label}
            onPress={() => openLink(row)}
            style={({ pressed }) => [
              styles.row,
              index > 0 && styles.divider,
              pressed && styles.pressed,
            ]}
            accessibilityRole={row.url ? "link" : "button"}
          >
            <Feather name={row.icon} size={17} color={c.accentText} />
            <Text style={styles.rowLabel}>{row.label}</Text>
            <Feather
              name={row.url ? "arrow-up-right" : "chevron-right"}
              size={17}
              color={c.textTertiary}
            />
          </Pressable>
        ))}
      </View>

      {__DEV__ && (
        <Pressable
          onPress={devMenu.open}
          style={({ pressed }) => [
            styles.group,
            styles.row,
            styles.devRow,
            pressed && styles.pressed,
          ]}
          accessibilityRole="button"
        >
          <Feather name="tool" size={17} color={c.textTertiary} />
          <Text style={[styles.rowLabel, styles.devLabel]}>Developer menu</Text>
        </Pressable>
      )}

      <Text style={styles.version}>{meeting.portalName} · Prototype</Text>
    </ScrollView>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: c.bg,
    },
    title: {
      ...text.title1,
      fontSize: 30,
      lineHeight: 36,
      color: c.text,
    },
    profile: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      marginTop: spacing.xl,
      padding: spacing.lg,
      borderRadius: radius.md,
      backgroundColor: c.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.border,
    },
    avatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: c.accent,
      borderWidth: 2,
      borderColor: c.accentBorder,
      alignItems: "center",
      justifyContent: "center",
    },
    avatarText: {
      ...text.bodyStrong,
      color: c.textOnAccent,
    },
    profileText: {
      flex: 1,
      gap: 2,
    },
    profileName: {
      ...text.title3,
      color: c.text,
    },
    profileMeta: {
      ...text.footnote,
      color: c.textTertiary,
    },
    sectionLabel: {
      ...text.eyebrow,
      color: c.heading,
      marginTop: spacing["3xl"],
      marginBottom: spacing.md,
    },
    group: {
      borderRadius: radius.md,
      backgroundColor: c.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.border,
      overflow: "hidden",
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      minHeight: 52,
      paddingHorizontal: spacing.lg,
    },
    divider: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: c.border,
    },
    pressed: {
      backgroundColor: c.surfacePressed,
    },
    rowLabel: {
      ...text.body,
      flex: 1,
      color: c.text,
    },
    devRow: {
      marginTop: spacing["3xl"],
    },
    devLabel: {
      color: c.textTertiary,
    },
    version: {
      ...text.caption,
      color: c.textTertiary,
      textAlign: "center",
      marginTop: spacing["3xl"],
    },
  });
