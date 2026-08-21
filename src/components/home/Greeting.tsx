import { StyleSheet, Text, View } from 'react-native';

import { colors, typography } from '@/theme';

interface GreetingProps {
  firstName: string;
  /** The current event's identity, e.g. "ARRS 2026 Annual Meeting". */
  eventLine: string;
  /** Contextual line, e.g. "Wednesday · Day 2 in Pittsburgh". */
  dayLabel: string;
}

/**
 * The editorial opening of Home. With the masthead identifying the product
 * (ARRS Portal), this cluster grounds the attendee in the current event:
 * the meeting's name leads quietly, the day context follows, and the
 * greeting carries the weight. Nothing here is coloured for attention.
 */
export function Greeting({ firstName, eventLine, dayLabel }: GreetingProps) {
  return (
    <View>
      <Text style={styles.event}>{eventLine}</Text>
      <Text style={styles.context}>{dayLabel}</Text>
      <Text style={styles.greeting} accessibilityRole="header">
        {'Hi, '}
        <Text style={styles.name}>{firstName}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // A step firmer than the day line — the event is identity, the day is
  // circumstance — while both stay clearly subordinate to the greeting.
  event: {
    ...typography.footnote,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: colors.textPrimary,
    marginBottom: 2,
  },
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
