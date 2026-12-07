import { Pill } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fontFamily, radius, spacing } from '@/theme/theme';

export default function RemediosScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.title}>Remédios</Text>
        <Text style={styles.subtitle}>Controle dos horários do dia.</Text>

        <View style={styles.placeholderCard}>
          <Pill size={28} color={colors.greenPrimary} strokeWidth={2} />
          <Text style={styles.placeholderTitle}>Em desenvolvimento</Text>
          <Text style={styles.placeholderText}>
            Aqui entrarão a lista de remédios ordenada por horário, o botão
            Adicionar remédio e o modal de cadastro.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    padding: spacing.xl,
    gap: spacing.md,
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
  placeholderCard: {
    marginTop: spacing.lg,
    backgroundColor: colors.greenLight,
    borderRadius: radius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  placeholderTitle: {
    fontFamily: fontFamily.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  placeholderText: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
