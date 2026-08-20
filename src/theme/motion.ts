import { Easing } from 'react-native-reanimated';

/**
 * One motion language for the whole app.
 *
 * Entries decelerate on `enter`, exits use a standard ease, and sheets use a
 * single damped spring with no overshoot. Durations are tokens — components
 * must not invent their own timings.
 */
export const durations = {
  /** Press feedback. */
  fast: 120,
  /** Small state changes. */
  base: 200,
  /** Section entries, reveals. */
  gentle: 320,
  /** Progress sweeps, large transitions. */
  slow: 500,
} as const;

export const easings = {
  /** Luxurious deceleration for anything arriving on screen. */
  enter: Easing.bezier(0.22, 1, 0.36, 1),
  /** Standard ease-in-out for anything leaving. */
  exit: Easing.bezier(0.4, 0, 0.2, 1),
} as const;

/** Damped, overshoot-free spring for sheets and floating chrome. */
export const springs = {
  sheet: { damping: 26, stiffness: 300, mass: 0.9 },
} as const;

/** Stagger step between cascading siblings (Home section entry). */
export const staggerStep = 45;
