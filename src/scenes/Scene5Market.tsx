import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COPY } from '../config';
import { BentoCard } from '../components/BentoCard';
import { Icon, type IconName } from '../components/Icons';
import { MaskedHeadline, MaskedWord } from '../components/MaskedHeadline';
import { Eyebrow } from '../components/MicroLabel';
import { PlusGlyph, PlusSymbol } from '../components/PlusSymbol';
import { Stage } from '../components/Stage';
import { DUR, EASE, EASE_IN_OUT, highlight, lerp, prog, useT } from '../lib/motion';
import { C, mix, TYPE, typeStyle } from '../theme';
import { cueIn } from '../timeline';

/**
 * Cena 5 — Mercado e Oportunidade. Estritamente SEM gráficos de mercado:
 * composição editorial com público, conexões "+" e três pilares tipográficos.
 * Recado: todo curso de TI precisa desse acompanhamento — e não só a academia.
 */
const cue = cueIn('s5');
const L14 = cue.at('14');
/** "Universidades" · (cursos de TI) · "equipes de desenvolvimento" */
const CARD_AT = [-0.1, 0.45, 1.0].map((o) => L14 + o);
const CARD_W = 500;
const CARD_H = 320;
const CARD_TOP = 150;
const XS = [960 - 560, 960, 960 + 560];
const ICONS: IconName[] = ['cap', 'people3', 'briefcase'];
const HUB = { x: 960, y: 590 };
/** "pessoas, entregas e validações" */
const PILLAR_AT = [3.52, 4.46, 5.05].map((o) => L14 + o);

export const Scene5Market: React.FC = () => {
  const t = useT();
  const lines = prog(t, L14 + 2.0, 1.3, EASE_IN_OUT);
  const hub = prog(t, L14 + 2.9, 0.8, EASE);
  const sis = prog(t, L14 + 6.45, 0.9, EASE); // "O SisGIP+ foi pensado..."
  const eyebrow = prog(t, -0.8, DUR.in, EASE);
  const flow = t * 60;

  return (
    <Stage dk={0} t={t}>
      <div style={{ position: 'absolute', top: 70, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, opacity: eyebrow }}>
        <PlusGlyph size={18} glow={0.3} />
        <Eyebrow color={C.light.text2} size={24}>
          {COPY.scene5Eyebrow}
        </Eyebrow>
      </div>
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
        const p = prog(t, L14 + 2.0 + i * 0.1, 0.6, EASE);
        return (
          <div key={i} style={{ position: 'absolute', left: x - 13, top: CARD_TOP + CARD_H - 13, opacity: p, transform: `scale(${lerp(0.4, 1, p)})` }}>
            <div style={{ width: 26, height: 26, borderRadius: 99, background: '#FFFFFF', boxShadow: '0 4px 12px rgba(0,0,0,0.12), inset 0 0 0 1px rgba(0,0,0,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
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
            height: 64,
            padding: `0 ${lerp(17, 32, sis)}px`,
            borderRadius: 999,
            background: '#FFFFFF',
            boxShadow: `0 16px 40px -18px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(0,0,0,0.10), 0 0 ${50 * sis}px rgba(10,132,255,${0.35 * sis})`,
          }}
        >
          {/* o nó "+" se transforma no nome — sem "+ SISGIP+" repetido */}
          <div style={{ width: lerp(30, 0, sis), opacity: 1 - Math.min(1, sis * 1.6), overflow: 'hidden', display: 'flex', justifyContent: 'center' }}>
            <PlusSymbol size={30} variant="solid" glow={0.5} />
          </div>
          <div style={{ width: lerp(0, 160, sis), overflow: 'hidden', whiteSpace: 'nowrap', textAlign: 'center', ...typeStyle('item', C.light.text), fontWeight: 700 }}>
            SISGIP+
          </div>
        </div>
      </div>

      {/* Público */}
      {XS.map((x, i) => {
        const p = prog(t, -0.7 + i * DUR.stagger, DUR.in, EASE);
        const active = highlight(t, CARD_AT[i], CARD_AT[i] + 1.8);
        return (
          <div
            key={i}
            style={{ position: 'absolute', left: x - CARD_W / 2, top: CARD_TOP, opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${0.96 + 0.04 * p})` }}
          >
            <BentoCard dk={0} radius={34} padding={0} highlight={active} sweep={prog(t, CARD_AT[i], 1.4) * 1.4 - 0.2} style={{ width: CARD_W, height: CARD_H }}>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', padding: 40, boxSizing: 'border-box' }}>
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 22,
                    background: mix('#F2F2F7', '#E3EFFF', active),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: mix(C.light.text, C.blue, active),
                  }}
                >
                  <Icon name={ICONS[i]} size={40} stroke={1.6} />
                </div>
                <div>
                  <div style={{ ...typeStyle('card', C.light.text), lineHeight: 1.06 }}>
                    {COPY.scene5Audience[i]}
                  </div>
                  <div style={{ marginTop: 10, ...typeStyle('caption', C.light.text2), lineHeight: 1.3 }}>
                    {COPY.scene5AudienceSub[i]}
                  </div>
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
            const lit = prog(t, PILLAR_AT[i], DUR.hl);
            return (
              <React.Fragment key={w}>
                {i > 0 && (
                  <div style={{ opacity: prog(t, PILLAR_AT[i] - 0.15, 0.5) }}>
                    <PlusGlyph size={34} glow={0.3} />
                  </div>
                )}
                <div style={typeStyle('display', mix(C.light.text2, C.light.text, lit))}>
                  <MaskedWord t={t} at={PILLAR_AT[i]}>
                    {w}
                  </MaskedWord>
                </div>
              </React.Fragment>
            );
          })}
        </div>
        {/* recado de mercado */}
        <div style={{ position: 'absolute', top: 896 }}>
          <MaskedHeadline lines={[COPY.scene5Closing]} t={t} at={L14 + 6.9} size={TYPE.lead.size} weight={TYPE.lead.weight} tracking={TYPE.lead.tracking} color={C.light.text} />
        </div>
      </AbsoluteFill>
    </Stage>
  );
};
