import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { surfaceStyles } from '@/components/common/Surface';
import { colors, spacing, typography } from '@/theme';
import type { ExploreListDestination } from '@/types/meeting';

interface MoreToExploreProps {
  destinations: ExploreListDestination[];
  onSelect: (destination: ExploreListDestination) => void;
}

/**
 * The remaining portal destinations as one quiet grouped list — the same
 * containment as Home's Explore ARRS group, with a description line per row.
 * These matter, but they never compete with the editorial content above.
 */
export function MoreToExplore({ destinations, onSelect }: MoreToExploreProps) {
  return (
    <View style={[surfaceStyles.inset, styles.group]}>
      {destinations.map((destination, index) => (
        <Pressable
          key={destination.id}
          onPress={() => onSelect(destination)}
          style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
          accessibilityRole="button"
          accessibilityLabel={`${destination.title}, ${destination.description}`}
        >
          {/* Inset divider: the rule starts under the copy, not the glyph. */}
          {index > 0 && <View style={styles.divider} />}

          <Feather name={destination.icon} size={18} color={colors.ink700} />
          <View style={styles.copy}>
            <Text style={styles.title}>{destination.title}</Text>
            <Text style={styles.description}>{destination.description}</Text>
          </View>
          <Feather name="chevron-right" size={16} color={colors.textTertiary} />
        </Pressable>
      ))}
    </View>
  );
}

const DIVIDER_INSET = spacing.lg + 18 + spacing.md;

const styles = StyleSheet.create({
  group: {
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 60,
  },
  divider: {
    position: 'absolute',
    top: 0,
    left: DIVIDER_INSET,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.hairline,
  },
  copy: {
    flex: 1,
  },
  title: {
    ...typography.body,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  description: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: 1,
  },
  rowPressed: {
    backgroundColor: colors.mistPressed,
  },
});
