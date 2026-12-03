import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";
import Svg, { Defs, Ellipse, RadialGradient, Stop } from "react-native-svg";

import { useTheme } from "@/preferences/PreferencesProvider";
import { brand } from "@/theme/palettes";

interface AmbientBackdropProps {
  /** A faint warm light low on the page, for screens with gold accents. */
  warm?: boolean;
}

/**
 * The portal's ground for content screens: Home's night gradient and royal
 * light, without the reading-room studies. Scans belong on Home; pages like
 * My Schedule, Lunch Symposia, Sponsors and the Donor Wall keep the same
 * atmosphere with nothing technical behind their content.
 */
export function AmbientBackdrop({ warm = false }: AmbientBackdropProps) {
  const { c, isDark } = useTheme();

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient
        colors={[c.heroTop, c.bg, c.bg]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="ambientRoyal" cx="50%" cy="50%" r="50%">
            <Stop
              offset="0%"
              stopColor={brand.royal}
              stopOpacity={isDark ? 0.3 : 0.12}
            />
            <Stop offset="100%" stopColor={brand.royal} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="ambientWarm" cx="50%" cy="50%" r="50%">
            <Stop
              offset="0%"
              stopColor="#E8BB63"
              stopOpacity={isDark ? 0.08 : 0.05}
            />
            <Stop offset="100%" stopColor="#E8BB63" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Ellipse cx="88%" cy="4%" rx="80%" ry="34%" fill="url(#ambientRoyal)" />
        {warm && (
          <Ellipse
            cx="0%"
            cy="78%"
            rx="75%"
            ry="30%"
            fill="url(#ambientWarm)"
          />
        )}
      </Svg>
    </View>
  );
}
