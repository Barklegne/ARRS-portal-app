import { Tabs } from 'expo-router/js-tabs';
import { StyleSheet } from 'react-native';

import { FloatingTabBar } from '@/components/navigation/FloatingTabBar';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors } from '@/theme';

/**
 * Primary navigation. The bar itself is `FloatingTabBar` — a fully custom
 * floating capsule — so this layout only declares the destinations. Scenes
 * hand over with the navigator's soft shift-fade rather than an instant
 * swap; Reduce Motion gets the plain cut back.
 */
export default function TabLayout() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: styles.scene,
        animation: reduceMotion ? 'none' : 'shift',
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="schedule" options={{ title: 'Schedule' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
      <Tabs.Screen name="more" options={{ title: 'More' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  scene: {
    backgroundColor: colors.paper,
  },
});
