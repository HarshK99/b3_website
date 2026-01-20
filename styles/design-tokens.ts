// Design Tokens - Single source of truth for design system

export const colors = {
  // Semantic colors derived from logo colors
  // Neutral base: #333333 (dark gray)
  // Accent: #fcae18 (golden orange)

  // Backgrounds - darkest neutrals
  background: '#1a1a1a', // Derived darker from #333333
  surface: '#333333', // Primary neutral base
  surfaceSecondary: '#4a4a4a', // Lighter surface for cards/hover

  // Text - high contrast on dark
  text: '#ffffff', // Primary text
  textSecondary: '#cccccc', // Secondary text (lighter gray)
  textTertiary: '#999999', // Tertiary text

  // Borders and dividers
  border: '#666666', // Subtle borders
  borderSecondary: '#808080', // Lighter borders

  // Accent - brand color with variants
  accent: {
    50: '#fef7ed', // Very light
    100: '#fef3c7', // Light
    200: '#fde68a', // Lighter
    300: '#fcd34d', // Light
    400: '#fbbf24', // Medium light
    500: '#fcae18', // Brand accent
    600: '#d97706', // Darker
    700: '#b45309', // Even darker
    800: '#92400e', // Dark
    900: '#78350f', // Very dark
  },

  // Neutral grays for additional needs
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d8',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },

  // Legacy primary kept for compatibility
  primary: {
    50: '#fef7ed',
    100: '#fef3c7',
    500: '#fcae18',
    600: '#d97706',
    900: '#78350f',
  },
};

export const typography = {
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    heading: ['Poppins', 'system-ui', 'sans-serif'],
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.625,
  },
};

export const spacing = {
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  6: '1.5rem',
  8: '2rem',
  12: '3rem',
  16: '4rem',
  24: '6rem',
};

export const borderRadius = {
  none: '0',
  sm: '0.125rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  full: '9999px',
};

export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
};