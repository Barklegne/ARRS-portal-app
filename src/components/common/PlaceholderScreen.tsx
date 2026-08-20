import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, contentBottomPadding, radius, screenPadding, spacing, typography } from '@/theme';

type FeatherName = React.ComponentProps<typeof Feather>['name'];

interface PlaceholderScreenProps {
  title: string;
  description: string;
  icon: FeatherName;
}

/**
 * Shared shell for the tabs that are not part of this phase. It holds the
 * Quiet Ink language — paper canvas, mist containment, monochrome glyph —
 * so navigating to an unbuilt tab never breaks the design system.
 */
export function PlaceholderScreen({ title, description, icon }: PlaceholderScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top, paddingBottom: contentBottomPadding(insets.bottom) },
      ]}
    >
      <View style={styles.badge}>
        <Feather name={icon} size={24} color={colors.ink700} />
      </View>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: screenPadding,
    backgroundColor: colors.paper,
  },
  badge: {
    width: 60,
    height: 60,
    borderRadius: radius.md,
    backgroundColor: colors.mist,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.title1,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
    maxWidth: 300,
  },
});
