import { createContext, useContext } from 'react';
import { getStaticFiles, staticFile } from 'remotion';
import { DISPLAY_MODE } from '../config';

/** Aceita 'media/x.png', '/media/x.png' ou 'public/media/x.png'. */
export const normalizePath = (p: string) => p.trim().replace(/^\.?\//, '').replace(/^public\//, '');

export const isRemote = (p: string) => /^https?:\/\//i.test(p);

/**
 * Extensões tentadas quando o caminho vem SEM extensão (ex.: 'media/telas/3a-projetos-sprints').
 * Assim basta soltar o arquivo com o nome certo — .mp4, .png, .jpg… — sem editar o config.
 */
const EXTENSIONS = ['.mp4', '.webm', '.mov', '.m4v', '.png', '.jpg', '.jpeg', '.webp', '.svg', '.mp3', '.wav', '.m4a'];
const hasExtension = (p: string) => /\.[a-z0-9]{2,4}$/i.test(p.split('?')[0]);

let cache: Map<string, string> | null = null;
/** nome em minúsculas → nome real (o Windows não diferencia maiúsculas; o Remotion sim). */
const files = () => {
  if (!cache) {
    cache = new Map();
    try {
      for (const f of getStaticFiles()) cache.set(f.name.toLowerCase(), f.name);
    } catch {
      // ambiente sem listagem
    }
  }
  return cache;
};

/** Caminho real do arquivo em public/ (resolve extensão e maiúsculas) ou null se não existir. */
export const resolveSrc = (src: string | undefined): string | null => {
  if (!src || !src.trim()) return null;
  if (isRemote(src)) return src;
  const p = normalizePath(src);
  const list = files();
  if (list.size === 0) return hasExtension(p) ? p : null; // sem listagem: confia no caminho
  if (hasExtension(p)) return list.get(p.toLowerCase()) ?? null;
  for (const ext of EXTENSIONS) {
    const hit = list.get((p + ext).toLowerCase());
    if (hit) return hit;
  }
  return null;
};

export type AssetState = 'empty' | 'missing' | 'ok';

export const assetState = (src: string | undefined): AssetState => {
  if (!src || !src.trim()) return 'empty';
  if (resolveSrc(src)) return 'ok';
  // sem extensão = "nome esperado": ainda não colocado (não é erro de digitação)
  return hasExtension(normalizePath(src)) ? 'missing' : 'empty';
};

export const assetUrl = (src: string) => {
  const r = resolveSrc(src) ?? normalizePath(src);
  return isRemote(r) ? r : staticFile(r);
};

export const isVideoFile = (src: string) => /\.(mp4|webm|mov|m4v|mkv)$/i.test((resolveSrc(src) ?? src).split('?')[0]);

/** Flags de renderização (permite forçar chroma via --props). */
export const RenderFlags = createContext<{ forceChroma: boolean }>({ forceChroma: false });
export const useChromaForced = () => {
  const { forceChroma } = useContext(RenderFlags);
  return forceChroma || DISPLAY_MODE === 'chromaKey';
};
