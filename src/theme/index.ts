import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import { palette } from './palette';
import { typography } from './typography';
import { components } from './components';

declare module '@mui/material/styles' {
  interface TypeBackground {
    subtle: string;
    dark: string;
  }

  interface Palette {
    accent: {
      teal: string;
      tealLight: string;
      tealDark: string;
    };
  }

  interface PaletteOptions {
    accent?: {
      teal?: string;
      tealLight?: string;
      tealDark?: string;
    };
  }
}

const baseTheme = createTheme({
  palette: {
    mode: 'light',
    primary: palette.primary,
    secondary: palette.secondary,
    background: {
      default: palette.background.default,
      paper: palette.background.paper,
      subtle: palette.background.subtle,
      dark: palette.background.dark,
    },
    text: palette.text,
    divider: palette.divider,
    success: palette.success,
    grey: palette.grey,
    accent: palette.accent,
  },
  typography,
  components,
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});

export const theme = responsiveFontSizes(baseTheme, {
  breakpoints: ['sm', 'md', 'lg'],
  factor: 2,
});

export { palette };
