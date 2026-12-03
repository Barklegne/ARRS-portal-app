import { Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/portal/BrandLogo';
import { useDesignSwitcher } from '@/components/portal/DesignSwitcher';
import { ThemeToggle } from '@/components/portal/ThemeToggle';
import { useTheme, useThemedStyles } from '@/preferences/PreferencesProvider';
import { screenPadding, spacing } from '@/theme';
import { text } from '@/theme/fonts';
import type { Palette } from '@/theme/palettes';
import type { Attendee } from '@/types/portal';
import { initialsFor } from '@/utils/initials';

/** Height of the bar's content row, below the status bar. */
export const TOP_BAR_ROW_HEIGHT = 52;

/** Total header height for a given top inset — screens pad content by this. */
export function topBarHeight(topInset: number) {
  return topInset + TOP_BAR_ROW_HEIGHT;
}

interface HomeTopBarProps {
  portalName: string;
  attendee: Attendee;
  scrollY: SharedValue<number>;
  /** Scroll range over which the frosted material fades in. */
  materialRange?: [number, number];
  onSearchPress: () => void;
  onProfilePress: () => void;
}

/**
 * The Home masthead shared by all three designs: the ARRS mark on the
 * left; theme, search and the attendee avatar on the right.
 *
 * It floats above the scroll. At rest it is transparent so each design's
 * hero can run behind the status bar; as content passes underneath, a blur
 * material and the Case Catalog's thin blue light-line fade in.
 *
 * Long-pressing the mark opens the design switcher (prototype review aid).
 */
export function HomeTopBar({
  portalName,
  attendee,
  scrollY,
  materialRange = [8, 56],
  onSearchPress,
  onProfilePress,
}: HomeTopBarProps) {
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const designSwitcher = useDesignSwitcher();

  const materialStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, materialRange, [0, 1], 'clamp'),
  }));

  return (
    <View style={[styles.bar, { paddingTop: insets.top }]}>
      <Animated.View style={[StyleSheet.absoluteFill, materialStyle]} pointerEvents="none">
        {Platform.OS === 'ios' && (
          <BlurView intensity={50} tint={c.blurTint} style={StyleSheet.absoluteFill} />
        )}
        <View style={styles.wash} />
        <LinearGradient
          colors={[`${c.heading}00`, c.heading, `${c.heading}00`]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.lightLine}
        />
      </Animated.View>

      <View style={styles.row}>
        <Pressable
          onLongPress={designSwitcher.open}
          delayLongPress={350}
          style={styles.brand}
          accessibilityRole="header"
          accessibilityLabel={portalName}
          accessibilityHint="Long press to switch the home design"
        >
          <BrandLogo variant="mark" width={78} />
        </Pressable>

        <View style={styles.actions}>
          <ThemeToggle />
          <Pressable
            onPress={onSearchPress}
            hitSlop={4}
            style={({ pressed }) => [styles.iconButton, pressed && styles.iconButtonPressed]}
            accessibilityRole="button"
            accessibilityLabel="Search"
          >
            <Feather name="search" size={17} color={c.textSecondary} />
          </Pressable>
          <Pressable
            onPress={onProfilePress}
            hitSlop={4}
            style={styles.avatar}
            accessibilityRole="button"
            accessibilityLabel={`Profile, ${attendee.fullName}`}
          >
            {attendee.avatar ? (
              <Image source={attendee.avatar} style={styles.avatarImage} contentFit="cover" />
            ) : (
              <Text style={styles.avatarInitials}>{initialsFor(attendee.fullName)}</Text>
            )}
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const CONTROL = 40;

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    bar: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
    },
    wash: {
      ...StyleSheet.absoluteFill,
      backgroundColor: Platform.OS === 'ios' ? c.glass : c.bg,
    },
    lightLine: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: StyleSheet.hairlineWidth * 2,
      opacity: 0.55,
    },
    row: {
      height: TOP_BAR_ROW_HEIGHT,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: screenPadding,
      gap: spacing.md,
    },
    brand: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: 44,
    },
    actions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    iconButton: {
      width: CONTROL,
      height: CONTROL,
      borderRadius: CONTROL / 2,
      backgroundColor: c.chip,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderStrong,
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconButtonPressed: {
      backgroundColor: c.surfacePressed,
    },
    avatar: {
      width: CONTROL,
      height: CONTROL,
      borderRadius: CONTROL / 2,
      backgroundColor: c.accent,
      borderWidth: 2,
      borderColor: c.accentBorder,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    avatarImage: {
      width: '100%',
      height: '100%',
    },
    avatarInitials: {
      ...text.caption,
      color: c.textOnAccent,
    },
  });
