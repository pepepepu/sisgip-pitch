import { createContext, useContext } from 'react';
import { getStaticFiles, staticFile } from 'remotion';
import { DISPLAY_MODE } from '../config';

/** Aceita 'media/x.png', '/media/x.png' ou 'public/media/x.png'. */
export const normalizePath = (p: string) => p.trim().replace(/^\.?\//, '').replace(/^public\//, '');

export const isRemote = (p: string) => /^https?:\/\//i.test(p);

let cache: Set<string> | null = null;
const files = () => {
  if (!cache) {
    try {
      cache = new Set(getStaticFiles().map((f) => f.name));
    } catch {
      cache = new Set();
    }
  }
  return cache;
};

export type AssetState = 'empty' | 'missing' | 'ok';

export const assetState = (src: string | undefined): AssetState => {
  if (!src || !src.trim()) return 'empty';
  if (isRemote(src)) return 'ok';
  const list = files();
  if (list.size === 0) return 'ok'; // ambiente sem listagem: confia no caminho
  return list.has(normalizePath(src)) ? 'ok' : 'missing';
};

export const assetUrl = (src: string) => (isRemote(src) ? src : staticFile(normalizePath(src)));

export const isVideoFile = (src: string) => /\.(mp4|webm|mov|m4v|mkv)$/i.test(src.split('?')[0]);

/** Flags de renderização (permite forçar chroma via --props). */
export const RenderFlags = createContext<{ forceChroma: boolean }>({ forceChroma: false });
export const useChromaForced = () => {
  const { forceChroma } = useContext(RenderFlags);
  return forceChroma || DISPLAY_MODE === 'chromaKey';
};
