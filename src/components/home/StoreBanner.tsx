import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { ArrsMark } from '@/components/common/ArrsMark';
import { PressableScale } from '@/components/common/PressableScale';
import { colors, radius, shadows } from '@/theme';
import type { StoreTeaser } from '@/types/meeting';

/**
 * The artwork's native proportions (1740×904). The card takes the image's
 * composition as-is — cover at the exact ratio means no stretch and no crop
 * at any supported width.
 */
const STORE_ASPECT = 1740 / 904;

interface StoreBannerProps {
  teaser: StoreTeaser;
  onPress: () => void;
}

/**
 * The Store as one premium editorial feature. The supplied artwork carries
 * the complete presentation — branding, headline, collection badge, mascot,
 * merchandise — so no native copy, scrims, or CTA sit on top of it. The
 * whole card is the action: it presses as a single object with the app's
 * standard scale-and-haptic treatment.
 */
export function StoreBanner({ teaser, onPress }: StoreBannerProps) {
  return (
    <PressableScale
      onPress={onPress}
      haptic
      style={styles.banner}
      accessibilityRole="button"
      accessibilityLabel="ARRS Store. Explore the 2026 Pittsburgh collection."
      accessibilityHint="Opens the ARRS store"
    >
      {teaser.image ? (
        <Image
          source={teaser.image}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={300}
          accessible={false}
        />
      ) : (
        // Tonal stand-in if the artwork is ever missing — never text on text.
        <>
          <LinearGradient
            colors={[colors.ink900, colors.ink800]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.watermark} accessible={false} pointerEvents="none">
            <ArrsMark size={168} color="rgba(255, 255, 255, 0.05)" />
          </View>
        </>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  banner: {
    aspectRatio: STORE_ASPECT,
    borderRadius: radius.xl,
    overflow: 'hidden',
    // Matches the artwork's warm cream field while it streams in.
    backgroundColor: colors.paperWarm,
    ...shadows.hero,
  },
  watermark: {
    position: 'absolute',
    right: -34,
    bottom: -44,
  },
});
