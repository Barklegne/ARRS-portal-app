/**
 * Meeting Portal 2027 colour system.
 *
 * Both schemes share one semantic contract (`Palette`), so a component never
 * asks "am I dark?" — it asks for `c.surface`, `c.textSecondary`, `c.accent`.
 *
 * The values are ported from the ARRS Case Catalog web app (the same
 * ARRS.org redesign tokens): near-black navy ground, steel-blue hairlines,
 * royal-blue actions, periwinkle accent text, and a single gold highlight
 * reserved for CME credit and achievement. Dark is the default scheme.
 *
 * `brand` holds the three colours of the ARRS Denver mark (the two peaks and
 * their overlap). They are identity colours, used for small graphic moments —
 * never for body text or large fills.
 */

export type ColorScheme = 'dark' | 'light';

/** Accent families used to tint destination glyphs. */
export type Tone = 'royal' | 'sky' | 'peak' | 'gold' | 'teal' | 'violet';

interface ToneColors {
  /** Icon / graphic colour. */
  fg: string;
  /** Seat behind the icon. */
  bg: string;
}

export interface Palette {
  scheme: ColorScheme;

  // Grounds
  bg: string;
  bgElevated: string;
  surface: string;
  surfaceRaised: string;
  surfacePressed: string;
  /** Translucent card fill for surfaces laid over an ambient backdrop. */
  surfaceGlass: string;
  /** Top → bottom fill of premium cards. */
  cardFill: readonly [string, string];
  /** Diagonal light along a premium card's 1pt edge (top-left lit). */
  cardEdge: readonly [string, string, string];
  /** Faint fill for chips and inline controls. */
  chip: string;

  // Lines
  border: string;
  borderStrong: string;
  hairline: string;

  // Text
  text: string;
  textSecondary: string;
  textTertiary: string;
  /** Section headings and links — periwinkle on dark, royal on light. */
  heading: string;
  /** Text that always sits on an accent or dark-image surface. */
  textOnAccent: string;

  // Interaction
  accent: string;
  accentPressed: string;
  accentSoft: string;
  accentBorder: string;
  accentText: string;
  /** Two-stop gradient for primary actions and the active tab. */
  accentGradient: readonly [string, string];

  // Highlight (CME, achievements)
  gold: string;
  goldText: string;
  goldSoft: string;
  goldBorder: string;

  success: string;
  successSoft: string;

  // Chrome
  /** Frosted header / tab bar wash laid over a BlurView. */
  glass: string;
  blurTint: 'dark' | 'light' | 'extraLight' | 'systemChromeMaterialDark';
  /** Backdrop under sheets. */
  scrim: string;
  shadow: string;

  /** Hero "night sky" ground — the deepest colour in the scheme. */
  heroTop: string;

  tones: Record<Tone, ToneColors>;
}

/** Colours of the ARRS Denver mark — identical in both schemes. */
export const brand = {
  sky: '#1C9CF2',
  royal: '#0D5BD4',
  peak: '#EE1D2A',
} as const;

export const darkPalette: Palette = {
  scheme: 'dark',

  bg: '#070B12',
  bgElevated: '#0A101B',
  surface: '#0F1826',
  surfaceRaised: '#142033',
  surfacePressed: '#1A2940',
  surfaceGlass: 'rgba(15, 24, 38, 0.66)',
  // Slightly translucent, so the reading-room studies glow through faintly.
  cardFill: ['rgba(18, 27, 42, 0.8)', 'rgba(10, 15, 24, 0.84)'],
  cardEdge: ['rgba(170, 198, 240, 0.38)', 'rgba(170, 198, 240, 0.07)', 'rgba(170, 198, 240, 0.16)'],
  chip: 'rgba(255, 255, 255, 0.04)',

  border: '#263650',
  borderStrong: '#35486A',
  hairline: 'rgba(125, 166, 240, 0.14)',

  text: '#EDF1F7',
  // Secondary text is kept bright on purpose: attendees read this in dark
  // lecture halls (the same decision the Case Catalog made).
  textSecondary: '#CDD5E2',
  textTertiary: '#A0ACBF',
  heading: '#7DA6F0',
  textOnAccent: '#FFFFFF',

  accent: '#2F62B0',
  accentPressed: '#3B74C9',
  accentSoft: 'rgba(47, 98, 176, 0.18)',
  accentBorder: 'rgba(125, 166, 240, 0.32)',
  accentText: '#7DA6F0',
  accentGradient: ['#3B74C9', '#2A57A0'],

  gold: '#D9990F',
  goldText: '#E8BB63',
  goldSoft: 'rgba(181, 130, 31, 0.18)',
  goldBorder: 'rgba(232, 187, 99, 0.42)',

  success: '#4CB873',
  successSoft: 'rgba(76, 184, 115, 0.16)',

  glass: 'rgba(7, 11, 18, 0.72)',
  blurTint: 'dark',
  scrim: '#000000',
  shadow: '#000000',

  heroTop: '#04070C',

  tones: {
    royal: { fg: '#7DA6F0', bg: 'rgba(47, 98, 176, 0.20)' },
    sky: { fg: '#6CC4FF', bg: 'rgba(28, 156, 242, 0.16)' },
    peak: { fg: '#FF7A82', bg: 'rgba(238, 29, 42, 0.15)' },
    gold: { fg: '#E8BB63', bg: 'rgba(181, 130, 31, 0.18)' },
    teal: { fg: '#5ED0C0', bg: 'rgba(46, 170, 152, 0.16)' },
    violet: { fg: '#A9A2F5', bg: 'rgba(118, 106, 230, 0.18)' },
  },
};

export const lightPalette: Palette = {
  scheme: 'light',

  bg: '#F3F6FB',
  bgElevated: '#EAEEF5',
  surface: '#FFFFFF',
  surfaceRaised: '#F6F8FB',
  surfacePressed: '#EDF1F7',
  surfaceGlass: 'rgba(255, 255, 255, 0.82)',
  cardFill: ['#FFFFFF', '#FFFFFF'],
  cardEdge: ['#D0D9E6', '#E2E8F1', '#D0D9E6'],
  chip: '#F5F7FA',

  border: '#E2E8F1',
  borderStrong: '#D0D9E6',
  hairline: 'rgba(15, 35, 70, 0.08)',

  text: '#0B1530',
  textSecondary: '#36435A',
  textTertiary: '#5B6A82',
  heading: '#1A4595',
  textOnAccent: '#FFFFFF',

  accent: '#2357C0',
  accentPressed: '#1B49A6',
  accentSoft: 'rgba(35, 87, 192, 0.08)',
  accentBorder: '#D2DFF5',
  accentText: '#1F52B5',
  accentGradient: ['#2F6AE0', '#1C47A3'],

  gold: '#B07A10',
  goldText: '#8A5D0C',
  goldSoft: '#FBF1DC',
  goldBorder: '#E6C98C',

  success: '#2F855A',
  successSoft: '#E6F4EC',

  glass: 'rgba(243, 246, 251, 0.78)',
  blurTint: 'extraLight',
  scrim: '#0B1530',
  shadow: '#0F1E3C',

  heroTop: '#DDE7F6',

  tones: {
    royal: { fg: '#2357C0', bg: '#EAF0FC' },
    sky: { fg: '#0A7CC9', bg: '#E5F4FD' },
    peak: { fg: '#C8202B', bg: '#FDECEE' },
    gold: { fg: '#9A6A0C', bg: '#FBF1DC' },
    teal: { fg: '#16857A', bg: '#E3F5F2' },
    violet: { fg: '#5A4FC4', bg: '#EFEDFC' },
  },
};

export const palettes: Record<ColorScheme, Palette> = {
  dark: darkPalette,
  light: lightPalette,
};
