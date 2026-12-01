import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COPY } from '../config';
import { BentoCard } from '../components/BentoCard';
import { Icon, type IconName } from '../components/Icons';
import { MaskedWord } from '../components/MaskedHeadline';
import { PlusGlyph, PlusSymbol } from '../components/PlusSymbol';
import { Stage } from '../components/Stage';
import { EASE, EASE_IN_OUT, lerp, prog, useT } from '../lib/motion';
import { C, FONT_DISPLAY, TRACK_HERO, TRACK_TITLE } from '../theme';

/**
 * Cena 5 — Mercado e Oportunidade. Estritamente SEM gráficos de mercado:
 * composição editorial com público, conexões "+" e três pilares tipográficos.
 */
const CARD_W = 500;
const CARD_H = 300;
const CARD_TOP = 150;
const XS = [960 - 560, 960, 960 + 560];
const ICONS: IconName[] = ['cap', 'people3', 'briefcase'];
const HUB = { x: 960, y: 590 };
const PILLAR_AT = [3.65, 4.35, 5.05];

export const Scene5Market: React.FC = () => {
  const t = useT();
  const lines = prog(t, 1.9, 1.3, EASE_IN_OUT);
  const hub = prog(t, 2.9, 0.8, EASE);
  const sis = prog(t, 5.85, 0.9, EASE);
  const flow = t * 60;

  return (
    <Stage dk={0} t={t}>
      {/* Conexões finas */}
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {XS.map((x, i) => {
          const y1 = CARD_TOP + CARD_H;
          const d = `M${x} ${y1} C ${x} ${y1 + 110}, ${HUB.x} ${HUB.y - 120}, ${HUB.x} ${HUB.y - 18}`;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke="rgba(0,0,0,0.10)" strokeWidth={1.5} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - lines} />
              {sis > 0 && (
                <path d={d} fill="none" stroke={C.blue} strokeWidth={2} strokeDasharray="10 14" strokeDashoffset={-flow} opacity={sis * 0.85} />
              )}
            </g>
          );
        })}
      </svg>

      {/* nós "+" nos pontos de encontro */}
      {XS.map((x, i) => {
        const p = prog(t, 1.9 + i * 0.1, 0.6, EASE);
        return (
          <div key={i} style={{ position: 'absolute', left: x - 13, top: CARD_TOP + CARD_H - 13, opacity: p, transform: `scale(${lerp(0.4, 1, p)})` }}>
            <div style={{ width: 26, height: 26, borderRadius: 99, background: '#FFFFFF', boxShadow: '0 4px 12px rgba(0,0,0,0.12), inset 0 0 0 1px rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <PlusGlyph size={12} />
            </div>
          </div>
        );
      })}

      {/* Hub: "+" → pílula SISGIP+ */}
      <div
        style={{
          position: 'absolute',
          left: HUB.x,
          top: HUB.y,
          transform: `translate(-50%,-50%) scale(${lerp(0.5, 1, hub)})`,
          opacity: hub,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: lerp(0, 14, sis),
            height: 64,
            padding: `0 ${lerp(17, 30, sis)}px`,
            borderRadius: 999,
            background: '#FFFFFF',
            boxShadow: `0 16px 40px -18px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(0,0,0,0.06), 0 0 ${50 * sis}px rgba(10,132,255,${0.35 * sis})`,
          }}
        >
          <PlusSymbol size={30} variant="solid" glow={0.5} />
          <div style={{ width: lerp(0, 136, sis), overflow: 'hidden', whiteSpace: 'nowrap', fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 700, letterSpacing: '-0.03em', color: C.light.text }}>
            SISGIP+
          </div>
        </div>
      </div>

      {/* Público */}
      {XS.map((x, i) => {
        const p = prog(t, 0.15 + i * 0.22, 1.1, EASE);
        return (
          <div
            key={i}
            style={{ position: 'absolute', left: x - CARD_W / 2, top: CARD_TOP, opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${0.96 + 0.04 * p})` }}
          >
            <BentoCard dk={0} radius={34} padding={0} sweep={prog(t, 0.5 + i * 0.22, 1.4) * 1.4 - 0.2} style={{ width: CARD_W, height: CARD_H }}>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', padding: 40, boxSizing: 'border-box' }}>
                <div
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: 24,
                    background: '#F2F2F7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: C.light.text,
                  }}
                >
                  <Icon name={ICONS[i]} size={46} stroke={1.6} />
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 42, fontWeight: 600, letterSpacing: TRACK_TITLE, color: C.light.text, lineHeight: 1.08 }}>
                  {COPY.scene5Audience[i]}
                </div>
              </div>
            </BentoCard>
          </div>
        );
      })}

      {/* Pilares tipográficos */}
      <AbsoluteFill style={{ alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: 730, display: 'flex', alignItems: 'center', gap: 56 }}>
          {COPY.scene5Pillars.map((w, i) => {
            const lit = prog(t, PILLAR_AT[i], 0.4);
            return (
              <React.Fragment key={w}>
                {i > 0 && (
                  <div style={{ opacity: prog(t, PILLAR_AT[i] - 0.15, 0.5) }}>
                    <PlusGlyph size={34} glow={0.3} />
                  </div>
                )}
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 96, fontWeight: 700, letterSpacing: TRACK_HERO, color: lit > 0.5 ? C.light.text : C.light.text2 }}>
                  <MaskedWord t={t} at={PILLAR_AT[i]} dur={0.8}>
                    {w}
                  </MaskedWord>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </AbsoluteFill>
    </Stage>
  );
};
