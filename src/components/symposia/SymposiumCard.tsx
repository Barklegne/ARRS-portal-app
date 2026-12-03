import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { GlossyButton } from "@/components/auth/GlossyButton";
import { LitSurface } from "@/components/common/LitSurface";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import type { LunchSymposium } from "@/types/program";

const AVATAR = 42;

const initials = (name: string) =>
  name
    .replace(/,.*$/, "")
    .split(" ")
    .filter((part) => /^[A-Z][a-z]/.test(part))
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

/**
 * One symposium as a lit-edge card: a gold-lit ticket header with the day
 * and lunch hour, then the title, room, presenters and sponsor — everything
 * the website lists, with directions as the one action.
 */
export function SymposiumCard({ symposium }: { symposium: LunchSymposium }) {
  const router = useRouter();
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const openRoom = () =>
    router.push({
      pathname: "/room-map",
      params: { room: symposium.location.room },
    });

  return (
    <LitSurface radius={radius.xl} contentStyle={styles.face}>
      {/* A gold-lit "ticket" header: the day's lunch hour, set like a pass. */}
      <LinearGradient
        colors={["rgba(232, 187, 99, 0.16)", "rgba(232, 187, 99, 0)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.ticket}
      >
        <View style={styles.ticketIcon}>
          <MaterialCommunityIcons
            name="silverware-fork-knife"
            size={18}
            color={c.goldText}
          />
        </View>
        <View style={styles.ticketText}>
          <Text style={styles.ticketLabel}>{symposium.dayTitle}</Text>
          <Text style={styles.ticketTime}>
            {symposium.start} – {symposium.end}
            <Text style={styles.ticketZone}> MT</Text>
          </Text>
        </View>
      </LinearGradient>
      <View style={styles.perforation} />

      <View style={styles.body}>
        <Text style={styles.title} accessibilityRole="header">
          {symposium.title}
        </Text>

        <Pressable
          onPress={openRoom}
          style={({ pressed }) => [styles.location, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={`${symposium.location.room}, ${symposium.location.level}`}
          accessibilityHint="Shows the room on the map"
        >
          <Feather name="map-pin" size={14} color={c.heading} />
          <Text style={styles.locationText}>
            {symposium.location.room} · {symposium.location.level}
          </Text>
          <Feather name="chevron-right" size={15} color={c.textTertiary} />
        </Pressable>

        <View style={styles.divider} />

        <Text style={styles.label}>
          {symposium.presenters.length > 1 ? "Presenters" : "Presenter"}
        </Text>
        {symposium.presenters.map((presenter) => (
          <View key={presenter.name} style={styles.presenter}>
            <LinearGradient
              colors={["#F3D58E", "#C9973F"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.avatarRing}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {initials(presenter.name)}
                </Text>
              </View>
            </LinearGradient>
            <View style={styles.presenterText}>
              <Text style={styles.presenterName}>{presenter.name}</Text>
              <Text style={styles.presenterRole}>{presenter.role}</Text>
              <Text style={styles.presenterOrg}>{presenter.organization}</Text>
            </View>
          </View>
        ))}

        <View style={styles.divider} />

        <View style={styles.sponsor}>
          <Text style={styles.sponsorText}>
            Sponsored by{" "}
            <Text style={styles.sponsorName}>{symposium.sponsor}</Text>
          </Text>
          <View style={styles.noCme}>
            <Text style={styles.noCmeText}>No CME</Text>
          </View>
        </View>

        <GlossyButton
          label="Get directions"
          onPress={openRoom}
          accessibilityHint="Shows the room on the map"
        />
      </View>
    </LitSurface>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    face: {
      overflow: "hidden",
    },
    ticket: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.lg,
    },
    ticketIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: c.goldBorder,
      backgroundColor: c.goldSoft,
    },
    ticketText: {
      flex: 1,
    },
    ticketLabel: {
      ...text.eyebrow,
      color: c.goldText,
    },
    ticketTime: {
      ...text.annotation,
      fontSize: 15,
      lineHeight: 20,
      color: c.text,
      marginTop: 3,
    },
    ticketZone: {
      fontSize: 11,
      color: c.textTertiary,
    },
    // A dashed tear line between the ticket and the details.
    perforation: {
      marginHorizontal: spacing.xl,
      borderTopWidth: 1,
      borderStyle: "dashed",
      borderColor: c.borderStrong,
    },
    body: {
      padding: spacing.xl,
      gap: spacing.md,
    },
    title: {
      ...text.title2,
      color: c.text,
    },
    location: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "flex-start",
      gap: spacing.xs + 2,
      minHeight: 36,
    },
    locationText: {
      ...text.footnoteStrong,
      color: c.text,
    },
    pressed: {
      opacity: 0.6,
    },
    divider: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: c.border,
      marginVertical: spacing.xs,
    },
    label: {
      ...text.annotation,
      fontSize: 10.5,
      textTransform: "uppercase",
      color: c.textTertiary,
    },
    presenter: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
    },
    avatarRing: {
      width: AVATAR,
      height: AVATAR,
      borderRadius: AVATAR / 2,
      padding: 1.5,
    },
    avatar: {
      flex: 1,
      borderRadius: AVATAR / 2,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: c.surface,
    },
    avatarText: {
      ...text.footnoteStrong,
      color: c.goldText,
    },
    presenterText: {
      flex: 1,
    },
    presenterName: {
      ...text.bodyStrong,
      color: c.text,
    },
    presenterRole: {
      ...text.footnote,
      color: c.textSecondary,
    },
    presenterOrg: {
      ...text.caption,
      color: c.textTertiary,
      marginTop: 1,
    },
    sponsor: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      marginBottom: spacing.xs,
    },
    sponsorText: {
      ...text.footnote,
      flex: 1,
      color: c.textSecondary,
    },
    sponsorName: {
      ...text.footnoteStrong,
      color: c.text,
    },
    noCme: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 3,
      borderRadius: radius.pill,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderStrong,
    },
    noCmeText: {
      ...text.annotation,
      fontSize: 10,
      textTransform: "uppercase",
      color: c.textTertiary,
    },
  });
