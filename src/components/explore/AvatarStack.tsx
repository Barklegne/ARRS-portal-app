import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, typography } from '@/theme';
import { initialsFor } from '@/utils/initials';
import type { Speaker } from '@/types/meeting';

interface AvatarStackProps {
  speakers: Speaker[];
  /** Count folded into the trailing "+N" seat; omitted when zero. */
  extraCount?: number;
  /** Face diameter. */
  size?: number;
  /** Ring colour separating overlapped faces — match the surface behind. */
  ringColor?: string;
  /** Palette for the "+N" seat, dark surfaces vs light. */
  onDark?: boolean;
}

/**
 * Overlapping speaker presence: a short run of faces with a "+N" seat for the
 * rest. Decorative by design — the count is spoken by the parent's label, so
 * the stack itself stays out of the accessibility tree.
 */
export function AvatarStack({
  speakers,
  extraCount = 0,
  size = 26,
  ringColor = colors.surface,
  onDark = false,
}: AvatarStackProps) {
  const seat = {
    width: size,
    height: size,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: ringColor,
  } as const;

  return (
    <View style={styles.row} accessible={false} accessibilityElementsHidden>
      {speakers.map((speaker, index) => (
        <View key={speaker.name} style={[seat, index > 0 && { marginLeft: -size * 0.32 }]}>
          {speaker.avatar ? (
            <Image source={speaker.avatar} style={styles.photo} contentFit="cover" />
          ) : (
            <View style={[styles.photo, styles.fallback]}>
              <Text style={styles.initials}>{initialsFor(speaker.name)}</Text>
            </View>
          )}
        </View>
      ))}

      {extraCount > 0 && (
        <View
          style={[
            seat,
            styles.extraSeat,
            { marginLeft: -size * 0.32 },
            onDark ? styles.extraSeatDark : styles.extraSeatLight,
          ]}
        >
          <Text
            style={[styles.extraLabel, onDark ? styles.extraLabelDark : styles.extraLabelLight]}
            numberOfLines={1}
          >
            {`+${extraCount}`}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  photo: {
    flex: 1,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  fallback: {
    backgroundColor: colors.mistPressed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    ...typography.label,
    fontSize: 9,
    color: colors.textPrimary,
  },
  extraSeat: {
    alignItems: 'center',
    justifyContent: 'center',
    // The seat grows with its count ("+11", "+377") instead of clipping;
    // `width: 'auto'` releases the face diameter the base seat style fixes.
    width: 'auto',
    minWidth: 26,
    paddingHorizontal: 5,
  },
  extraSeatLight: {
    backgroundColor: colors.mist,
  },
  extraSeatDark: {
    backgroundColor: colors.ink700,
  },
  extraLabel: {
    ...typography.label,
    fontSize: 9,
    letterSpacing: 0,
  },
  extraLabelLight: {
    color: colors.textSecondary,
  },
  extraLabelDark: {
    color: colors.onDarkSecondary,
  },
});
