import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '@/theme';

interface SectionHeadingProps {
  title: string;
  /** Optional trailing tertiary action ("See all"). */
  action?: { label: string; onPress: () => void };
}

/**
 * Quiet sentence-case section heading — the replacement for the old mono
 * uppercase eyebrows. Sections announce themselves with hierarchy, not with
 * tracked capitals.
 */
export function SectionHeading({ title, action }: SectionHeadingProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {action && (
        <Pressable
          onPress={action.onPress}
          style={({ pressed }) => pressed && styles.pressed}
          accessibilityRole="button"
          accessibilityLabel={`${action.label}, ${title}`}
          hitSlop={spacing.sm}
        >
          <Text style={styles.action}>{action.label}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  title: {
    ...typography.title2,
    color: colors.textPrimary,
  },
  action: {
    ...typography.footnote,
    fontWeight: '600',
    color: colors.ink700,
  },
  pressed: {
    opacity: 0.5,
  },
});
