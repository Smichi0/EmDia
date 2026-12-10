import { router } from 'expo-router';
import { CheckCircle2, Pill, RotateCcw, Sun } from 'lucide-react-native';
import React from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MedicineItem } from '@/components/MedicineItem';
import { WaterCard } from '@/components/WaterCard';
import { useEmDia } from '@/context/EmDiaContext';
import { colors, fontFamily, radius, spacing } from '@/theme/theme';

// Monta a data atual no formato curto em português (ex.: "Qui, 10 dez").
function formatTodayLabel(): string {
  const weekdays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const months = [
    'jan',
    'fev',
    'mar',
    'abr',
    'mai',
    'jun',
    'jul',
    'ago',
    'set',
    'out',
    'nov',
    'dez',
  ];
  const now = new Date();
  return `${weekdays[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]}`;
}

export default function HomeScreen() {
  const {
    isReady,
    waterTotalMl,
    waterGoalMl,
    waterPercentage,
    waterRemainingMl,
    medicines,
    nextMedicine,
    takenMedicinesCount,
    markMedicineTaken,
    resetDay,
  } = useEmDia();

  const allMedicinesTaken =
    medicines.length > 0 && takenMedicinesCount === medicines.length;

  function handleResetDay() {
    Alert.alert(
      'Reiniciar dia',
      'Isso vai zerar os registros de água de hoje e marcar todos os remédios como pendentes. Deseja continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Reiniciar',
          style: 'destructive',
          onPress: resetDay,
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <Text style={styles.brand}>EmDia</Text>
            <Text style={styles.date}>{formatTodayLabel()}</Text>
          </View>

          <View style={styles.greetingRow}>
            <Text style={styles.greeting} accessibilityRole="header">
              Olá, Marina
            </Text>
            <Sun size={22} color="#EAB308" strokeWidth={2} />
          </View>

          <Text style={styles.subtitle}>Um cuidado de cada vez.</Text>
        </View>

        <WaterCard
          totalMl={waterTotalMl}
          goalMl={waterGoalMl}
          percentage={waterPercentage}
          remainingMl={waterRemainingMl}
          onRegisterPress={() => router.navigate('/agua')}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Próximo remédio
          </Text>

          {nextMedicine ? (
            <MedicineItem
              medicine={nextMedicine}
              onMarkTaken={markMedicineTaken}
            />
          ) : allMedicinesTaken ? (
            <View
              style={styles.completedCard}
              accessible
              accessibilityLiveRegion="polite"
              accessibilityLabel={`Todos os remédios de hoje foram tomados. Você concluiu ${takenMedicinesCount} de ${medicines.length} horários.`}
            >
              <View style={styles.completedIconBox}>
                <CheckCircle2
                  size={22}
                  color={colors.greenPrimary}
                  strokeWidth={2.2}
                />
              </View>
              <View style={styles.emptyTextWrap}>
                <View style={styles.completedTitleRow}>
                  <Text style={styles.emptyTitle}>Tudo em dia por hoje</Text>
                  <View style={styles.completedBadge}>
                    <Text style={styles.completedBadgeText}>Concluído</Text>
                  </View>
                </View>
                <Text style={styles.emptySubtitle}>
                  Todos os {medicines.length} remédios de hoje foram tomados.
                </Text>
              </View>
            </View>
          ) : (
            <View
              style={styles.emptyCard}
              accessible
              accessibilityLabel="Nenhum remédio cadastrado. Cadastre seus horários na aba Remédios."
            >
              <View style={styles.emptyIconBox}>
                <Pill size={20} color={colors.greenPrimary} strokeWidth={2} />
              </View>
              <View style={styles.emptyTextWrap}>
                <Text style={styles.emptyTitle}>Nenhum remédio cadastrado</Text>
                <Text style={styles.emptySubtitle}>
                  Cadastre seus horários na aba Remédios para acompanhar por
                  aqui.
                </Text>
              </View>
            </View>
          )}
        </View>

        <View style={styles.footerNoteRow} accessible>
          <CheckCircle2
            size={16}
            color={colors.textSecondary}
            strokeWidth={2}
          />
          <Text style={styles.footerNote}>
            Metas e horários informados por você. Seus registros, todos em um só
            lugar.
          </Text>
        </View>

        <Pressable
          onPress={handleResetDay}
          disabled={!isReady}
          accessibilityRole="button"
          accessibilityLabel="Reiniciar dia"
          accessibilityHint="Abre uma confirmação para zerar o consumo de água de hoje e marcar os remédios como pendentes"
          accessibilityState={{ disabled: !isReady }}
          style={({ pressed }) => [
            styles.resetButton,
            pressed && styles.resetButtonPressed,
            !isReady && styles.resetButtonDisabled,
          ]}
        >
          <RotateCcw size={16} color={colors.textSecondary} strokeWidth={2} />
          <Text style={styles.resetButtonText}>Reiniciar dia</Text>
        </Pressable>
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
    gap: spacing.xl,
  },
  header: {
    gap: spacing.xs,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  brand: {
    fontFamily: fontFamily.bold,
    fontSize: 18,
    color: colors.greenPrimary,
  },
  date: {
    fontFamily: fontFamily.medium,
    fontSize: 13,
    color: colors.textSecondary,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  greeting: {
    fontFamily: fontFamily.bold,
    fontSize: 26,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: colors.textSecondary,
  },
  section: {
    gap: spacing.md,
  },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 17,
    color: colors.textPrimary,
  },
  completedCard: {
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
  completedTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  completedBadge: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  completedBadgeText: {
    fontFamily: fontFamily.semiBold,
    fontSize: 12,
    color: colors.greenPrimary,
  },
  emptyCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  emptyIconBox: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.greenLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTextWrap: {
    flex: 1,
    gap: 2,
  },
  emptyTitle: {
    fontFamily: fontFamily.semiBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  emptySubtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    color: colors.textSecondary,
  },
  footerNoteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
  footerNote: {
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  resetButton: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  resetButtonPressed: {
    opacity: 0.8,
  },
  resetButtonDisabled: {
    opacity: 0.55,
  },
  resetButtonText: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    color: colors.textSecondary,
  },
});
