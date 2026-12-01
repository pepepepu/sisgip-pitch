import { interpolateColors } from 'remotion';

/** Paleta Apple (claro / escuro "Pro"). */
export const C = {
  light: {
    bg: '#F5F5F7',
    surface: '#FFFFFF',
    text: '#1D1D1F',
    text2: '#6E6E73',
    hairline: 'rgba(0,0,0,0.06)',
    hairlineStrong: 'rgba(0,0,0,0.10)',
  },
  dark: {
    bg: '#000000',
    bg2: '#161617',
    bg3: '#0A0A0C',
    surface: '#1C1C1E',
    text: '#FFFFFF',
    text2: '#A1A1A6',
    hairline: 'rgba(255,255,255,0.12)',
    hairlineStrong: 'rgba(255,255,255,0.18)',
  },
  blue: '#0A84FF',
  indigo: '#5E5CE6',
  chroma: '#00FF00',
} as const;

/** Pilha tipográfica pedida: SF Pro Display → sistema Apple → Inter Display (embutida). */
export const FONT_DISPLAY =
  '"SF Pro Display", -apple-system, BlinkMacSystemFont, "SISGIP Inter Display", "Inter Display", Inter, "Helvetica Neue", Arial, sans-serif';
export const FONT_TEXT =
  '"SF Pro Text", -apple-system, BlinkMacSystemFont, "SISGIP Inter", Inter, "Helvetica Neue", Arial, sans-serif';
export const FONT_MONO = '"SF Mono", ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace';

/** Tracking fechado para títulos grandes. */
export const TRACK_HERO = '-0.04em';
export const TRACK_TITLE = '-0.03em';
export const TRACK_BODY = '-0.01em';

/**
 * Tema contínuo: dk = 0 (claro) … 1 (escuro). Permite cruzar Light ↔ Dark
 * suavemente sem trocar componentes.
 */
export const mix = (light: string, dark: string, dk: number) =>
  dk <= 0 ? light : dk >= 1 ? dark : interpolateColors(dk, [0, 1], [light, dark]);

export const themeAt = (dk: number) => ({
  dk,
  bg: mix(C.light.bg, C.dark.bg, dk),
  surface: mix(C.light.surface, C.dark.surface, dk),
  text: mix(C.light.text, C.dark.text, dk),
  text2: mix(C.light.text2, C.dark.text2, dk),
  hairline: mix(C.light.hairline, C.dark.hairline, dk),
  hairlineStrong: mix(C.light.hairlineStrong, C.dark.hairlineStrong, dk),
});

export type Theme = ReturnType<typeof themeAt>;

/** Gradiente metálico suave para tipografia no escuro. */
export const METAL_GRADIENT = 'linear-gradient(180deg, #FFFFFF 0%, #E8E8ED 45%, #A1A1A6 100%)';
export const INK_GRADIENT = 'linear-gradient(180deg, #1D1D1F 0%, #3A3A3C 100%)';
export const BLUE_GRADIENT = 'linear-gradient(120deg, #0A84FF 0%, #5E5CE6 100%)';
