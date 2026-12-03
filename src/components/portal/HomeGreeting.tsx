import { StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Reveal } from '@/components/common/Reveal';
import { topBarHeight } from '@/components/portal/HomeTopBar';
import { useThemedStyles } from '@/preferences/PreferencesProvider';
import { spacing } from '@/theme';
import { text } from '@/theme/fonts';
import type { Palette } from '@/theme/palettes';
import type { Attendee, MeetingEdition } from '@/types/portal';

interface HomeGreetingProps {
  meeting: MeetingEdition;
  attendee: Attendee;
  /** Overrides the default "Welcome back, <name>" line. */
  title?: string;
}

/**
 * The slim Home masthead shared by every design: the meeting line and a
 * one-line greeting, set directly on the backdrop so the cards begin almost
 * immediately.
 */
export function HomeGreeting({ meeting, attendee, title }: HomeGreetingProps) {
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(makeStyles);

  return (
    <Reveal index={0} style={{ paddingTop: topBarHeight(insets.top) + spacing.xs }}>
      <Text style={styles.eyebrow}>
        {meeting.shortName} · {meeting.city} · {meeting.dateRange.replace(/, \d{4}$/, '')}
      </Text>
      <Text
        style={styles.title}
        accessibilityRole="header"
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
      >
        {title ?? `Welcome back, ${attendee.firstName}`}
      </Text>
    </Reveal>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    eyebrow: {
      ...text.eyebrow,
      color: c.heading,
    },
    title: {
      ...text.title1,
      color: c.text,
      marginTop: spacing.sm,
    },
  });
