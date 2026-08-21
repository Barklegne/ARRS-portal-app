import { Feather } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Reveal } from '@/components/common/Reveal';
import { surfaceStyles } from '@/components/common/Surface';
import { notificationItems } from '@/data/mockNotificationsData';
import { colors, radius, screenPadding, spacing, typography } from '@/theme';
import type { NotificationItem } from '@/types/meeting';

/**
 * The attendee's notification inbox — a professional conference utility in
 * the same modal family as Search and the coming-soon previews: quiet
 * eyebrow-and-close row, one grouped surface of rows. Unread items carry the
 * app's gold presence dot, a blue-mist tint, and a firmer title; read items
 * sit quietly. Tapping a row dismisses the sheet and lands on the relevant
 * surface.
 */
export default function NotificationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  /** Cold starts can land here with no history — fall back to Home. */
  const close = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  const openItem = (href?: Href) => {
    close();
    if (href) router.navigate(href);
  };

  // As an iOS sheet the card already sits below the status bar, so the row
  // needs only breathing room; a cold-start base route (no history) renders
  // full-screen and needs the real inset to clear the clock.
  const presentedAsSheet = Platform.OS === 'ios' && router.canGoBack();
  const topPadding = presentedAsSheet ? spacing.xl : insets.top + spacing.md;

  return (
    <View style={[styles.screen, { paddingTop: topPadding }]}>
      <View style={styles.topRow}>
        <Text style={styles.eyebrow}>Notifications</Text>
        <Pressable
          onPress={close}
          style={({ pressed }) => [styles.closeButton, pressed && styles.closePressed]}
          accessibilityRole="button"
          accessibilityLabel="Close"
          hitSlop={spacing.md}
        >
          <Feather name="x" size={16} color={colors.textPrimary} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, spacing.lg) + spacing.xl },
        ]}
      >
        <Reveal index={0}>
          <View style={[surfaceStyles.elevated, styles.group]}>
            {notificationItems.map((item, index) => (
              <NotificationRow
                key={item.id}
                item={item}
                isFirst={index === 0}
                onPress={() => openItem(item.href)}
              />
            ))}
          </View>
        </Reveal>

        <Reveal index={1}>
          <Text style={styles.footnote}>You’re all caught up.</Text>
        </Reveal>
      </ScrollView>
    </View>
  );
}

function NotificationRow({
  item,
  isFirst,
  onPress,
}: {
  item: NotificationItem;
  isFirst: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        item.unread && styles.rowUnread,
        pressed && styles.rowPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${item.eyebrow}. ${item.title}. ${item.detail}${item.unread ? '. Unread' : ''}`}
    >
      {!isFirst && <View style={styles.rowDivider} />}
      <View style={[styles.iconSeat, item.unread && styles.iconSeatUnread]}>
        <Feather name={item.icon} size={16} color={item.unread ? colors.blue600 : colors.ink700} />
      </View>
      <View style={styles.rowText}>
        <View style={styles.eyebrowRow}>
          <Text style={styles.rowEyebrow}>{item.eyebrow}</Text>
          {item.unread && <View style={styles.unreadDot} />}
        </View>
        <Text style={[styles.rowTitle, item.unread && styles.rowTitleUnread]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.rowDetail} numberOfLines={2}>
          {item.detail}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: screenPadding,
    marginBottom: spacing.xl,
  },
  eyebrow: {
    ...typography.label,
    color: colors.textTertiary,
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: colors.mist,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closePressed: {
    backgroundColor: colors.mistPressed,
  },
  content: {
    paddingHorizontal: screenPadding,
  },
  group: {
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg - 2,
  },
  // The one blue-tinted containment surface, marking what still needs the
  // attendee's attention — same language as Schedule's up-next card.
  rowUnread: {
    backgroundColor: colors.blueMist,
  },
  rowPressed: {
    backgroundColor: colors.mistPressed,
  },
  rowDivider: {
    position: 'absolute',
    top: 0,
    left: spacing.lg + 32 + spacing.md,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.hairline,
  },
  iconSeat: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.mist,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  iconSeatUnread: {
    backgroundColor: colors.surface,
  },
  rowText: {
    flex: 1,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  rowEyebrow: {
    ...typography.label,
    color: colors.textTertiary,
  },
  unreadDot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.gold500,
  },
  rowTitle: {
    ...typography.body,
    fontWeight: '500',
    color: colors.textPrimary,
    marginTop: 2,
  },
  rowTitleUnread: {
    fontWeight: '600',
  },
  rowDetail: {
    ...typography.footnote,
    color: colors.textSecondary,
    marginTop: 1,
  },
  footnote: {
    ...typography.footnote,
    color: colors.textTertiary,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
