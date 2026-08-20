import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { surfaceStyles } from '@/components/common/Surface';
import { colors, spacing, typography } from '@/theme';
import type { QuickAccessItem } from '@/types/meeting';

interface QuickAccessProps {
  items: QuickAccessItem[];
  onSelect: (item: QuickAccessItem) => void;
}

/**
 * The attendee's two highest-value shortcuts, sitting directly under the
 * hero without a heading — they read as part of the "right now" cluster.
 * Elevated utility tiles: white surfaces, monochrome glyphs, a value line
 * instead of decoration. No chevrons, no icon badges.
 */
export function QuickAccess({ items, onSelect }: QuickAccessProps) {
  return (
    <View style={styles.row}>
      {items.map((item) => (
        <QuickAccessTile key={item.id} item={item} onPress={() => onSelect(item)} />
      ))}
    </View>
  );
}

function QuickAccessTile({ item, onPress }: { item: QuickAccessItem; onPress: () => void }) {
  return (
    <PressableScale
      onPress={onPress}
      scaleTo={0.98}
      style={[surfaceStyles.elevated, styles.tile]}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}, ${item.subtitle}`}
    >
      <Feather name={item.icon} size={20} color={colors.ink700} />
      <View>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {item.subtitle}
        </Text>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  tile: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.md,
    minHeight: 96,
    justifyContent: 'space-between',
  },
  title: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
