import React, { createContext, useContext } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * Cada cena roda dentro de um <Sequence> que pode começar ANTES do tempo
 * oficial (para a transição). `offset` = esse adiantamento; `absStart` = início
 * oficial da cena no vídeo. Assim t = 0 sempre coincide com o roteiro.
 */
export const SceneOffsetContext = createContext(0);
export const SceneStartContext = createContext(0);

export const SceneClock: React.FC<{ offset: number; absStart: number; children: React.ReactNode }> = ({
  offset,
  absStart,
  children,
}) =>
  React.createElement(
    SceneStartContext.Provider,
    { value: absStart },
    React.createElement(SceneOffsetContext.Provider, { value: offset }, children),
  );

/** Tempo da cena em segundos (0 = início oficial da cena no roteiro). */
export const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps - useContext(SceneOffsetContext);
};

/** Tempo absoluto do vídeo em segundos. */
export const useAbsT = () => useT() + useContext(SceneStartContext);
