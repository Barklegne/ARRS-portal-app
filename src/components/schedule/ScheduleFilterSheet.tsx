import { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { BottomSheet } from '@/components/common/BottomSheet';
import { Button } from '@/components/common/Button';
import {
  defaultScheduleFilters,
  scheduleCategories,
  type ScheduleFilters,
} from '@/components/schedule/scheduleFilters';
import { colors, durations, radius, spacing, typography } from '@/theme';
import type { ScheduleCategory } from '@/types/meeting';

/** Keeps the modal mounted through the sheet's exit animation. */
const EXIT_BUFFER_MS = durations.base + 120;

const STATUS_OPTIONS: { value: ScheduleFilters['status']; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'completed', label: 'Completed' },
];

interface ScheduleFilterSheetProps {
  visible: boolean;
  filters: ScheduleFilters;
  onApply: (filters: ScheduleFilters) => void;
  onClose: () => void;
}

/**
 * The filter experience: the app's standard bottom sheet carrying grouped
 * chip rows and one switch. Edits are held as pending state and only take
 * effect on "Apply filters", so dismissing the sheet never surprises the
 * timeline. Hosted in a Modal so it presents above the floating tab bar.
 */
export function ScheduleFilterSheet({
  visible,
  filters,
  onApply,
  onClose,
}: ScheduleFilterSheetProps) {
  const [pending, setPending] = useState(filters);

  // Opening re-seeds the pending edits and mounts the modal; both are
  // render-time state adjustments, matching the BottomSheet's own pattern.
  const [mounted, setMounted] = useState(visible);
  if (visible && !mounted) {
    setMounted(true);
    setPending(filters);
  }

  // The modal outlives `visible` by one sheet exit animation.
  useEffect(() => {
    if (visible || !mounted) return;
    const timer = setTimeout(() => setMounted(false), EXIT_BUFFER_MS);
    return () => clearTimeout(timer);
  }, [mounted, visible]);

  const toggleCategory = (category: ScheduleCategory) => {
    setPending((current) => ({
      ...current,
      categories: current.categories.includes(category)
        ? current.categories.filter((entry) => entry !== category)
        : [...current.categories, category],
    }));
  };

  if (!mounted) return null;

  return (
    <Modal transparent visible statusBarTranslucent animationType="none" onRequestClose={onClose}>
      <GestureHandlerRootView style={styles.host}>
        <BottomSheet visible={visible} onClose={onClose}>
          <Text style={styles.heading} accessibilityRole="header">
            Filter schedule
          </Text>
          <Text style={styles.subheading}>Show sessions that matter to you.</Text>

          <Text style={styles.groupLabel}>Session status</Text>
          <View style={styles.chipRow}>
            {STATUS_OPTIONS.map((option) => (
              <FilterChip
                key={option.value}
                label={option.label}
                selected={pending.status === option.value}
                onPress={() => setPending((current) => ({ ...current, status: option.value }))}
              />
            ))}
          </View>

          <Text style={styles.groupLabel}>Categories</Text>
          <View style={styles.chipRow}>
            {scheduleCategories.map((category) => (
              <FilterChip
                key={category}
                label={category}
                selected={pending.categories.includes(category)}
                onPress={() => toggleCategory(category)}
              />
            ))}
          </View>

          <View style={styles.savedRow}>
            <Text style={styles.savedLabel}>Saved sessions only</Text>
            <Switch
              value={pending.savedOnly}
              onValueChange={(savedOnly) => setPending((current) => ({ ...current, savedOnly }))}
              trackColor={{ false: colors.mistPressed, true: colors.ink900 }}
              thumbColor={colors.surface}
              accessibilityLabel="Saved sessions only"
            />
          </View>

          <View style={styles.actions}>
            <View style={styles.resetAction}>
              <Button
                label="Reset"
                variant="secondary"
                onPress={() => setPending(defaultScheduleFilters)}
              />
            </View>
            <View style={styles.applyAction}>
              <Button
                label="Apply filters"
                variant="primary"
                haptic
                onPress={() => {
                  onApply(pending);
                  onClose();
                }}
              />
            </View>
          </View>
        </BottomSheet>
      </GestureHandlerRootView>
    </Modal>
  );
}

function FilterChip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.chipSelected,
        pressed && !selected && styles.chipPressed,
      ]}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
    >
      <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  host: {
    flex: 1,
  },
  heading: {
    ...typography.title2,
    color: colors.textPrimary,
    paddingHorizontal: spacing.xs,
  },
  subheading: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: 2,
    paddingHorizontal: spacing.xs,
  },
  groupLabel: {
    ...typography.label,
    color: colors.textTertiary,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  chip: {
    minHeight: 36,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.mist,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: colors.ink900,
  },
  chipPressed: {
    backgroundColor: colors.mistPressed,
  },
  chipLabel: {
    ...typography.footnote,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  chipLabelSelected: {
    color: colors.textOnDark,
    fontWeight: '600',
  },
  savedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
    paddingHorizontal: spacing.xs,
    minHeight: 44,
  },
  savedLabel: {
    ...typography.body,
    color: colors.textPrimary,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xl,
    paddingHorizontal: spacing.xs,
  },
  resetAction: {
    flex: 1,
  },
  applyAction: {
    flex: 2,
  },
});
