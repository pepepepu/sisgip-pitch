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
  const base = dk > 0.5 ? `rgba(255,255,255,${0.12 + tint * 0.25})` : `rgba(0,0,0,${0.06 + tint * 0.04})`;
  const tintCol = `rgba(10,132,255,${0.25 + tint * 0.55})`;
  const edge = tint > 0.01 ? tintCol : base;
  const hi = dk > 0.5 ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,1)';
  const visible = sweep > -0.2 && sweep < 1.2;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: radius,
        padding: width,
        background: visible
          ? `linear-gradient(120deg, ${edge} 0%, ${edge} ${sweep * 100 - 14}%, ${hi} ${sweep * 100}%, ${edge} ${sweep * 100 + 14}%, ${edge} 100%)`
          : edge,
        WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
        pointerEvents: 'none',
      }}
    />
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
    : `0 24px 60px -32px rgba(0,0,0,0.22), 0 2px 6px rgba(0,0,0,0.03), 0 0 ${70 * highlight}px -10px rgba(10,132,255,${0.28 * highlight})`;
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
