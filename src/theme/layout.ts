/**
 * Chrome metrics shared between the floating tab bar and the screens that
 * must keep their content clear of it.
 */
export const tabBarMetrics = {
  height: 58,
  /** Gap between the capsule and the screen edges / home indicator. */
  inset: 12,
  horizontalMargin: 16,
} as const;

/**
 * Bottom padding a scrolling screen needs so its last section clears the
 * floating tab bar. `bottomInset` is the device safe-area bottom.
 */
export function contentBottomPadding(bottomInset: number): number {
  return Math.max(bottomInset, tabBarMetrics.inset) + tabBarMetrics.height + 28;
}
