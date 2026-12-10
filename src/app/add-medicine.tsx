import { router } from 'expo-router';
import { Clock, Pill, X } from 'lucide-react-native';
import React, { type ComponentRef, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { useEmDia } from '@/context/EmDiaContext';
import { colors, fontFamily, radius, spacing } from '@/theme/theme';

const ERROR_COLOR = '#B91C1C';
const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

interface FormErrors {
  name?: string;
  dosage?: string;
  time?: string;
}

function formatTimeInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) {
    return digits;
  }
  return `${digits.slice(0, 2)}:${digits.slice(2)}`;
}

export default function AddMedicineModal() {
  const { addMedicine } = useEmDia();

  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const dosageInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const timeInputRef = useRef<ComponentRef<typeof TextInput>>(null);

  function clearFieldError(field: keyof FormErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      return { ...prev, [field]: undefined };
    });
  }

  function handleNameChange(value: string) {
    setName(value);
    clearFieldError('name');
  }

  function handleDosageChange(value: string) {
    setDosage(value);
    clearFieldError('dosage');
  }

  function handleTimeChange(value: string) {
    setTime(formatTimeInput(value));
    clearFieldError('time');
  }

  function handleSave() {
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Informe o nome do remédio.';
    }
    if (!dosage.trim()) {
      nextErrors.dosage = 'Informe a dose ou quantidade.';
    }
    if (!TIME_REGEX.test(time.trim())) {
      nextErrors.time = 'Informe um horário válido no formato HH:MM (ex.: 08:00).';
    }

    if (nextErrors.name || nextErrors.dosage || nextErrors.time) {
      setErrors(nextErrors);
      return;
    }

    addMedicine({
      name: name.trim(),
      dosage: dosage.trim(),
      time: time.trim(),
    });
    router.back();
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.headerTextWrap}>
              <Text style={styles.title} accessibilityRole="header">
                Adicionar remédio
              </Text>
              <Text style={styles.subtitle}>
                Registre o nome, a dose e o horário do dia.
              </Text>
            </View>

            <Pressable
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel="Fechar tela de cadastro de remédio"
              accessibilityHint="Fecha o formulário sem salvar alterações"
              hitSlop={8}
              style={({ pressed }) => [
                styles.closeButton,
                pressed && styles.pressed,
              ]}
            >
              <X size={20} color={colors.textPrimary} strokeWidth={2} />
            </Pressable>
          </View>

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Nome do remédio</Text>
              <View
                style={[
                  styles.inputBox,
                  errors.name ? styles.inputBoxError : null,
                ]}
              >
                <Pill size={18} color={colors.greenPrimary} strokeWidth={2} />
                <TextInput
                  value={name}
                  onChangeText={handleNameChange}
                  placeholder="Ex.: Losartana"
                  placeholderTextColor={colors.textSecondary}
                  autoCapitalize="sentences"
                  returnKeyType="next"
                  onSubmitEditing={() => dosageInputRef.current?.focus()}
                  accessibilityLabel="Nome do remédio"
                  accessibilityHint="Digite o nome do remédio que deseja cadastrar"
                  style={styles.input}
                />
              </View>
              {errors.name && (
                <Text style={styles.errorText} accessibilityLiveRegion="polite">
                  {errors.name}
                </Text>
              )}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Dose ou quantidade</Text>
              <View
                style={[
                  styles.inputBox,
                  errors.dosage ? styles.inputBoxError : null,
                ]}
              >
                <TextInput
                  ref={dosageInputRef}
                  value={dosage}
                  onChangeText={handleDosageChange}
                  placeholder="Ex.: 50 mg · 1 comprimido"
                  placeholderTextColor={colors.textSecondary}
                  returnKeyType="next"
                  onSubmitEditing={() => timeInputRef.current?.focus()}
                  accessibilityLabel="Dose ou quantidade"
                  accessibilityHint="Digite a dose ou quantidade do remédio"
                  style={styles.input}
                />
              </View>
              {errors.dosage && (
                <Text style={styles.errorText} accessibilityLiveRegion="polite">
                  {errors.dosage}
                </Text>
              )}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Horário</Text>
              <View
                style={[
                  styles.inputBox,
                  errors.time ? styles.inputBoxError : null,
                ]}
              >
                <Clock size={18} color={colors.greenPrimary} strokeWidth={2} />
                <TextInput
                  ref={timeInputRef}
                  value={time}
                  onChangeText={handleTimeChange}
                  placeholder="Ex.: 14:00"
                  placeholderTextColor={colors.textSecondary}
                  keyboardType="number-pad"
                  maxLength={5}
                  returnKeyType="done"
                  onSubmitEditing={handleSave}
                  accessibilityLabel="Horário do remédio"
                  accessibilityHint="Digite o horário no formato 24 horas, como 14:00"
                  style={styles.input}
                />
              </View>
              <Text style={styles.helperText}>
                Formato 24h (ex.: 08:00, 14:30, 20:00).
              </Text>
              {errors.time && (
                <Text style={styles.errorText} accessibilityLiveRegion="polite">
                  {errors.time}
                </Text>
              )}
            </View>
          </View>

          <View style={styles.actions}>
            <PrimaryButton
              title="Salvar remédio"
              icon="check"
              variant="green"
              onPress={handleSave}
              accessibilityLabel="Salvar remédio"
              accessibilityHint="Valida os campos e adiciona o remédio à lista do dia"
            />

            <Pressable
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel="Cancelar cadastro e voltar"
              accessibilityHint="Descarta o preenchimento e volta para a tela Remédios"
              style={({ pressed }) => [
                styles.cancelButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.cancelLabel}>Cancelar</Text>
            </Pressable>
          </View>

          <Text style={styles.disclaimer}>
            Dados fictícios. O EmDia não recomenda remédios ou doses; apenas
            registra o que você informa.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    padding: spacing.xl,
    gap: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  headerTextWrap: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: 24,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: colors.textSecondary,
  },
  closeButton: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: {
    gap: spacing.lg,
  },
  fieldGroup: {
    gap: spacing.xs,
  },
  label: {
    fontFamily: fontFamily.semiBold,
    fontSize: 14,
    color: colors.textPrimary,
  },
  inputBox: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  inputBoxError: {
    borderColor: ERROR_COLOR,
  },
  input: {
    flex: 1,
    minHeight: 48,
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: colors.textPrimary,
  },
  helperText: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  errorText: {
    fontFamily: fontFamily.medium,
    fontSize: 13,
    color: ERROR_COLOR,
  },
  actions: {
    gap: spacing.sm,
  },
  cancelButton: {
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  cancelLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: 15,
    color: colors.textSecondary,
  },
  pressed: {
    opacity: 0.85,
  },
  disclaimer: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
});
