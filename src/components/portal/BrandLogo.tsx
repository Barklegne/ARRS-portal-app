import { Image } from 'expo-image';
import type { StyleProp, ImageStyle } from 'react-native';

import { useTheme } from '@/preferences/PreferencesProvider';

/**
 * The official AM27 artwork. Light versions are the original; dark versions
 * recolour the navy letterforms white for dark grounds.
 *
 * - `lockup`: peaks, AM27 and the "ARRS DENVER MAY 2–5" line — for sizes
 *   where that line stays legible (splash, footer).
 * - `mark`: peaks and AM27 only — for small placements like the top bar,
 *   where the lockup's bottom line would be unreadably small. The screen
 *   carries that information as real text instead.
 */
const SOURCES = {
  lockup: {
    dark: require('@/assets/images/brand/am27-logo-dark.png'),
    light: require('@/assets/images/brand/am27-logo-light.png'),
    aspectRatio: 1358 / 574,
  },
  mark: {
    dark: require('@/assets/images/brand/am27-mark-dark.png'),
    light: require('@/assets/images/brand/am27-mark-light.png'),
    aspectRatio: 1358 / 482,
  },
} as const;

interface BrandLogoProps {
  variant?: keyof typeof SOURCES;
  width: number;
  style?: StyleProp<ImageStyle>;
}

/** The ARRS 2027 Annual Meeting (AM27) logo, in the version for the active scheme. */
export function BrandLogo({ variant = 'lockup', width, style }: BrandLogoProps) {
  const { scheme } = useTheme();
  const source = SOURCES[variant];

  return (
    <Image
      source={source[scheme]}
      style={[{ width, aspectRatio: source.aspectRatio }, style]}
      contentFit="contain"
      transition={150}
      accessibilityRole="image"
      accessibilityLabel={variant === 'lockup' ? 'AM27, ARRS Denver, May 2 to 5' : 'AM27'}
    />
  );
}
