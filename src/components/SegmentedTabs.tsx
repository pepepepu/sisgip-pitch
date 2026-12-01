import React from 'react';
import { mix, FONT_TEXT, C } from '../theme';
import { PlusGlyph } from './PlusSymbol';

/**
 * <SegmentedTabs/> — Segmented Control estilo Apple com indicador translúcido
 * deslizante. `active` pode ser fracionário (0…n−1) para animar o deslize.
 */
export const SegmentedTabs: React.FC<{
  items: string[];
  active: number;
  dk: number;
  segmentWidth?: number;
  height?: number;
  style?: React.CSSProperties;
}> = ({ items, active, dk, segmentWidth = 380, height = 64, style }) => {
  const pad = 6;
  const trackBg = mix('rgba(118,118,128,0.12)', 'rgba(118,118,128,0.24)', dk);
  const indicatorBg = mix('rgba(255,255,255,1)', 'rgba(255,255,255,0.14)', dk);
  const text = mix(C.light.text, C.dark.text, dk);
  const text2 = mix(C.light.text2, C.dark.text2, dk);
  return (
    <div
      style={{
        position: 'relative',
        width: segmentWidth * items.length + pad * 2,
        height,
        borderRadius: 999,
        background: trackBg,
        padding: pad,
        boxSizing: 'border-box',
        boxShadow: `inset 0 0 0 1px ${mix('rgba(0,0,0,0.04)', 'rgba(255,255,255,0.08)', dk)}`,
        ...style,
      }}
    >
      {/* Indicador deslizante */}
      <div
        style={{
          position: 'absolute',
          top: pad,
          left: pad + active * segmentWidth,
          width: segmentWidth,
          height: height - pad * 2,
          borderRadius: 999,
          background: indicatorBg,
          boxShadow:
            dk > 0.5
              ? 'inset 0 0 0 1px rgba(255,255,255,0.16), 0 8px 24px -8px rgba(0,0,0,0.6)'
              : '0 3px 10px rgba(0,0,0,0.10), 0 1px 2px rgba(0,0,0,0.06), inset 0 0 0 0.5px rgba(0,0,0,0.04)',
        }}
      />
      <div style={{ position: 'relative', display: 'flex', height: '100%' }}>
        {items.map((label, i) => {
          const w = Math.max(0, 1 - Math.abs(i - active));
          return (
            <div
              key={label}
              style={{
                width: segmentWidth,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                fontFamily: FONT_TEXT,
                fontSize: height * 0.36,
                fontWeight: 600,
                letterSpacing: '-0.015em',
                color: mix(text2, text, w),
              }}
            >
              <div style={{ width: 18 * w, opacity: w, transition: 'none', overflow: 'visible', display: 'flex' }}>
                {w > 0.02 && <PlusGlyph size={18} glow={0.8 * w} />}
              </div>
              <span>{label}</span>
              <div style={{ width: 18 * w }} />
            </div>
          );
        })}
      </div>
    </div>
  );
};
