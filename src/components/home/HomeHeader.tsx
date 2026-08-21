import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ArrsMark } from '@/components/common/ArrsMark';
import { PressableScale } from '@/components/common/PressableScale';
import { useDevMenu } from '@/components/dev/DevMenu';
import { colors, radius, shadows, spacing, typography } from '@/theme';
import type { Attendee, Portal } from '@/types/meeting';

const AVATAR_SIZE = 40;
const SEARCH_SIZE = 38;
const ACTION_HIT = 44;

interface HomeHeaderProps {
  portal: Portal;
  attendee: Attendee;
  /** Shows the small gold unread dot on the avatar's edge. */
  showsUnread?: boolean;
  onSearchPress: () => void;
  onProfilePress: () => void;
}

/**
 * The global masthead: the ARRS Portal product lockup on the left; search
 * and the attendee's photograph on the right. The product — not the current
 * meeting — owns this row; event identity lives in the content below. The
 * controls sit on near-invisible material — a translucent seat, a hairline,
 * the faintest shadow — so the ARRS identity stays the strongest element.
 *
 * In development builds only, a long-press on the lockup opens the developer
 * sheet; a 4px dot beside the wordmark is its only visible hint.
 */
export function HomeHeader({
  portal,
  attendee,
  showsUnread = false,
  onSearchPress,
  onProfilePress,
}: HomeHeaderProps) {
  const devMenu = useDevMenu();

  return (
    <View style={styles.container}>
      <PressableScale
        style={styles.identity}
        onLongPress={__DEV__ ? devMenu.open : undefined}
        delayLongPress={400}
        accessibilityRole="header"
        accessibilityLabel={portal.name}
      >
        {/* Optically nudged: the mark's visual mass sits a hair high against
            the wordmark's cap height. */}
        <View style={styles.mark}>
          <ArrsMark size={22} />
        </View>
        <Text style={styles.title}>{portal.name}</Text>
        {__DEV__ && <View style={styles.devDot} />}
      </PressableScale>

      <View style={styles.actions}>
        <Pressable
          onPress={onSearchPress}
          style={({ pressed }) => [styles.searchButton, pressed && styles.searchPressed]}
          accessibilityRole="button"
          accessibilityLabel="Search the meeting"
          hitSlop={(ACTION_HIT - SEARCH_SIZE) / 2}
        >
          <Feather name="search" size={18} color={colors.textPrimary} />
        </Pressable>

        <PressableScale
          onPress={onProfilePress}
          scaleTo={0.95}
          style={styles.avatarSeat}
          accessibilityRole="button"
          accessibilityLabel={
            showsUnread
              ? `Your profile, ${attendee.firstName}, unread notifications`
              : `Your profile, ${attendee.firstName}`
          }
          hitSlop={spacing.xs}
        >
          <View style={styles.avatarClip}>
            {attendee.avatar ? (
              <Image
                source={attendee.avatar}
                style={styles.avatar}
                contentFit="cover"
                transition={200}
              />
            ) : (
              <View style={[styles.avatar, styles.avatarFallback]}>
                <Text style={styles.avatarInitial}>{attendee.firstName.charAt(0)}</Text>
              </View>
            )}
          </View>
          {/* Unread notifications: the app's quiet gold presence language, on
              the avatar's edge — never a red numeric badge. */}
          {showsUnread && <View style={styles.unreadDot} />}
        </PressableScale>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
    minHeight: ACTION_HIT,
  },
  mark: {
    marginTop: -1,
  },
  title: {
    ...typography.title2,
    letterSpacing: -0.3,
    color: colors.textPrimary,
  },
  devDot: {
    width: 4,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
    alignSelf: 'flex-start',
    marginTop: spacing.md,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  searchButton: {
    width: SEARCH_SIZE,
    height: SEARCH_SIZE,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.82)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.hairline,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.control,
  },
  searchPressed: {
    backgroundColor: colors.mistPressed,
    opacity: 0.9,
  },
  // Shadow lives on the seat; the clip below keeps the photograph's edge
  // clean. The seat needs its own opaque surface — iOS cannot render a
  // shadow for a view with no background.
  avatarSeat: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    ...shadows.control,
  },
  avatarClip: {
    flex: 1,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(18, 43, 66, 0.16)',
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  avatar: {
    flex: 1,
  },
  avatarFallback: {
    backgroundColor: colors.mistPressed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // The paper-coloured ring separates the dot from the photograph so it
  // reads as a badge, not an artifact in the image.
  unreadDot: {
    position: 'absolute',
    top: -1,
    right: -1,
    width: 12,
    height: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
    borderWidth: 2,
    borderColor: colors.paper,
  },
  avatarInitial: {
    ...typography.headline,
    color: colors.textPrimary,
  },
});
