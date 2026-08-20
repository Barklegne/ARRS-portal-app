import { StyleSheet, View, type ViewProps, type ViewStyle } from 'react-native';

import { colors, radius, shadows } from '@/theme';

/**
 * The two light containment levels of the surface system.
 *
 * - `inset`  — quiet tonal containment (mist, no border, no shadow):
 *              Quick Access tiles, the CME strip, grouped lists.
 * - `elevated` — a true white card with a hairline and a near-invisible
 *              shadow. Used sparingly; on Home only Continue Watching earns it.
 *
 * Bare content and the dark feature surfaces (hero, store) are composed in
 * place — they are one-offs, not levels of this primitive.
 */
export type SurfaceLevel = 'inset' | 'elevated';

interface SurfaceProps extends ViewProps {
  level?: SurfaceLevel;
}

export const surfaceStyles: Record<SurfaceLevel, ViewStyle> = StyleSheet.create({
  inset: {
    backgroundColor: colors.mist,
    borderRadius: radius.md,
  },
  elevated: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    ...shadows.card,
  },
});

export function Surface({ level = 'elevated', style, ...rest }: SurfaceProps) {
  return <View style={[surfaceStyles[level], style]} {...rest} />;
}
