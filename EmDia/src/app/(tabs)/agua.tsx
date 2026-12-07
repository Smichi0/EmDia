import { Droplet } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fontFamily, radius, spacing } from '@/theme/theme';

export default function AguaScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.title}>Água</Text>
        <Text style={styles.subtitle}>Sua hidratação, no seu ritmo.</Text>

        <View style={styles.placeholderCard}>
          <Droplet size={28} color={colors.bluePrimary} strokeWidth={2} />
          <Text style={styles.placeholderTitle}>Em desenvolvimento</Text>
          <Text style={styles.placeholderText}>
            Aqui entrarão o resumo numérico, os atalhos (+200 ml, +300 ml, +500
            ml) e o histórico de hoje.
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
    backgroundColor: colors.blueLight,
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
