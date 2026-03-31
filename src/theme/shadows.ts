import { Platform } from 'react-native';

const shadow = (elevation: number, opacity: number) =>
  Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: elevation / 2 },
      shadowOpacity: opacity,
      shadowRadius: elevation,
    },
    android: {
      elevation,
    },
    default: {},
  });

export const shadows = {
  none: {},
  sm: shadow(2, 0.06),
  md: shadow(4, 0.08),
  lg: shadow(8, 0.1),
  xl: shadow(16, 0.12),
} as const;

export type ShadowKey = keyof typeof shadows;
