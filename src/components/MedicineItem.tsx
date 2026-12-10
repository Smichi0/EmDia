import { Clock, Pill } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, fontFamily, radius, spacing } from '@/theme/theme';
import type { Medicine } from '@/types/emdia';

interface MedicineItemProps {
  medicine: Medicine;
  onMarkTaken?: (id: string) => void;
}

export function MedicineItem({ medicine, onMarkTaken }: MedicineItemProps) {
  const isTaken = medicine.taken;
  const statusLabel = isTaken ? 'Tomado' : 'Pendente';

  return (
    <View style={[styles.card, isTaken ? styles.cardTaken : styles.cardPending]}>
      <View
        style={styles.topRow}
        accessible
        accessibilityLabel={`${medicine.name}, ${medicine.dosage}, às ${medicine.time}, ${statusLabel}`}
      >
        <View style={styles.infoBlock}>
          <View style={styles.titleRow}>
            <Text style={styles.name}>{medicine.name}</Text>
            <View
              style={[
                styles.badge,
                isTaken ? styles.badgeTaken : styles.badgePending,
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  isTaken ? styles.badgeTextTaken : styles.badgeTextPending,
                ]}
              >
                {statusLabel}
              </Text>
            </View>
          </View>

          <Text style={styles.dosage}>{medicine.dosage}</Text>

          <View style={styles.timeRow}>
            <Clock size={14} color={colors.greenPrimary} strokeWidth={2} />
            <Text style={styles.time}>{medicine.time}</Text>
          </View>
        </View>

        <View
          style={[
            styles.iconBox,
            isTaken ? styles.iconBoxTaken : styles.iconBoxPending,
          ]}
        >
          <Pill size={20} color={colors.greenPrimary} strokeWidth={2} />
        </View>
      </View>

      {!isTaken && onMarkTaken && (
        <PrimaryButton
          title="Marcar como tomado"
          icon="check"
          variant="green"
          onPress={() => onMarkTaken(medicine.id)}
          accessibilityLabel={`Marcar ${medicine.name} das ${medicine.time} como tomado`}
          accessibilityHint="Registra este remédio como tomado hoje"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
  },
  cardPending: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTaken: {
    backgroundColor: colors.greenLight,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  infoBlock: {
    flex: 1,
    gap: spacing.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  name: {
    fontFamily: fontFamily.bold,
    fontSize: 17,
    color: colors.textPrimary,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  badgePending: {
    backgroundColor: colors.badgePendingBg,
  },
  badgeTaken: {
    backgroundColor: colors.white,
  },
  badgeText: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
  },
  badgeTextPending: {
    color: colors.textSecondary,
  },
  badgeTextTaken: {
    color: colors.greenPrimary,
  },
  dosage: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    color: colors.textSecondary,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  time: {
    fontFamily: fontFamily.semiBold,
    fontSize: 14,
    color: colors.greenPrimary,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxPending: {
    backgroundColor: colors.greenLight,
  },
  iconBoxTaken: {
    backgroundColor: colors.white,
  },
});
