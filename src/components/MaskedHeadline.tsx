import React from 'react';
import { EASE, EASE_IN_OUT, prog } from '../lib/motion';
import { FONT_DISPLAY, TRACK_HERO } from '../theme';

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
  stagger = 0.12,
  dur = 1.0,
  size,
  weight = 600,
  color = '#1D1D1F',
  gradient,
  align = 'center',
  tracking = TRACK_HERO,
  lineHeight = 1.06,
  exitAt,
  exitDur = 0.6,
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
        opacity: 1 - exit,
        transform: `translateY(${-exit * size * 0.25}px)`,
        ...style,
      }}
    >
      {lines.map((line, i) => {
        const p = prog(t, at + i * stagger, dur, EASE);
        return (
          <div
            key={i}
            style={{
              overflow: 'hidden',
              paddingBottom: size * 0.14,
              marginBottom: -size * 0.14,
              paddingTop: size * 0.04,
            }}
          >
            <div
              style={{
                transform: `translateY(${(1 - p) * 105}%) scale(${1.045 - 0.045 * p})`,
                transformOrigin: align === 'left' ? 'left bottom' : align === 'right' ? 'right bottom' : 'center bottom',
                opacity: Math.min(1, p * 1.6),
                display: 'block',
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
                        paddingBottom: size * 0.08,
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
}> = ({ t, at, children, dur = 0.8, style }) => {
  const p = prog(t, at, dur, EASE);
  return (
    <span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: '0.12em', marginBottom: '-0.12em', ...style }}>
      <span
        style={{
          display: 'inline-block',
          transform: `translateY(${(1 - p) * 105}%) scale(${1.05 - 0.05 * p})`,
          transformOrigin: 'left bottom',
          opacity: Math.min(1, p * 1.6),
        }}
      >
        {children}
      </span>
    </span>
  );
};
