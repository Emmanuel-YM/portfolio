// Custom color palette - toned-down yellow with sophisticated neutrals
export const palette = {
  primary: {
    main: '#D4A843', // Muted golden yellow
    light: '#E8C875',
    dark: '#B08A2E',
    contrastText: '#1A1A1A',
  },
  secondary: {
    main: '#2D3748', // Charcoal blue-gray
    light: '#4A5568',
    dark: '#1A202C',
    contrastText: '#FFFFFF',
  },
  background: {
    default: '#FAFAF8', // Warm off-white
    paper: '#FFFFFF',
    subtle: '#F5F5F0', // Subtle cream for sections
    dark: '#1A1A1A', // For dark sections
  },
  text: {
    primary: '#1A1A1A', // Near black
    secondary: '#4A5568', // Medium gray
    disabled: '#A0AEC0',
    hint: '#718096',
  },
  accent: {
    teal: '#319795', // Cool accent for contrast
    tealLight: '#4FD1C5',
    tealDark: '#285E61',
  },
  divider: 'rgba(0, 0, 0, 0.08)',
  success: {
    main: '#48BB78',
    light: '#68D391',
    dark: '#2F855A',
  },
  grey: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
} as const;

export type PaletteType = typeof palette;
