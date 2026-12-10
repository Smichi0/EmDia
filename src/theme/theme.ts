// Cores, espaçamentos, bordas e fontes usadas em todo o app para manter o mesmo visual.
export const colors = {
  greenPrimary: '#1F7F76',
  greenLight: '#E8F3F1',
  bluePrimary: '#2B74C4',
  blueLight: '#ECF5FD',
  blueTrack: '#D6E8FA',
  textPrimary: '#17333A',
  textSecondary: '#6B7B80',
  background: '#F9FBFB',
  white: '#FFFFFF',
  border: '#E5ECEE',
  badgePendingBg: '#EEF2F4',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
} as const;

export const fontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

export const theme = {
  colors,
  spacing,
  radius,
  fontFamily,
} as const;
