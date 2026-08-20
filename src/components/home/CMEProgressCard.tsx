import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/common/PressableScale';
import { ProgressBar } from '@/components/common/ProgressBar';
import { SectionHeading } from '@/components/common/SectionHeading';
import { surfaceStyles } from '@/components/common/Surface';
import { colors, spacing, typography } from '@/theme';
import type { CmeProgress } from '@/types/meeting';

interface CMEProgressCardProps {
  cme: CmeProgress;
  onContinue: () => void;
}

/**
 * CME as an editorial progress strip, not a dashboard KPI: one large light
 * numeral, one thin gold bar (progress is one of gold's few sanctioned
 * roles), and a quiet supporting line. The whole strip continues claiming.
 */
export function CMEProgressCard({ cme, onContinue }: CMEProgressCardProps) {
  const fraction = cme.total > 0 ? cme.claimed / cme.total : 0;
  const percent = Math.round(fraction * 100);
  const remaining = cme.total - cme.claimed;

  return (
    <View>
      <SectionHeading title="CME credits" />

      <PressableScale
        onPress={onContinue}
        style={[surfaceStyles.inset, styles.card]}
        accessibilityRole="button"
        accessibilityLabel={`CME progress: ${cme.claimed} of ${cme.total} credits claimed, ${percent} percent. Continue claiming credits`}
      >
        <View style={styles.numbersRow}>
          <Text style={styles.numbers}>
            <Text style={styles.claimed}>{cme.claimed}</Text>
            <Text style={styles.total}>{` / ${cme.total} credits`}</Text>
          </Text>
          <Text style={styles.percent}>{`${percent}%`}</Text>
        </View>

        <ProgressBar
          progress={fraction}
          height={5}
          trackColor={colors.mistPressed}
          accessibilityLabel="CME credits claimed"
        />

        <View style={styles.footerRow}>
          <Text style={styles.remaining}>
            {`${remaining} credit${remaining === 1 ? '' : 's'} remaining`}
          </Text>
          <View style={styles.continueRow}>
            <Text style={styles.continueLabel}>Continue</Text>
            <Feather name="chevron-right" size={15} color={colors.ink700} />
          </View>
        </View>
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  numbersRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  numbers: {
    // Baseline trick: the nested spans align on the shared text baseline.
    ...typography.metric,
    color: colors.textPrimary,
  },
  claimed: {
    fontVariant: ['tabular-nums'],
  },
  total: {
    ...typography.body,
    color: colors.textSecondary,
  },
  percent: {
    ...typography.footnote,
    fontWeight: '500',
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
    marginBottom: 2,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  remaining: {
    ...typography.footnote,
    color: colors.textSecondary,
  },
  continueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 1,
  },
  continueLabel: {
    ...typography.footnote,
    fontWeight: '600',
    color: colors.ink700,
  },
});
