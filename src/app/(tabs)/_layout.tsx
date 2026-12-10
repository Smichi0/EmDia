import { Tabs } from 'expo-router';
import { Droplet, Home, Pill } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fontFamily, radius, spacing } from '@/theme/theme';

type TabBarProps = Parameters<
  NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>
>[0];

// Configuração dos nomes, cores e ícones das 3 abas da barra inferior.
const TAB_CONFIG: Record<
  string,
  {
    label: string;
    activeColor: string;
    activeBg: string;
    renderIcon: (color: string) => React.ReactNode;
  }
> = {
  index: {
    label: 'Início',
    activeColor: colors.greenPrimary,
    activeBg: colors.greenLight,
    renderIcon: (color) => <Home size={20} color={color} strokeWidth={2} />,
  },
  agua: {
    label: 'Água',
    activeColor: colors.bluePrimary,
    activeBg: colors.blueLight,
    renderIcon: (color) => <Droplet size={20} color={color} strokeWidth={2} />,
  },
  remedios: {
    label: 'Remédios',
    activeColor: colors.greenPrimary,
    activeBg: colors.greenLight,
    renderIcon: (color) => <Pill size={20} color={color} strokeWidth={2} />,
  },
};

// Barra inferior personalizada com destaque em formato de pílula na aba aberta.
function EmDiaTabBar({ state, emitter, navigateToTab }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.tabBar,
        { paddingBottom: Math.max(insets.bottom, spacing.sm) },
      ]}
    >
      {state.routes.map((route, index) => {
        const config = TAB_CONFIG[route.name];
        if (!config) return null;

        const isFocused = state.index === index;
        const tintColor = isFocused ? config.activeColor : colors.textSecondary;

        const onPress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            accessibilityRole="tab"
            accessibilityState={{ selected: isFocused }}
            accessibilityLabel={`Aba ${config.label}`}
            accessibilityHint={`Ir para a tela ${config.label}`}
            style={styles.tabButton}
          >
            <View
              style={[
                styles.pill,
                isFocused && { backgroundColor: config.activeBg },
              ]}
            >
              {config.renderIcon(tintColor)}
              <Text
                style={[
                  styles.label,
                  { color: tintColor },
                  isFocused && styles.labelActive,
                ]}
              >
                {config.label}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <EmDiaTabBar {...props} />}
    >
      <Tabs.Screen name="index" options={{ title: 'Início' }} />
      <Tabs.Screen name="agua" options={{ title: 'Água' }} />
      <Tabs.Screen name="remedios" options={{ title: 'Remédios' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: 13,
  },
  labelActive: {
    fontFamily: fontFamily.semiBold,
  },
});
