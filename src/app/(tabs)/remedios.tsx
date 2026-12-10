import { router } from 'expo-router';
import { CheckCircle2, Pill } from 'lucide-react-native';
import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MedicineItem } from '@/components/MedicineItem';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useEmDia } from '@/context/EmDiaContext';
import { colors, fontFamily, radius, spacing } from '@/theme/theme';

export default function RemediosScreen() {
  const { medicines, takenMedicinesCount, markMedicineTaken } = useEmDia();

  const sortedMedicines = useMemo(
    () => [...medicines].sort((a, b) => a.time.localeCompare(b.time)),
    [medicines]
  );

  const allMedicinesTaken =
    sortedMedicines.length > 0 &&
    takenMedicinesCount === sortedMedicines.length;
  const summaryText = `Hoje · ${takenMedicinesCount} de ${sortedMedicines.length} tomados`;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <FlatList
        data={sortedMedicines}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MedicineItem medicine={item} onMarkTaken={markMedicineTaken} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <View style={styles.header}>
              <Text style={styles.title} accessibilityRole="header">
                Remédios
              </Text>
              <Text
                style={[
                  styles.summary,
                  allMedicinesTaken && styles.summaryCompleted,
                ]}
              >
                {summaryText}
              </Text>
            </View>

            {allMedicinesTaken && (
              <View
                style={styles.completedBanner}
                accessible
                accessibilityLiveRegion="polite"
                accessibilityLabel="Todos os remédios de hoje foram tomados. Você concluiu todos os horários cadastrados para hoje."
              >
                <View style={styles.completedIconBox}>
                  <CheckCircle2
                    size={20}
                    color={colors.greenPrimary}
                    strokeWidth={2.2}
                  />
                </View>
                <View style={styles.completedTextWrap}>
                  <Text style={styles.completedTitle}>
                    Todos os remédios tomados!
                  </Text>
                  <Text style={styles.completedSubtitle}>
                    Você concluiu todos os horários cadastrados para hoje.
                  </Text>
                </View>
              </View>
            )}
          </View>
        }
        ListEmptyComponent={
          <View
            style={styles.emptyCard}
            accessible
            accessibilityLabel="Nenhum remédio cadastrado. Toque em Adicionar remédio para registrar o primeiro horário do dia."
          >
            <View style={styles.emptyIconBox}>
              <Pill size={22} color={colors.greenPrimary} strokeWidth={2} />
            </View>
            <Text style={styles.emptyTitle}>Nenhum remédio cadastrado</Text>
            <Text style={styles.emptySubtitle}>
              Toque em Adicionar remédio para registrar o primeiro horário do
              dia.
            </Text>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <PrimaryButton
              title="Adicionar remédio"
              icon="plus"
              variant="greenLight"
              onPress={() => router.push('/add-medicine')}
              accessibilityLabel="Adicionar novo remédio"
              accessibilityHint="Abre o formulário para cadastrar um novo remédio"
            />
            <Text style={styles.disclaimer}>
              Dados fictícios. O EmDia não recomenda remédios ou doses; apenas
              registra o que você informa.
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
  headerBlock: {
    gap: spacing.md,
    marginBottom: spacing.xs,
  },
  header: {
    gap: spacing.xs,
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: 28,
    color: colors.textPrimary,
  },
  summary: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: colors.textSecondary,
  },
  summaryCompleted: {
    fontFamily: fontFamily.semiBold,
    color: colors.greenPrimary,
  },
  completedBanner: {
    backgroundColor: colors.greenLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  completedIconBox: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedTextWrap: {
    flex: 1,
    gap: 2,
  },
  completedTitle: {
    fontFamily: fontFamily.semiBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  completedSubtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  emptyCard: {
    backgroundColor: colors.greenLight,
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
  footer: {
    marginTop: spacing.xs,
    gap: spacing.md,
  },
  disclaimer: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
});
