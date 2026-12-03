import { Redirect } from "expo-router";
import { Tabs } from "expo-router/js-tabs";

import { TabBar } from "@/components/navigation/TabBar";
import { SavedSessionsProvider } from "@/components/program/SavedSessions";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTheme } from "@/preferences/PreferencesProvider";
import { useSession } from "@/session/SessionProvider";

/**
 * Primary navigation: Home, My Schedule, Sessions, More. The two portal
 * destinations attendees use most live here rather than as Home cards. The
 * bar itself is the custom docked `TabBar`; this layout only declares the
 * destinations. Scenes hand over with a soft cross-fade rather
 * than an instant swap; Reduce Motion gets the plain cut back.
 *
 * Scenes are mounted eagerly and never detached: with lazy mounting +
 * detachment, an interrupted tab animation could strand a scene at opacity
 * zero — an intermittent fully blank screen. Four always-mounted tabs cost
 * little and make the transition bulletproof.
 */
export default function TabLayout() {
  const reduceMotion = useReducedMotion() ?? false;
  const { c } = useTheme();
  const { signedIn } = useSession();

  // Attendees sign in first; the branded splash plays over this redirect.
  if (!signedIn) return <Redirect href="/sign-in" />;

  return (
    // My Schedule and Sessions share which sessions are saved.
    <SavedSessionsProvider>
      <Tabs
        tabBar={(props) => <TabBar {...props} />}
        detachInactiveScreens={false}
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: c.bg },
          animation: reduceMotion ? "none" : "fade",
          lazy: false,
          freezeOnBlur: false,
        }}
      >
        <Tabs.Screen name="index" options={{ title: "Home" }} />
        <Tabs.Screen name="schedule" options={{ title: "My Schedule" }} />
        <Tabs.Screen name="explore" options={{ title: "Sessions" }} />
        <Tabs.Screen name="more" options={{ title: "More" }} />
      </Tabs>
    </SavedSessionsProvider>
  );
}
