import React from 'react';
import { type SlotId } from '../config';
import { C, FONT_TEXT } from '../theme';
import { MediaSlot, useSlotIsReal } from './MediaSlot';

/**
 * <AppleDisplayFrame/> — moldura estilo janela/hardware Apple:
 * bezel fino em titânio (escuro) ou alumínio (claro), barra superior
 * translúcida, sombra profunda e reflexo especular deslizante na borda.
 * A tela interna é sempre 16:9 (ou `aspect` informado).
 */
export const AppleDisplayFrame: React.FC<{
  /** largura da TELA (área de mídia) em px */
  width: number;
  /** 0 = claro (alumínio) … 1 = escuro (titânio) */
  dk: number;
  slot?: SlotId;
  slotStartAt?: number;
  title?: string;
  aspect?: number;
  /** posição do reflexo na borda (−0.2…1.2; fora disso, invisível) */
  sweep?: number;
  /** transform 3D aplicado ao conjunto (perspectiva já incluída) */
  transform?: string;
  opacity?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  badge?: React.ReactNode;
}> = ({ width, dk, slot, slotStartAt = 0, title, aspect = 16 / 9, sweep = -1, transform = 'none', opacity = 1, style, children, badge }) => {
  const bezel = Math.max(6, Math.round(width * 0.008));
  const bar = Math.max(30, Math.round(width * 0.03));
  const screenH = Math.round(width / aspect);
  const radius = Math.max(22, Math.round(width * 0.024));
  const real = useSlotIsReal(slot ?? 'SLOT_LOGO_SISGIP') && !!slot;

  const bezelBg =
    dk > 0.5
      ? 'linear-gradient(160deg, #4A4A4E 0%, #2A2A2D 30%, #1A1A1C 70%, #2E2E31 100%)'
      : 'linear-gradient(160deg, #FBFBFD 0%, #E3E3E8 38%, #D2D2D7 100%)';
  const shadow =
    dk > 0.5
      ? `0 ${width * 0.05}px ${width * 0.09}px -${width * 0.02}px rgba(0,0,0,0.85), 0 ${width * 0.025}px ${width * 0.05}px -${width * 0.025}px rgba(0,0,0,0.9), 0 ${width * 0.04}px ${width * 0.14}px -${width * 0.04}px rgba(10,132,255,0.28)`
      : `0 ${width * 0.045}px ${width * 0.09}px -${width * 0.03}px rgba(0,0,0,0.28), 0 ${width * 0.02}px ${width * 0.04}px -${width * 0.03}px rgba(0,0,0,0.25)`;
  const edge = dk > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.06)';
  const sweepVisible = sweep > -0.2 && sweep < 1.2;

  return (
    <div style={{ perspective: width * 2.2, opacity, ...style }}>
      <div
        style={{
          position: 'relative',
          width: width + bezel * 2,
          padding: bezel,
          borderRadius: radius,
          background: bezelBg,
          boxShadow: `${shadow}, inset 0 1px 0 ${dk > 0.5 ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.9)'}`,
          transform,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Barra superior minimalista translúcida */}
        <div
          style={{
            height: bar,
            borderTopLeftRadius: radius - bezel,
            borderTopRightRadius: radius - bezel,
            background: dk > 0.5 ? 'rgba(40,40,44,0.92)' : 'rgba(250,250,252,0.94)',
            borderBottom: `1px solid ${edge}`,
            display: 'flex',
            alignItems: 'center',
            padding: `0 ${bar * 0.5}px`,
            gap: bar * 0.22,
            position: 'relative',
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: bar * 0.3,
                height: bar * 0.3,
                borderRadius: 999,
                background: dk > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.12)',
              }}
            />
          ))}
          {title && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%,-50%)',
                height: bar * 0.62,
                padding: `0 ${bar * 0.6}px`,
                borderRadius: 999,
                background: dk > 0.5 ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.045)',
                color: dk > 0.5 ? C.dark.text2 : C.light.text2,
                fontFamily: FONT_TEXT,
                fontSize: bar * 0.38,
                fontWeight: 500,
                letterSpacing: '-0.01em',
                display: 'flex',
                alignItems: 'center',
                whiteSpace: 'nowrap',
              }}
            >
              {title}
            </div>
          )}
        </div>

        {/* Tela */}
        <div
          style={{
            position: 'relative',
            width,
            height: screenH,
            overflow: 'hidden',
            borderBottomLeftRadius: radius - bezel,
            borderBottomRightRadius: radius - bezel,
            background: '#000',
          }}
        >
          {slot && <MediaSlot id={slot} startAt={slotStartAt} labelScale={Math.max(0.8, width / 1300)} />}
          {children}
          {/* Reflexo de vidro sobre a tela — só com mídia real (não contamina o chroma) */}
          {real && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(115deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 38%)',
                pointerEvents: 'none',
              }}
            />
          )}
        </div>

        {/* Borda de 1px com reflexo especular deslizante */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: radius,
            padding: 1,
            background: sweepVisible
              ? `linear-gradient(115deg, ${edge} 0%, ${edge} ${sweep * 100 - 12}%, rgba(255,255,255,${dk > 0.5 ? 0.85 : 1}) ${sweep * 100}%, ${edge} ${sweep * 100 + 12}%, ${edge} 100%)`
              : edge,
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            pointerEvents: 'none',
          }}
        />
        {badge}
      </div>
    </div>
  );
};

/** Altura total da moldura para uma largura de tela (útil para layout). */
export const frameHeight = (width: number, aspect = 16 / 9) => {
  const bezel = Math.max(6, Math.round(width * 0.008));
  const bar = Math.max(30, Math.round(width * 0.03));
  return Math.round(width / aspect) + bar + bezel * 2;
};
