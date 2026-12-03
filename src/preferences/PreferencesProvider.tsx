import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { palettes, type ColorScheme, type Palette } from "@/theme/palettes";
import type { DonorsDesign, HomeDesign, SponsorsDesign } from "@/types/portal";
import type { ScheduleDesign } from "@/types/program";

/**
 * App-wide presentation preferences: the colour scheme and which design
 * direction each reviewed screen (Home, My Schedule, Sponsors, Donor Wall)
 * is showing. Both are tiny, change rarely, and are read by many
 * components — exactly the case React context is for, so no state library.
 *
 * They persist across launches (management will flip between designs over
 * several sessions). `ready` stays false until storage has been read, so the
 * root layout can hold the native splash and avoid a dark → light flash.
 */

const STORAGE_KEY = "meeting-portal-2027/preferences";

interface StoredPreferences {
  scheme: ColorScheme;
  homeDesign: HomeDesign;
  scheduleDesign: ScheduleDesign;
  sponsorsDesign: SponsorsDesign;
  donorsDesign: DonorsDesign;
}

const DEFAULTS: StoredPreferences = {
  scheme: "dark",
  homeDesign: "summit",
  scheduleDesign: "agenda",
  sponsorsDesign: "gallery",
  donorsDesign: "wall",
};

interface PreferencesValue extends StoredPreferences {
  ready: boolean;
  palette: Palette;
  setScheme: (scheme: ColorScheme) => void;
  toggleScheme: () => void;
  setHomeDesign: (design: HomeDesign) => void;
  setScheduleDesign: (design: ScheduleDesign) => void;
  setSponsorsDesign: (design: SponsorsDesign) => void;
  setDonorsDesign: (design: DonorsDesign) => void;
}

const PreferencesContext = createContext<PreferencesValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<StoredPreferences>(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw)
          setPrefs({
            ...DEFAULTS,
            ...(JSON.parse(raw) as Partial<StoredPreferences>),
          });
      })
      .catch(() => {
        // Unreadable storage just means defaults.
      })
      .finally(() => setReady(true));
  }, []);

  const update = useCallback((patch: Partial<StoredPreferences>) => {
    setPrefs((current) => {
      const next = { ...current, ...patch };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<PreferencesValue>(
    () => ({
      ...prefs,
      ready,
      palette: palettes[prefs.scheme],
      setScheme: (scheme) => update({ scheme }),
      toggleScheme: () =>
        update({ scheme: prefs.scheme === "dark" ? "light" : "dark" }),
      setHomeDesign: (homeDesign) => update({ homeDesign }),
      setScheduleDesign: (scheduleDesign) => update({ scheduleDesign }),
      setSponsorsDesign: (sponsorsDesign) => update({ sponsorsDesign }),
      setDonorsDesign: (donorsDesign) => update({ donorsDesign }),
    }),
    [prefs, ready, update],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

function usePreferences(): PreferencesValue {
  const value = useContext(PreferencesContext);
  if (!value)
    throw new Error("usePreferences must be used inside <PreferencesProvider>");
  return value;
}

/** The active palette plus scheme controls. */
export function useTheme() {
  const { palette, scheme, setScheme, toggleScheme } = usePreferences();
  return {
    c: palette,
    scheme,
    isDark: scheme === "dark",
    setScheme,
    toggleScheme,
  };
}

export function useHomeDesign() {
  const { homeDesign, setHomeDesign } = usePreferences();
  return { homeDesign, setHomeDesign };
}

export function useSponsorsDesign() {
  const { sponsorsDesign, setSponsorsDesign } = usePreferences();
  return { sponsorsDesign, setSponsorsDesign };
}

export function useDonorsDesign() {
  const { donorsDesign, setDonorsDesign } = usePreferences();
  return { donorsDesign, setDonorsDesign };
}

export function useScheduleDesign() {
  const { scheduleDesign, setScheduleDesign } = usePreferences();
  return { scheduleDesign, setScheduleDesign };
}

export function usePreferencesReady() {
  return usePreferences().ready;
}

/**
 * Palette-aware styles. Declare the factory at module scope so its identity
 * is stable; it re-runs only when the scheme changes.
 *
 *   const makeStyles = (c: Palette) =>
 *     StyleSheet.create({ card: { backgroundColor: c.surface } });
 *   const styles = useThemedStyles(makeStyles);
 */
export function useThemedStyles<T>(factory: (c: Palette) => T): T {
  const { palette } = usePreferences();
  return useMemo(() => factory(palette), [factory, palette]);
}
