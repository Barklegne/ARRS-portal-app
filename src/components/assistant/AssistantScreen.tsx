import { useEffect, useRef, useState } from "react";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  FlatList,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";

import { LitSurface } from "@/components/common/LitSurface";
import { PressableScale } from "@/components/common/PressableScale";
import { AmbientBackdrop } from "@/components/portal/AmbientBackdrop";
import {
  ASSISTANT_REPLY_DELAY_MS,
  assistantFallback,
  assistantGreeting,
  assistantSuggestions,
  type AssistantSuggestion,
} from "@/data/assistant";
import { homeContent } from "@/data/portal2027";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, screenPadding, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import { brand, type Palette } from "@/theme/palettes";
import type { Mascot } from "@/types/portal";

import { MascotAvatar } from "./MascotAvatar";

interface Message {
  id: string;
  from: "rayven" | "me";
  body: string;
}

let messageCount = 0;
const message = (from: Message["from"], body: string): Message => ({
  id: `m${++messageCount}`,
  from,
  body,
});

/** The glossy blue used by Sign In's primary action, reused for "my" bubbles and Send. */
const GLOSS = ["#3AA6F5", "#1F6FD6", "#1450B4"] as const;
const HERO_AVATAR = 84;
const ROW_AVATAR = 28;

/**
 * Ask Rayven — the meeting assistant, opened from Home's floating mascot.
 * It shares Home's night atmosphere: Rayven's medallion under a
 * soft light, frosted lit-edge bubbles for his replies, glossy blue for the
 * attendee's, and suggested questions as lit-edge rows.
 *
 * UI only: suggestions answer with canned replies, anything typed gets a
 * friendly "still learning" reply after a short pause. Nothing leaves the
 * device.
 */
export function AssistantScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  const reduceMotion = useReducedMotion() ?? false;
  const { mascot, attendee } = homeContent;

  const [messages, setMessages] = useState<Message[]>(() => [
    message("rayven", assistantGreeting(attendee.firstName)),
  ]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const list = useRef<FlatList<Message>>(null);
  const replyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(replyTimer.current), []);

  const ask = (prompt: string, reply: string) => {
    if (typing) return;
    setMessages((current) => [...current, message("me", prompt)]);
    setTyping(true);
    replyTimer.current = setTimeout(() => {
      setMessages((current) => [...current, message("rayven", reply)]);
      setTyping(false);
    }, ASSISTANT_REPLY_DELAY_MS);
  };

  const send = () => {
    const prompt = draft.trim();
    if (!prompt) return;
    setDraft("");
    const match = assistantSuggestions.find(
      (s) => s.prompt.toLowerCase() === prompt.toLowerCase(),
    );
    ask(prompt, match?.reply ?? assistantFallback);
  };

  const asked = new Set(
    messages.filter((m) => m.from === "me").map((m) => m.body),
  );
  const suggestions = assistantSuggestions.filter((s) => !asked.has(s.prompt));
  const entering = reduceMotion ? undefined : FadeInDown.duration(280);
  const canSend = draft.trim().length > 0;

  return (
    <View style={styles.screen}>
      <AmbientBackdrop />

      <View style={styles.topBar}>
        <Text style={styles.topLabel}>ARRS 2027 · Meeting guide</Text>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => pressed && styles.pressed}
          accessibilityRole="button"
          accessibilityLabel="Close"
          hitSlop={8}
        >
          <LitSurface radius={22} contentStyle={styles.close}>
            <Feather name="x" size={18} color={c.text} />
          </LitSurface>
        </Pressable>
      </View>

      <KeyboardAvoidingView
        style={styles.fill}
        behavior="padding"
        keyboardVerticalOffset={56}
      >
        <FlatList
          ref={list}
          style={styles.fill}
          data={messages}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.thread}
          onContentSizeChange={() =>
            messages.length > 1 &&
            list.current?.scrollToEnd({ animated: !reduceMotion })
          }
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={<Hero mascot={mascot} />}
          renderItem={({ item }) =>
            item.from === "me" ? (
              <Animated.View entering={entering} style={styles.mineRow}>
                <LinearGradient
                  colors={GLOSS}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.bubble, styles.mine]}
                >
                  <Text style={styles.mineText}>{item.body}</Text>
                </LinearGradient>
              </Animated.View>
            ) : (
              <Animated.View entering={entering} style={styles.theirsRow}>
                <MascotAvatar mascot={mascot} size={ROW_AVATAR} />
                <LitSurface
                  radius={radius.lg}
                  style={styles.theirsWrap}
                  contentStyle={[styles.bubble, styles.theirs]}
                >
                  <Text style={styles.theirsText}>{item.body}</Text>
                </LitSurface>
              </Animated.View>
            )
          }
          ListFooterComponent={
            typing ? (
              <View
                style={styles.theirsRow}
                accessibilityLabel={`${mascot.name} is typing`}
              >
                <MascotAvatar mascot={mascot} size={ROW_AVATAR} />
                <LitSurface
                  radius={radius.lg}
                  contentStyle={[styles.bubble, styles.theirs, styles.typing]}
                >
                  {[0.9, 0.6, 0.35].map((opacity) => (
                    <View key={opacity} style={[styles.dot, { opacity }]} />
                  ))}
                </LitSurface>
              </View>
            ) : suggestions.length > 0 ? (
              <Suggestions
                suggestions={suggestions}
                onAsk={ask}
                entering={entering}
              />
            ) : null
          }
        />

        <View
          style={[
            styles.composerBar,
            { paddingBottom: insets.bottom + spacing.sm },
          ]}
        >
          <LitSurface radius={radius.pill} contentStyle={styles.composer}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder={`Ask ${mascot.name} anything about the meeting`}
              placeholderTextColor={c.textTertiary}
              style={styles.input}
              returnKeyType="send"
              onSubmitEditing={send}
              submitBehavior="submit"
              accessibilityLabel={`Message ${mascot.name}`}
            />
            <PressableScale
              onPress={send}
              disabled={!canSend}
              scaleTo={0.92}
              style={!canSend && styles.sendDisabled}
              accessibilityRole="button"
              accessibilityLabel="Send"
            >
              <LinearGradient
                colors={GLOSS}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.send}
              >
                <Feather name="arrow-up" size={18} color="#FFFFFF" />
              </LinearGradient>
            </PressableScale>
          </LitSurface>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

/** Rayven's medallion under a soft light, with his title and status. */
function Hero({ mascot }: { mascot: Mascot }) {
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.hero}>
      <View style={styles.heroAvatar}>
        <Svg style={styles.halo} pointerEvents="none">
          <Defs>
            <RadialGradient id="halo" cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor={brand.sky} stopOpacity={0.32} />
              <Stop offset="1" stopColor={brand.sky} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#halo)" />
        </Svg>
        <MascotAvatar mascot={mascot} size={HERO_AVATAR} />
      </View>
      <Text style={styles.heroTitle} accessibilityRole="header">
        Ask {mascot.name}
      </Text>
      <View style={styles.status}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>Your guide to ARRS 2027 in Denver</Text>
      </View>
    </View>
  );
}

interface SuggestionsProps {
  suggestions: AssistantSuggestion[];
  onAsk: (prompt: string, reply: string) => void;
  entering: FadeInDown | undefined;
}

/** Suggested questions as lit-edge rows, under a quiet eyebrow. */
function Suggestions({ suggestions, onAsk, entering }: SuggestionsProps) {
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <Animated.View entering={entering} style={styles.suggestions}>
      <Text style={styles.suggestionsLabel}>Try asking</Text>
      {suggestions.map((s) => (
        <PressableScale
          key={s.id}
          onPress={() => onAsk(s.prompt, s.reply)}
          accessibilityRole="button"
          accessibilityLabel={s.prompt}
        >
          <LitSurface radius={radius.md} contentStyle={styles.suggestion}>
            <View style={styles.suggestionIcon}>
              <Feather name={s.icon} size={15} color={brand.sky} />
            </View>
            <Text style={styles.suggestionText}>{s.prompt}</Text>
            <Feather name="arrow-up-right" size={16} color={c.textTertiary} />
          </LitSurface>
        </PressableScale>
      ))}
    </Animated.View>
  );
}

const HALO = HERO_AVATAR * 2.4;
const DOT = 6;

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: c.bg,
    },
    fill: {
      flex: 1,
    },
    pressed: {
      opacity: 0.6,
    },
    topBar: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: screenPadding,
      paddingTop: spacing.lg,
    },
    topLabel: {
      ...text.annotation,
      fontSize: 10.5,
      textTransform: "uppercase",
      color: c.textTertiary,
    },
    close: {
      width: 42,
      height: 42,
      alignItems: "center",
      justifyContent: "center",
    },
    hero: {
      alignItems: "center",
      paddingTop: spacing.sm,
      paddingBottom: spacing["2xl"],
    },
    heroAvatar: {
      width: HERO_AVATAR,
      height: HERO_AVATAR,
      alignItems: "center",
      justifyContent: "center",
    },
    halo: {
      position: "absolute",
      width: HALO,
      height: HALO,
      left: (HERO_AVATAR - HALO) / 2,
      top: (HERO_AVATAR - HALO) / 2,
    },
    heroTitle: {
      ...text.title1,
      color: c.text,
      marginTop: spacing.lg,
    },
    status: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.xs + 2,
      marginTop: spacing.sm,
    },
    statusDot: {
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: "#3DD68C",
    },
    statusText: {
      ...text.footnote,
      color: c.textSecondary,
    },
    thread: {
      paddingHorizontal: screenPadding,
      paddingBottom: spacing.lg,
      gap: spacing.md,
    },
    bubble: {
      paddingHorizontal: spacing.md + 2,
      paddingVertical: spacing.sm + 3,
    },
    theirsRow: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: spacing.sm,
      paddingRight: "12%",
    },
    theirsWrap: {
      flexShrink: 1,
    },
    theirs: {
      borderBottomLeftRadius: 6,
    },
    theirsText: {
      ...text.callout,
      lineHeight: undefined,
      color: c.text,
    },
    mineRow: {
      alignItems: "flex-end",
      paddingLeft: "18%",
    },
    mine: {
      borderRadius: radius.lg,
      borderBottomRightRadius: 6,
    },
    mineText: {
      ...text.callout,
      lineHeight: undefined,
      color: "#FFFFFF",
    },
    typing: {
      flexDirection: "row",
      gap: 5,
      paddingVertical: spacing.md + 2,
    },
    dot: {
      width: DOT,
      height: DOT,
      borderRadius: DOT / 2,
      backgroundColor: c.text,
    },
    suggestions: {
      marginTop: spacing.lg,
      gap: spacing.sm,
    },
    suggestionsLabel: {
      ...text.eyebrow,
      color: c.heading,
      marginBottom: spacing.xs,
    },
    suggestion: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      minHeight: 52,
      paddingHorizontal: spacing.md,
    },
    suggestionIcon: {
      width: 30,
      height: 30,
      borderRadius: 15,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: `${brand.sky}1F`,
    },
    suggestionText: {
      ...text.footnoteStrong,
      flex: 1,
      color: c.text,
    },
    composerBar: {
      paddingHorizontal: screenPadding,
      paddingTop: spacing.sm,
    },
    composer: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
      paddingLeft: spacing.lg,
      paddingRight: 5,
      paddingVertical: 5,
    },
    input: {
      ...text.callout,
      flex: 1,
      minHeight: 40,
      color: c.text,
    },
    send: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: "center",
      justifyContent: "center",
    },
    sendDisabled: {
      opacity: 0.4,
    },
  });
