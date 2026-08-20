/**
 * Radius is deliberate, not uniform: inset surfaces sit tighter than elevated
 * cards, and only the two feature surfaces (hero, store) use the largest cut.
 */
export const radius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  hero: 28,
  pill: 999,
} as const;
