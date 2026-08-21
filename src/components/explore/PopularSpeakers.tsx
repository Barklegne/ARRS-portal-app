import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { colors, radius, screenPadding, shadows, spacing, typography } from '@/theme';
import { initialsFor } from '@/utils/initials';
import type { Speaker } from '@/types/meeting';

const PORTRAIT_SIZE = 60;

interface PopularSpeakersProps {
  speakers: Speaker[];
  onSpeakerPress: (speaker: Speaker) => void;
}

/**
 * A deliberately light row after the denser research section: large circular
 * portraits with a name beneath, nothing else. Presence over information.
 */
export function PopularSpeakers({ speakers, onSpeakerPress }: PopularSpeakersProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.content}
    >
      {speakers.map((speaker) => (
        <PressableScale
          key={speaker.name}
          onPress={() => onSpeakerPress(speaker)}
          scaleTo={0.96}
          style={styles.item}
          accessibilityRole="button"
          accessibilityLabel={speaker.name}
          accessibilityHint="Opens the speaker profile"
        >
          <View style={styles.portraitSeat}>
            <View style={styles.portraitClip}>
              {speaker.avatar ? (
                <Image
                  source={speaker.avatar}
                  style={styles.portrait}
                  contentFit="cover"
                  transition={200}
                />
              ) : (
                <View style={[styles.portrait, styles.fallback]}>
                  <Text style={styles.initials}>{initialsFor(speaker.name)}</Text>
                </View>
              )}
            </View>
          </View>
          <Text style={styles.name} numberOfLines={1}>
            {speaker.name}
          </Text>
        </PressableScale>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    marginHorizontal: -screenPadding,
  },
  content: {
    paddingHorizontal: screenPadding,
    gap: spacing.lg,
  },
  // Items size to their names so "Dr. Alana Whitfield" never truncates;
  // the portrait stays centered above whatever width the name needs.
  item: {
    alignItems: 'center',
    minWidth: PORTRAIT_SIZE,
  },
  // Shadow on the seat, clip below — iOS cannot shadow a clipped view.
  portraitSeat: {
    width: PORTRAIT_SIZE,
    height: PORTRAIT_SIZE,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    ...shadows.control,
  },
  portraitClip: {
    flex: 1,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.inkHairline,
    overflow: 'hidden',
    backgroundColor: colors.mist,
  },
  portrait: {
    flex: 1,
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  name: {
    ...typography.label,
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
});
