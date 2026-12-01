import React, { useId } from 'react';
import { C } from '../theme';

type Pt = [number, number];

/** Polígono com cantos arredondados (curvas quadráticas — acabamento "squircle"). */
export const roundedPolygon = (pts: Pt[], radii: number[]): string => {
  const n = pts.length;
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const l1 = Math.hypot(p0[0] - p1[0], p0[1] - p1[1]);
    const l2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const r = Math.min(radii[i], l1 / 2, l2 / 2);
    const a: Pt = [p1[0] + ((p0[0] - p1[0]) / l1) * r, p1[1] + ((p0[1] - p1[1]) / l1) * r];
    const b: Pt = [p1[0] + ((p2[0] - p1[0]) / l2) * r, p1[1] + ((p2[1] - p1[1]) / l2) * r];
    d += `${i === 0 ? 'M' : 'L'}${a[0].toFixed(2)} ${a[1].toFixed(2)} Q${p1[0].toFixed(2)} ${p1[1].toFixed(2)} ${b[0].toFixed(2)} ${b[1].toFixed(2)} `;
  }
  return d + 'Z';
};

/**
 * Caminho SVG do "+" arquitetônico.
 * @param size       largura total do símbolo
 * @param thickness  espessura do braço (fração do tamanho)
 * @param endRadius  raio das pontas (fração da espessura)
 */
export const plusPath = (cx: number, cy: number, size: number, thickness = 0.3, endRadius = 0.42, innerRadius = 0.18) => {
  const h = size / 2;
  const a = (size * thickness) / 2;
  const re = a * 2 * endRadius;
  const ri = a * 2 * innerRadius;
  const pts: Pt[] = [
    [-a, -h], [a, -h], [a, -a], [h, -a], [h, a], [a, a],
    [a, h], [-a, h], [-a, a], [-h, a], [-h, -a], [-a, -a],
  ].map(([x, y]) => [cx + x, cy + y] as Pt);
  const radii = [re, re, ri, re, re, ri, re, re, ri, re, re, ri];
  return roundedPolygon(pts, radii);
};

export type PlusVariant = 'glass-dark' | 'glass-light' | 'solid' | 'line';

/**
 * <PlusSymbol/> — o protagonista visual do SISGIP+.
 * Vidro fosco, borda especular, núcleo luminoso e brilho azul/prata.
 */
export const PlusSymbol: React.FC<{
  size: number;
  variant?: PlusVariant;
  /** 0–1 intensidade do halo externo */
  glow?: number;
  /** 0–1 intensidade do núcleo luminoso central */
  core?: number;
  /** -0.3…1.3 posição do reflexo especular deslizante (fora de 0–1 = invisível) */
  sweep?: number;
  rotate?: number;
  thickness?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ size, variant = 'glass-dark', glow = 0.6, core = 0.6, sweep = -1, rotate = 0, thickness = 0.3, color, style }) => {
  const uid = useId().replace(/:/g, '');
  const pad = size * 0.5; // espaço para o halo
  const box = size + pad * 2;
  const c = box / 2;
  const d = plusPath(c, c, size, thickness);
  const sw = Math.max(1, size / 160);

  if (variant === 'solid' || variant === 'line') {
    const col = color ?? C.blue;
    const sid = `g${uid}`;
    return (
      <svg
        width={size}
        height={size}
        viewBox={`${pad} ${pad} ${size} ${size}`}
        style={{ display: 'block', overflow: 'visible', transform: `rotate(${rotate}deg)`, ...style }}
      >
        {glow > 0 && (
          <>
            <defs>
              <filter id={sid} x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation={size * 0.16} />
              </filter>
            </defs>
            <path d={d} fill={col} opacity={glow * 0.6} filter={`url(#${sid})`} />
          </>
        )}
        <path
          d={d}
          fill={variant === 'solid' ? col : 'none'}
          stroke={variant === 'line' ? col : 'none'}
          strokeWidth={variant === 'line' ? Math.max(1.2, size / 40) : 0}
        />
      </svg>
    );
  }

  const dark = variant === 'glass-dark';
  const sweepPos = sweep * 1.6 - 0.3;

  return (
    <svg
      width={box}
      height={box}
      viewBox={`0 0 ${box} ${box}`}
      style={{
        display: 'block',
        overflow: 'visible',
        margin: -pad,
        transform: `rotate(${rotate}deg)`,
        ...style,
      }}
    >
      <defs>
        <linearGradient id={`fill${uid}`} x1="0" y1="0" x2="1" y2="1">
          {dark ? (
            <>
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.26" />
              <stop offset="0.45" stopColor="#9DB8FF" stopOpacity="0.10" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.05" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="1" stopColor="#E9ECF3" stopOpacity="0.92" />
            </>
          )}
        </linearGradient>
        <linearGradient id={`edge${uid}`} x1="0" y1="0" x2="1" y2="1">
          {dark ? (
            <>
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.14" />
              <stop offset="1" stopColor="#8FB8FF" stopOpacity="0.55" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="1" stopColor="#000000" stopOpacity="0.10" />
            </>
          )}
        </linearGradient>
        <radialGradient id={`core${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={core} />
          <stop offset="0.22" stopColor="#8EC5FF" stopOpacity={core * 0.75} />
          <stop offset="0.6" stopColor={C.blue} stopOpacity={core * 0.25} />
          <stop offset="1" stopColor={C.indigo} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`sweep${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset={Math.max(0, sweepPos - 0.12)} stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset={Math.min(1, Math.max(0, sweepPos))} stopColor="#FFFFFF" stopOpacity={dark ? 0.55 : 0.9} />
          <stop offset={Math.min(1, sweepPos + 0.12)} stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <filter id={`halo${uid}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation={size * 0.16} />
        </filter>
        <filter id={`shadow${uid}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation={size * 0.06} />
        </filter>
        <clipPath id={`clip${uid}`}>
          <path d={d} />
        </clipPath>
      </defs>

      {/* Halo externo */}
      {glow > 0 && (
        <path
          d={d}
          fill={dark ? C.blue : '#B8C7E6'}
          opacity={glow * (dark ? 0.7 : 0.45)}
          filter={`url(#halo${uid})`}
        />
      )}
      {!dark && (
        <path d={d} fill="#000" opacity={0.10} transform={`translate(0 ${size * 0.04})`} filter={`url(#shadow${uid})`} />
      )}

      {/* Corpo de vidro */}
      <path d={d} fill={`url(#fill${uid})`} />
      <g clipPath={`url(#clip${uid})`}>
        <rect x={c - size / 2} y={c - size / 2} width={size} height={size} fill={`url(#core${uid})`} />
        {sweep > -0.2 && sweep < 1.2 && (
          <rect x={c - size / 2} y={c - size / 2} width={size} height={size} fill={`url(#sweep${uid})`} />
        )}
        {/* reflexo superior suave */}
        <ellipse cx={c - size * 0.12} cy={c - size * 0.3} rx={size * 0.5} ry={size * 0.22} fill="#FFFFFF" opacity={dark ? 0.07 : 0.35} />
      </g>

      {/* Borda especular de precisão */}
      <path d={d} fill="none" stroke={`url(#edge${uid})`} strokeWidth={sw * 1.4} />
      {sweep > -0.2 && sweep < 1.2 && <path d={d} fill="none" stroke={`url(#sweep${uid})`} strokeWidth={sw * 2.2} />}
    </svg>
  );
};

/** Pequeno "+" de interface (rótulos, nós de conexão, abas). */
export const PlusGlyph: React.FC<{ size?: number; color?: string; glow?: number; style?: React.CSSProperties }> = ({
  size = 18,
  color = C.blue,
  glow = 0,
  style,
}) => <PlusSymbol size={size} variant="solid" color={color} glow={glow} thickness={0.26} style={style} />;
