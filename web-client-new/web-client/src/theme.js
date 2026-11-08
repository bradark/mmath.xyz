import { createTheme, alpha } from '@mui/material/styles';

export const colors = {
  bg: '#09090b',
  surface: '#111114',
  surfaceRaised: '#17171c',
  border: 'rgba(255, 255, 255, 0.08)',
  borderStrong: 'rgba(255, 255, 255, 0.14)',
  text: '#f4f4f5',
  textMuted: '#a1a1aa',
  textFaint: '#71717a',
  red: '#ef4444',
  redDeep: '#bd2628',
  blue: '#3b82f6',
  gold: '#f5b942',
};

export const gradients = {
  brand: 'linear-gradient(135deg, #ef4444 0%, #bd2628 55%, #7f1d1d 100%)',
  text: 'linear-gradient(90deg, #ffffff 0%, #fca5a5 60%, #ef4444 100%)',
};

const fontFamily = '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: colors.red, dark: colors.redDeep, contrastText: '#fff' },
    secondary: { main: colors.blue },
    background: { default: colors.bg, paper: colors.surface },
    text: { primary: colors.text, secondary: colors.textMuted },
    divider: colors.border,
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily,
    h1: { fontWeight: 800, letterSpacing: '-0.04em' },
    h2: { fontWeight: 800, letterSpacing: '-0.03em' },
    h3: { fontWeight: 700, letterSpacing: '-0.02em' },
    h4: { fontWeight: 700, letterSpacing: '-0.02em' },
    h5: { fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontWeight: 700, letterSpacing: '-0.01em' },
    button: { fontWeight: 600, textTransform: 'none', letterSpacing: 0 },
    overline: { fontWeight: 700, letterSpacing: '0.14em' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: colors.bg,
          backgroundImage:
            'radial-gradient(1200px 600px at 50% -200px, rgba(239, 68, 68, 0.16), transparent 70%)',
          backgroundRepeat: 'no-repeat',
          minHeight: '100vh',
        },
        '::selection': { background: alpha(colors.red, 0.35) },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 12, paddingInline: 20 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          '& .MuiOutlinedInput-notchedOutline': { borderColor: colors.border },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: colors.borderStrong },
        },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        paper: {
          backgroundColor: colors.surfaceRaised,
          border: `1px solid ${colors.border}`,
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        },
        option: {
          fontSize: 14,
          '&.Mui-focused': { backgroundColor: 'rgba(255,255,255,0.06) !important' },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { backgroundColor: colors.surfaceRaised, border: `1px solid ${colors.border}`, fontSize: 12 },
      },
    },
  },
});

export default theme;
