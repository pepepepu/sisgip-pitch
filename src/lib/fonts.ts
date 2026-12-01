import { continueRender, delayRender, staticFile } from 'remotion';

/**
 * Carrega a Inter / Inter Display embutidas em /public/fonts (licença OFL).
 * Em máquinas com SF Pro (macOS), a pilha tipográfica usa SF Pro primeiro.
 */
const FACES: [family: string, file: string, weight: string][] = [
  ['SISGIP Inter Display', 'InterDisplay-Regular.otf', '400'],
  ['SISGIP Inter Display', 'InterDisplay-Medium.otf', '500'],
  ['SISGIP Inter Display', 'InterDisplay-SemiBold.otf', '600'],
  ['SISGIP Inter Display', 'InterDisplay-Bold.otf', '700'],
  ['SISGIP Inter', 'Inter-Regular.otf', '400'],
  ['SISGIP Inter', 'Inter-Medium.otf', '500'],
  ['SISGIP Inter', 'Inter-SemiBold.otf', '600'],
];

let started = false;

export const loadFonts = () => {
  if (started || typeof document === 'undefined') return;
  started = true;
  const handle = delayRender('Carregando fontes');
  Promise.all(
    FACES.map(([family, file, weight]) =>
      new FontFace(family, `url(${staticFile(`fonts/${file}`)}) format('opentype')`, { weight })
        .load()
        .then((face) => document.fonts.add(face)),
    ),
  )
    .catch((e) => console.error('[SISGIP] Falha ao carregar fontes', e))
    .finally(() => continueRender(handle));
};
