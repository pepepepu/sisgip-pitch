import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, mix } from '../theme';

/**
 * Fundo da cena. dk 0 = Apple claro (#F5F5F7), 1 = Apple Pro escuro.
 * No escuro, iluminação radial ambiente muito sutil em azul-safira/índigo.
 */
export const Stage: React.FC<{
  dk: number;
  t: number;
  darkBase?: string;
  ambient?: number;
  children?: React.ReactNode;
}> = ({ dk, t, darkBase = C.dark.bg, ambient = 1, children }) => {
  const bg = mix(C.light.bg, darkBase, dk);
  const a = dk * ambient;
  const x1 = 28 + Math.sin(t * 0.12) * 4;
  const y1 = 18 + Math.cos(t * 0.1) * 3;
  const x2 = 74 + Math.cos(t * 0.09) * 4;
  const y2 = 86 + Math.sin(t * 0.11) * 3;
  return (
    <AbsoluteFill style={{ background: bg, overflow: 'hidden' }}>
      {a > 0.01 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(60% 55% at ${x1}% ${y1}%, rgba(10,132,255,${0.13 * a}) 0%, rgba(10,132,255,0) 70%), radial-gradient(55% 60% at ${x2}% ${y2}%, rgba(94,92,230,${0.12 * a}) 0%, rgba(94,92,230,0) 70%)`,
          }}
        />
      )}
      {dk < 0.99 && (
        <AbsoluteFill
          style={{
            opacity: 1 - dk,
            background: 'radial-gradient(70% 60% at 50% 0%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 70%)',
          }}
        />
      )}
      {children}
    </AbsoluteFill>
  );
};
