import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COPY } from '../config';
import { AppleDisplayFrame, frameHeight } from '../components/AppleDisplayFrame';
import { BentoCard } from '../components/BentoCard';
import { Icon, type IconName } from '../components/Icons';
import { MaskedHeadline } from '../components/MaskedHeadline';
import { Eyebrow } from '../components/MicroLabel';
import { PlusGlyph, PlusSymbol } from '../components/PlusSymbol';
import { Stage } from '../components/Stage';
import { DUR, EASE, EASE_IN_OUT, highlight, lerp, prog, useT } from '../lib/motion';
import { C, METAL_GRADIENT, mix, TYPE, typeStyle } from '../theme';
import { cueIn } from '../timeline';

/* ───────────── Tempos ancorados nas falas 12 e 13 ───────────────────────── */

const cue = cueIn('s4');
const L12 = cue.at('12');
const L13 = cue.at('13');
/** cada linha acende quando a área é dita na fala 12 */
const ROW_AT = [1.96, 3.38, 4.7, 6.8].map((o) => L12 + o);
/** início do bloco 4B (logo após a fala 12) */
const B0 = cue.end('12', 0.05);

/* ───────────── 4A · comparativo com outras categorias de ferramenta ─────── */

const TABLE = { x: 210, y: 262, w: 1500 };
const LABEL_W = 520;
const TOOL_W = (TABLE.w - LABEL_W) / 4;
const HEAD_H = 118;
const ROW_H = 126;

const Check: React.FC<{ size: number; on: boolean }> = ({ size, on }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: 99,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: on ? 'linear-gradient(135deg, #0A84FF, #5E5CE6)' : 'rgba(255,255,255,0.10)',
      boxShadow: on ? '0 0 26px rgba(10,132,255,0.65)' : 'inset 0 0 0 1px rgba(255,255,255,0.16)',
      color: on ? '#FFFFFF' : C.dark.text2,
    }}
  >
    <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  </div>
);

const Mark: React.FC<{ v: 0 | 1 | 2 }> = ({ v }) => {
  if (v === 2) return <Check size={44} on={false} />;
  if (v === 1)
    return (
      <div
        style={{
          height: 36,
          padding: '0 16px',
          borderRadius: 99,
          display: 'flex',
          alignItems: 'center',
          ...typeStyle('caption', C.dark.text2),
          fontWeight: 600,
          background: 'rgba(255,255,255,0.06)',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12)',
        }}
      >
        Parcial
      </div>
    );
  return <div style={{ width: 26, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.22)' }} />;
};

const Block4A: React.FC<{ t: number }> = ({ t }) => {
  const head = prog(t, -0.8, DUR.in, EASE);
  const out = prog(t, B0 - 0.3, DUR.out, EASE_IN_OUT); // sai enquanto a grade 4B já se desenha
  const unified = prog(t, ROW_AT[3], DUR.in, EASE);
  if (out >= 1) return null;
  const rows = COPY.scene4Rows;
  const tools = COPY.scene4Tools;
  const sisX = TABLE.x + LABEL_W + TOOL_W * 3;
  const tableH = HEAD_H + rows.length * ROW_H;

  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `scale(${1 - out * 0.04})` }}>
      {/* título */}
      <div style={{ position: 'absolute', top: 74, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, opacity: head, transform: `translateY(${(1 - head) * 10}px)` }}>
          <PlusGlyph size={18} glow={0.5} />
          <Eyebrow color={C.dark.text2} size={24}>
            {COPY.scene4Eyebrow}
          </Eyebrow>
        </div>
        <MaskedHeadline lines={[COPY.scene4Title]} t={t} at={-0.6} size={TYPE.title.size} weight={TYPE.title.weight} tracking={TYPE.title.tracking} gradient={METAL_GRADIENT} />
      </div>

      {/* coluna SISGIP+ em destaque */}
      <div
        style={{
          position: 'absolute',
          left: sisX + 8,
          top: TABLE.y - 8,
          width: TOOL_W - 16,
          height: tableH + 16,
          borderRadius: 30,
          background: `linear-gradient(180deg, rgba(10,132,255,${0.16 + 0.1 * unified}) 0%, rgba(94,92,230,${0.08 + 0.08 * unified}) 100%)`,
          boxShadow: `inset 0 0 0 1px rgba(10,132,255,${0.35 + 0.4 * unified}), 0 0 ${40 + 60 * unified}px rgba(10,132,255,${0.15 + 0.35 * unified})`,
          opacity: prog(t, -0.3, DUR.in, EASE),
        }}
      />

      {/* cabeçalho das ferramentas */}
      {tools.map((name, k) => {
        const p = prog(t, -0.5 + k * DUR.stagger, DUR.in, EASE);
        const sis = k === 3;
        return (
          <div
            key={name}
            style={{
              position: 'absolute',
              left: TABLE.x + LABEL_W + k * TOOL_W,
              top: TABLE.y,
              width: TOOL_W,
              height: HEAD_H,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              textAlign: 'center',
              padding: '0 18px',
              boxSizing: 'border-box',
              ...(sis ? typeStyle('item', C.dark.text) : typeStyle('label', C.dark.text2)),
              fontWeight: sis ? 700 : 600,
              lineHeight: 1.2,
              opacity: p,
              transform: `translateY(${(1 - p) * 14}px)`,
            }}
          >
            {name}
          </div>
        );
      })}

      {/* linhas */}
      {rows.map((label, i) => {
        const y = TABLE.y + HEAD_H + i * ROW_H;
        const rowIn = prog(t, -0.3 + i * DUR.stagger, DUR.in, EASE);
        const reached = prog(t, ROW_AT[i], DUR.hl, EASE);
        const active = highlight(t, ROW_AT[i], ROW_AT[i + 1]);
        return (
          <div key={label} style={{ position: 'absolute', left: TABLE.x, top: y, width: TABLE.w, height: ROW_H, opacity: rowIn, transform: `translateY(${(1 - rowIn) * 18}px)` }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1, background: 'rgba(255,255,255,0.10)' }} />
            {/* faixa de destaque da linha falada */}
            <div
              style={{
                position: 'absolute',
                inset: '10px 0',
                borderRadius: 22,
                background: `rgba(255,255,255,${0.05 * active})`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 28,
                top: 0,
                height: ROW_H,
                width: LABEL_W - 40,
                display: 'flex',
                alignItems: 'center',
                ...typeStyle('item', mix(C.dark.text2, C.dark.text, reached)),
              }}
            >
              {label}
            </div>
            {COPY.scene4Matrix[i].map((v, k) => {
              const sis = k === 3;
              const pop = sis ? prog(t, ROW_AT[i], DUR.word, EASE) : 1;
              return (
                <div
                  key={k}
                  style={{
                    position: 'absolute',
                    left: LABEL_W + k * TOOL_W,
                    top: 0,
                    width: TOOL_W,
                    height: ROW_H,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: sis ? pop : 1 - 0.35 * reached * (v === 2 ? 0 : 1),
                    transform: sis ? `scale(${lerp(0.6, 1, pop)})` : undefined,
                  }}
                >
                  {sis ? <Check size={54} on /> : <Mark v={v} />}
                </div>
              );
            })}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ───────────── 4B · Bento Grid revelado pela expansão do "+" ────────────── */

const G = { x: 120, y: 150, gap: 24 };
const SCREEN_W = 960;
const COL1 = SCREEN_W + 2 * Math.max(6, Math.round(SCREEN_W * 0.008)); // 976
const ROW1 = frameHeight(SCREEN_W); // 586
const COL2 = 1680 - COL1 - G.gap;
const ROW2 = 820 - ROW1 - G.gap;
const CROSS = { x: G.x + COL1 + G.gap / 2, y: G.y + ROW1 + G.gap / 2 };

const BENTO: { x: number; y: number; w: number; h: number; icon: IconName; hl: number; big?: boolean }[] = [
  { x: G.x + COL1 + G.gap, y: G.y, w: COL2, h: ROW1, icon: 'peer', hl: L13 + 0.4, big: true }, // "avaliação por pares"
  { x: G.x, y: G.y + ROW1 + G.gap, w: COL1, h: ROW2, icon: 'link', hl: L13 + 1.6 }, // "rastreabilidade"
  { x: G.x + COL1 + G.gap, y: G.y + ROW1 + G.gap, w: COL2, h: ROW2, icon: 'checklist', hl: L13 + 2.7 }, // "acompanhamento da qualidade"
];

const Block4B: React.FC<{ t: number }> = ({ t }) => {
  const plusIn = prog(t, B0 - 0.45, 0.4, EASE);
  const arms = prog(t, B0 - 0.25, 0.6, EASE_IN_OUT);
  const cells = (k: number) => prog(t, B0 + 0.1 + k * DUR.stagger, DUR.in, EASE);
  const crossFade = prog(t, B0 + 0.8, 0.6);
  if (t < B0 - 0.5) return null;

  const vTop = lerp(CROSS.y, G.y, arms);
  const vBot = lerp(CROSS.y, G.y + 820, arms);
  const hL = lerp(CROSS.x, G.x, arms);
  const hR = lerp(CROSS.x, G.x + 1680, arms);

  return (
    <AbsoluteFill>
      {/* "...as equipes ganham mais visibilidade sobre o projeto." */}
      <div style={{ position: 'absolute', top: 50, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <MaskedHeadline lines={[COPY.scene4Visibility]} t={t} at={L13 + 5.8} size={TYPE.item.size + 10} weight={TYPE.title.weight} tracking={TYPE.title.tracking} gradient={METAL_GRADIENT} />
      </div>
      {/* braços do "+" viram as calhas da grade */}
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: 1 - crossFade }}>
        <defs>
          <filter id="s4glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={6} />
          </filter>
        </defs>
        <g stroke="#0A84FF" strokeWidth={6} opacity={0.6} filter="url(#s4glow)">
          <line x1={CROSS.x} y1={vTop} x2={CROSS.x} y2={vBot} />
          <line x1={hL} y1={CROSS.y} x2={hR} y2={CROSS.y} />
        </g>
        <g stroke="rgba(255,255,255,0.9)" strokeWidth={1.5}>
          <line x1={CROSS.x} y1={vTop} x2={CROSS.x} y2={vBot} />
          <line x1={hL} y1={CROSS.y} x2={hR} y2={CROSS.y} />
        </g>
      </svg>
      <div style={{ position: 'absolute', left: CROSS.x - 22, top: CROSS.y - 22, opacity: plusIn * (1 - crossFade), transform: `scale(${lerp(0.4, 1, plusIn)})` }}>
        <PlusSymbol size={44} variant="solid" color="#FFFFFF" glow={0.8} />
      </div>

      {/* Célula de mídia real (moldura display) */}
      <div
        style={{
          position: 'absolute',
          left: G.x,
          top: G.y,
          opacity: cells(0),
          transform: `translate(${(1 - cells(0)) * 30}px, ${(1 - cells(0)) * 30}px) scale(${0.96 + 0.04 * cells(0)})`,
          transformOrigin: 'right bottom',
        }}
      >
        <AppleDisplayFrame width={SCREEN_W} dk={1} slot="SLOT_TELA_DIFERENCIAIS" slotStartAt={B0 + 0.2} title="SISGIP+ · Diferenciais" sweep={prog(t, B0 + 1.0, 1.6) * 1.4 - 0.2} />
      </div>

      {/* Cartões tipográficos premium */}
      {BENTO.map((b, k) => {
        const p = cells(k + 1);
        const active = highlight(t, b.hl, b.hl + 2.0);
        const originX = b.x < CROSS.x ? 'right' : 'left';
        const originY = b.y < CROSS.y ? 'bottom' : 'top';
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: b.x,
              top: b.y,
              opacity: p,
              transform: `scale(${0.94 + 0.06 * p})`,
              transformOrigin: `${originX} ${originY}`,
            }}
          >
            <BentoCard dk={1} radius={32} padding={0} highlight={active} sweep={prog(t, b.hl - 0.2, 1.3) * 1.4 - 0.2} style={{ width: b.w, height: b.h }}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: b.big ? 'column' : 'row',
                  justifyContent: b.big ? 'space-between' : 'flex-start',
                  alignItems: b.big ? 'flex-start' : 'center',
                  gap: 28,
                  height: '100%',
                  padding: b.big ? 44 : '0 40px',
                  boxSizing: 'border-box',
                }}
              >
                <div
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: 24,
                    background: 'rgba(10,132,255,0.14)',
                    boxShadow: 'inset 0 0 0 1px rgba(10,132,255,0.28)',
                    color: C.blue,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon name={b.icon} size={46} stroke={1.6} />
                </div>
                <div>
                  {b.big && (
                    <div style={{ ...typeStyle('eyebrow', C.dark.text2), marginBottom: 12 }}>
                      Diferencial
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                    <PlusGlyph size={28} glow={0.4 + active * 0.6} style={{ marginTop: TYPE.card.size * 0.3 }} />
                    <span style={typeStyle('card', mix(C.dark.text2, C.dark.text, 0.75 + 0.25 * active))}>
                      {COPY.scene4Bento[k]}
                    </span>
                  </div>
                </div>
              </div>
            </BentoCard>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const Scene4Differentials: React.FC = () => {
  const t = useT();
  return (
    <Stage dk={1} t={t}>
      <Block4A t={t} />
      <Block4B t={t} />
    </Stage>
  );
};
