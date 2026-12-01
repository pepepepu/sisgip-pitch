import React from 'react';
import { DUR, EASE, EASE_IN_OUT, prog } from '../lib/motion';
import { FONT_DISPLAY, TRACK_HERO } from '../theme';

/**
 * Janela de máscara: corta SÓ a base (por onde o texto sobe). Topo e laterais
 * têm folga generosa, então acentos (Á, Ç, ã), descendentes e o leve ajuste de
 * escala nunca são cortados.
 */
const MASK = 'inset(-0.6em -0.35em 0 -0.35em)';
/** folga abaixo da linha de base, dentro da janela (descendentes: g, p, ç) */
const BASE_PAD = 0.24;
/** quanto o texto começa abaixo da janela (em "em") — sempre fora dela */
const RISE = (lineHeight: number) => lineHeight + BASE_PAD + 0.1;

/**
 * <MaskedHeadline/> — entrada por máscara vertical (o texto sobe de dentro de
 * uma "janela" invisível) com leve assentamento de escala. Suporta texto em
 * gradiente metálico e saída suave.
 */
export const MaskedHeadline: React.FC<{
  lines: React.ReactNode[];
  t: number;
  at: number;
  stagger?: number;
  dur?: number;
  size: number;
  weight?: number;
  color?: string;
  gradient?: string;
  align?: 'left' | 'center' | 'right';
  tracking?: string;
  lineHeight?: number;
  exitAt?: number;
  exitDur?: number;
  style?: React.CSSProperties;
}> = ({
  lines,
  t,
  at,
  stagger = DUR.stagger,
  dur = DUR.text,
  size,
  weight = 600,
  color = '#1D1D1F',
  gradient,
  align = 'center',
  tracking = TRACK_HERO,
  lineHeight = 1.1,
  exitAt,
  exitDur = DUR.out,
  style,
}) => {
  const exit = exitAt === undefined ? 0 : prog(t, exitAt, exitDur, EASE_IN_OUT);
  return (
    <div
      style={{
        fontFamily: FONT_DISPLAY,
        fontSize: size,
        fontWeight: weight,
        letterSpacing: tracking,
        lineHeight,
        textAlign: align,
        whiteSpace: 'nowrap',
        opacity: 1 - exit,
        transform: `translateY(${-exit * size * 0.18}px)`,
        ...style,
      }}
    >
      {lines.map((line, i) => {
        const p = prog(t, at + i * stagger, dur, EASE);
        return (
          <div
            key={i}
            style={{
              clipPath: p >= 1 ? undefined : MASK,
              paddingBottom: `${BASE_PAD}em`,
              marginBottom: `-${BASE_PAD}em`,
            }}
          >
            <div
              style={{
                transform: `translateY(${(1 - p) * RISE(lineHeight)}em) scale(${1.03 - 0.03 * p})`,
                transformOrigin: align === 'left' ? 'left bottom' : align === 'right' ? 'right bottom' : 'center bottom',
                opacity: Math.min(1, p * 1.8),
              }}
            >
              <span
                style={
                  gradient
                    ? {
                        backgroundImage: gradient,
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                        // a caixa do gradiente cobre acentos e descendentes
                        padding: '0.12em 0.04em 0.16em',
                        margin: '-0.12em -0.04em -0.16em',
                        display: 'inline-block',
                      }
                    : { color }
                }
              >
                {line}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Palavra/rótulo único com máscara (para micro-tipografia sincronizada à fala). */
export const MaskedWord: React.FC<{
  t: number;
  at: number;
  children: React.ReactNode;
  dur?: number;
  style?: React.CSSProperties;
}> = ({ t, at, children, dur = DUR.word, style }) => {
  const p = prog(t, at, dur, EASE);
  return (
    <span
      style={{
        display: 'inline-block',
        clipPath: p >= 1 ? undefined : MASK,
        verticalAlign: 'bottom',
        paddingBottom: `${BASE_PAD}em`,
        marginBottom: `-${BASE_PAD}em`,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      <span
        style={{
          display: 'inline-block',
          transform: `translateY(${(1 - p) * RISE(1.15)}em) scale(${1.03 - 0.03 * p})`,
          transformOrigin: 'center bottom',
          opacity: Math.min(1, p * 1.8),
        }}
      >
        {children}
      </span>
    </span>
  );
};
