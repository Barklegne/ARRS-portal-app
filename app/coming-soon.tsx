import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/common/Button';
import { ContourWash } from '@/components/common/ContourWash';
import { Reveal } from '@/components/common/Reveal';
import { comingSoonContent, comingSoonFallback } from '@/data/comingSoonContent';
import { accentPalette, colors, radius, screenPadding, shadows, spacing, typography } from '@/theme';

/**
 * The designed preview for portal destinations outside this phase's scope.
 * Every entry point passes an `id` resolved against the coming-soon content
 * registry, so each destination presents itself — what it is, what it will
 * hold, when it opens — rather than apologizing generically. "Notify me" is
 * local prototype state.
 *
 * Layout note: the close row is a plain sibling above the scroll content —
 * nothing overlaps it, so the X is always tappable.
 */
export default function ComingSoonScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id, title, description } = useLocalSearchParams<{
    id?: string;
    title?: string;
    description?: string;
  }>();

  // A registry entry supplies the designed content; explicit title/description
  // params override it (the store titles its entry per product this way).
  const registry = id ? comingSoonContent[id] : undefined;
  const entry = {
    ...(registry ?? comingSoonFallback),
    ...(title ? { title } : null),
    ...(description ? { description } : null),
  };
  const accent = accentPalette[entry.accent];

  const [notified, setNotified] = useState(false);
  const toggleNotified = () => {
    Haptics.selectionAsync().catch(() => {});
    setNotified((current) => !current);
  };

  /**
   * Deep links (and state restoration) can land here as the app's base route
   * with no history — then this renders full-screen instead of as a sheet,
   * so the close must fall back to Home rather than popping nothing.
   */
  const close = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  // As an iOS sheet the card already sits below the status bar, so the row
  // needs only breathing room; a cold-start base route (no history) renders
  // full-screen and needs the real inset to clear the clock.
  const presentedAsSheet = Platform.OS === 'ios' && router.canGoBack();
  const topPadding = presentedAsSheet ? spacing.xl : insets.top + spacing.md;

  return (
    <View style={[styles.screen, { paddingTop: topPadding }]}>
      <View style={styles.topRow}>
        <Text style={styles.eyebrow}>Coming soon</Text>
        <Pressable
          onPress={close}
          style={({ pressed }) => [styles.closeButton, pressed && styles.closePressed]}
          accessibilityRole="button"
          accessibilityLabel="Close"
          hitSlop={spacing.md}
        >
          <Feather name="x" size={16} color={colors.textPrimary} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, spacing.lg) + spacing.xl },
        ]}
      >
        <Reveal index={0}>
          <View style={[styles.iconSeat, { backgroundColor: accent.seat }]}>
            <Feather name={entry.icon} size={22} color={accent.glyph} />
          </View>
          <Text style={styles.title} accessibilityRole="header">
            {entry.title}
          </Text>
          <Text style={styles.description}>{entry.description}</Text>
        </Reveal>

        <Reveal index={1}>
          <Text style={styles.sectionHeading}>What to expect</Text>
          <View style={styles.highlightCard}>
            <View style={styles.washClip} pointerEvents="none">
              <ContourWash color={accent.glyph} height={24} />
            </View>
            {entry.highlights.map((highlight, index) => (
              <View
                key={highlight.label}
                style={[styles.highlightRow, index > 0 && styles.highlightDivider]}
              >
                <Feather name={highlight.icon} size={15} color={accent.glyph} />
                <Text style={styles.highlightLabel}>{highlight.label}</Text>
              </View>
            ))}
          </View>
        </Reveal>

        <Reveal index={2}>
          <View style={styles.noteRow}>
            <View style={styles.noteDot} />
            <Text style={styles.noteText}>{entry.note}</Text>
          </View>

          <View style={styles.actions}>
            <Button
              label={notified ? "You're on the list" : 'Notify me when it opens'}
              variant="primary"
              icon={notified ? 'check' : 'bell'}
              haptic
              onPress={toggleNotified}
              accessibilityLabel={
                notified
                  ? `Stop notifications for ${entry.title}`
                  : `Notify me when ${entry.title} opens`
              }
            />
          </View>
        </Reveal>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: screenPadding,
    marginBottom: spacing.xl,
  },
  eyebrow: {
    ...typography.label,
    color: colors.textTertiary,
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: colors.mist,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closePressed: {
    backgroundColor: colors.mistPressed,
  },
  content: {
    paddingHorizontal: screenPadding,
  },
  iconSeat: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.title1,
    color: colors.textPrimary,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    marginBottom: spacing['2xl'],
  },
  sectionHeading: {
    ...typography.title2,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  highlightCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    paddingHorizontal: spacing.lg,
    // Keeps the contour band beneath the last row's text, not through it.
    paddingBottom: spacing.md,
    marginBottom: spacing['2xl'],
    ...shadows.card,
  },
  washClip: {
    ...StyleSheet.absoluteFill,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 52,
  },
  highlightDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.hairline,
  },
  highlightLabel: {
    ...typography.body,
    color: colors.textPrimary,
    flex: 1,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  noteDot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
  },
  noteText: {
    ...typography.footnote,
    color: colors.textSecondary,
    flex: 1,
  },
  actions: {
    marginBottom: spacing.lg,
  },
});
