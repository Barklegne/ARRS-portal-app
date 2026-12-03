import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { radius } from '@/theme';
import { text } from '@/theme/fonts';

interface GlossyButtonProps {
  label: string;
  onPress: () => void;
  accessibilityHint?: string;
  /** Swaps the arrow for a spinner and ignores presses. */
  loading?: boolean;
}

const WHITE = '#FFFFFF';

/**
 * The full-width glossy pill from Discover Roentgen's sign-in, tuned to the
 * ARRS Denver mark's sky and royal blues: a gradient with a top sheen, a
 * restrained glow, and a trailing arrow. It is
 * the brand blue in both schemes, so its colours are fixed.
 */
export function GlossyButton({ label, onPress, accessibilityHint, loading = false }: GlossyButtonProps) {
  return (
    <PressableScale
      onPress={onPress}
      disabled={loading}
      haptic
      scaleTo={0.98}
      style={styles.glow}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ busy: loading }}
    >
      <LinearGradient
        colors={['#3AA6F5', '#1F6FD6', '#1450B4']}
        locations={[0, 0.45, 1]}
        start={{ x: 0, y: 0.3 }}
        end={{ x: 1, y: 0.7 }}
        style={styles.pill}
      >
        <LinearGradient
          colors={['rgba(255, 255, 255, 0.22)', 'rgba(255, 255, 255, 0)']}
          style={styles.sheen}
          pointerEvents="none"
        />
        <Text style={styles.label}>{label}</Text>
        <View style={styles.arrow} pointerEvents="none">
          {loading ? (
            <ActivityIndicator color={WHITE} />
          ) : (
            <Feather name="arrow-right" size={24} color={WHITE} />
          )}
        </View>
      </LinearGradient>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  glow: {
    borderRadius: radius.pill,
    shadowColor: '#1C9CF2',
    shadowOpacity: 0.28,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  pill: {
    minHeight: 58,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 64,
    borderWidth: 1,
    borderColor: 'rgba(156, 205, 250, 0.5)',
    overflow: 'hidden',
  },
  sheen: {
    ...StyleSheet.absoluteFill,
    bottom: '50%',
  },
  label: {
    ...text.title3,
    fontSize: 20,
    color: WHITE,
  },
  arrow: {
    position: 'absolute',
    right: 24,
  },
});
