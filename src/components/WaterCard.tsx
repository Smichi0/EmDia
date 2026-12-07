import { Droplet } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { formatMl } from '@/context/EmDiaContext';
import { colors, fontFamily, radius, spacing } from '@/theme/theme';

interface WaterCardProps {
  totalMl: number;
  goalMl: number;
  percentage: number;
  remainingMl: number;
  onRegisterPress: () => void;
}

export function WaterCard({
  totalMl,
  goalMl,
  percentage,
  remainingMl,
  onRegisterPress,
}: WaterCardProps) {
  const statusText =
    remainingMl > 0
      ? `${percentage}% da meta · faltam ${formatMl(remainingMl)} ml`
      : `${percentage}% da meta · meta atingida!`;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Droplet size={18} color={colors.bluePrimary} strokeWidth={2} />
        <Text style={styles.title}>Água de hoje</Text>
      </View>

      <View style={styles.amountRow}>
        <Text style={styles.amountCurrent}>{formatMl(totalMl)}</Text>
        <Text style={styles.amountGoal}> / {formatMl(goalMl)} ml</Text>
      </View>

      <View
        style={styles.progressTrack}
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: 100, now: percentage }}
      >
        <View style={[styles.progressFill, { width: `${percentage}%` }]} />
      </View>

      <Text style={styles.statusText}>{statusText}</Text>

      <PrimaryButton
        title="Registrar água"
        icon="plus"
        variant="blue"
        onPress={onRegisterPress}
        accessibilityLabel="Registrar água na aba Água"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.blueLight,
    borderRadius: radius.lg,
    padding: spacing.xl,
    gap: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    fontFamily: fontFamily.medium,
    fontSize: 15,
    color: colors.textPrimary,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  amountCurrent: {
    fontFamily: fontFamily.bold,
    fontSize: 32,
    color: colors.bluePrimary,
  },
  amountGoal: {
    fontFamily: fontFamily.medium,
    fontSize: 16,
    color: colors.textSecondary,
  },
  progressTrack: {
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.blueTrack,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: radius.full,
    backgroundColor: colors.bluePrimary,
  },
  statusText: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    color: colors.textSecondary,
  },
});
