import { TextStyle } from 'react-native';

export const colors = {
  background: '#f7f5f2',
  surface: '#ffffff',
  surfaceMuted: '#ede9e3',
  borderSubtle: '#e3ddd6',
  textPrimary: '#1a1a1a',
  textSecondary: '#666666',
  textTertiary: '#888888',
  textStrong: '#000000',
  textInverse: '#ffffff',
  accentPrimary: '#000000',
  accentPositive: '#22c55e',
  accentDanger: '#ef4444',
} as const;

export const spacing = {
  0: 0,
  2: 2,
  4: 4,
  6: 6,
  8: 8,
  12: 12,
  16: 16,
  20: 20,
  24: 24,
  32: 32,
  60: 60,
  100: 100,
} as const;

export const radii = {
  xs: 4,
  sm: 9,
  md: 14,
  lg: 16,
  xl: 30,
} as const;

export const sizes = {
  iconMd: 26,
  iconButton: 28,
  badge: 18,
  paginationDot: 8,
  paginationDotActive: 24,
  flyingImage: 60,
} as const;

export const layout = {
  screenGutter: spacing[16],
  contentGutter: spacing[20],
  gridGap: spacing[16],
  sectionGap: spacing[24],
  detailBottomClearance: spacing[100],
  carouselPaginationBottom: spacing[20],
} as const;

export const shadows = {
  card: '0 2px 8px rgba(0, 0, 0, 0.08)',
  floating: '0 4px 12px rgba(0, 0, 0, 0.3)',
  bottomBar: '0 -4px 20px rgba(0, 0, 0, 0.08)',
} as const;

export const typography = {
  captionStrong: {
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '700',
  },
  overline: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  label: {
    fontSize: 13,
    lineHeight: 16,
  },
  labelStrongCaps: {
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  titleSm: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
  },
  titleMd: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '700',
  },
  titleLg: {
    fontSize: 22,
    lineHeight: 26,
    fontWeight: '700',
  },
  displaySm: {
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '700',
  },
  displayMd: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  body: {
    fontSize: 15,
    lineHeight: 24,
  },
  bodyStrong: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
  },
  button: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '700',
  },
} satisfies Record<string, TextStyle>;
