import { StyleSheet, Text, View } from 'react-native';

import { useThemedStyles } from '@/preferences/PreferencesProvider';
import { spacing } from '@/theme';
import { text } from '@/theme/fonts';
import type { Palette } from '@/theme/palettes';

interface IndexedSectionHeaderProps {
  /** 1-based position of the section on the page. */
  index: number;
  title: string;
  count: number;
}

const pad = (value: number) => String(value).padStart(2, '0');

/**
 * A section heading set like a viewer's series label: a monospace index, the
 * title, a hairline running to the edge, and the item count.
 */
export function IndexedSectionHeader({ index, title, count }: IndexedSectionHeaderProps) {
  const styles = useThemedStyles(makeStyles);

  return (
    <View style={styles.row} accessible accessibilityRole="header" accessibilityLabel={title}>
      <Text style={styles.index}>{pad(index)}</Text>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.rule} />
      <Text style={styles.count}>{pad(count)}</Text>
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm + 2,
      marginBottom: spacing.lg,
    },
    index: {
      ...text.annotation,
      fontSize: 11,
      color: c.accentText,
    },
    title: {
      ...text.title3,
      color: c.text,
    },
    rule: {
      flex: 1,
      height: StyleSheet.hairlineWidth,
      backgroundColor: c.borderStrong,
      marginLeft: spacing.xs,
    },
    count: {
      ...text.annotation,
      fontSize: 11,
      color: c.textTertiary,
    },
  });
