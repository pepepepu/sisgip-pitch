import React from 'react';
import { Composition } from 'remotion';
import { VIDEO } from './config';
import { loadFonts } from './lib/fonts';
import { Pitch, type PitchProps } from './Pitch';
import { TOTAL_SECONDS } from './timeline';

loadFonts();

const defaultProps: PitchProps = { forceChroma: false };

export const RemotionRoot: React.FC = () => (
  <>
    {/* Final: 1920×1080 · 60 fps · duração derivada das falas */}
    <Composition
      id="SISGIPPitch"
      component={Pitch}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={Math.round(TOTAL_SECONDS * VIDEO.fps)}
      defaultProps={defaultProps}
    />
    {/* Pré-visualização rápida: mesmas animações a 30 fps (use com --scale=0.5) */}
    <Composition
      id="SISGIPPitch-Preview"
      component={Pitch}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={30}
      durationInFrames={Math.round(TOTAL_SECONDS * 30)}
      defaultProps={defaultProps}
    />
  </>
);
