import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BottomSheet } from '@/components/common/BottomSheet';
import { useTheme, useThemedStyles } from '@/preferences/PreferencesProvider';
import { radius, spacing } from '@/theme';
import { text } from '@/theme/fonts';
import type { Palette } from '@/theme/palettes';

type FeatherName = React.ComponentProps<typeof Feather>['name'];

/**
 * Development-only navigation sheet.
 *
 * The entry point is the "Developer menu" row on the More tab, shown only in
 * dev builds. The menu itself is the app's standard bottom sheet, so the debug surface doubles as
 * the reference implementation of the sheet pattern. In release builds the
 * provider renders nothing and `open` is a no-op.
 */
const DevMenuContext = createContext<{ open: () => void }>({ open: () => {} });

export function useDevMenu() {
  return useContext(DevMenuContext);
}

interface DevMenuProviderProps {
  /** Re-mounts the branded splash from wherever you are. */
  onReplaySplash: () => void;
  children: ReactNode;
}

export function DevMenuProvider({ onReplaySplash, children }: DevMenuProviderProps) {
  const [visible, setVisible] = useState(false);
  const open = useCallback(() => setVisible(true), []);
  const close = useCallback(() => setVisible(false), []);
  const value = useMemo(() => ({ open }), [open]);

  return (
    <DevMenuContext.Provider value={value}>
      {children}
      {__DEV__ && (
        <DevSheet visible={visible} onClose={close} onReplaySplash={onReplaySplash} />
      )}
    </DevMenuContext.Provider>
  );
}

function DevSheet({
  visible,
  onClose,
  onReplaySplash,
}: {
  visible: boolean;
  onClose: () => void;
  onReplaySplash: () => void;
}) {
  const router = useRouter();
  const { c } = useTheme();
  const styles = useThemedStyles(makeStyles);

  const destinations: { label: string; icon: FeatherName; go: () => void }[] = [
    { label: 'Replay splash', icon: 'refresh-cw', go: onReplaySplash },
    { label: 'Home', icon: 'home', go: () => router.navigate('/') },
    { label: 'Schedule', icon: 'calendar', go: () => router.navigate('/schedule') },
    { label: 'Explore', icon: 'compass', go: () => router.navigate('/explore') },
    { label: 'More', icon: 'grid', go: () => router.navigate('/more') },
  ];

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Developer">
      <View style={styles.group}>
        {destinations.map(({ label, icon, go }, index) => (
          <Pressable
            key={label}
            onPress={() => {
              onClose();
              go();
            }}
            style={({ pressed }) => [
              styles.row,
              index > 0 && styles.rowDivider,
              pressed && styles.rowPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={label}
          >
            <Feather name={icon} size={17} color={c.textSecondary} />
            <Text style={styles.rowLabel}>{label}</Text>
          </Pressable>
        ))}
      </View>
    </BottomSheet>
  );
}

const makeStyles = (c: Palette) =>
  StyleSheet.create({
    group: {
      backgroundColor: c.surfaceRaised,
      borderRadius: radius.md,
      overflow: 'hidden',
    },
    row: {
      minHeight: 48,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingHorizontal: spacing.lg,
    },
    rowDivider: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: c.border,
    },
    rowPressed: {
      backgroundColor: c.surfacePressed,
    },
    rowLabel: {
      ...text.body,
      color: c.text,
    },
  });
