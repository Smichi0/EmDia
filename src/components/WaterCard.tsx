import { CheckCircle2, Droplet } from 'lucide-react-native';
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
  const isGoalReached = goalMl > 0 && remainingMl <= 0;
  const statusText = isGoalReached
    ? `${percentage}% da meta · Meta diária concluída!`
    : `${percentage}% da meta · faltam ${formatMl(remainingMl)} ml`;

  return (
    <View style={[styles.card, isGoalReached && styles.cardCompleted]}>
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <Droplet
            size={18}
            color={isGoalReached ? colors.greenPrimary : colors.bluePrimary}
            strokeWidth={2}
          />
          <Text style={styles.title}>Água de hoje</Text>
        </View>

        {isGoalReached && (
          <View
            style={styles.completedBadge}
            accessible
            accessibilityLiveRegion="polite"
            accessibilityLabel="Meta de água atingida"
          >
            <CheckCircle2
              size={14}
              color={colors.greenPrimary}
              strokeWidth={2.2}
            />
            <Text style={styles.completedBadgeText}>Meta atingida</Text>
          </View>
        )}
      </View>

      <View
        style={styles.amountRow}
        accessible
        accessibilityLabel={`${formatMl(totalMl)} de ${formatMl(goalMl)} mililitros consumidos hoje`}
      >
        <Text
          style={[
            styles.amountCurrent,
            isGoalReached && styles.amountCurrentCompleted,
          ]}
        >
          {formatMl(totalMl)}
        </Text>
        <Text style={styles.amountGoal}> / {formatMl(goalMl)} ml</Text>
      </View>

      <View
        style={styles.progressTrack}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel="Progresso da meta diária de água"
        accessibilityValue={{
          min: 0,
          max: 100,
          now: percentage,
          text: statusText,
        }}
      >
        <View
          style={[
            styles.progressFill,
            isGoalReached && styles.progressFillCompleted,
            { width: `${percentage}%` },
          ]}
        />
      </View>

      <View style={styles.statusRow} accessibilityLiveRegion="polite">
        {isGoalReached && (
          <CheckCircle2
            size={15}
            color={colors.greenPrimary}
            strokeWidth={2.2}
          />
        )}
        <Text
          style={[
            styles.statusText,
            isGoalReached && styles.statusTextCompleted,
          ]}
        >
          {statusText}
        </Text>
      </View>

      <PrimaryButton
        title="Registrar água"
        icon="plus"
        variant={isGoalReached ? 'green' : 'blue'}
        onPress={onRegisterPress}
        accessibilityLabel="Registrar água na aba Água"
        accessibilityHint="Abre a tela Água para registrar mais consumo de hoje"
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
  cardCompleted: {
    backgroundColor: colors.greenLight,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    fontFamily: fontFamily.medium,
    fontSize: 15,
    color: colors.textPrimary,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  completedBadgeText: {
    fontFamily: fontFamily.semiBold,
    fontSize: 12,
    color: colors.greenPrimary,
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
  amountCurrentCompleted: {
    color: colors.greenPrimary,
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
  progressFillCompleted: {
    backgroundColor: colors.greenPrimary,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusText: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    color: colors.textSecondary,
  },
  statusTextCompleted: {
    fontFamily: fontFamily.semiBold,
    color: colors.greenPrimary,
  },
});
