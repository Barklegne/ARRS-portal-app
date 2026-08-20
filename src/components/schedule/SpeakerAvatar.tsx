import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, typography } from '@/theme';
import type { ScheduleSpeaker } from '@/types/meeting';
import { initialsFor } from '@/utils/initials';

const AVATAR_SIZE = 34;

/**
 * A speaker headshot for light surfaces. Without a photograph it renders the
 * shared typographic initials mark on mist — never a generic person glyph —
 * so dropping in a real asset is purely a data change.
 */
export function SpeakerAvatar({ speaker }: { speaker: ScheduleSpeaker }) {
  if (speaker.avatar) {
    return (
      <View style={styles.frame} accessible={false}>
        <Image source={speaker.avatar} style={styles.photo} contentFit="cover" transition={150} />
      </View>
    );
  }
  return (
    <View style={[styles.frame, styles.fallback]} accessible={false}>
      <Text style={styles.initials}>{initialsFor(speaker.name)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(18, 43, 66, 0.16)',
    overflow: 'hidden',
    backgroundColor: colors.mist,
  },
  photo: {
    flex: 1,
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    ...typography.label,
    color: colors.textPrimary,
  },
});
