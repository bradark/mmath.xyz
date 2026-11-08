import { createTheme } from '@mui/material/styles';

// Raw palettes per color mode. The active palette is written to CSS variables on :root
// (see createAppTheme), and components reference them through `colors` below, so
// switching modes re-skins the whole UI without touching component code.
export const palettes = {
  dark: {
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
    fill1: 'rgba(255, 255, 255, 0.02)',
    fill2: 'rgba(255, 255, 255, 0.035)',
    fill3: 'rgba(255, 255, 255, 0.06)',
    glow: 'rgba(239, 68, 68, 0.16)',
    gradText: 'linear-gradient(90deg, #ffffff 0%, #fca5a5 60%, #ef4444 100%)',
    shadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
  },
  light: {
    bg: '#f5f5f7',
    surface: '#ffffff',
    surfaceRaised: '#ffffff',
    border: 'rgba(0, 0, 0, 0.08)',
    borderStrong: 'rgba(0, 0, 0, 0.16)',
    text: '#111113',
    textMuted: '#52525b',
    textFaint: '#86868f',
    red: '#dc2626',
    redDeep: '#b91c1c',
    blue: '#2563eb',
    gold: '#b7791f',
    fill1: 'rgba(0, 0, 0, 0.02)',
    fill2: 'rgba(0, 0, 0, 0.035)',
    fill3: 'rgba(0, 0, 0, 0.06)',
    glow: 'rgba(220, 38, 38, 0.10)',
    gradText: 'linear-gradient(90deg, #18181b 0%, #b91c1c 55%, #dc2626 100%)',
    shadow: '0 20px 40px rgba(0, 0, 0, 0.12)',
  },
};

const kebab = (k) => k.replace(/[A-Z0-9]/g, (c) => `-${c.toLowerCase()}`);
const cssVar = (k) => `var(--${kebab(k)})`;
const cssVars = (palette) => Object.fromEntries(Object.entries(palette).map(([k, v]) => [`--${kebab(k)}`, v]));

// Mode-agnostic tokens for use in `sx`. Each resolves to the active palette at paint time.
export const colors = Object.fromEntries(Object.keys(palettes.dark).map((k) => [k, cssVar(k)]));

export const gradients = {
  brand: `linear-gradient(135deg, ${colors.red} 0%, ${colors.redDeep} 55%, #7f1d1d 100%)`,
  text: colors.gradText,
};

// Drop-in replacement for MUI's alpha() that works with CSS variables.
export const alpha = (color, a) => `color-mix(in srgb, ${color} ${Math.round(a * 100)}%, transparent)`;

const fontFamily = '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

export function createAppTheme(mode = 'dark') {
  const p = palettes[mode] || palettes.dark;

  return createTheme({
    palette: {
      mode,
      primary: { main: p.red, dark: p.redDeep, contrastText: '#fff' },
      secondary: { main: p.blue },
      background: { default: p.bg, paper: p.surface },
      text: { primary: p.text, secondary: p.textMuted },
      divider: p.border,
    },
    shape: { borderRadius: 8 },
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
          ':root': { ...cssVars(p), colorScheme: mode },
          body: {
            backgroundColor: colors.bg,
            backgroundImage: `radial-gradient(1200px 600px at 50% -200px, ${colors.glow}, transparent 70%)`,
            backgroundRepeat: 'no-repeat',
            minHeight: '100vh',
            transition: 'background-color .3s ease, color .3s ease',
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
          root: { borderRadius: 8, paddingInline: 20 },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            backgroundColor: colors.fill2,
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
            boxShadow: colors.shadow,
          },
          option: {
            fontSize: 14,
            '&.Mui-focused': { backgroundColor: `${colors.fill3} !important` },
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: colors.surfaceRaised,
            color: colors.text,
            border: `1px solid ${colors.borderStrong}`,
            boxShadow: colors.shadow,
            fontSize: 12,
          },
          arrow: { color: colors.surfaceRaised },
        },
      },
    },
  });
}

export default createAppTheme('dark');
