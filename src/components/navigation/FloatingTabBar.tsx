import { useEffect } from 'react';
import { Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from 'expo-router/js-tabs';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors, durations, easings, radius, shadows, spacing, tabBarMetrics, typography } from '@/theme';

type FeatherName = React.ComponentProps<typeof Feather>['name'];

const TAB_ICONS: Record<string, FeatherName> = {
  index: 'home',
  schedule: 'calendar',
  explore: 'compass',
  more: 'more-horizontal',
};

const INDICATOR_SIZE = 4;

/**
 * The floating capsule tab bar, rendered as a fully custom bar so its
 * geometry is exact: the capsule floats `tabBarMetrics.inset` above the
 * home indicator (or the screen edge where there is none), nothing is
 * clipped, and no library safe-area padding fights the fixed height.
 *
 * Material: native blur under a translucent wash on iOS; Android gets a
 * near-opaque wash instead, where blur is inconsistent. The active tab is
 * ink with a small gold presence dot that glides between tabs.
 */
export function FloatingTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const reduceMotion = useReducedMotion() ?? false;

  const itemWidth = (width - tabBarMetrics.horizontalMargin * 2) / state.routes.length;
  const indicatorX = useSharedValue(state.index * itemWidth);

  useEffect(() => {
    const target = state.index * itemWidth;
    indicatorX.value = reduceMotion
      ? target
      : withTiming(target, { duration: durations.gentle, easing: easings.enter });
  }, [indicatorX, itemWidth, reduceMotion, state.index]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
  }));

  return (
    <View
      style={[styles.bar, { bottom: Math.max(insets.bottom, tabBarMetrics.inset) }]}
      accessibilityRole="tablist"
    >
      <View style={styles.material}>
        {Platform.OS === 'ios' && (
          <BlurView intensity={70} tint="extraLight" style={StyleSheet.absoluteFill} />
        )}
        <View style={styles.materialWash} />
      </View>

      {/* The gold presence dot, gliding beneath the active tab's icon. */}
      <Animated.View
        style={[styles.indicatorLane, { width: itemWidth }, indicatorStyle]}
        pointerEvents="none"
      >
        <View style={styles.indicator} />
      </Animated.View>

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

        const onLongPress = () => {
          navigation.emit({ type: 'tabLongPress', target: route.key });
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.item}
            accessibilityRole="button"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
          >
            <Feather
              name={TAB_ICONS[route.name] ?? 'circle'}
              size={21}
              color={focused ? colors.ink900 : colors.textTertiary}
            />
            <Text style={[styles.label, focused && styles.labelActive]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: tabBarMetrics.horizontalMargin,
    right: tabBarMetrics.horizontalMargin,
    height: tabBarMetrics.height,
    borderRadius: tabBarMetrics.height / 2,
    flexDirection: 'row',
    alignItems: 'stretch',
    // Shadow lives out here; the clipped material below carries the radius.
    ...shadows.floating,
  },
  material: {
    ...StyleSheet.absoluteFill,
    borderRadius: tabBarMetrics.height / 2,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
  },
  materialWash: {
    ...StyleSheet.absoluteFill,
    backgroundColor:
      Platform.OS === 'ios' ? 'rgba(255, 255, 255, 0.72)' : 'rgba(255, 255, 255, 0.97)',
  },
  indicatorLane: {
    position: 'absolute',
    top: 0,
    bottom: 6,
    left: 0,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  indicator: {
    width: INDICATOR_SIZE,
    height: INDICATOR_SIZE,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingTop: 2,
  },
  label: {
    ...typography.tabLabel,
    color: colors.textTertiary,
  },
  labelActive: {
    color: colors.ink900,
    fontWeight: '600',
  },
});
