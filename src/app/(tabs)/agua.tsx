import { CheckCircle2 } from 'lucide-react-native';
import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatMl, useEmDia } from '@/context/EmDiaContext';
import { colors, fontFamily, radius, spacing } from '@/theme/theme';

const WATER_AMOUNTS = [200, 300, 500] as const;

export default function AguaScreen() {
  const { isReady, waterTotalMl, waterGoalMl, waterPercentage, addWater } =
    useEmDia();

  const isGoalReached = waterGoalMl > 0 && waterPercentage >= 100;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title} accessibilityRole="header">
            Água
          </Text>
          <Text style={styles.subtitle}>Sua hidratação, no seu ritmo.</Text>
        </View>

        <View
          style={styles.summary}
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={
            isReady ? 'Consumo de água de hoje' : 'Carregando consumo de água'
          }
          accessibilityState={{ busy: !isReady }}
          accessibilityLiveRegion="polite"
          accessibilityValue={
            isReady
              ? {
                  min: 0,
                  max: 100,
                  now: waterPercentage,
                  text: isGoalReached
                    ? `${formatMl(waterTotalMl)} de ${formatMl(waterGoalMl)} mililitros, 100% da meta, meta diária atingida`
                    : `${formatMl(waterTotalMl)} de ${formatMl(waterGoalMl)} mililitros, ${waterPercentage}% da meta`,
                }
              : undefined
          }
        >
          {isReady ? (
            <>
              <Text
                style={[styles.total, isGoalReached && styles.totalCompleted]}
              >
                {formatMl(waterTotalMl)} ml
              </Text>
              <Text style={styles.goal}>de {formatMl(waterGoalMl)} ml</Text>
              {isGoalReached ? (
                <View style={styles.goalReachedBadge}>
                  <CheckCircle2
                    size={15}
                    color={colors.greenPrimary}
                    strokeWidth={2.2}
                  />
                  <Text style={styles.goalReachedText}>
                    Meta diária atingida · 100%
                  </Text>
                </View>
              ) : (
                <Text style={styles.percentage}>
                  {waterPercentage}% da meta
                </Text>
              )}
            </>
          ) : (
            <ActivityIndicator color={colors.bluePrimary} />
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Registrar água
          </Text>
          <View style={styles.shortcutRow}>
            {WATER_AMOUNTS.map((amountMl) => (
              <Pressable
                key={amountMl}
                onPress={() => addWater(amountMl)}
                disabled={!isReady}
                accessibilityRole="button"
                accessibilityLabel={`Registrar ${amountMl} mililitros de água`}
                accessibilityHint="Adiciona esta quantidade ao consumo de água de hoje"
                accessibilityState={{ disabled: !isReady }}
                style={({ pressed }) => [
                  styles.shortcutButton,
                  pressed && styles.shortcutPressed,
                  !isReady && styles.shortcutDisabled,
                ]}
              >
                <Text style={styles.shortcutLabel}>+{amountMl} ml</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Integrante 3: adicionar o histórico de hoje com FlatList. */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.xl,
    gap: spacing.xxl,
  },
  header: {
    gap: spacing.sm,
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: 28,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: colors.textSecondary,
  },
  summary: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 112,
    paddingVertical: spacing.lg,
    gap: spacing.xs,
  },
  total: {
    fontFamily: fontFamily.semiBold,
    fontSize: 32,
    color: colors.bluePrimary,
    textAlign: 'center',
  },
  totalCompleted: {
    color: colors.greenPrimary,
  },
  goal: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  percentage: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    color: colors.bluePrimary,
    textAlign: 'center',
  },
  goalReachedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.greenLight,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    marginTop: spacing.xs,
  },
  goalReachedText: {
    fontFamily: fontFamily.semiBold,
    fontSize: 13,
    color: colors.greenPrimary,
  },
  section: {
    gap: spacing.md,
  },
  sectionTitle: {
    fontFamily: fontFamily.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  shortcutRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  shortcutButton: {
    flex: 1,
    minHeight: 48,
    backgroundColor: colors.blueLight,
    borderRadius: radius.md,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shortcutPressed: {
    backgroundColor: colors.blueTrack,
  },
  shortcutDisabled: {
    opacity: 0.55,
  },
  shortcutLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: 15,
    color: colors.bluePrimary,
    textAlign: 'center',
  },
});
