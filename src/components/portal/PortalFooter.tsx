import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandLogo } from '@/components/portal/BrandLogo';
import { useTheme, useThemedStyles } from '@/preferences/PreferencesProvider';
import { spacing } from '@/theme';
import { text } from '@/theme/fonts';
import type { Palette } from '@/theme/palettes';
import type { FooterContent, MeetingEdition, SocialPlatform } from '@/types/portal';
import { openExternal } from '@/utils/openExternal';

const SOCIAL_ICONS: Record<SocialPlatform, React.ComponentProps<typeof Ionicons>['name']> = {
  facebook: 'logo-facebook',
  x: 'logo-x',
  instagram: 'logo-instagram',
  linkedin: 'logo-linkedin',
  youtube: 'logo-youtube',
};

interface PortalFooterProps {
  footer: FooterContent;
  meeting: MeetingEdition;
}

/**
 * The page's closing signature — the meeting site footer for a phone: mark and
 * meeting line, social profiles, legal links, copyright. Every link opens
 * in the in-app browser.
 */
export function PortalFooter({ footer, meeting }: PortalFooterProps) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);

  return (
    <View style={styles.footer} accessibilityRole="summary">
      <BrandLogo width={150} />
      <Text style={styles.tagline}>
        {meeting.shortName} {meeting.title} · {meeting.city} · {meeting.dateRange}
      </Text>

      <View style={styles.socialRow}>
        {footer.social.map((profile) => (
          <Pressable
            key={profile.platform}
            onPress={() => openExternal(profile.url, c)}
            style={({ pressed }) => [styles.social, pressed && styles.socialPressed]}
            accessibilityRole="link"
            accessibilityLabel={`ARRS on ${profile.label}`}
          >
            <Ionicons name={SOCIAL_ICONS[profile.platform]} size={19} color={c.textSecondary} />
          </Pressable>
        ))}
      </View>

      <View style={styles.links}>
        {footer.links.map((link, index) => (
          <View key={link.label} style={styles.linkItem}>
            {index > 0 && <Text style={styles.separator}>·</Text>}
            <Pressable
              onPress={() => openExternal(link.url, c)}
              hitSlop={10}
              accessibilityRole="link"
            >
              <Text style={styles.link}>{link.label}</Text>
            </Pressable>
          </View>
        ))}
      </View>
      <Text style={styles.copyright}>{footer.copyright}</Text>
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    footer: {
      alignItems: 'center',
      paddingTop: spacing['3xl'],
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: c.border,
    },
    tagline: {
      ...text.footnote,
      color: c.textTertiary,
      marginTop: spacing.md,
      textAlign: 'center',
    },
    socialRow: {
      flexDirection: 'row',
      gap: spacing.sm,
      marginTop: spacing.xl,
    },
    social: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: c.chip,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    socialPressed: {
      backgroundColor: c.surfacePressed,
    },
    links: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: spacing.xl,
    },
    linkItem: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    separator: {
      ...text.caption,
      color: c.textTertiary,
      marginHorizontal: spacing.sm,
    },
    link: {
      ...text.caption,
      color: c.textSecondary,
      textDecorationLine: 'underline',
    },
    copyright: {
      ...text.caption,
      fontFamily: text.footnote.fontFamily,
      color: c.textTertiary,
      marginTop: spacing.sm,
      textAlign: 'center',
    },
  });
