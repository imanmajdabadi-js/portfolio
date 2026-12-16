export type Theme = 'dark' | 'light';

export const DEFAULT_THEME: Theme = 'dark';

/** Foundations §6.1. Mirrors the CSS variables in globals.css (kept in sync by the contrast test). */
export const palette = {
  dark: {
    bg: '#07080C',
    surface: '#10131A',
    'surface-2': '#171B25',
    text: '#EDEFF5',
    // #9096A8 (was #8A90A2): keeps scrolled, partially faded copy >= 4.5:1 on --bg in dark mode.
    muted: '#9096A8',
    line: '#2A3040',
    accent: '#6C8CFF',
    'accent-2': '#3EE6C4',
    danger: '#FF6B6B',
    success: '#3EE6C4',
  },
  light: {
    bg: '#F3EEE4',
    surface: '#FBF8F2',
    'surface-2': '#E9E2D4',
    text: '#1B1D24',
    muted: '#5E5A52',
    line: '#D5CCBA',
    accent: '#2F4BD6',
    'accent-2': '#0F9D82',
    danger: '#C62828',
    success: '#0F7A63',
  },
} as const satisfies Record<Theme, Record<string, string>>;

export type TokenName = keyof (typeof palette)['dark'];

export function isTheme(value: unknown): value is Theme {
  return value === 'dark' || value === 'light';
}

function channel(v: number): number {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG 2.x contrast ratio between two opaque hex colors. */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
