import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { colors, radius, shadows, spacing, typography } from '@/theme';

interface ExploreSearchFieldProps {
  placeholder: string;
  onPress: () => void;
}

/**
 * The large discovery search surface. Not a live TextInput — pressing it
 * hands over to the shared Search experience, so search behaves identically
 * everywhere while Explore gets the prominent entry point discovery needs.
 */
export function ExploreSearchField({ placeholder, onPress }: ExploreSearchFieldProps) {
  return (
    <PressableScale
      onPress={onPress}
      scaleTo={0.99}
      style={styles.field}
      accessibilityRole="search"
      accessibilityLabel="Search the meeting"
      accessibilityHint="Opens search"
    >
      <Feather name="search" size={17} color={colors.textTertiary} />
      <Text style={styles.placeholder} numberOfLines={1}>
        {placeholder}
      </Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 50,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    ...shadows.control,
  },
  placeholder: {
    ...typography.body,
    color: colors.textTertiary,
    flex: 1,
  },
});
