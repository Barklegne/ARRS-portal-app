import { Platform, type TextStyle } from 'react-native';

/**
 * The system UI font carries the whole app — the premium quality comes from a
 * disciplined ramp, not a downloaded typeface. Monospace survives as exactly
 * one tiny editorial data accent (`data`) for time/room strings; it no longer
 * sets the personality of the product.
 */
export const fontFamily = {
  sans: Platform.select({ ios: 'System', default: 'sans-serif' }),
  mono: Platform.select({ ios: 'Menlo', default: 'monospace' }),
} as const;

const weight = {
  light: '300',
  regular: '400',
  medium: '500',
  semibold: '600',
} satisfies Record<string, TextStyle['fontWeight']>;

export const typography = {
  /** The greeting — the largest type on any screen. */
  display: {
    fontFamily: fontFamily.sans,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: weight.semibold,
    letterSpacing: -0.6,
  },
  /** Hero session title, screen titles. */
  title1: {
    fontFamily: fontFamily.sans,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: weight.semibold,
    letterSpacing: -0.4,
  },
  /** Sentence-case section headings ("Continue watching"). */
  title2: {
    fontFamily: fontFamily.sans,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: weight.semibold,
    letterSpacing: -0.2,
  },
  /** Row and card titles. */
  headline: {
    fontFamily: fontFamily.sans,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: weight.semibold,
    letterSpacing: -0.1,
  },
  body: {
    fontFamily: fontFamily.sans,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: weight.regular,
  },
  /** Metadata and supporting lines. */
  footnote: {
    fontFamily: fontFamily.sans,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: weight.regular,
  },
  /** Small labels: status lines, tab labels, captions. Sentence case. */
  label: {
    fontFamily: fontFamily.sans,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: weight.medium,
    letterSpacing: 0.1,
  },
  /** Large numerals — CME credits. Light weight, tabular figures. */
  metric: {
    fontFamily: fontFamily.sans,
    fontSize: 34,
    lineHeight: 38,
    fontWeight: weight.light,
    letterSpacing: -0.5,
  },
  /** The one surviving monospace accent: hero time/room data lines. */
  data: {
    fontFamily: fontFamily.mono,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: weight.medium,
    letterSpacing: 0.8,
  },
  tabLabel: {
    fontFamily: fontFamily.sans,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: weight.medium,
    letterSpacing: 0.1,
  },
} satisfies Record<string, TextStyle>;

export type TypographyToken = keyof typeof typography;
