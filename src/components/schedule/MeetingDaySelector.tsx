import { useEffect, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors, durations, easings, radius, shadows, spacing, typography } from '@/theme';
import type { ScheduleDay } from '@/types/meeting';

/** Inner padding of the strip; the capsule slides inside it. */
const STRIP_PADDING = spacing.xs;
const CELL_HEIGHT = 50;
const DOT_SIZE = 4;

interface MeetingDaySelectorProps {
  days: ScheduleDay[];
  selectedDayId: string;
  onSelectDay: (day: ScheduleDay) => void;
}

/**
 * The horizontal meeting-day strip: a contained white surface with one ink
 * capsule marking the active day. The capsule — and the gold presence dot it
 * carries — glides between days rather than re-appearing, the same treatment
 * as the tab bar's indicator.
 */
export function MeetingDaySelector({ days, selectedDayId, onSelectDay }: MeetingDaySelectorProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [innerWidth, setInnerWidth] = useState(0);

  const cellWidth = days.length > 0 ? innerWidth / days.length : 0;
  const selectedIndex = Math.max(
    0,
    days.findIndex((day) => day.id === selectedDayId),
  );

  const capsuleX = useSharedValue(selectedIndex * cellWidth);

  useEffect(() => {
    const target = selectedIndex * cellWidth;
    capsuleX.value = reduceMotion
      ? target
      : withTiming(target, { duration: durations.gentle, easing: easings.enter });
  }, [capsuleX, cellWidth, reduceMotion, selectedIndex]);

  const capsuleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: capsuleX.value }],
  }));

  return (
    <View style={styles.strip} accessibilityRole="tablist">
      <View
        style={styles.inner}
        onLayout={(event) => setInnerWidth(event.nativeEvent.layout.width)}
      >
        {cellWidth > 0 && (
          <Animated.View
            style={[styles.capsule, { width: cellWidth }, capsuleStyle]}
            pointerEvents="none"
          >
            <View style={styles.capsuleDot} />
          </Animated.View>
        )}

        {days.map((day) => {
          const active = day.id === selectedDayId;
          return (
            <Pressable
              key={day.id}
              style={styles.cell}
              onPress={() => {
                if (active) return;
                Haptics.selectionAsync().catch(() => {});
                onSelectDay(day);
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={day.title}
            >
              <Text style={[styles.weekday, active && styles.weekdayActive]}>{day.weekday}</Text>
              <Text style={[styles.dayNumber, active && styles.dayNumberActive]}>
                {day.dayOfMonth}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    padding: STRIP_PADDING,
    ...shadows.control,
  },
  inner: {
    flexDirection: 'row',
  },
  capsule: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.ink900,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 5,
  },
  capsuleDot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
  },
  cell: {
    flex: 1,
    height: CELL_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
    // Reserves the dot's lane so numerals sit identically in every cell.
    paddingBottom: DOT_SIZE + 4,
  },
  weekday: {
    ...typography.label,
    color: colors.textTertiary,
  },
  weekdayActive: {
    color: colors.onDarkSecondary,
  },
  dayNumber: {
    ...typography.title2,
    fontSize: 16,
    lineHeight: 20,
    fontVariant: ['tabular-nums'],
    color: colors.textPrimary,
  },
  dayNumberActive: {
    color: colors.textOnDark,
  },
});
