/**
 * Chrome metrics shared between the docked tab bar and the screens that
 * scroll beneath it.
 */
export const tabBarMetrics = {
  /** Height of the bar's content row, above the home-indicator inset. */
  height: 58,
} as const;

/**
 * Bottom padding a scrolling screen needs so its last section clears the
 * docked tab bar. `bottomInset` is the device safe-area bottom.
 */
export function contentBottomPadding(bottomInset: number): number {
  return bottomInset + tabBarMetrics.height + 28;
}
