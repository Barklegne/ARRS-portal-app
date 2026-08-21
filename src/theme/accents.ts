import { colors } from './colors';
import type { ExploreAccent } from '@/types/meeting';

/**
 * Icon-seat and glyph pairing for each decorative accent voice. Used by the
 * Explore discovery tiles and Home's shortcut/list icons so the four quiet
 * inflections stay identical everywhere. Decorative only — an accent never
 * carries interaction meaning.
 */
export const accentPalette: Record<ExploreAccent, { seat: string; glyph: string }> = {
  blue: { seat: colors.blueMist, glyph: colors.blue600 },
  teal: { seat: colors.tealSoft, glyph: colors.teal600 },
  violet: { seat: colors.violetSoft, glyph: colors.violet600 },
  gold: { seat: colors.goldSoft, glyph: colors.gold600 },
};
