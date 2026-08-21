import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { surfaceStyles } from '@/components/common/Surface';
import { homeContent } from '@/data/mockMeetingData';
import { colors, radius, screenPadding, shadows, spacing, typography } from '@/theme';

/**
 * Search, presented as a native modal card over the tabs. The field is the
 * primary element — a white inset surface that sharpens on focus — with a
 * small identity line above it, recent searches as quiet rows, and Browse
 * as one editorial grouped surface. A prototype: no search backend.
 */
export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const { search, meeting } = homeContent;

  return (
    <View
      style={[
        styles.screen,
        // The iOS modal card carries its own top offset; Android is
        // full-screen and needs the real inset.
        { paddingTop: Platform.OS === 'ios' ? spacing.lg : insets.top + spacing.md },
      ]}
    >
      <Reveal index={0}>
        {/* Search is scoped to the active conference, so the sheet names the
            meeting — the masthead already names the portal. */}
        <Text style={styles.modalTitle}>{`Search ${meeting.name} Annual Meeting`}</Text>

        <View style={styles.fieldRow}>
          <View style={[styles.field, focused && styles.fieldFocused]}>
            <Feather
              name="search"
              size={16}
              color={focused ? colors.blue600 : colors.textTertiary}
            />
            <TextInput
              style={styles.input}
              value={query}
              onChangeText={setQuery}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={search.placeholder}
              placeholderTextColor={colors.textTertiary}
              selectionColor={colors.blue600}
              autoFocus
              returnKeyType="search"
              accessibilityLabel={`Search ${meeting.name} Annual Meeting`}
            />
            {query.length > 0 && (
              <Pressable
                onPress={() => setQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                hitSlop={spacing.sm}
              >
                <Feather name="x-circle" size={16} color={colors.textTertiary} />
              </Pressable>
            )}
          </View>
          <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Cancel search"
            style={({ pressed }) => pressed && styles.pressed}
            hitSlop={spacing.sm}
          >
            <Text style={styles.cancel}>Cancel</Text>
          </Pressable>
        </View>
      </Reveal>

      <Reveal index={1} style={styles.section}>
        <Text style={styles.recentHeading}>Recent</Text>
        {search.recent.map((term) => (
          <Pressable
            key={term}
            onPress={() => setQuery(term)}
            style={({ pressed }) => [styles.recentRow, pressed && styles.recentPressed]}
            accessibilityRole="button"
            accessibilityLabel={`Search again for ${term}`}
          >
            <Feather name="clock" size={14} color={colors.textTertiary} />
            <Text style={styles.recentTerm}>{term}</Text>
            <Feather
              name="arrow-up-left"
              size={13}
              color={colors.textTertiary}
              style={styles.recentReuse}
            />
          </Pressable>
        ))}
      </Reveal>

      <Reveal index={2} style={styles.section}>
        <SectionHeading title="Browse" />
        <View style={[surfaceStyles.elevated, styles.group]}>
          {search.categories.map((category, index) => (
            <Pressable
              key={category.id}
              onPress={() => {
                router.back();
                router.push(category.href);
              }}
              style={({ pressed }) => [styles.categoryRow, pressed && styles.categoryPressed]}
              accessibilityRole="button"
              accessibilityLabel={`${category.title}, ${category.detail}`}
            >
              {index > 0 && <View style={styles.categoryDivider} />}
              <View style={styles.categoryIcon}>
                <Feather name={category.icon} size={17} color={colors.ink700} />
              </View>
              <Text style={styles.categoryTitle}>{category.title}</Text>
              <Text style={styles.categoryDetail}>{category.detail}</Text>
              <Feather name="chevron-right" size={15} color={colors.textTertiary} />
            </Pressable>
          ))}
        </View>
      </Reveal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
    paddingHorizontal: screenPadding,
  },
  modalTitle: {
    ...typography.label,
    color: colors.textTertiary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  field: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 46,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    ...shadows.control,
  },
  fieldFocused: {
    borderWidth: 1,
    borderColor: colors.blue600,
  },
  input: {
    ...typography.body,
    flex: 1,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  cancel: {
    ...typography.body,
    fontWeight: '500',
    color: colors.ink700,
  },
  section: {
    marginTop: spacing['2xl'],
  },
  recentHeading: {
    ...typography.label,
    color: colors.textTertiary,
    marginBottom: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 44,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.sm,
  },
  recentPressed: {
    backgroundColor: colors.mist,
  },
  recentTerm: {
    ...typography.body,
    color: colors.textPrimary,
    flex: 1,
  },
  recentReuse: {
    opacity: 0.6,
  },
  group: {
    overflow: 'hidden',
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    minHeight: 56,
  },
  categoryDivider: {
    position: 'absolute',
    top: 0,
    left: spacing.lg + 22 + spacing.md,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.hairline,
  },
  categoryIcon: {
    width: 22,
    alignItems: 'center',
  },
  categoryTitle: {
    ...typography.body,
    fontWeight: '500',
    color: colors.textPrimary,
    flex: 1,
  },
  categoryDetail: {
    ...typography.footnote,
    color: colors.textTertiary,
  },
  categoryPressed: {
    backgroundColor: colors.mist,
  },
  pressed: {
    opacity: 0.5,
  },
});
