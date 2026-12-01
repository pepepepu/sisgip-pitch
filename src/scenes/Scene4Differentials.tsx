import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COPY } from '../config';
import { AppleDisplayFrame, frameHeight } from '../components/AppleDisplayFrame';
import { BentoCard } from '../components/BentoCard';
import { Icon, type IconName } from '../components/Icons';
import { PlusGlyph, PlusSymbol } from '../components/PlusSymbol';
import { Stage } from '../components/Stage';
import { EASE, EASE_IN_OUT, lerp, prog, useT } from '../lib/motion';
import { C, FONT_DISPLAY, FONT_TEXT, METAL_GRADIENT, TRACK_TITLE } from '../theme';

/* ───────────── 4A · três cartões convergem para o "+" central ───────────── */

const CENTER = { x: 960, y: 520 };
const TRI: { x: number; y: number; icon: IconName; hl: number }[] = [
  { x: 520, y: 300, icon: 'users', hl: 2.4 },
  { x: 1400, y: 300, icon: 'doc', hl: 3.6 },
  { x: 960, y: 800, icon: 'checklist', hl: 5.0 },
];
const MERGE_AT = 6.15;
const MERGE_DUR = 1.25;

const Block4A: React.FC<{ t: number }> = ({ t }) => {
  const merge = prog(t, MERGE_AT, MERGE_DUR, EASE_IN_OUT);
  const plusIn = prog(t, 1.1, 1.2, EASE);
  const flare = prog(t, MERGE_AT + MERGE_DUR - 0.2, 0.3) * (1 - prog(t, MERGE_AT + MERGE_DUR + 0.1, 1.0));
  const unified = prog(t, 7.25, 1.0, EASE);
  const out = prog(t, 8.75, 0.55, EASE_IN_OUT);
  if (out >= 1) return null;

  return (
    <AbsoluteFill style={{ opacity: 1 - out }}>
      {/* linhas magnéticas até o centro */}
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: prog(t, 1.3, 1.2) * (1 - merge) }}>
        {TRI.map((c, i) => (
          <line
            key={i}
            x1={c.x}
            y1={c.y}
            x2={CENTER.x}
            y2={CENTER.y}
            stroke="rgba(10,132,255,0.55)"
            strokeWidth={1.5}
            strokeDasharray="6 10"
            strokeDashoffset={-t * 40}
          />
        ))}
      </svg>

      {/* "+" central luminoso */}
      <div
        style={{
          position: 'absolute',
          left: CENTER.x - 70,
          top: CENTER.y - 70,
          opacity: plusIn * (1 - unified),
          transform: `scale(${lerp(0.6, 1, plusIn) * (1 + flare * 0.35)})`,
        }}
      >
        <PlusSymbol size={140} variant="glass-dark" glow={0.6 + flare * 0.4} core={0.55 + flare * 0.45} sweep={prog(t, 5.5, 1.4) * 1.4 - 0.2} />
      </div>

      {TRI.map((c, i) => {
        const p = prog(t, 0.05 + i * 0.18, 1.1, EASE);
        const active = prog(t, c.hl, 0.3) * (1 - prog(t, c.hl + 1.3, 0.6));
        const x = lerp(c.x, CENTER.x, merge);
        const y = lerp(c.y, CENTER.y, merge);
        const w = 470;
        const h = 210;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x - w / 2,
              top: y - h / 2,
              opacity: p * (1 - prog(t, MERGE_AT + MERGE_DUR * 0.6, MERGE_DUR * 0.4)),
              transform: `translateY(${(1 - p) * 40}px) scale(${(0.95 + 0.05 * p) * lerp(1, 0.35, merge)})`,
            }}
          >
            <BentoCard dk={1} radius={32} padding={0} highlight={active} sweep={prog(t, 0.4 + i * 0.2, 1.4) * 1.4 - 0.2} style={{ width: w, height: h }}>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', padding: 32, boxSizing: 'border-box' }}>
                <div style={{ color: active > 0.3 ? C.blue : C.dark.text2 }}>
                  <Icon name={c.icon} size={44} stroke={1.6} />
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 600, letterSpacing: TRACK_TITLE, color: C.dark.text }}>
                  {COPY.scene4Cards[i]}
                </div>
              </div>
            </BentoCard>
          </div>
        );
      })}

      {/* Ambiente único */}
      {unified > 0 && (
        <div
          style={{
            position: 'absolute',
            left: CENTER.x - 560,
            top: CENTER.y - 150,
            opacity: unified,
            transform: `scale(${lerp(0.86, 1, unified)})`,
          }}
        >
          <BentoCard dk={1} radius={36} padding={0} highlight={0.55 * unified} sweep={prog(t, 7.4, 1.4) * 1.4 - 0.2} style={{ width: 1120, height: 300 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 30 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 34, color: C.dark.text }}>
                {TRI.map((c, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <PlusGlyph size={26} glow={0.7} />}
                    <div
                      style={{
                        width: 76,
                        height: 76,
                        borderRadius: 22,
                        background: 'rgba(255,255,255,0.06)',
                        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon name={c.icon} size={40} stroke={1.6} />
                    </div>
                  </React.Fragment>
                ))}
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 66,
                  fontWeight: 600,
                  letterSpacing: '-0.035em',
                  backgroundImage: METAL_GRADIENT,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  paddingBottom: 8,
                }}
              >
                {COPY.scene4Unified}
              </div>
            </div>
          </BentoCard>
        </div>
      )}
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
  { x: G.x + COL1 + G.gap, y: G.y, w: COL2, h: ROW1, icon: 'peer', hl: 10.4, big: true },
  { x: G.x, y: G.y + ROW1 + G.gap, w: COL1, h: ROW2, icon: 'link', hl: 11.6 },
  { x: G.x + COL1 + G.gap, y: G.y + ROW1 + G.gap, w: COL2, h: ROW2, icon: 'eye', hl: 15.0 },
];

const Block4B: React.FC<{ t: number }> = ({ t }) => {
  const plusIn = prog(t, 8.9, 0.6, EASE);
  const arms = prog(t, 9.25, 0.9, EASE_IN_OUT);
  const cells = (k: number) => prog(t, 9.75 + k * 0.12, 1.0, EASE);
  const crossFade = prog(t, 10.6, 0.8);
  if (t < 8.85) return null;

  const vTop = lerp(CROSS.y, G.y, arms);
  const vBot = lerp(CROSS.y, G.y + 820, arms);
  const hL = lerp(CROSS.x, G.x, arms);
  const hR = lerp(CROSS.x, G.x + 1680, arms);

  return (
    <AbsoluteFill>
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
        <AppleDisplayFrame width={SCREEN_W} dk={1} slot="SLOT_TELA_DIFERENCIAIS" slotStartAt={9.4} title="SISGIP+ · Diferenciais" sweep={prog(t, 10.2, 1.6) * 1.4 - 0.2} />
      </div>

      {/* Cartões tipográficos premium */}
      {BENTO.map((b, k) => {
        const p = cells(k + 1);
        const active = prog(t, b.hl, 0.3) * (1 - prog(t, b.hl + 1.6, 0.8));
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
                  padding: b.big ? 48 : '0 44px',
                  boxSizing: 'border-box',
                }}
              >
                <div
                  style={{
                    width: b.big ? 96 : 84,
                    height: b.big ? 96 : 84,
                    borderRadius: 26,
                    background: 'rgba(10,132,255,0.14)',
                    boxShadow: 'inset 0 0 0 1px rgba(10,132,255,0.28)',
                    color: C.blue,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon name={b.icon} size={b.big ? 52 : 46} stroke={1.6} />
                </div>
                <div>
                  {b.big && (
                    <div style={{ fontFamily: FONT_TEXT, fontSize: 22, fontWeight: 600, color: C.dark.text2, marginBottom: 14, letterSpacing: '0.01em' }}>
                      Diferencial
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <PlusGlyph size={b.big ? 40 : 34} glow={0.4 + active * 0.6} />
                    <span
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontSize: b.big ? 66 : 56,
                        fontWeight: 600,
                        letterSpacing: '-0.035em',
                        lineHeight: 1.04,
                        backgroundImage: METAL_GRADIENT,
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                        paddingBottom: 6,
                      }}
                    >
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
