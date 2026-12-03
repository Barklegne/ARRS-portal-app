import { useEffect } from 'react';
import { Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Platform, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from 'expo-router/js-tabs';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useTheme, useThemedStyles } from '@/preferences/PreferencesProvider';
import { durations, radius, springs, tabBarMetrics } from '@/theme';
import { text } from '@/theme/fonts';
import type { Palette } from '@/theme/palettes';

type FeatherName = React.ComponentProps<typeof Feather>['name'];

const TAB_ICONS: Record<string, FeatherName> = {
  index: 'home',
  schedule: 'calendar',
  explore: 'play-circle',
  more: 'grid',
};

/** The pill that sits behind the active icon. */
const PILL_WIDTH = 58;
const PILL_HEIGHT = 32;
const PILL_TOP = 6;

/**
 * Bottom navigation, docked to the screen edge. The material runs through
 * the home-indicator area, so nothing ever scrolls visibly beneath the bar.
 *
 * The active destination is marked by a soft accent pill behind its icon;
 * the pill glides between tabs on a damped spring while icon and label
 * cross-fade to their active voice. Reduce Motion reseats it instantly.
 */
export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const reduceMotion = useReducedMotion() ?? false;

  const itemWidth = width / state.routes.length;
  const pillX = useSharedValue(state.index * itemWidth);

  useEffect(() => {
    const target = state.index * itemWidth;
    pillX.value = reduceMotion ? target : withSpring(target, springs.sheet);
  }, [itemWidth, pillX, reduceMotion, state.index]);

  const pillStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: pillX.value + (itemWidth - PILL_WIDTH) / 2 }],
  }));

  return (
    <View
      style={[styles.bar, { height: tabBarMetrics.height + insets.bottom }]}
      accessibilityRole="tablist"
    >
      {Platform.OS === 'ios' && (
        <BlurView intensity={60} tint={c.blurTint} style={StyleSheet.absoluteFill} />
      )}
      <View style={styles.wash} />
      {/* The Case Catalog light line, mirrored from the top bar. */}
      <LinearGradient
        colors={[`${c.heading}00`, c.heading, `${c.heading}00`]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.lightLine}
      />

      <Animated.View style={[styles.pill, pillStyle]} pointerEvents="none" />

      <View style={styles.items}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = options.title ?? route.name;
          const focused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              Haptics.selectionAsync().catch(() => {});
              navigation.navigate(route.name);
            }
          };

          return (
            <TabItem
              key={route.key}
              label={label}
              icon={TAB_ICONS[route.name] ?? 'circle'}
              focused={focused}
              reduceMotion={reduceMotion}
              onPress={onPress}
              onLongPress={() => navigation.emit({ type: 'tabLongPress', target: route.key })}
            />
          );
        })}
      </View>
    </View>
  );
}

function TabItem({
  label,
  icon,
  focused,
  reduceMotion,
  onPress,
  onLongPress,
}: {
  label: string;
  icon: FeatherName;
  focused: boolean;
  reduceMotion: boolean;
  onPress: () => void;
  onLongPress: () => void;
}) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const progress = useSharedValue(focused ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(focused ? 1 : 0, {
      duration: reduceMotion ? 0 : durations.base,
    });
  }, [focused, progress, reduceMotion]);

  const mutedStyle = useAnimatedStyle(() => ({ opacity: 1 - progress.value }));
  const activeStyle = useAnimatedStyle(() => ({ opacity: progress.value }));

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.item}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={label}
    >
      <View style={styles.icon}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.center, mutedStyle]}>
          <Feather name={icon} size={21} color={c.textTertiary} />
        </Animated.View>
        <Animated.View style={[StyleSheet.absoluteFill, styles.center, activeStyle]}>
          <Feather name={icon} size={21} color={c.accentText} />
        </Animated.View>
      </View>
      {/* Both label voices stay mounted and cross-fade, so nothing reflows. */}
      <View>
        <Animated.Text style={[styles.label, styles.labelActive, activeStyle]} numberOfLines={1}>
          {label}
        </Animated.Text>
        <Animated.Text style={[styles.label, styles.labelMuted, mutedStyle]} numberOfLines={1}>
          {label}
        </Animated.Text>
      </View>
    </Pressable>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    bar: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
    },
    wash: {
      ...StyleSheet.absoluteFill,
      backgroundColor: Platform.OS === 'ios' ? c.glass : c.bgElevated,
    },
    lightLine: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: StyleSheet.hairlineWidth * 2,
      opacity: 0.5,
    },
    pill: {
      position: 'absolute',
      top: PILL_TOP,
      left: 0,
      width: PILL_WIDTH,
      height: PILL_HEIGHT,
      borderRadius: radius.pill,
      backgroundColor: c.accentSoft,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.accentBorder,
    },
    items: {
      flexDirection: 'row',
      height: tabBarMetrics.height,
    },
    item: {
      flex: 1,
      alignItems: 'center',
      paddingTop: PILL_TOP,
    },
    icon: {
      width: PILL_WIDTH,
      height: PILL_HEIGHT,
    },
    center: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    label: {
      ...text.tab,
      marginTop: 2,
    },
    labelActive: {
      color: c.text,
      fontFamily: text.footnoteStrong.fontFamily,
    },
    labelMuted: {
      ...StyleSheet.absoluteFill,
      textAlign: 'center',
      color: c.textTertiary,
    },
  });
