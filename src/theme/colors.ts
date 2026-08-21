/**
 * The "Quiet Ink" palette.
 *
 * One ink-navy voice with a single gold signature. Roles, not hues, are the
 * contract: ink is identity and emphasis, blue is interaction, gold marks the
 * few moments that genuinely matter (status, progress, presence), and
 * paper/mist are canvas and containment. Nothing outside this file should
 * introduce a new colour, and gold must never become the default highlight.
 */
export const colors = {
  // Ink — brand anchor and dark surfaces
  ink950: '#06141F',
  ink900: '#0A1B2C',
  ink800: '#132A40',
  ink700: '#1D3B57',

  // Text on light
  textPrimary: '#122B42',
  textSecondary: '#5A6B7D',
  textTertiary: '#93A1AF',
  textOnDark: '#FFFFFF',

  // Interaction
  blue600: '#0C60A3',
  blue700: '#0A5188',
  /** The one blue-tinted containment surface — the Schedule "up next" card. */
  blueMist: '#F0F6FB',
  /** Interaction-blue hairline for that surface's outline. */
  blueHairline: 'rgba(12, 96, 163, 0.30)',

  // Gold — the signature accent. gold500 is graphic (fills, dots, the mark);
  // gold600 is the only gold ever allowed adjacent to light backgrounds.
  gold400: '#F5CE57',
  gold500: '#EFBF3C',
  gold600: '#9C7A1E',

  // Semantic — completed states only. Never decorative, never interactive.
  success600: '#2F855A',
  successSoft: '#E9F5EE',

  // Explore category accents — icon seats and decorative washes on the four
  // discovery tiles only. Never interactive, never a text colour, never a
  // background outside those tiles. Blue tiles reuse blueMist/blue600.
  tealSoft: '#E4F4F2',
  teal600: '#1E7A72',
  violetSoft: '#EEEDFA',
  violet600: '#5C55A8',
  goldSoft: '#F9F1DC',

  /**
   * The store's product-photography surface — sampled from the warm studio
   * backdrop baked into the merchandise assets, so `contain` letterboxing
   * blends seamlessly. Never a general background.
   */
  cream: '#F8EFE4',

  // Canvas & light surfaces
  paper: '#F8F9FB',
  /** Lower-canvas tone: a barely-warm paper the page settles into. */
  paperWarm: '#F8F8F5',
  atmosphere: '#E9F0F7',
  surface: '#FFFFFF',
  mist: '#EDF2F7',
  mistPressed: '#E1E9F0',
  hairline: '#E5EAF0',
  /** A slightly stronger ink hairline for structural lines (timeline rail). */
  inkHairline: 'rgba(18, 43, 66, 0.16)',

  // On-dark supports
  onDarkSecondary: 'rgba(255, 255, 255, 0.72)',
  onDarkTertiary: 'rgba(255, 255, 255, 0.52)',
  onDarkHairline: 'rgba(255, 255, 255, 0.14)',
  onDarkSurface: 'rgba(255, 255, 255, 0.09)',
} as const;

export type ColorToken = keyof typeof colors;
