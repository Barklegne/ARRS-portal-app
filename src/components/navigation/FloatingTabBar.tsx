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
import {
  colors,
  durations,
  radius,
  shadows,
  springs,
  tabBarMetrics,
  typography,
} from '@/theme';

type FeatherName = React.ComponentProps<typeof Feather>['name'];

const TAB_ICONS: Record<string, FeatherName> = {
  index: 'home',
  schedule: 'calendar',
  explore: 'compass',
  store: 'shopping-bag',
};

/** Diameter of the navy platform seating the active icon. */
const PLATFORM_SIZE = 46;
/** How far the active icon (and its platform) rises out of the dock. */
const ICON_RISE = 7;
/** Resting center of the icon slot, measured from the dock's top edge. */
const ICON_CENTER = 20;
/** The gold indicator line under the active label. */
const LINE_WIDTH = 22;
const LINE_HEIGHT = 3;

/**
 * The floating navigation dock: a compact frosted capsule suspended above
 * the safe area. The active destination sits on an elevated navy platform —
 * its icon in ARRS gold, a short gold line under its label — and when the
 * attendee moves, the platform glides to the new destination on a damped
 * spring while each item cross-fades between its quiet and active voices.
 * Reduce Motion swaps the glide for an instant reseat with a short fade.
 */
export function FloatingTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const reduceMotion = useReducedMotion() ?? false;

  const itemWidth = (width - tabBarMetrics.horizontalMargin * 2) / state.routes.length;
  const platformX = useSharedValue(state.index * itemWidth);

  useEffect(() => {
    const target = state.index * itemWidth;
    platformX.value = reduceMotion ? target : withSpring(target, springs.sheet);
  }, [itemWidth, platformX, reduceMotion, state.index]);

  const platformStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: platformX.value }],
  }));

  return (
    <View
      style={[styles.bar, { bottom: Math.max(insets.bottom, tabBarMetrics.inset) }]}
      accessibilityRole="tablist"
    >
      <View style={styles.material}>
        {Platform.OS === 'ios' && (
          <BlurView intensity={60} tint="extraLight" style={StyleSheet.absoluteFill} />
        )}
        <View style={styles.materialWash} />
      </View>

      {/* The navy platform, gliding beneath the active icon. It rides in a
          full-height lane so it can rise above the dock's top edge. */}
      <Animated.View
        style={[styles.platformLane, { width: itemWidth }, platformStyle]}
        pointerEvents="none"
      >
        <View style={styles.platform}>
          <LinearGradient
            colors={[colors.ink800, colors.ink950]}
            start={{ x: 0.2, y: 0 }}
            end={{ x: 0.8, y: 1 }}
            style={styles.platformFill}
          />
        </View>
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
          <TabItem
            key={route.key}
            label={label}
            icon={TAB_ICONS[route.name] ?? 'circle'}
            focused={focused}
            reduceMotion={reduceMotion}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
            onPress={onPress}
            onLongPress={onLongPress}
          />
        );
      })}
    </View>
  );
}

/**
 * One destination. Everything the active state changes — icon colour, the
 * small settle-in scale, the icon's rise onto the platform, label voice,
 * and the gold line — is driven by a single 0→1 progress value, so the
 * whole transition stays on one clock with the gliding platform.
 */
function TabItem({
  label,
  icon,
  focused,
  reduceMotion,
  accessibilityLabel,
  onPress,
  onLongPress,
}: {
  label: string;
  icon: FeatherName;
  focused: boolean;
  reduceMotion: boolean;
  accessibilityLabel: string;
  onPress: () => void;
  onLongPress: () => void;
}) {
  const progress = useSharedValue(focused ? 1 : 0);

  useEffect(() => {
    const target = focused ? 1 : 0;
    progress.value = reduceMotion
      ? withTiming(target, { duration: durations.fast })
      : withSpring(target, springs.sheet);
  }, [focused, progress, reduceMotion]);

  const iconSlotStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -ICON_RISE * progress.value }],
  }));
  const mutedIconStyle = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
  }));
  const goldIconStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scale: 0.96 + 0.04 * progress.value }],
  }));
  const mutedLabelStyle = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
  }));
  const activeLabelStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
  }));
  const lineStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scaleX: 0.6 + 0.4 * progress.value }],
  }));

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.item}
      accessibilityRole="button"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={accessibilityLabel}
    >
      <Animated.View style={[styles.iconSlot, iconSlotStyle]}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.iconCenter, mutedIconStyle]}>
          <Feather name={icon} size={21} color={colors.textTertiary} />
        </Animated.View>
        <Animated.View style={[StyleSheet.absoluteFill, styles.iconCenter, goldIconStyle]}>
          <Feather name={icon} size={21} color={colors.gold400} />
        </Animated.View>
      </Animated.View>

      {/* Both label voices stay mounted and cross-fade. The wider semibold
          voice defines the layout so neither ever truncates or pops. */}
      <View style={styles.labelStack}>
        <Animated.Text
          style={[styles.label, styles.labelActive, activeLabelStyle]}
          numberOfLines={1}
        >
          {label}
        </Animated.Text>
        <Animated.Text
          style={[styles.label, styles.labelMuted, mutedLabelStyle]}
          numberOfLines={1}
        >
          {label}
        </Animated.Text>
      </View>

      <Animated.View style={[styles.line, lineStyle]} />
    </Pressable>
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
    // The bar itself never clips, so the platform can rise past its edge.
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
    // A whisper of cool tint so the frosted capsule never reads as a plain
    // white rectangle over busy content.
    backgroundColor:
      Platform.OS === 'ios' ? 'rgba(247, 250, 253, 0.74)' : 'rgba(249, 251, 254, 0.97)',
  },
  platformLane: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
  },
  platform: {
    position: 'absolute',
    top: ICON_CENTER - ICON_RISE - PLATFORM_SIZE / 2,
    width: PLATFORM_SIZE,
    height: PLATFORM_SIZE,
    borderRadius: radius.pill,
    // Soft, close elevation — seated, not hovering.
    shadowColor: colors.ink900,
    shadowOpacity: 0.24,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  platformFill: {
    ...StyleSheet.absoluteFill,
    borderRadius: radius.pill,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    paddingTop: ICON_CENTER - 14,
  },
  iconSlot: {
    width: 28,
    height: 28,
  },
  iconCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelStack: {
    marginTop: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.tabLabel,
  },
  labelActive: {
    color: colors.ink900,
    fontWeight: '600',
  },
  labelMuted: {
    ...StyleSheet.absoluteFill,
    textAlign: 'center',
    color: colors.textTertiary,
  },
  line: {
    width: LINE_WIDTH,
    height: LINE_HEIGHT,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
    marginTop: 3,
  },
});
