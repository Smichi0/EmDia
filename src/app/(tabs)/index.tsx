import { router } from 'expo-router';
import { CheckCircle2, Sun } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MedicineItem } from '@/components/MedicineItem';
import { WaterCard } from '@/components/WaterCard';
import { useEmDia } from '@/context/EmDiaContext';
import { colors, fontFamily, radius, spacing } from '@/theme/theme';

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
    waterTotalMl,
    waterGoalMl,
    waterPercentage,
    waterRemainingMl,
    nextMedicine,
    markMedicineTaken,
  } = useEmDia();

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
            <Text style={styles.greeting}>Olá, Marina</Text>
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
          <Text style={styles.sectionTitle}>Próximo remédio</Text>

          {nextMedicine ? (
            <MedicineItem
              medicine={nextMedicine}
              onMarkTaken={markMedicineTaken}
            />
          ) : (
            <View style={styles.emptyCard}>
              <CheckCircle2
                size={22}
                color={colors.greenPrimary}
                strokeWidth={2}
              />
              <View style={styles.emptyTextWrap}>
                <Text style={styles.emptyTitle}>Tudo em dia por hoje</Text>
                <Text style={styles.emptySubtitle}>
                  Nenhum remédio pendente no momento.
                </Text>
              </View>
            </View>
          )}
        </View>

        <View style={styles.footerNoteRow}>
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
  emptyCard: {
    backgroundColor: colors.greenLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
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
});
