import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/preferences/PreferencesProvider';
import type { Tone } from '@/theme/palettes';
import type { GlyphName } from '@/types/portal';

interface DestinationGlyphProps {
  icon: GlyphName;
  tone: Tone;
  /** Edge length of the squircle seat. */
  size?: number;
}

/**
 * A destination's icon on its tinted squircle seat. Tones are decorative
 * identity only — every tile also carries a text label.
 */
export function DestinationGlyph({ icon, tone, size = 44 }: DestinationGlyphProps) {
  const { c } = useTheme();
  const colors = c.tones[tone];

  return (
    <View
      style={[
        styles.seat,
        { width: size, height: size, borderRadius: size * 0.3, backgroundColor: colors.bg },
      ]}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <MaterialCommunityIcons name={icon} size={Math.round(size * 0.5)} color={colors.fg} />
    </View>
  );
}

const styles = StyleSheet.create({
  seat: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
