import { useEffect } from 'react';
import * as Haptics from 'expo-haptics';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors, durations, easings, radius, screenPadding, shadows, spacing, typography } from '@/theme';
import type { ExploreTopic } from '@/types/meeting';

interface TopicChipsProps {
  topics: ExploreTopic[];
  selectedTopicId: string;
  onSelectTopic: (topic: ExploreTopic) => void;
}

/**
 * The horizontal topic row. One chip holds the ink at a time; selection
 * cross-fades surface and text rather than snapping, the same quiet state
 * change as the rest of the app. The row bleeds to the physical screen edge
 * while resting on the page gutter.
 */
export function TopicChips({ topics, selectedTopicId, onSelectTopic }: TopicChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.content}
      accessibilityRole="tablist"
    >
      {topics.map((topic) => (
        <TopicChip
          key={topic.id}
          topic={topic}
          selected={topic.id === selectedTopicId}
          onSelect={() => {
            Haptics.selectionAsync().catch(() => {});
            onSelectTopic(topic);
          }}
        />
      ))}
    </ScrollView>
  );
}

function TopicChip({
  topic,
  selected,
  onSelect,
}: {
  topic: ExploreTopic;
  selected: boolean;
  onSelect: () => void;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const progress = useSharedValue(selected ? 1 : 0);

  useEffect(() => {
    const target = selected ? 1 : 0;
    progress.value = reduceMotion
      ? target
      : withTiming(target, { duration: durations.base, easing: easings.exit });
  }, [progress, reduceMotion, selected]);

  const chipStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(progress.value, [0, 1], [colors.surface, colors.ink900]),
  }));

  const labelStyle = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [0, 1], [colors.textPrimary, colors.textOnDark]),
  }));

  return (
    <Pressable
      onPress={() => {
        if (!selected) onSelect();
      }}
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      accessibilityLabel={topic.label}
    >
      {({ pressed }) => (
        <Animated.View style={[styles.chip, chipStyle, pressed && !selected && styles.chipPressed]}>
          <Animated.Text style={[styles.label, labelStyle]}>{topic.label}</Animated.Text>
        </Animated.View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: {
    // Counter the page gutter so the row scrolls edge-to-edge.
    marginHorizontal: -screenPadding,
  },
  content: {
    paddingHorizontal: screenPadding,
    gap: spacing.sm,
  },
  chip: {
    minHeight: 38,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.control,
  },
  chipPressed: {
    opacity: 0.75,
  },
  label: {
    ...typography.headline,
    fontSize: 14,
  },
});
