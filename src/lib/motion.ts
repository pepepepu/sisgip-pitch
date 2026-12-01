import { Easing, interpolate } from 'remotion';

export { SceneClock, useAbsT, useT } from './clock';

/** Curva "Apple": desaceleração longa e elegante, sem overshoot. */
export const EASE = Easing.bezier(0.22, 1, 0.36, 1);
/** Entrada/saída simétrica para movimentos de câmera. */
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
/** Aceleração para saídas e zoom atravessando a câmera. */
export const EASE_IN = Easing.bezier(0.55, 0, 0.9, 0.35);

/**
 * Durações padrão do filme (segundos). Todas as cenas usam estes valores para
 * que entradas, destaques e saídas tenham o mesmo "peso" de movimento.
 */
export const DUR = {
  /** entrada de cartão/janela/bloco */
  in: 0.9,
  /** entrada de texto mascarado (títulos) */
  text: 0.9,
  /** entrada de palavra isolada sincronizada à fala */
  word: 0.6,
  /** saída de bloco */
  out: 0.5,
  /** acender/apagar destaque */
  hl: 0.35,
  /** intervalo entre itens de um mesmo grupo */
  stagger: 0.1,
  /** troca de bloco dentro da cena (crossfade) */
  swap: 0.6,
} as const;

/** Progresso 0→1 entre start e start+dur (segundos) com curva. */
export const prog = (t: number, start: number, dur: number, easing: (n: number) => number = EASE) =>
  interpolate(t, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

/** Entra em [inAt, inAt+inDur] e sai em [outAt, outAt+outDur]. */
export const inOut = (t: number, inAt: number, inDur: number, outAt: number, outDur: number) =>
  Math.min(prog(t, inAt, inDur), 1 - prog(t, outAt, outDur, EASE_IN_OUT));

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

/** Ruído suave determinístico (soma de senos) 0–1, útil para respiração/ondas. */
export const smoothNoise = (t: number, seed = 0) =>
  (Math.sin(t * 1.7 + seed * 12.9898) * 0.5 +
    Math.sin(t * 3.1 + seed * 78.233) * 0.3 +
    Math.sin(t * 5.3 + seed * 3.1) * 0.2) *
    0.5 +
  0.5;

/** Pseudo-aleatório determinístico 0–1. */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Janela de destaque suave: acende em `at` e apaga em `until` (ambos com
 * DUR.hl). Use com `mix()` para cores — nunca troque cor por limiar (> 0.5),
 * isso causa "piscadas" secas.
 */
export const highlight = (t: number, at: number, until?: number) =>
  prog(t, at, DUR.hl, EASE) * (until === undefined || !Number.isFinite(until) ? 1 : 1 - prog(t, until, DUR.hl, EASE_IN_OUT));
