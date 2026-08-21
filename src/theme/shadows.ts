import { Platform, type ViewStyle } from 'react-native';

/**
 * Depth comes primarily from tonal layering; shadows stay close to invisible.
 * Only the hero and floating chrome (tab bar, sheets) cast anything readable.
 */
const ios = (opacity: number, radius: number, y: number): ViewStyle => ({
  shadowColor: '#0A1B2C',
  shadowOpacity: opacity,
  shadowRadius: radius,
  shadowOffset: { width: 0, height: y },
});

export const shadows = {
  /** Small controls: header search, avatar. The faintest possible seat. */
  control: Platform.select<ViewStyle>({
    ios: ios(0.05, 6, 2),
    android: { elevation: 1 },
    default: {},
  }),
  /** Elevated white utility surfaces — tight and physical, not diffuse. */
  card: Platform.select<ViewStyle>({
    ios: ios(0.05, 10, 4),
    android: { elevation: 2 },
    default: {},
  }),
  /**
   * Imagery-led raised surfaces (store product cards): a step deeper than
   * `card` so photographic tiles feel lifted off the canvas, still well
   * short of the hero's presence.
   */
  raised: Platform.select<ViewStyle>({
    ios: ios(0.09, 14, 6),
    android: { elevation: 3 },
    default: {},
  }),
  /** Immersive surfaces (hero, store) — imagery carries most of the depth. */
  hero: Platform.select<ViewStyle>({
    ios: ios(0.14, 22, 10),
    android: { elevation: 6 },
    default: {},
  }),
  /** Floating chrome: broad, soft, unmistakably above the page. */
  floating: Platform.select<ViewStyle>({
    ios: ios(0.16, 26, 10),
    android: { elevation: 12 },
    default: {},
  }),
  /** Bottom sheets. */
  sheet: Platform.select<ViewStyle>({
    ios: ios(0.16, 28, -6),
    android: { elevation: 16 },
    default: {},
  }),
} as const;
