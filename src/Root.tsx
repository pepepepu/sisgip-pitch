import React from 'react';
import { Composition } from 'remotion';
import { VIDEO } from './config';
import { loadFonts } from './lib/fonts';
import { Pitch, type PitchProps } from './Pitch';

loadFonts();

const defaultProps: PitchProps = { forceChroma: false };

export const RemotionRoot: React.FC = () => (
  <>
    {/* Final: 1920×1080 · 60 fps · 150 s */}
    <Composition
      id="SISGIPPitch"
      component={Pitch}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={VIDEO.durationInSeconds * VIDEO.fps}
      defaultProps={defaultProps}
    />
    {/* Pré-visualização rápida: mesmas animações a 30 fps (use com --scale=0.5) */}
    <Composition
      id="SISGIPPitch-Preview"
      component={Pitch}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={30}
      durationInFrames={VIDEO.durationInSeconds * 30}
      defaultProps={defaultProps}
    />
  </>
);
