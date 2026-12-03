import {
  InstrumentSans_400Regular,
  InstrumentSans_500Medium,
  InstrumentSans_600SemiBold,
} from '@expo-google-fonts/instrument-sans';
import {
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { Platform, type TextStyle } from 'react-native';

/**
 * The Case Catalog type pairing: Plus Jakarta Sans for headings, Instrument
 * Sans for everything read. Each weight is its own family, so styles below
 * never set `fontWeight` (doing so makes Android fall back to the system
 * face).
 */
export const fontAssets = {
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
  InstrumentSans_400Regular,
  InstrumentSans_500Medium,
  InstrumentSans_600SemiBold,
};

export const fonts = {
  display: 'PlusJakartaSans_800ExtraBold',
  heading: 'PlusJakartaSans_700Bold',
  headingMedium: 'PlusJakartaSans_600SemiBold',
  body: 'InstrumentSans_400Regular',
  bodyMedium: 'InstrumentSans_500Medium',
  bodySemibold: 'InstrumentSans_600SemiBold',
  /** System monospace, for viewer-style annotations and indices. */
  mono: Platform.select({ ios: 'Menlo', default: 'monospace' }),
} as const;

/**
 * The type ramp. Sizes step deliberately; colour is applied by the caller
 * from the palette so one ramp serves both schemes.
 */
export const text = {
  /** Hero statements: "Welcome back, Barkelegne". */
  display: { fontFamily: fonts.display, fontSize: 34, lineHeight: 38, letterSpacing: -1 },
  /** Screen titles and hero sub-statements. */
  title1: { fontFamily: fonts.display, fontSize: 26, lineHeight: 31, letterSpacing: -0.6 },
  /** Section headings. */
  title2: { fontFamily: fonts.heading, fontSize: 20, lineHeight: 25, letterSpacing: -0.3 },
  /** Card titles. */
  title3: { fontFamily: fonts.heading, fontSize: 17, lineHeight: 22, letterSpacing: -0.2 },
  /** Tile and row titles. */
  headline: { fontFamily: fonts.headingMedium, fontSize: 15, lineHeight: 20, letterSpacing: -0.1 },
  body: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21 },
  bodyStrong: { fontFamily: fonts.bodySemibold, fontSize: 15, lineHeight: 21 },
  callout: { fontFamily: fonts.body, fontSize: 14, lineHeight: 19 },
  footnote: { fontFamily: fonts.body, fontSize: 13, lineHeight: 18 },
  footnoteStrong: { fontFamily: fonts.bodyMedium, fontSize: 13, lineHeight: 18 },
  caption: { fontFamily: fonts.bodyMedium, fontSize: 12, lineHeight: 16 },
  /** Imaging-viewer annotations and indices ("W 2000 L 500", "01"). */
  annotation: { fontFamily: fonts.mono, fontSize: 9.5, lineHeight: 12, letterSpacing: 0.6 },
  /** Uppercase tracked eyebrows — used sparingly ("CASE CATALOG" style). */
  eyebrow: {
    fontFamily: fonts.bodySemibold,
    fontSize: 11.5,
    lineHeight: 14,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  /** Large numerals (countdown, credits). Tabular so digits don't jitter. */
  numeral: {
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 34,
    letterSpacing: -0.8,
    fontVariant: ['tabular-nums'],
  },
  button: { fontFamily: fonts.bodySemibold, fontSize: 15, lineHeight: 20 },
  tab: { fontFamily: fonts.bodyMedium, fontSize: 11, lineHeight: 13 },
} satisfies Record<string, TextStyle>;
