import { useState } from 'react';
import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View, type LayoutRectangle } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { DestinationCard } from '@/components/portal/DestinationCard';
import { ImagingFeatureCard } from '@/components/portal/ImagingFeatureCard';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useThemedStyles } from '@/preferences/PreferencesProvider';
import { durations, easings, spacing } from '@/theme';
import { text } from '@/theme/fonts';
import type { Palette } from '@/theme/palettes';
import type {
  DestinationGroup,
  DestinationGroupInfo,
  PortalDestination,
} from '@/types/portal';

interface GroupedDestinationsProps {
  groups: DestinationGroupInfo[];
  destinations: PortalDestination[];
  onSelect: (destination: PortalDestination) => void;
}

/**
 * The portal destinations, organised the way an attendee thinks about them
 * — Program, In Person, Community — behind Case Catalog-style underline
 * tabs, each showing its destinations as lit-edge row cards (a featured
 * destination leads its tab as an imaging card). The underline
 * glides between tabs; the cards cross-fade.
 */
export function GroupedDestinations({ groups, destinations, onSelect }: GroupedDestinationsProps) {
  const styles = useThemedStyles(makeStyles);
  const reduceMotion = useReducedMotion() ?? false;
  const [active, setActive] = useState<DestinationGroup>(groups[0].id);
  const [tabLayouts, setTabLayouts] = useState<Partial<Record<DestinationGroup, LayoutRectangle>>>({});

  const indicatorX = useSharedValue(0);
  const indicatorWidth = useSharedValue(0);

  const moveIndicator = (layout: LayoutRectangle | undefined, animate: boolean) => {
    if (!layout) return;
    const config = { duration: durations.gentle, easing: easings.enter };
    indicatorX.value = animate && !reduceMotion ? withTiming(layout.x, config) : layout.x;
    indicatorWidth.value =
      animate && !reduceMotion ? withTiming(layout.width, config) : layout.width;
  };

  const indicatorStyle = useAnimatedStyle(() => ({
    width: indicatorWidth.value,
    transform: [{ translateX: indicatorX.value }],
  }));

  const select = (group: DestinationGroup) => {
    if (group === active) return;
    Haptics.selectionAsync().catch(() => {});
    setActive(group);
    moveIndicator(tabLayouts[group], true);
  };

  // Featured destinations lead their tab as imaging cards.
  const visible = destinations
    .filter((destination) => destination.group === active)
    .sort((a, b) => Number(Boolean(b.feature)) - Number(Boolean(a.feature)));

  return (
    <View>
      <View style={styles.tabs} accessibilityRole="tablist">
        {groups.map((group) => {
          const selected = group.id === active;
          const count = destinations.filter((d) => d.group === group.id).length;
          return (
            <Pressable
              key={group.id}
              onPress={() => select(group.id)}
              onLayout={(event) => {
                const layout = event.nativeEvent.layout;
                setTabLayouts((current) => ({ ...current, [group.id]: layout }));
                if (selected) moveIndicator(layout, false);
              }}
              style={styles.tab}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              accessibilityLabel={`${group.label}, ${count} items`}
            >
              <Text style={[styles.tabLabel, selected && styles.tabLabelSelected]}>
                {group.label}
              </Text>
              <View style={[styles.count, selected && styles.countSelected]}>
                <Text style={[styles.countText, selected && styles.countTextSelected]}>{count}</Text>
              </View>
            </Pressable>
          );
        })}
        <Animated.View style={[styles.indicator, indicatorStyle]} />
      </View>

      <Animated.View key={active} entering={FadeIn.duration(220)} style={styles.list}>
        {visible.map((destination) =>
          destination.feature ? (
            <ImagingFeatureCard
              key={destination.id}
              destination={{ ...destination, feature: destination.feature }}
              onPress={onSelect}
            />
          ) : (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onPress={onSelect}
              layout="row"
            />
          ),
        )}
      </Animated.View>
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    tabs: {
      flexDirection: 'row',
      gap: spacing.xl,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: c.border,
    },
    tab: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs + 2,
      minHeight: 44,
    },
    tabLabel: {
      ...text.callout,
      fontFamily: text.footnoteStrong.fontFamily,
      color: c.textTertiary,
    },
    tabLabelSelected: {
      color: c.accentText,
    },
    count: {
      minWidth: 20,
      height: 20,
      paddingHorizontal: 5,
      borderRadius: 10,
      backgroundColor: c.chip,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    countSelected: {
      backgroundColor: c.accentSoft,
      borderColor: c.accentBorder,
    },
    countText: {
      ...text.annotation,
      fontSize: 10.5,
      color: c.textTertiary,
    },
    countTextSelected: {
      color: c.accentText,
    },
    indicator: {
      position: 'absolute',
      left: 0,
      bottom: -StyleSheet.hairlineWidth,
      height: 2,
      borderRadius: 1,
      backgroundColor: c.accentText,
    },
    list: {
      marginTop: spacing.lg,
      gap: spacing.md,
    },
  });
