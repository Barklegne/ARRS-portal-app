import { forwardRef, useState } from "react";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";

import { useTheme, useThemedStyles } from "@/preferences/PreferencesProvider";
import { radius, spacing } from "@/theme";
import { text } from "@/theme/fonts";
import type { Palette } from "@/theme/palettes";
import { brand } from "@/theme/palettes";

interface SignInFieldProps extends Omit<
  TextInputProps,
  "style" | "placeholder" | "secureTextEntry"
> {
  label: string;
  /** Helper copy shown inside the field until the attendee types. */
  hint: string;
  icon: keyof typeof Feather.glyphMap;
  /** Message under the field; also turns the border red. */
  error?: string;
  /** Secure entry with a show / hide toggle. */
  secure?: boolean;
}

/**
 * The two-line sign-in field from Discover Roentgen: a leading icon, the
 * label on top and the input beneath it with the helper copy as its
 * placeholder, plus a visibility toggle for passwords. It is built like
 * Home's cards — a dark graded face inside a 1pt edge lit from the top-left —
 * and the edge glows sky blue on focus and turns red on error.
 */
export const SignInField = forwardRef<TextInput, SignInFieldProps>(
  function SignInField(
    {
      label,
      hint,
      icon,
      error,
      secure = false,
      onFocus,
      onBlur,
      ...inputProps
    },
    ref,
  ) {
    const { c } = useTheme();
    const styles = useThemedStyles(makeStyles);
    const [focused, setFocused] = useState(false);
    const [revealed, setRevealed] = useState(false);
    // The lit edge (as on Home's cards) brightens to sky blue on focus.
    const edge: readonly [string, string, string] = error
      ? [ERROR, `${ERROR}80`, ERROR]
      : focused
        ? [brand.sky, `${brand.sky}59`, `${brand.sky}B3`]
        : c.cardEdge;

    return (
      <View>
        <LinearGradient
          colors={edge}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.edge}
        >
          <LinearGradient colors={c.cardFill} style={styles.field}>
            <View style={styles.icon} pointerEvents="none">
              <Feather name={icon} size={22} color={c.text} />
            </View>
            <View style={styles.texts}>
              <Text style={styles.label}>{label}</Text>
              <TextInput
                ref={ref}
                {...inputProps}
                style={styles.input}
                placeholder={hint}
                placeholderTextColor={c.textTertiary}
                selectionColor={brand.sky}
                secureTextEntry={secure && !revealed}
                accessibilityLabel={label}
                accessibilityHint={hint}
                onFocus={(event) => {
                  setFocused(true);
                  onFocus?.(event);
                }}
                onBlur={(event) => {
                  setFocused(false);
                  onBlur?.(event);
                }}
              />
            </View>
            {secure && (
              <Pressable
                onPress={() => setRevealed((value) => !value)}
                hitSlop={8}
                style={styles.toggle}
                accessibilityRole="button"
                accessibilityLabel={
                  revealed ? "Hide password" : "Show password"
                }
              >
                <Feather
                  name={revealed ? "eye" : "eye-off"}
                  size={20}
                  color={c.text}
                />
              </Pressable>
            )}
          </LinearGradient>
        </LinearGradient>
        {error && (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {error}
          </Text>
        )}
      </View>
    );
  },
);

const ERROR = "#FF8F8F";

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    edge: {
      borderRadius: radius.lg,
      padding: 1,
    },
    field: {
      flexDirection: "row",
      alignItems: "center",
      minHeight: 66,
      borderRadius: radius.lg - 1,
      paddingLeft: spacing.xl,
      paddingRight: spacing.xs,
    },
    icon: {
      width: 26,
      alignItems: "center",
      marginRight: spacing.lg,
    },
    texts: {
      flex: 1,
      paddingVertical: spacing.sm + 2,
    },
    label: {
      ...text.bodyStrong,
      color: c.text,
    },
    input: {
      ...text.footnote,
      lineHeight: undefined,
      color: c.text,
      paddingVertical: 2,
      paddingHorizontal: 0,
      marginTop: 2,
    },
    toggle: {
      width: 44,
      height: 44,
      alignItems: "center",
      justifyContent: "center",
    },
    error: {
      ...text.footnote,
      color: ERROR,
      marginTop: spacing.xs + 2,
      marginLeft: spacing.lg,
    },
  });
