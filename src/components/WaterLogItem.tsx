import { Droplet } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { formatMl } from '@/context/EmDiaContext';
import { colors, fontFamily, radius, spacing } from '@/theme/theme';
import type { WaterLog } from '@/types/emdia';

interface WaterLogItemProps {
  item: WaterLog;
}

export function WaterLogItem({ item }: WaterLogItemProps) {
  const formattedAmount = `${formatMl(item.amountMl)} ml`;

  return (
    <View
      style={styles.card}
      accessible
      accessibilityLabel={`${formatMl(item.amountMl)} mililitros registrados às ${item.time}`}
    >
      <View style={styles.leftGroup}>
        <View style={styles.iconBox}>
          <Droplet size={20} color={colors.bluePrimary} strokeWidth={2} />
        </View>
        <Text style={styles.amount}>{formattedAmount}</Text>
      </View>

      <Text style={styles.time}>{item.time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  leftGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  amount: {
    fontFamily: fontFamily.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  time: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    color: colors.textSecondary,
  },
});
