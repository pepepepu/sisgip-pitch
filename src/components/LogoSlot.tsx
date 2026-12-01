import React from 'react';
import { MediaSlot } from './MediaSlot';

/**
 * Logo oficial sem moldura, sobre halo de luz suave.
 * Vazio → retângulo chroma-key no tamanho reservado para a logo.
 */
export const LogoSlot: React.FC<{
  width: number;
  height: number;
  halo?: number;
  style?: React.CSSProperties;
}> = ({ width, height, halo = 1, style }) => (
  <div style={{ position: 'relative', width, height, ...style }}>
    {halo > 0 && (
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: width * 1.9,
          height: height * 2.6,
          transform: 'translate(-50%,-50%)',
          background: `radial-gradient(closest-side, rgba(10,132,255,${0.34 * halo}) 0%, rgba(94,92,230,${0.16 * halo}) 45%, rgba(0,0,0,0) 100%)`,
          pointerEvents: 'none',
        }}
      />
    )}
    <div style={{ position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden' }}>
      <MediaSlot id="SLOT_LOGO_SISGIP" labelScale={0.9} />
    </div>
  </div>
);
