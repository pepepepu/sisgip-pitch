import React from 'react';

/**
 * Borda de 1px com reflexo de luz deslizante (shimmer especular).
 * sweep: −0.2…1.2 (fora disso, só a hairline estática).
 */
export const SpecularBorder: React.FC<{ radius: number; dk: number; sweep?: number; tint?: number; width?: number }> = ({
  radius,
  dk,
  sweep = -1,
  tint = 0,
  width = 1,
}) => {
  const dark = dk > 0.5;
  const k = Math.max(0, Math.min(1, tint));
  // hairline neutra → azul, interpolada (sem troca brusca de cor)
  const edge = dark
    ? `rgba(${Math.round(255 - 245 * k)},${Math.round(255 - 123 * k)},255,${0.14 + 0.66 * k})`
    : `rgba(${Math.round(10 * k)},${Math.round(132 * k)},${Math.round(255 * k)},${0.1 + 0.55 * k})`;
  const hi = dark ? 'rgba(255,255,255,0.9)' : 'rgba(10,132,255,0.55)';
  const visible = sweep > -0.2 && sweep < 1.2;
  // Anel desenhado com box-shadow inset: segue o raio dos cantos em qualquer
  // renderizador (o truque de mask-composite falhava no Chrome headless).
  const ring: React.CSSProperties = { position: 'absolute', inset: 0, borderRadius: radius, pointerEvents: 'none' };
  const at = sweep * 100;
  const sweepMask = `linear-gradient(120deg, transparent ${at - 16}%, #000 ${at}%, transparent ${at + 16}%)`;
  return (
    <>
      <div style={{ ...ring, boxShadow: `inset 0 0 0 ${width + k}px ${edge}` }} />
      {visible && (
        <div
          style={{
            ...ring,
            boxShadow: `inset 0 0 0 ${width + 0.5}px ${hi}`,
            WebkitMaskImage: sweepMask,
            maskImage: sweepMask,
          }}
        />
      )}
    </>
  );
};

/**
 * <BentoCard/> — cartão de vidro fosco com cantos 28–36px, hairline de 1px,
 * reflexo especular e estado de destaque (azul-safira).
 */
export const BentoCard: React.FC<{
  dk: number;
  radius?: number;
  sweep?: number;
  /** 0–1 destaque ativo (borda azul + brilho) */
  highlight?: number;
  padding?: number | string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ dk, radius = 32, sweep = -1, highlight = 0, padding = 36, style, children }) => {
  const dark = dk > 0.5;
  const bg = dark
    ? 'linear-gradient(180deg, rgba(44,44,48,0.78) 0%, rgba(24,24,27,0.82) 100%)'
    : 'linear-gradient(180deg, #FFFFFF 0%, #FBFBFD 100%)';
  const shadow = dark
    ? `0 30px 80px -30px rgba(0,0,0,0.9), 0 0 ${80 * highlight}px ${-10 + 10 * highlight}px rgba(10,132,255,${0.35 * highlight})`
    : `0 22px 48px -24px rgba(0,0,0,0.26), 0 2px 6px rgba(0,0,0,0.06), 0 0 ${70 * highlight}px -10px rgba(10,132,255,${0.28 * highlight})`;
  return (
    <div
      style={{
        position: 'relative',
        borderRadius: radius,
        background: bg,
        boxShadow: `${shadow}, inset 0 1px 0 ${dark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,1)'}`,
        padding,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {children}
      <SpecularBorder radius={radius} dk={dk} sweep={sweep} tint={highlight} />
    </div>
  );
};
