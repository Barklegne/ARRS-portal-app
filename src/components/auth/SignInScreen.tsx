import { useRef, useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  Keyboard,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomSheet } from '@/components/common/BottomSheet';
import { Reveal } from '@/components/common/Reveal';
import { BrandLogo } from '@/components/portal/BrandLogo';
import { ReadingRoomBackdrop } from '@/components/portal/ReadingRoomBackdrop';
import { homeContent } from '@/data/portal2027';
import { useTheme, useThemedStyles } from '@/preferences/PreferencesProvider';
import { useSession } from '@/session/SessionProvider';
import { radius, spacing } from '@/theme';
import { text } from '@/theme/fonts';
import { brand, type Palette } from '@/theme/palettes';

import { GlossyButton } from './GlossyButton';
import { SignInField } from './SignInField';

const CREDENTIAL_HINT = 'The same as on the ARRS.org website';
/** Stand-in for the sign-in round trip, so the button's loading state shows. */
const SIGN_IN_DELAY_MS = 700;

/**
 * Sign In, carried over from the Discover Roentgen app so both ARRS apps
 * greet attendees the same way: the AM27 mark, the portal title with its
 * year in sky blue, the meeting line and accent bar, two ARRS-credential
 * fields, a glossy Sign In pill, and Contact Us — set in Home's reading
 * room, where the studies are "acquired" by a scan line as the splash
 * hands over, with the fields built like Home's lit-edge cards.
 *
 * UI only: the fields are optional for now and Sign In always opens Home.
 * Nothing typed is sent anywhere.
 */
export function SignInScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const { signIn } = useSession();
  const { meeting } = homeContent;

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const passwordRef = useRef<TextInput>(null);

  const submit = () => {
    if (submitting) return;
    Keyboard.dismiss();
    setSubmitting(true);
    setTimeout(() => {
      setPassword('');
      signIn();
      router.replace('/');
    }, SIGN_IN_DELAY_MS);
  };

  return (
    <View style={styles.screen}>
      <ReadingRoomBackdrop acquire vivid />

      <KeyboardAvoidingView style={styles.fill} behavior="padding">
        <ScrollView
          style={styles.fill}
          contentContainerStyle={[
            styles.scroll,
            { paddingTop: insets.top + spacing['3xl'], paddingBottom: insets.bottom + spacing.lg },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
        >
          <Reveal index={0} style={styles.logo}>
            <BrandLogo variant="mark" width={136} />
          </Reveal>

          <Reveal index={1} style={styles.heading}>
            <Text style={styles.title} accessibilityRole="header">
              Meeting{'\n'}Portal <Text style={styles.year}>2027</Text>
            </Text>
            <Text style={styles.eyebrow}>
              {meeting.dateRange} · {meeting.city}
            </Text>
            <View style={styles.accentBar} />
          </Reveal>

          <Reveal index={2} style={styles.fields}>
            <SignInField
              label="Username"
              hint={CREDENTIAL_HINT}
              icon="user"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="username"
              textContentType="username"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />
            <SignInField
              ref={passwordRef}
              label="Password"
              hint={CREDENTIAL_HINT}
              icon="lock"
              secure
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="go"
              onSubmitEditing={submit}
            />
          </Reveal>

          <Reveal index={3} style={styles.action}>
            <GlossyButton
              label="Sign In"
              onPress={submit}
              loading={submitting}
              accessibilityHint="Signs in with your ARRS account"
            />
          </Reveal>

          <Reveal index={4} style={styles.center}>
            <Pressable
              onPress={() => setContactOpen(true)}
              style={({ pressed }) => [styles.contact, pressed && styles.pressed]}
              accessibilityRole="button"
              accessibilityLabel="Contact Us"
              hitSlop={6}
            >
              <Feather name="headphones" size={22} color={c.text} />
              <Text style={styles.contactLabel}>Contact Us</Text>
            </Pressable>
          </Reveal>

          {/* Pinned to the foot of the screen, in the viewer-annotation style. */}
          <View style={styles.spacer} />
          <Reveal index={5} style={styles.footer}>
            <View style={styles.footerRule} />
            <View style={styles.footerRow}>
              <Feather name="shield" size={12} color={c.textTertiary} />
              <Text style={styles.footerText}>Secure sign-in · American Roentgen Ray Society</Text>
            </View>
          </Reveal>
        </ScrollView>
      </KeyboardAvoidingView>

      <BottomSheet visible={contactOpen} onClose={() => setContactOpen(false)} title="Contact Us">
        <Text style={styles.sheetText}>
          Need help signing in? Use the same username and password as on the ARRS.org website.
        </Text>
        <Text style={styles.sheetText}>
          Support contact details for the {meeting.title} will appear here.
        </Text>
      </BottomSheet>
    </View>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: c.bg,
    },
    fill: {
      flex: 1,
    },
    scroll: {
      flexGrow: 1,
      paddingHorizontal: spacing['2xl'],
    },
    logo: {
      alignItems: 'center',
    },
    heading: {
      marginTop: spacing['4xl'],
      paddingHorizontal: spacing.md,
    },
    title: {
      ...text.display,
      fontSize: 40,
      lineHeight: 44,
      color: c.text,
    },
    year: {
      color: brand.sky,
    },
    eyebrow: {
      ...text.eyebrow,
      fontSize: 13,
      letterSpacing: 2.6,
      color: c.text,
      marginTop: spacing.lg,
    },
    accentBar: {
      width: 64,
      height: 4,
      borderRadius: 2,
      backgroundColor: brand.sky,
      marginTop: spacing.xl,
    },
    fields: {
      marginTop: 52,
      gap: spacing.md,
    },
    action: {
      marginTop: spacing['3xl'],
    },
    center: {
      alignItems: 'center',
    },
    contact: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: 44,
      marginTop: spacing.xl,
      paddingHorizontal: spacing.sm,
      borderRadius: radius.pill,
    },
    contactLabel: {
      ...text.bodyStrong,
      color: c.text,
    },
    pressed: {
      opacity: 0.6,
    },
    spacer: {
      flexGrow: 1,
      minHeight: spacing['2xl'],
    },
    footer: {
      alignItems: 'center',
      gap: spacing.md,
    },
    footerRule: {
      width: 40,
      height: StyleSheet.hairlineWidth,
      backgroundColor: c.borderStrong,
    },
    footerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs + 2,
    },
    footerText: {
      ...text.annotation,
      fontSize: 10.5,
      color: c.textTertiary,
      textTransform: 'uppercase',
    },
    sheetText: {
      ...text.body,
      color: c.textSecondary,
      marginBottom: spacing.md,
    },
  });
