import { Platform } from 'react-native';

const fontFamily = Platform.select({
  ios: 'Inter',
  android: 'Inter',
  default: 'Inter, system-ui, sans-serif',
});

export const typography = {
  fontFamily: {
    regular: fontFamily,
    semiBold: fontFamily,
  },
  fontWeight: {
    regular: '400' as const,
    semiBold: '600' as const,
  },
  fontSize: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;
