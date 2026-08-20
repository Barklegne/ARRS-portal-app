import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

import { ProgressBar } from '@/components/common/ProgressBar';
import { Reveal } from '@/components/common/Reveal';
import { homeContent } from '@/data/mockMeetingData';
import { colors, radius, screenPadding, shadows, spacing, typography } from '@/theme';

/**
 * The prototype session player: a cinema-dark modal with the recording
 * embedded up top and the session's editorial context beneath it — summary,
 * chapters, and the CME incentive — so the surface reads as a session page,
 * not a bare video frame. Playback streams from YouTube through a WebView;
 * a production build would use the meeting's own media backend.
 */
export default function PlayerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const { continueWatching } = homeContent;
  const percent = Math.round(continueWatching.progress * 100);

  const videoWidth = width - screenPadding * 2;
  const videoHeight = (videoWidth * 9) / 16;

  // The embed must be served from a document with a real origin — loading
  // the embed URL directly gives YouTube no referer and it refuses with
  // "configuration error" (153). Hence the tiny host page + baseUrl.
  const embedHtml = `<!DOCTYPE html><html><head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>html,body{margin:0;background:#000;height:100%;overflow:hidden}
    iframe{position:absolute;inset:0;width:100%;height:100%;border:0}</style>
    </head><body>
    <iframe
      src="https://www.youtube.com/embed/${continueWatching.youtubeId}?autoplay=1&playsinline=1&rel=0&modestbranding=1&color=white"
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      allowfullscreen></iframe>
    </body></html>`;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: Platform.OS === 'ios' ? spacing.lg : insets.top + spacing.md },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Reveal index={0}>
        <View style={styles.topRow}>
          <Text style={styles.nowPlaying}>Now Playing</Text>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel="Close player"
            hitSlop={spacing.sm}
          >
            <Feather name="x" size={19} color={colors.textOnDark} />
          </Pressable>
        </View>
      </Reveal>

      <Reveal index={1}>
        <View style={[styles.videoFrame, { width: videoWidth, height: videoHeight }]}>
          <WebView
            source={{ html: embedHtml, baseUrl: 'https://www.arrs.org' }}
            originWhitelist={['*']}
            style={styles.video}
            allowsInlineMediaPlayback
            allowsFullscreenVideo
            mediaPlaybackRequiresUserAction={false}
            // The embed paints black; keep the frame ink while it loads.
            startInLoadingState={false}
          />
        </View>
      </Reveal>

      <Reveal index={2} style={styles.details}>
        <Text style={styles.series}>{continueWatching.series}</Text>
        <Text style={styles.title} accessibilityRole="header">
          {continueWatching.title}
        </Text>
        <Text style={styles.presenter}>{continueWatching.presenter}</Text>

        <View style={styles.progressBlock}>
          <ProgressBar
            progress={continueWatching.progress}
            height={4}
            trackColor="rgba(255, 255, 255, 0.16)"
            accessibilityLabel={`${continueWatching.title} watch progress`}
          />
          <Text style={styles.progressMeta}>
            {`${percent}% watched · ${continueWatching.timeRemaining}`}
          </Text>
        </View>
      </Reveal>

      <Reveal index={3}>
        <View style={styles.rule} />

        <Text style={styles.sectionHeading} accessibilityRole="header">
          About this session
        </Text>
        <Text style={styles.description}>{continueWatching.description}</Text>
      </Reveal>

      <Reveal index={4}>
        <Text style={[styles.sectionHeading, styles.chaptersHeading]} accessibilityRole="header">
          In this recording
        </Text>
        {continueWatching.chapters.map((chapter) => (
          <View
            key={chapter.time}
            style={styles.chapterRow}
            accessible
            accessibilityLabel={`${chapter.title}, at ${chapter.time}`}
          >
            <Text style={styles.chapterTime}>{chapter.time}</Text>
            <Text style={styles.chapterTitle} numberOfLines={1}>
              {chapter.title}
            </Text>
          </View>
        ))}
      </Reveal>

      <Reveal index={5}>
        <View style={styles.cmeNote}>
          <Feather name="award" size={16} color={colors.gold400} />
          <Text style={styles.cmeNoteText}>{continueWatching.cmeNote}</Text>
        </View>
      </Reveal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.ink950,
  },
  content: {
    paddingHorizontal: screenPadding,
    paddingBottom: spacing['4xl'],
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  nowPlaying: {
    ...typography.label,
    letterSpacing: 0.6,
    color: colors.onDarkTertiary,
  },
  closeButton: {
    position: 'absolute',
    right: 0,
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.onDarkSurface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoFrame: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: '#000000',
    ...shadows.hero,
  },
  video: {
    flex: 1,
    backgroundColor: '#000000',
  },
  details: {
    marginTop: spacing['2xl'],
  },
  series: {
    ...typography.label,
    color: colors.gold400,
  },
  title: {
    ...typography.title1,
    fontSize: 20,
    lineHeight: 26,
    color: colors.textOnDark,
    marginTop: spacing.xs,
  },
  presenter: {
    ...typography.footnote,
    color: colors.onDarkSecondary,
    marginTop: 2,
  },
  progressBlock: {
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
  progressMeta: {
    ...typography.footnote,
    color: colors.onDarkSecondary,
  },
  rule: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.onDarkHairline,
    marginVertical: spacing['2xl'],
  },
  sectionHeading: {
    ...typography.headline,
    fontSize: 16,
    color: colors.textOnDark,
  },
  description: {
    ...typography.body,
    lineHeight: 22,
    color: colors.onDarkSecondary,
    marginTop: spacing.sm,
  },
  chaptersHeading: {
    marginTop: spacing['2xl'],
    marginBottom: spacing.xs,
  },
  chapterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    minHeight: 40,
  },
  chapterTime: {
    ...typography.data,
    color: colors.onDarkTertiary,
    fontVariant: ['tabular-nums'],
    width: 44,
  },
  chapterTitle: {
    ...typography.footnote,
    fontSize: 14,
    color: colors.onDarkSecondary,
    flexShrink: 1,
  },
  cmeNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.onDarkSurface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginTop: spacing['2xl'],
  },
  cmeNoteText: {
    ...typography.footnote,
    color: 'rgba(255, 255, 255, 0.85)',
    flex: 1,
  },
  pressed: {
    opacity: 0.6,
  },
});
