import { useCallback, useState } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RevealProvider } from '@/components/common/Reveal';
import { DevMenuProvider } from '@/components/dev/DevMenu';
import { BrandedSplash } from '@/components/splash/BrandedSplash';
import { homeContent } from '@/data/mockMeetingData';
import { colors } from '@/theme';

/**
 * The native launch screen only covers app initialisation. It is hidden as
 * soon as the first frame is ready, handing straight over to the branded
 * splash below so there is no flash of unstyled content between the two.
 */
SplashScreen.preventAutoHideAsync().catch(() => {
  // Already hidden — nothing to do.
});

export default function RootLayout() {
  const [splashComplete, setSplashComplete] = useState(false);
  // Flips true the moment the splash begins its exit, so Home's entry cascade
  // runs underneath the dissolve — the Splash → Home handoff.
  const [homeRevealed, setHomeRevealed] = useState(false);
  // Bumped to force a fresh BrandedSplash mount when replaying from the dev menu.
  const [splashRun, setSplashRun] = useState(0);

  const handleLayout = useCallback(() => {
    SplashScreen.hideAsync();
  }, []);

  // Stable identities: BrandedSplash keys its timeline effect on these.
  const handleSplashExitStart = useCallback(() => setHomeRevealed(true), []);
  const handleSplashFinish = useCallback(() => setSplashComplete(true), []);

  const replaySplash = useCallback(() => {
    setSplashRun((run) => run + 1);
    setHomeRevealed(false);
    setSplashComplete(false);
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <DevMenuProvider onReplaySplash={replaySplash}>
          <RevealProvider revealed={homeRevealed}>
            <View style={styles.root} onLayout={handleLayout}>
              <StatusBar style="dark" />

              <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(tabs)" />
                <Stack.Screen
                  name="search"
                  options={{ presentation: 'modal', headerShown: false }}
                />
                <Stack.Screen
                  name="profile"
                  options={{ presentation: 'modal', headerShown: false }}
                />
                <Stack.Screen
                  name="player"
                  options={{ presentation: 'modal', headerShown: false }}
                />
                <Stack.Screen
                  name="session"
                  options={{ presentation: 'modal', headerShown: false }}
                />
                <Stack.Screen
                  name="room-map"
                  options={{ presentation: 'modal', headerShown: false }}
                />
                <Stack.Screen
                  name="coming-soon"
                  options={{ presentation: 'modal', headerShown: false }}
                />
                <Stack.Screen
                  name="speaker"
                  options={{ presentation: 'modal', headerShown: false }}
                />
                <Stack.Screen
                  name="notifications"
                  options={{ presentation: 'modal', headerShown: false }}
                />
              </Stack>

              {!splashComplete && (
                <BrandedSplash
                  key={splashRun}
                  meeting={homeContent.meeting}
                  onExitStart={handleSplashExitStart}
                  onFinish={handleSplashFinish}
                />
              )}
            </View>
          </RevealProvider>
        </DevMenuProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.paper,
  },
});
