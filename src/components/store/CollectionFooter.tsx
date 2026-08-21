import { StyleSheet, Text, View } from 'react-native';

import { ArrsMark } from '@/components/common/ArrsMark';
import { colors, spacing, typography } from '@/theme';
import type { StoreContent } from '@/types/meeting';

interface CollectionFooterProps {
  footer: StoreContent['footer'];
}

/**
 * The store's closing note — a small centered exclusivity mark rather than
 * another card. The tiny gold ARRS mark is the section's only accent; the
 * copy stays quiet.
 */
export function CollectionFooter({ footer }: CollectionFooterProps) {
  return (
    <View style={styles.container} accessible accessibilityRole="text">
      <ArrsMark size={16} color={colors.gold500} />
      <Text style={styles.line}>{footer.line}</Text>
      <Text style={styles.note}>{footer.note}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  line: {
    ...typography.label,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  note: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: -spacing.xs,
  },
});
