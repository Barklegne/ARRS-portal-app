import { Tabs } from 'expo-router/js-tabs';
import { StyleSheet } from 'react-native';

import { FloatingTabBar } from '@/components/navigation/FloatingTabBar';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors } from '@/theme';

/**
 * Primary navigation. The bar itself is `FloatingTabBar` — a fully custom
 * floating capsule — so this layout only declares the destinations. Scenes
 * hand over with a soft cross-fade rather than an instant swap; Reduce
 * Motion gets the plain cut back.
 *
 * Scenes are mounted eagerly and never detached: with lazy mounting +
 * detachment, an interrupted tab animation could strand a scene at opacity
 * zero — an intermittent fully blank screen. Four always-mounted tabs cost
 * little and make the transition bulletproof.
 */
export default function TabLayout() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      detachInactiveScreens={false}
      screenOptions={{
        headerShown: false,
        sceneStyle: styles.scene,
        animation: reduceMotion ? 'none' : 'fade',
        lazy: false,
        freezeOnBlur: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="schedule" options={{ title: 'Schedule' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
      <Tabs.Screen name="store" options={{ title: 'Store' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  scene: {
    backgroundColor: colors.paper,
  },
});
