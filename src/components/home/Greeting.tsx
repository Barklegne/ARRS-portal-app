import { StyleSheet, Text, View } from 'react-native';

import { colors, typography } from '@/theme';

interface GreetingProps {
  firstName: string;
  /** Contextual line, e.g. "Wednesday · Day 2 in Pittsburgh". */
  dayLabel: string;
}

/**
 * The editorial opening of Home: a quiet context line, then the greeting.
 * The name carries the weight; nothing here is coloured for attention.
 */
export function Greeting({ firstName, dayLabel }: GreetingProps) {
  return (
    <View>
      <Text style={styles.context}>{dayLabel}</Text>
      <Text style={styles.greeting} accessibilityRole="header">
        {'Hi, '}
        <Text style={styles.name}>{firstName}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  context: {
    ...typography.footnote,
    fontSize: 13,
    letterSpacing: 0.1,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  greeting: {
    ...typography.display,
    fontWeight: '400',
    color: colors.textPrimary,
  },
  name: {
    fontWeight: '600',
  },
});
