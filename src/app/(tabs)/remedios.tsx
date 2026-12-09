import { router } from 'expo-router';
import { Pill } from 'lucide-react-native';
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
          <View style={styles.header}>
            <Text style={styles.title} accessibilityRole="header">
              Remédios
            </Text>
            <Text style={styles.summary}>{summaryText}</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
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
  header: {
    gap: spacing.xs,
    marginBottom: spacing.xs,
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
