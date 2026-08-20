import * as Haptics from 'expo-haptics';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { usePressScale } from '@/hooks/usePressScale';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface PressableScaleProps extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
  /** Pressed scale; the default is the app-wide 0.985. */
  scaleTo?: number;
  /**
   * Light haptic on press. Reserved for high-value moments (the hero, sheets)
   * — never on every touchable.
   */
  haptic?: boolean;
}

/**
 * The one press treatment in the app: a small UI-thread scale with a slight
 * opacity dip. Wrapping it once keeps every touchable's feedback identical.
 */
export function PressableScale({
  style,
  scaleTo = 0.985,
  haptic = false,
  onPress,
  ...rest
}: PressableScaleProps) {
  const { animatedStyle, onPressIn, onPressOut } = usePressScale(scaleTo);

  return (
    <AnimatedPressable
      {...rest}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={(event) => {
        if (haptic) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        }
        onPress?.(event);
      }}
      style={[style, animatedStyle]}
    />
  );
}
