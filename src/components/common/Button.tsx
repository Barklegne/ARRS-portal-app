import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { colors, radius, spacing, typography } from '@/theme';

type FeatherName = React.ComponentProps<typeof Feather>['name'];

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'gold';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  /** Inverts the palette for use on ink surfaces (the hero, store). */
  onDark?: boolean;
  icon?: FeatherName;
  /** Tightens height/padding where the button shares a crowded row. */
  compact?: boolean;
  haptic?: boolean;
  accessibilityLabel?: string;
}

/**
 * The app's action levels.
 *
 * - primary   — solid ink (white on dark surfaces). One per experience, at most.
 * - secondary — quiet mist containment.
 * - tertiary  — bare quiet text; no container at all.
 * - gold      — the ARRS signature reserved for the single highest-priority
 *               contextual action (the featured-session hero CTA). Scarce by
 *               design: gold never becomes a general interaction colour.
 */
export function Button({
  label,
  onPress,
  variant = 'secondary',
  onDark = false,
  icon,
  compact = false,
  haptic = false,
  accessibilityLabel,
}: ButtonProps) {
  const palette = PALETTES[variant][onDark ? 'dark' : 'light'];
  const contained = variant !== 'tertiary';

  return (
    <PressableScale
      onPress={onPress}
      haptic={haptic}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      style={[
        styles.base,
        compact && styles.compact,
        contained && styles.contained,
        contained && compact && styles.containedCompact,
        { backgroundColor: palette.background },
      ]}
    >
      <View style={styles.content}>
        {icon && <Feather name={icon} size={compact ? 14 : 16} color={palette.label} />}
        <Text
          style={[styles.label, compact && styles.labelCompact, { color: palette.label }]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </View>
    </PressableScale>
  );
}

const PALETTES: Record<ButtonVariant, Record<'light' | 'dark', { background: string; label: string }>> = {
  primary: {
    light: { background: colors.ink900, label: colors.textOnDark },
    dark: { background: colors.surface, label: colors.ink900 },
  },
  secondary: {
    light: { background: colors.mist, label: colors.textPrimary },
    dark: { background: colors.onDarkSurface, label: colors.textOnDark },
  },
  tertiary: {
    light: { background: 'transparent', label: colors.ink700 },
    dark: { background: 'transparent', label: colors.onDarkSecondary },
  },
  // Deep ink on gold500 measures ~9.8:1 — readable outdoors and dimmed.
  gold: {
    light: { background: colors.gold500, label: colors.ink900 },
    dark: { background: colors.gold500, label: colors.ink900 },
  },
};

const styles = StyleSheet.create({
  base: {
    minHeight: 44,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compact: {
    minHeight: 40,
  },
  contained: {
    paddingHorizontal: spacing.xl,
  },
  containedCompact: {
    paddingHorizontal: spacing.lg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  label: {
    ...typography.headline,
  },
  labelCompact: {
    fontSize: 14,
  },
});
