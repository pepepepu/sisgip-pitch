import { VOICE_CLIPS, type VoiceClip } from './config';

/**
 * Linha do tempo DERIVADA das falas gravadas.
 *
 * Cada fala entra logo após o fim da anterior (`gap` = respiro em segundos) e as
 * cenas começam/terminam em torno das falas. Assim não sobra silêncio morto:
 * se uma fala for regravada, basta atualizar `speech` em config.ts e todo o
 * vídeo (cenas, animações, trilha) se reajusta sozinho.
 */
export type SceneKey = 's1' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7' | 's8';

export type TimedLine = VoiceClip & { at: number; dur: number; end: number };

const clipById = Object.fromEntries(VOICE_CLIPS.map((c) => [c.id, c])) as Record<string, VoiceClip>;
const AT: Record<string, number> = {};
let cursor = 0;

/** Agenda a fala `id` `gap` segundos após o fim da fala anterior. */
const say = (id: string, gap: number) => {
  AT[id] = cursor + gap;
  cursor = AT[id] + clipById[id].speech;
  return AT[id];
};
/** Avança o cursor (respiro/transição) e devolve o novo instante. */
const hold = (gap: number) => (cursor += gap);

/* ── Roteiro ─────────────────────────────────────────────────────────────── */
const s1 = 0;
say('01', 0.6);
say('02', 0.35);
say('03', 0.45);
say('04', 0.9); // feixe azul traz o Desenvolvedor
say('05', 0.25);
say('06', 0.2);
/** Instante do "SisGIP+!" (o + acende). */
export const PLUS_HIT = AT['06'] + 0.08;

cursor = PLUS_HIT + 2.9; // zoom atravessando o "+"
const s2 = cursor;
say('07', 0.5);
say('08', 0.45);

const s3 = hold(1.2);
say('09', 0.5);
say('10', 0.85); // troca de aba Requisitos
say('11', 0.85); // troca de aba Validação

const s4 = hold(1.2);
say('12', 0.4);
say('13', 0.6);

const s5 = hold(0.9);
say('14', 0.4);

const s6 = hold(1.5); // tempo extra de leitura do recado de mercado
say('15', 0.5);

const s7 = hold(0.9);
say('16', 0.4);

const s8 = hold(1.2);
say('17', 0.5);
say('18', 0.3);
const endCardAbs = hold(0.45);
say('19', 0.55);
const total = hold(1.1);

/** Duração total do vídeo em segundos (arredondada ao frame de 60 fps). */
export const TOTAL_SECONDS = Math.ceil(total * 60) / 60;

export const VOICE_LINES: TimedLine[] = VOICE_CLIPS.map((c) => ({
  ...c,
  at: AT[c.id],
  dur: c.speech,
  end: AT[c.id] + c.speech,
}));

const STARTS: [SceneKey, number, string][] = [
  ['s1', s1, 'Cena 1 — O Problema'],
  ['s2', s2, 'Cena 2 — Apresentação'],
  ['s3', s3, 'Cena 3 — A Solução'],
  ['s4', s4, 'Cena 4 — Diferenciais e Comparativo'],
  ['s5', s5, 'Cena 5 — Mercado e Oportunidade'],
  ['s6', s6, 'Cena 6 — Demonstração e Viabilidade'],
  ['s7', s7, 'Cena 7 — Equipes e Professores'],
  ['s8', s8, 'Cena 8 — Encerramento'],
];

export const SCENES = Object.fromEntries(
  STARTS.map(([k, start, label], i) => [k, { start, end: STARTS[i + 1]?.[1] ?? TOTAL_SECONDS, label }]),
) as Record<SceneKey, { start: number; end: number; label: string }>;

/** Tempos de fala relativos ao início de uma cena (o relógio `useT()` da cena). */
export const cueIn = (scene: SceneKey) => {
  const base = SCENES[scene].start;
  return {
    /** início da fala + deslocamento dentro do áudio */
    at: (id: string, offset = 0) => AT[id] + offset - base,
    /** fim da fala + deslocamento */
    end: (id: string, offset = 0) => AT[id] + clipById[id].speech + offset - base,
  };
};

export const BLOCKS = {
  s8: { endCard: endCardAbs - s8 },
} as const;

/**
 * Transição de ENTRADA de cada cena.
 *  plus → o "+" se expande revelando a cena (assinatura do filme)
 *  fade → dissolve com leve desfoque/escala (só entre cenas do MESMO tema)
 *  cut  → a cena anterior já resolve a passagem (ex.: zoom do + na Cena 1)
 *  lead → quantos segundos antes do início oficial a transição começa
 */
export const ENTRY_TRANSITIONS: Record<SceneKey, { type: 'plus' | 'fade' | 'cut'; lead: number }> = {
  s1: { type: 'cut', lead: 0 },
  s2: { type: 'cut', lead: 0 },
  s3: { type: 'plus', lead: 1.0 },
  s4: { type: 'plus', lead: 1.0 },
  s5: { type: 'plus', lead: 1.0 }, // troca escuro → claro: sempre pelo "+" (dissolve ficaria cinza)
  s6: { type: 'plus', lead: 1.0 },
  s7: { type: 'plus', lead: 1.0 }, // escuro → claro
  s8: { type: 'fade', lead: 0.6 },
};

/** Etapas do fluxo da Cena 6 (relativas ao início da cena). */
const c6 = cueIn('s6');
export const FLOW_STEP_TIMES: [number, number, number] = [c6.at('15', 0.4), c6.at('15', 3.7), c6.at('15', 6.6)];

/** Efeitos sonoros (segundos absolutos do vídeo). */
export type SfxKind = 'whoosh' | 'click' | 'plusHit' | 'shimmer';
export const SFX_CUES: { at: number; kind: SfxKind }[] = [
  { at: AT['04'] - 1.0, kind: 'whoosh' }, // feixe azul traz o Desenvolvedor
  { at: PLUS_HIT, kind: 'plusHit' }, // "SisGIP+!"
  { at: PLUS_HIT + 1.6, kind: 'whoosh' }, // zoom atravessando o +
  { at: AT['08'], kind: 'shimmer' }, // logo
  { at: s3 - 1.0, kind: 'whoosh' },
  { at: s3 + 0.1, kind: 'click' },
  { at: AT['10'] - 0.65, kind: 'click' },
  { at: AT['11'] - 0.65, kind: 'click' },
  { at: s4 - 1.0, kind: 'whoosh' },
  { at: AT['13'] - 0.55, kind: 'plusHit' }, // bento grid se abre
  { at: s6 - 1.0, kind: 'whoosh' },
  { at: endCardAbs - 0.9, kind: 'whoosh' },
  { at: endCardAbs + 0.2, kind: 'shimmer' },
];
