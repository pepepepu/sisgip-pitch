import React from 'react';
import { AbsoluteFill, Easing, interpolate, useVideoConfig } from 'remotion';
import { COPY } from '../config';
import { GlassWindow, type WindowKind } from '../components/GlassWindow';
import { MaskedHeadline, MaskedWord } from '../components/MaskedHeadline';
import { plusPath, PlusSymbol } from '../components/PlusSymbol';
import { SpeakerCard } from '../components/SpeakerCard';
import { Stage } from '../components/Stage';
import { DUR, EASE, EASE_IN, EASE_IN_OUT, highlight, lerp, prog, rand, useT } from '../lib/motion';
import { C, mix, TYPE, typeStyle } from '../theme';
import { cueIn, PLUS_HIT, SCENES } from '../timeline';

/* Tempos ancorados nas falas reais (relativos ao início da cena). */
const cue = cueIn('s1');
const L01 = cue.at('01');
const L02 = cue.at('02');
const L02E = cue.end('02');
const L03 = cue.at('03');
const L03E = cue.end('03');
const L04 = cue.at('04');
const L05 = cue.at('05');
/** "SisGIP+!" */
const PH = PLUS_HIT - SCENES.s1.start;
/** câmera atravessa a camada 1A logo antes da fala 03 */
const EXIT_A = L03 - 0.6;
/** cada palavra acende quando é dita na fala 02 */
const WORD_AT = [0.4, 0.68, 1.3, 2.3, 3.2].map((o) => L02 + o);

/* ─────────────────────────── Bloco 1A · janelas se acumulando ────────────── */

type Win = { x: number; y: number; w: number; h: number; kind: WindowKind; label: string; rot: number; above?: boolean };

const WINDOWS: Win[] = [
  { x: 150, y: 430, w: 430, h: 270, kind: 'team', label: 'Equipe A', rot: -2 },
  { x: 1340, y: 390, w: 440, h: 280, kind: 'repo', label: 'repositório / api', rot: 2 },
  { x: 290, y: 740, w: 410, h: 250, kind: 'doc', label: 'Requisitos.docx', rot: 1.5 },
  { x: 1330, y: 720, w: 430, h: 260, kind: 'tasks', label: 'Tarefas · Sprint 3', rot: -1.5 },
  { x: 90, y: 150, w: 380, h: 230, kind: 'repo', label: 'repositório / web', rot: 2 },
  { x: 1500, y: 120, w: 360, h: 220, kind: 'doc', label: 'Ata da reunião', rot: -2 },
  { x: 560, y: 560, w: 360, h: 230, kind: 'sheet', label: 'Acompanhamento', rot: -3 },
  { x: 1030, y: 590, w: 380, h: 240, kind: 'team', label: 'Equipe B', rot: 2.5 },
  { x: 640, y: 830, w: 380, h: 220, kind: 'tasks', label: 'Atividades', rot: 2 },
  { x: 40, y: 660, w: 360, h: 220, kind: 'sheet', label: 'Cronograma', rot: 3 },
  { x: 1560, y: 560, w: 340, h: 220, kind: 'team', label: 'Equipe C', rot: -3 },
  { x: 1010, y: 850, w: 400, h: 220, kind: 'doc', label: 'Documentação v2', rot: -2 },
  { x: 430, y: 330, w: 340, h: 210, kind: 'repo', label: 'repositório / mobile', rot: -2.5 },
  { x: 1160, y: 300, w: 340, h: 210, kind: 'tasks', label: 'Entregas', rot: 2 },
  { x: 540, y: 470, w: 320, h: 200, kind: 'sheet', label: 'Planilha geral', rot: -1.5, above: true },
  { x: 1060, y: 720, w: 330, h: 200, kind: 'doc', label: 'Relatório parcial', rot: 2.5, above: true },
  { x: 1070, y: 400, w: 300, h: 190, kind: 'team', label: 'Integrantes', rot: -3, above: true },
];

const spawnAt = (i: number) => 0.9 + (L02E - 1.4) * Math.pow(i / (WINDOWS.length - 1), 0.85);

const Windows: React.FC<{ t: number; above: boolean }> = ({ t, above }) => (
  <>
    {WINDOWS.map((w, i) => {
      if (!!w.above !== above) return null;
      const p = prog(t, spawnAt(i), 0.9, EASE);
      if (p <= 0) return null;
      const drift = Math.sin(t * 0.35 + i * 1.3) * 6;
      return (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: w.x,
            top: w.y + drift,
            opacity: p,
            transform: `translateY(${(1 - p) * 40}px) scale(${0.9 + 0.1 * p}) rotate(${w.rot * (0.6 + 0.4 * p)}deg)`,
          }}
        >
          <GlassWindow w={w.w} h={w.h} kind={w.kind} label={w.label} seed={i + 1} />
        </div>
      );
    })}
  </>
);

const Block1A: React.FC<{ t: number }> = ({ t }) => {
  // câmera atravessa a camada na passagem para o 1B
  const exit = prog(t, EXIT_A, 1.4, EASE_IN);
  const breathe = lerp(1, 1.035, prog(t, 0, EXIT_A, (n) => n));
  const prof = prog(t, 0.15, 1.2, EASE);
  const mood = interpolate(t, [0, L02, L02E], [0.1, -0.35, -0.8], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${breathe * lerp(1, 2.6, exit)})`,
        opacity: 1 - prog(t, EXIT_A + 0.4, 1.0, EASE_IN_OUT),
      }}
    >
      <Windows t={t} above={false} />
      {/* Professor no centro, cercado pelas janelas */}
      <div
        style={{
          position: 'absolute',
          left: 960 - 160,
          top: 420,
          opacity: prof,
          transform: `translateY(${(1 - prof) * 40}px) scale(${0.96 + 0.04 * prof})`,
        }}
      >
        <SpeakerCard role="prof" dk={0} mood={mood} desat={prog(t, L02 + 2.5, 4) * 0.35} sweep={prog(t, 0.6, 1.6) * 1.4 - 0.2} />
      </div>
      <Windows t={t} above />

      {/* Tipografia seca de alto impacto */}
      <div style={{ position: 'absolute', top: 92, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div
          style={{
            padding: '6px 40px 14px',
            borderRadius: 40,
            background: 'radial-gradient(closest-side, rgba(236,236,239,0.96), rgba(236,236,239,0.7) 60%, rgba(236,236,239,0) 100%)',
          }}
        >
          <MaskedHeadline lines={[COPY.scene1Headline]} t={t} at={L01 + 0.8} size={TYPE.hero.size} weight={TYPE.hero.weight} tracking={TYPE.hero.tracking} color={C.light.text} exitAt={EXIT_A - 0.5} />
        </div>
        <div
          style={{
            position: 'relative',
            display: 'flex',
            gap: 26,
            marginTop: 6,
            ...typeStyle('card', C.light.text2),
            opacity: 1 - prog(t, EXIT_A - 0.5, DUR.out, EASE_IN_OUT),
            padding: '0 30px',
            borderRadius: 30,
            background: 'radial-gradient(closest-side, rgba(236,236,239,0.95), rgba(236,236,239,0) 100%)',
          }}
        >
          {/* "...ao mesmo tempo?" (fala 01) — cede lugar às palavras da fala 02 */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              justifyContent: 'center',
              color: C.light.text,
              opacity: 1 - prog(t, WORD_AT[0] - 0.4, DUR.hl, EASE_IN_OUT),
            }}
          >
            <MaskedWord t={t} at={L01 + 2.75}>
              {COPY.scene1Sub}
            </MaskedWord>
          </div>
          {COPY.scene1Words.map((w, i) => {
            const at = WORD_AT[i];
            const next = WORD_AT[i + 1] ?? at + 1.6;
            const lit = highlight(t, at, i === COPY.scene1Words.length - 1 ? Infinity : next);
            return (
              <MaskedWord key={w} t={t} at={at}>
                <span style={{ color: mix(C.light.text2, C.light.text, lit) }}>{w}</span>
              </MaskedWord>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ─────────────────────────── Bloco 1B · push-in 2.5D ────────────────────── */

const PERSPECTIVE = 1200;
const FOCUS = -300;
const CAM_DIST = 6200;
const camZ = (t: number) =>
  CAM_DIST * interpolate(t, [L03 - 0.3, L03E + 0.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.42, 0, 0.22, 1) });

type TunnelCard = { label: string; kind: WindowKind; x: number; y: number; focusAt?: number; z?: number; w?: number; h?: number; hero?: boolean };

const HEROES: TunnelCard[] = [
  // cartões citados na narração — chegam ao plano de foco no tempo da fala
  { label: 'Quem fez cada entrega?', kind: 'team', x: -300, y: -30, focusAt: L03 + 2.3, hero: true },
  { label: 'Roteiro de teste', kind: 'tasks', x: 320, y: 40, focusAt: L03 + 3.7, hero: true },
  { label: 'Feedbacks', kind: 'feedback', x: -310, y: 50, focusAt: L03 + 4.75, hero: true },
  { label: 'Bugs', kind: 'bug', x: 320, y: -40, focusAt: L03 + 5.8, hero: true },
  { label: 'Até a correção', kind: 'bug', x: -20, y: 10, focusAt: L03 + 6.85, hero: true },
];

const FILLER_LABELS: [string, WindowKind][] = [
  ['Integrantes', 'team'],
  ['Arquivos dispersos', 'doc'],
  ['Planilha de acompanhamento', 'sheet'],
  ['Entregas', 'tasks'],
  ['Versões', 'doc'],
  ['Planilha de testes', 'sheet'],
  ['Reportes', 'feedback'],
  ['Pendências', 'tasks'],
  ['Registro de bugs', 'bug'],
  ['Documentos', 'doc'],
  ['Equipes', 'team'],
  ['Prazos', 'sheet'],
];

// Preenchimento determinístico em volume (sensação de sobrecarga)
const FILLERS: TunnelCard[] = Array.from({ length: 30 }).map((_, i) => {
  const side = i % 2 === 0 ? 1 : -1;
  const [label, kind] = FILLER_LABELS[i % FILLER_LABELS.length];
  return {
    label,
    kind,
    x: side * (380 + rand(i + 3) * 620),
    y: (rand(i + 50) - 0.5) * 900,
    z: -500 - i * 230 - rand(i + 90) * 120,
    w: 380 + Math.round(rand(i + 7) * 120),
    h: 240 + Math.round(rand(i + 11) * 60),
  };
});

const TUNNEL: TunnelCard[] = [...HEROES, ...FILLERS];

const Tunnel: React.FC<{ t: number; dk: number }> = ({ t, dk }) => {
  const cz = camZ(t);
  const enter = prog(t, L03 - 1.0, 1.4, EASE);
  // 1C: desacelera, dessatura e recua
  const desat = prog(t, L03E - 0.3, 1.4, EASE_IN_OUT);
  const fadeOut = prog(t, L04 - 1.9, 1.2, EASE_IN_OUT); // recua ANTES do Professor entrar
  const cards = TUNNEL.map((c, i) => ({ ...c, i, zz: c.focusAt !== undefined ? FOCUS - camZ(c.focusAt) : (c.z as number) }))
    .map((c) => ({ ...c, depth: c.zz + cz }))
    .filter((c) => c.depth < 420 && c.depth > -7400)
    .sort((a, b) => a.depth - b.depth);

  return (
    <AbsoluteFill
      style={{
        perspective: PERSPECTIVE,
        opacity: enter * (1 - fadeOut * 0.88) * (1 - dk),
        filter: desat > 0 ? `saturate(${1 - desat * 0.9}) blur(${(fadeOut * 6).toFixed(1)}px)` : undefined,
      }}
    >
      {cards.map((c) => {
        const w = c.w ?? (c.hero ? 660 : 440);
        const h = c.h ?? (c.hero ? 390 : 270);
        const blur = Math.min(12, Math.abs(c.depth - FOCUS) / 130);
        const near = prog(c.depth, 80, 320, (n) => n);
        const far = 1 - prog(c.depth, -7000, 1600, (n) => n);
        const opacity = (1 - near) * (1 - far);
        const lit = c.hero && c.focusAt !== undefined ? Math.max(0, 1 - Math.abs(t - c.focusAt) / 0.9) : 0;
        return (
          <div
            key={c.i}
            style={{
              position: 'absolute',
              left: 960 - w / 2,
              top: 540 - h / 2,
              transform: `translate3d(${c.x}px, ${c.y}px, ${c.depth}px) rotateY(${c.x > 0 ? -8 : 8}deg)`,
              opacity,
              filter: blur > 0.6 ? `blur(${blur.toFixed(1)}px)` : undefined,
            }}
          >
            <GlassWindow w={w} h={h} kind={c.kind} label={c.label} seed={c.i + 30} card highlight={lit} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ─────────────────────────── Bloco 1C · virada ──────────────────────────── */

const Dialogue: React.FC<{ t: number; dk: number }> = ({ t, dk }) => {
  const prof = prog(t, L04 - 1.5, 1.2, EASE);
  const beam = prog(t, L04 - 1.0, 0.9, EASE_IN_OUT);
  const dev = prog(t, L04 - 0.6, 1.0, EASE);
  const leave = prog(t, PH + 0.3, 0.9, EASE_IN_OUT);
  const profMood = interpolate(t, [L04 - 1.5, L05 - 0.1, PH - 0.2], [-1, -0.6, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const profDesat = interpolate(t, [L04 - 1.5, L04 + 0.5, PH], [0.7, 0.55, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cardDk = dk;
  return (
    <AbsoluteFill style={{ opacity: 1 - leave, transform: `scale(${1 - leave * 0.06})` }}>
      {/* Feixe de luz azul atravessando a tela */}
      {beam > 0 && beam < 1 && (
        <div
          style={{
            position: 'absolute',
            top: 540,
            left: lerp(2100, -900, beam),
            width: 900,
            height: 2,
            background: 'linear-gradient(90deg, rgba(10,132,255,0) 0%, rgba(10,132,255,1) 70%, #FFFFFF 100%)',
            boxShadow: '0 0 24px 6px rgba(10,132,255,0.55), 0 0 80px 20px rgba(94,92,230,0.25)',
            borderRadius: 2,
          }}
        />
      )}
      <div style={{ position: 'absolute', left: 540 - 160, top: 300, opacity: prof, transform: `translateX(${(1 - prof) * -60}px) scale(1.18)` }}>
        <SpeakerCard role="prof" dk={cardDk} mood={profMood} desat={profDesat} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 1380 - 160,
          top: 300,
          opacity: dev,
          transform: `translateX(${(1 - dev) * 280}px) scale(${1.14 + 0.04 * dev})`,
        }}
      >
        <SpeakerCard role="dev" dk={cardDk} mood={0.7} sweep={prog(t, L04 - 0.3, 1.4) * 1.4 - 0.2} />
      </div>
    </AbsoluteFill>
  );
};

/** "+" luminoso que surge no "SISGIP+!" e atravessa a câmera. */
const PlusZoom: React.FC<{ t: number }> = ({ t }) => {
  const { width, height } = useVideoConfig();
  const appear = prog(t, PH + 0.05, 0.9, EASE);
  const zoom = prog(t, PH + 1.6, 1.3, EASE_IN);
  const pulse = 0.5 + 0.5 * Math.sin((t - PH) * 3.2);
  if (zoom < 0.04) {
    const size = 230 * (0.55 + 0.45 * appear) * (1 + zoom * 2);
    return (
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ opacity: appear, transform: `rotate(${(1 - appear) * -18}deg)` }}>
          <PlusSymbol size={size} variant="glass-dark" glow={0.55 + 0.25 * pulse} core={0.55 + 0.3 * pulse} sweep={prog(t, PH + 0.6, 1.4) * 1.4 - 0.2} />
        </div>
      </AbsoluteFill>
    );
  }
  // zoom atravessando o centro luminoso (desenho leve, em coordenadas de tela)
  const size = 240 * Math.pow(60, zoom);
  const d = plusPath(width / 2, height / 2, size, 0.3);
  const r = size * 0.55;
  return (
    <AbsoluteFill>
      <svg width={width} height={height}>
        <defs>
          <radialGradient id="plusZoomCore" cx={width / 2} cy={height / 2} r={r} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#F2F8FF" />
            <stop offset="0.18" stopColor="#B9DAFF" />
            <stop offset="0.55" stopColor="#0A84FF" stopOpacity="0.85" />
            <stop offset="1" stopColor="#5E5CE6" stopOpacity="0.55" />
          </radialGradient>
        </defs>
        <path d={d} fill="url(#plusZoomCore)" />
        <path d={d} fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={2 + zoom * 4} />
      </svg>
    </AbsoluteFill>
  );
};

/* ─────────────────────────── Cena 1 ─────────────────────────────────────── */

export const Scene1Problem: React.FC = () => {
  const t = useT();
  const dk = prog(t, PH, 0.28, EASE_IN_OUT); // escurece bruscamente no "SisGIP+!"
  return (
    <Stage dk={dk} t={t} ambient={0.6}>
      {t < EXIT_A + 1.6 && <Block1A t={t} />}
      {t >= L03 - 1.0 && t < PH + 0.4 && <Tunnel t={t} dk={dk} />}
      {t >= L04 - 1.6 && t < PH + 1.3 && <Dialogue t={t} dk={dk} />}
      {t >= PH && <PlusZoom t={t} />}
    </Stage>
  );
};
