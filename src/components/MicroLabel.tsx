import React from 'react';
import { EASE, prog } from '../lib/motion';
import { C, FONT_TEXT } from '../theme';
import { PlusGlyph } from './PlusSymbol';

/** Micro-etiqueta translúcida com "+" — aparece sincronizada à palavra falada. */
export const MicroLabel: React.FC<{
  text: string;
  t: number;
  at: number;
  dk: number;
  /** 0–1 destaque (a palavra está sendo dita agora) */
  active?: number;
  size?: number;
  style?: React.CSSProperties;
}> = ({ text, t, at, dk, active = 0, size = 22, style }) => {
  const p = prog(t, at, 0.7, EASE);
  const dark = dk > 0.5;
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size * 0.45,
        height: size * 2.1,
        padding: `0 ${size * 0.9}px 0 ${size * 0.7}px`,
        borderRadius: 999,
        background: dark ? `rgba(44,44,48,${0.78})` : 'rgba(255,255,255,0.92)',
        boxShadow: dark
          ? `inset 0 0 0 1px rgba(255,255,255,${0.12 + active * 0.3}), 0 14px 30px -14px rgba(0,0,0,0.8), 0 0 ${active * 30}px rgba(10,132,255,${active * 0.45})`
          : `inset 0 0 0 1px rgba(0,0,0,0.10), 0 12px 28px -16px rgba(0,0,0,0.25), 0 0 0 ${active * 2}px rgba(10,132,255,${active * 0.5})`,
        fontFamily: FONT_TEXT,
        fontSize: size,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        color: dark ? C.dark.text : C.light.text,
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px) scale(${0.94 + 0.06 * p})`,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      <PlusGlyph size={size * 0.72} glow={0.3 + active * 0.7} />
      {text}
    </div>
  );
};

/** Pequeno sobretítulo (eyebrow) em caixa normal, cor secundária. */
export const Eyebrow: React.FC<{ children: React.ReactNode; color: string; size?: number; style?: React.CSSProperties }> = ({
  children,
  color,
  size = 24,
  style,
}) => (
  <div style={{ fontFamily: FONT_TEXT, fontSize: size, fontWeight: 600, letterSpacing: '-0.005em', color, ...style }}>{children}</div>
);
