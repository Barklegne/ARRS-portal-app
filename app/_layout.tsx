import { useCallback, useState } from 'react';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RevealProvider } from '@/components/common/Reveal';
import { DevMenuProvider } from '@/components/dev/DevMenu';
import { DesignSwitcherProvider } from '@/components/portal/DesignSwitcher';
import { BrandedSplash } from '@/components/splash/BrandedSplash';
import { homeContent } from '@/data/portal2027';
import {
  PreferencesProvider,
  usePreferencesReady,
  useTheme,
} from '@/preferences/PreferencesProvider';
import { SessionProvider } from '@/session/SessionProvider';
import { fontAssets } from '@/theme/fonts';

/**
 * The native launch screen stays up until fonts and saved preferences are
 * loaded — otherwise the first frame could flash the wrong scheme or a
 * fallback typeface. It then hands straight over to the branded splash.
 */
SplashScreen.preventAutoHideAsync().catch(() => {
  // Already hidden — nothing to do.
});

const MODAL_ROUTES = [
  'search',
  'profile',
  'player',
  'session',
  'room-map',
  'coming-soon',
  'speaker',
  'notifications',
  'assistant',
  'lunch-symposia',
  'sponsors',
  'donor-wall',
  'connection-quad',
] as const;

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <PreferencesProvider>
          <SessionProvider>
            <AppShell />
          </SessionProvider>
        </PreferencesProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function AppShell() {
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const preferencesReady = usePreferencesReady();
  const { c, isDark } = useTheme();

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

  // A font failure falls back to the system face rather than blocking launch.
  if (!(fontsLoaded || fontError) || !preferencesReady) return null;

  return (
    <DevMenuProvider onReplaySplash={replaySplash}>
      <RevealProvider revealed={homeRevealed}>
        <View style={[styles.root, { backgroundColor: c.bg }]} onLayout={handleLayout}>
          <StatusBar style={isDark ? 'light' : 'dark'} />

          <DesignSwitcherProvider>
            <Stack
              screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}
            >
              <Stack.Screen name="(tabs)" />
              {/* Sign In → Home is a one-way handoff: no back gesture, just a cross-fade. */}
              <Stack.Screen
                name="sign-in"
                options={{ animation: 'fade', gestureEnabled: false }}
              />
              {MODAL_ROUTES.map((name) => (
                <Stack.Screen key={name} name={name} options={{ presentation: 'modal' }} />
              ))}
            </Stack>
          </DesignSwitcherProvider>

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
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
