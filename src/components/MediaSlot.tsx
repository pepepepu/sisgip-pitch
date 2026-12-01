import React, { useContext } from 'react';
import { Img, OffthreadVideo, Sequence, useVideoConfig } from 'remotion';
import { MEDIA_ASSETS, showSlotLabels, type SlotId } from '../config';
import { assetState, assetUrl, isVideoFile, useChromaForced } from '../lib/assets';
import { SceneOffsetContext } from '../lib/clock';
import { C, FONT_MONO } from '../theme';

/**
 * <MediaSlot id="SLOT_..."/> — único ponto de entrada de mídia real.
 *  • arquivo presente  → vídeo (OffthreadVideo, mudo) ou imagem
 *  • vazio / ausente   → plano chroma-key #00FF00 uniforme (+ etiqueta opcional)
 *  • optional          → vazio não vira chroma: mostra `fallback` (ou nada)
 */
export const MediaSlot: React.FC<{
  id: SlotId;
  /** segundo da cena em que o vídeo começa a tocar (vídeos iniciam do zero aqui) */
  startAt?: number;
  optional?: boolean;
  fallback?: React.ReactNode;
  labelScale?: number;
  style?: React.CSSProperties;
}> = ({ id, startAt = 0, optional = false, fallback = null, labelScale = 1, style }) => {
  const asset = MEDIA_ASSETS[id] as { src: string; fit?: 'cover' | 'contain'; trimBefore?: number; playbackRate?: number; position?: string; background?: string };
  const forced = useChromaForced();
  const state = assetState(asset.src);
  const { fps } = useVideoConfig();
  const offset = useContext(SceneOffsetContext);

  const box: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'hidden', ...style };

  if (optional && state === 'empty') return <>{fallback}</>;

  const showChroma = forced || state !== 'ok';
  if (showChroma) {
    return (
      <div style={{ ...box, background: C.chroma }}>
        {showSlotLabels && (
          <div
            style={{
              position: 'absolute',
              left: 18 * labelScale,
              bottom: 16 * labelScale,
              padding: `${6 * labelScale}px ${12 * labelScale}px`,
              borderRadius: 999,
              background: 'rgba(0,0,0,0.55)',
              color: '#FFFFFF',
              fontFamily: FONT_MONO,
              fontSize: 15 * labelScale,
              letterSpacing: '0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            {id}
            {state === 'missing' ? ' · arquivo não encontrado' : asset.src ? `  →  public/${asset.src}.*` : ''}
          </div>
        )}
      </div>
    );
  }

  const fit = asset.fit ?? 'cover';
  const mediaStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: fit,
    objectPosition: asset.position ?? 'center',
    display: 'block',
  };

  if (isVideoFile(asset.src)) {
    return (
      <div style={{ ...box, background: asset.background ?? '#000' }}>
        <Sequence from={Math.round((startAt + offset) * fps)} layout="none">
          <OffthreadVideo
            src={assetUrl(asset.src)}
            muted
            trimBefore={asset.trimBefore ? Math.round(asset.trimBefore * fps) : undefined}
            playbackRate={asset.playbackRate ?? 1}
            style={mediaStyle}
          />
        </Sequence>
      </div>
    );
  }

  return (
    <div style={box}>
      <Img src={assetUrl(asset.src)} style={mediaStyle} />
    </div>
  );
};

/** true quando o slot mostrará mídia real (usado para ligar reflexos sobre a tela). */
export const useSlotIsReal = (id: SlotId) => {
  const forced = useChromaForced();
  return !forced && assetState((MEDIA_ASSETS[id] as { src: string }).src) === 'ok';
};
