/**
 * Tempos oficiais do roteiro (segundos). Travados em 150 s.
 * Não é preciso editar este arquivo para trocar mídia/áudio — use config.ts.
 */
export type SceneKey = 's1' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7' | 's8';

export const SCENES: Record<SceneKey, { start: number; end: number; label: string }> = {
  s1: { start: 0, end: 35, label: 'Cena 1 — O Problema' },
  s2: { start: 35, end: 45, label: 'Cena 2 — Apresentação' },
  s3: { start: 45, end: 85, label: 'Cena 3 — A Solução' },
  s4: { start: 85, end: 103, label: 'Cena 4 — Diferenciais' },
  s5: { start: 103, end: 115, label: 'Cena 5 — Mercado e Oportunidade' },
  s6: { start: 115, end: 128, label: 'Cena 6 — Demonstração e Viabilidade' },
  s7: { start: 128, end: 140, label: 'Cena 7 — Equipes e Professores' },
  s8: { start: 140, end: 150, label: 'Cena 8 — Encerramento' },
};

/** Blocos internos (relativos ao início da cena). */
export const BLOCKS = {
  s1: { a: [0, 14], b: [14, 26], c: [26, 35], plusHit: 31.3 },
  s3: { a: [0, 13], b: [13, 26], c: [26, 40] },
  s4: { a: [0, 9], b: [9, 18] },
  s8: { endCard: 4.6 },
} as const;

/**
 * Transição de ENTRADA de cada cena.
 *  plus → o "+" se expande revelando a cena (assinatura do filme)
 *  fade → dissolve com leve desfoque/escala
 *  cut  → a cena anterior já resolve a passagem (ex.: zoom do + na Cena 1)
 *  lead → quantos segundos antes do início oficial a transição começa
 */
export const ENTRY_TRANSITIONS: Record<SceneKey, { type: 'plus' | 'fade' | 'cut'; lead: number }> = {
  s1: { type: 'cut', lead: 0 },
  s2: { type: 'cut', lead: 0 },
  s3: { type: 'plus', lead: 1.1 },
  s4: { type: 'plus', lead: 1.1 },
  s5: { type: 'fade', lead: 0.8 },
  s6: { type: 'plus', lead: 1.1 },
  s7: { type: 'fade', lead: 0.8 },
  s8: { type: 'fade', lead: 0.7 },
};

/** Efeitos sonoros (segundos absolutos do vídeo). */
export type SfxKind = 'whoosh' | 'click' | 'plusHit' | 'shimmer';
export const SFX_CUES: { at: number; kind: SfxKind }[] = [
  { at: 26.6, kind: 'whoosh' }, // feixe azul traz o Desenvolvedor
  { at: 31.3, kind: 'plusHit' }, // "SISGIP+!"
  { at: 33.5, kind: 'whoosh' }, // zoom atravessando o +
  { at: 40.3, kind: 'shimmer' }, // logo
  { at: 43.9, kind: 'whoosh' },
  { at: 45.4, kind: 'click' },
  { at: 58.0, kind: 'click' },
  { at: 71.0, kind: 'click' },
  { at: 83.9, kind: 'whoosh' },
  { at: 92.2, kind: 'plusHit' }, // cartões se unem no +
  { at: 94.0, kind: 'whoosh' }, // bento grid se abre
  { at: 113.9, kind: 'whoosh' },
  { at: 144.2, kind: 'whoosh' },
  { at: 145.0, kind: 'shimmer' },
];
