export const colors = {
  // Brand
  primary: '#0F6E56',
  cta: '#1D9E75',
  lightAccent: '#9FE1CB',
  surfaceTint: '#E1F5EE',
  background: '#F7F9F8',

  // Rating / Status
  ratingText: '#BA7517',
  ratingBg: '#FAEEDA',

  // Freelance badge
  freelanceBadgeText: '#0C447C',
  freelanceBadgeBg: '#E6F1FB',

  // Card
  cardBorder: '#C8E4D8',
  cardBackground: '#FFFFFF',

  // Topbar
  topbar: '#0F6E56',

  // Neutral
  white: '#FFFFFF',
  black: '#000000',
  gray100: '#F5F5F5',
  gray200: '#E0E0E0',
  gray300: '#BDBDBD',
  gray400: '#9E9E9E',
  gray500: '#757575',
  gray600: '#616161',
  gray700: '#424242',
  gray800: '#212121',

  // Semantic
  error: '#D32F2F',
  errorBg: '#FFEBEE',
  success: '#2E7D32',
  successBg: '#E8F5E9',
  warning: '#F57C00',
  warningBg: '#FFF3E0',

  // Status badges
  available: '#1D9E75',
  availableBg: '#E1F5EE',
  busy: '#BA7517',
  busyBg: '#FAEEDA',
  sponsored: '#0C447C',
  sponsoredBg: '#E6F1FB',

  // Text
  textPrimary: '#1A1A1A',
  textSecondary: '#616161',
  textDisabled: '#9E9E9E',
  textOnPrimary: '#FFFFFF',

  // Input
  inputBorder: '#C8E4D8',
  inputFocusBorder: '#1D9E75',
  inputBackground: '#FFFFFF',
  inputPlaceholder: '#9E9E9E',

  // Transparent
  transparent: 'transparent',
} as const;

export type ColorKey = keyof typeof colors;
