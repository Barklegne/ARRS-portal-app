import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';

import { useTheme } from '@/preferences/PreferencesProvider';
import { brand } from '@/theme/palettes';

/** The splash's ground: a night gradient with one soft royal glow behind the mark. */
export function SplashBackdrop() {
  const { c, isDark } = useTheme();

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient colors={[c.heroTop, c.bg]} style={StyleSheet.absoluteFill} />
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="splashGlow" cx="50%" cy="40%" r="60%">
            <Stop offset="0%" stopColor={brand.royal} stopOpacity={isDark ? 0.38 : 0.16} />
            <Stop offset="100%" stopColor={brand.royal} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Ellipse cx="50%" cy="40%" rx="85%" ry="50%" fill="url(#splashGlow)" />
      </Svg>
    </View>
  );
}
