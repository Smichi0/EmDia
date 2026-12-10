import { Check, Plus } from 'lucide-react-native';
import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, fontFamily, radius, spacing } from '@/theme/theme';

export type PrimaryButtonVariant = 'blue' | 'green' | 'greenLight';
export type PrimaryButtonIcon = 'plus' | 'check' | 'none';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  variant?: PrimaryButtonVariant;
  icon?: PrimaryButtonIcon;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

const VARIANT_STYLES: Record<
  PrimaryButtonVariant,
  { backgroundColor: string; textColor: string }
> = {
  blue: {
    backgroundColor: colors.bluePrimary,
    textColor: colors.white,
  },
  green: {
    backgroundColor: colors.greenPrimary,
    textColor: colors.white,
  },
  greenLight: {
    backgroundColor: colors.greenLight,
    textColor: colors.greenPrimary,
  },
};

export function PrimaryButton({
  title,
  onPress,
  variant = 'blue',
  icon = 'none',
  accessibilityLabel,
  accessibilityHint,
  disabled = false,
  style,
}: PrimaryButtonProps) {
  const palette = VARIANT_STYLES[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: palette.backgroundColor },
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon === 'plus' && (
        <Plus size={18} color={palette.textColor} strokeWidth={2.2} />
      )}
      {icon === 'check' && (
        <Check size={18} color={palette.textColor} strokeWidth={2.2} />
      )}
      <Text style={[styles.label, { color: palette.textColor }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.55,
  },
  label: {
    fontFamily: fontFamily.semiBold,
    fontSize: 15,
  },
});
