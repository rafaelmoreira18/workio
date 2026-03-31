export const radii = {
  none: 0,
  sm: 6,
  md: 10,
  card: 14,
  lg: 18,
  xl: 24,
  full: 9999,
} as const;

export type RadiiKey = keyof typeof radii;
