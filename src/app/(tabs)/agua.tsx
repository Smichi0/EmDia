import { CheckCircle2, Droplet } from 'lucide-react-native';
import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { WaterLogItem } from '@/components/WaterLogItem';
import { formatMl, useEmDia } from '@/context/EmDiaContext';
import { colors, fontFamily, radius, spacing } from '@/theme/theme';

const WATER_AMOUNTS = [200, 300, 500] as const;

export default function AguaScreen() {
  const {
    isReady,
    waterLogs,
    waterTotalMl,
    waterGoalMl,
    waterPercentage,
    addWater,
  } = useEmDia();

  const isGoalReached = waterGoalMl > 0 && waterPercentage >= 100;
  const logsCountLabel =
    waterLogs.length === 1
      ? '1 registro'
      : `${waterLogs.length} registros`;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <FlatList
        data={waterLogs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <WaterLogItem item={item} />}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerContent}>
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

            <View style={styles.historyHeader}>
              <Text style={styles.sectionTitle} accessibilityRole="header">
                Histórico de hoje
              </Text>
              <Text
                style={styles.historyCount}
                accessibilityLabel={`${logsCountLabel} de água hoje`}
              >
                {logsCountLabel}
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View
            style={styles.emptyCard}
            accessible
            accessibilityLabel="Nenhum registro hoje. Use os atalhos acima para registrar sua hidratação de hoje."
          >
            <View style={styles.emptyIconBox}>
              <Droplet size={22} color={colors.bluePrimary} strokeWidth={2} />
            </View>
            <Text style={styles.emptyTitle}>Nenhum registro hoje</Text>
            <Text style={styles.emptySubtitle}>
              Use os atalhos acima para registrar sua hidratação de hoje.
            </Text>
          </View>
        }
      />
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
    gap: spacing.md,
  },
  headerContent: {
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
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  historyCount: {
    fontFamily: fontFamily.medium,
    fontSize: 13,
    color: colors.textSecondary,
  },
  emptyCard: {
    backgroundColor: colors.blueLight,
    borderRadius: radius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  emptyIconBox: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontFamily: fontFamily.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
