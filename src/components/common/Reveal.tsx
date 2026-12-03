import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { durations, easings, staggerStep } from '@/theme';

/**
 * Coordinates the Splash → Home handoff.
 *
 * `revealed` flips true the moment the branded splash begins its exit — not
 * when it finishes — so the Home cascade is already running underneath the
 * dissolve and the user perceives one continuous experience. Screens outside
 * that choreography get the default `true` and render immediately.
 */
const RevealContext = createContext(true);

export function RevealProvider({ revealed, children }: { revealed: boolean; children: ReactNode }) {
  return <RevealContext.Provider value={revealed}>{children}</RevealContext.Provider>;
}

/** True once the splash has begun its exit — for effects that should start on reveal. */
export function useRevealed(): boolean {
  return useContext(RevealContext);
}

interface RevealProps {
  /** Position in the cascade; each step adds a small stagger delay. */
  index?: number;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

/**
 * One item of the entry cascade: a 12px rise and fade, staggered by `index`.
 * Runs when the provider reveals (and re-runs if the splash is replayed from
 * the dev menu); respects Reduce Motion by appearing in place.
 */
export function Reveal({ index = 0, style, children }: RevealProps) {
  const revealed = useContext(RevealContext);
  const reduceMotion = useReducedMotion() ?? false;
  const progress = useSharedValue(0);

  useEffect(() => {
    if (!revealed) {
      progress.value = 0;
      return;
    }
    progress.value = reduceMotion
      ? 1
      : withDelay(
          index * staggerStep,
          withTiming(1, { duration: durations.gentle + 120, easing: easings.enter }),
        );
  }, [index, progress, reduceMotion, revealed]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 12 }],
  }));

  return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
}
