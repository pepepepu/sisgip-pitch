import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { EASE, EASE_IN, EASE_IN_OUT, lerp, prog, useT } from '../lib/motion';
import { plusPath } from './PlusSymbol';

/**
 * Transição de assinatura: a próxima cena é revelada por dentro de um "+"
 * que cresce até atravessar a câmera. Uma borda luminosa contorna o "+".
 * `from`/`dur` em segundos do relógio da cena (entre cenas: from = −lead).
 */
export const PlusReveal: React.FC<{ from: number; dur: number; edge?: 'dark' | 'light'; children: React.ReactNode }> = ({
  from,
  dur,
  edge = 'dark',
  children,
}) => {
  const t = useT();
  const { width, height } = useVideoConfig();
  const raw = prog(t, from, dur, (n) => n);
  if (raw <= 0) return null;
  if (raw >= 1) return <>{children}</>;
  const p = EASE_IN_OUT(raw);
  // crescimento exponencial: de um "+" pequeno até cobrir a tela inteira
  const size = 36 * Math.pow(9000 / 36, p);
  const d = plusPath(width / 2, height / 2, size, 0.3);
  const inner = lerp(1.14, 1, EASE(raw));
  const glowOpacity = (1 - prog(raw, 0.55, 0.45, (n) => n)) * Math.min(1, raw * 6);
  const strokeCol = edge === 'dark' ? 'rgba(255,255,255,0.95)' : 'rgba(10,132,255,0.9)';
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `path('${d}')` }}>
        <AbsoluteFill style={{ transform: `scale(${inner})` }}>{children}</AbsoluteFill>
      </AbsoluteFill>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0, overflow: 'visible', opacity: glowOpacity }}>
        <defs>
          <filter id={`prg${Math.round(from * 100)}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={10} />
          </filter>
        </defs>
        <path d={d} fill="none" stroke="#0A84FF" strokeWidth={14} opacity={0.7} filter={`url(#prg${Math.round(from * 100)})`} />
        <path d={d} fill="none" stroke={strokeCol} strokeWidth={2} />
      </svg>
    </AbsoluteFill>
  );
};

/** Dissolve com leve desfoque e assentamento de escala. */
export const FadeReveal: React.FC<{ lead: number; children: React.ReactNode }> = ({ lead, children }) => {
  const t = useT();
  const raw = prog(t, -lead, lead, (n) => n);
  if (raw >= 1) return <>{children}</>;
  const p = EASE(raw);
  return (
    <AbsoluteFill style={{ opacity: p, transform: `scale(${lerp(1.025, 1, p)})`, filter: `blur(${(1 - p) * 10}px)` }}>
      {children}
    </AbsoluteFill>
  );
};

/**
 * Saída da cena: "empurrão" de câmera para dentro (escala + escurecimento)
 * nos últimos `dur` segundos — vende a sensação de atravessar o "+".
 */
export const ExitPush: React.FC<{ at: number; dur: number; mode: 'plus' | 'fade' | 'cut'; children: React.ReactNode }> = ({
  at,
  dur,
  mode,
  children,
}) => {
  const t = useT();
  if (mode === 'cut' || dur <= 0) return <>{children}</>;
  const p = prog(t, at, dur, EASE_IN);
  if (p <= 0) return <>{children}</>;
  const scale = mode === 'plus' ? lerp(1, 1.22, p) : lerp(1, 0.985, p);
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})`, filter: mode === 'plus' ? `brightness(${1 - p * 0.35})` : undefined }}>
      {children}
    </AbsoluteFill>
  );
};
