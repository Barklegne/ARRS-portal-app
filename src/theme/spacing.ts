/**
 * 4pt spacing scale. The design is deliberately generous — prefer stepping up
 * the scale over inventing an off-scale value. Scrolling is expected; nothing
 * is compressed to fit a screenshot.
 */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
} as const;

/** Horizontal gutter used by every full-width section. */
export const screenPadding = spacing.xl;

/** Vertical rhythm between major Home experiences. */
export const sectionGap = spacing['3xl'];
