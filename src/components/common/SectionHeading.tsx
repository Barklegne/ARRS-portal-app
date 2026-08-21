import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '@/theme';

interface SectionHeadingProps {
  title: string;
  /** Optional quiet supporting line under the title. */
  subtitle?: string;
  /** Optional trailing tertiary action ("See all"). */
  action?: { label: string; onPress: () => void };
}

/**
 * Quiet sentence-case section heading — the replacement for the old mono
 * uppercase eyebrows. Sections announce themselves with hierarchy, not with
 * tracked capitals.
 */
export function SectionHeading({ title, subtitle, action }: SectionHeadingProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.title} accessibilityRole="header">
          {title}
        </Text>
        {action && (
          <Pressable
            onPress={action.onPress}
            style={({ pressed }) => [styles.actionRow, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={`${action.label}, ${title}`}
            hitSlop={spacing.sm}
          >
            <Text style={styles.action}>{action.label}</Text>
            <Feather name="chevron-right" size={13} color={colors.gold600} />
          </Pressable>
        )}
      </View>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  title: {
    ...typography.title2,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: 2,
  },
  // Section links speak in the ARRS gold signature — deliberately not the
  // interaction blue, which reads as a default web link on light surfaces.
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 1,
  },
  action: {
    ...typography.footnote,
    fontWeight: '600',
    color: colors.gold600,
  },
  pressed: {
    opacity: 0.5,
  },
});
