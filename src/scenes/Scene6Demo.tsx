import React from 'react';
import { COPY } from '../config';
import { AppleDisplayFrame } from '../components/AppleDisplayFrame';
import { SpecularBorder } from '../components/BentoCard';
import { Icon } from '../components/Icons';
import { Stage } from '../components/Stage';
import { DUR, EASE, prog, useT } from '../lib/motion';
import { C, FONT_TEXT, mix, typeStyle } from '../theme';
import { cueIn, FLOW_STEP_TIMES } from '../timeline';

/** "...já reúne funcionalidades implementadas." */
const BADGE_AT = cueIn('s6').at('15', 1.4);

/**
 * Cena 6 — Demonstração e Viabilidade. Barra de progresso em vidro com as 3
 * etapas do fluxo + moldura widescreen com a GRAVAÇÃO REAL do fluxo.
 */
const SCREEN_W = 1500;
/** proporção da gravação recortada (1908×912), para a tela não cortar nem sobrar faixa */
const SCREEN_ASPECT = 1908 / 912;
const BAR_W = 1380;

const Stepper: React.FC<{ t: number }> = ({ t }) => {
  const enter = prog(t, -0.9, DUR.in, EASE);
  const steps = COPY.scene6Steps;
  // progresso contínuo 0…3 conforme as etapas acendem
  const progress = FLOW_STEP_TIMES.reduce((acc, at) => acc + prog(t, at, 0.8, EASE), 0);
  return (
    <div
      style={{
        position: 'absolute',
        top: 46,
        left: 960 - BAR_W / 2,
        width: BAR_W,
        height: 84,
        borderRadius: 999,
        background: 'linear-gradient(180deg, rgba(44,44,48,0.8) 0%, rgba(26,26,29,0.85) 100%)',
        boxShadow: '0 24px 60px -30px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.06)',
        opacity: enter,
        transform: `translateY(${(1 - enter) * -20}px)`,
        display: 'flex',
        alignItems: 'center',
        padding: '0 14px',
        boxSizing: 'border-box',
      }}
    >
      {/* trilho de progresso */}
      <div style={{ position: 'absolute', left: 40, right: 40, bottom: 9, height: 2, borderRadius: 2, background: 'rgba(255,255,255,0.08)' }}>
        <div
          style={{
            width: `${(progress / 3) * 100}%`,
            height: '100%',
            borderRadius: 2,
            background: 'linear-gradient(90deg, #0A84FF, #5E5CE6)',
            boxShadow: '0 0 12px rgba(10,132,255,0.8)',
          }}
        />
      </div>
      {steps.map((label, i) => {
        const on = prog(t, FLOW_STEP_TIMES[i], 0.6, EASE);
        const current = on * (i < 2 ? 1 - prog(t, FLOW_STEP_TIMES[i + 1], 0.6, EASE) : 1);
        return (
          <React.Fragment key={label}>
            {i > 0 && (
              <div style={{ color: mix('rgba(255,255,255,0.25)', C.blue, on), margin: '0 6px' }}>
                <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </div>
            )}
            <div
              style={{
                flex: i === 2 ? 1.5 : 1,
                height: 58,
                borderRadius: 999,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '0 22px',
                background: `rgba(10,132,255,${0.16 * current})`,
                boxShadow: `inset 0 0 0 1px rgba(10,132,255,${0.45 * current})`,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 99,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONT_TEXT,
                  fontSize: 16,
                  fontWeight: 700,
                  color: mix(C.dark.text2, '#FFFFFF', on),
                  background: `linear-gradient(135deg, rgba(10,132,255,${on}), rgba(94,92,230,${on})), rgba(255,255,255,0.08)`,
                  boxShadow: `0 0 ${18 * on}px rgba(10,132,255,${0.7 * on})`,
                  flexShrink: 0,
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>
              <span
                style={{
                  ...typeStyle('label', mix(C.dark.text2, C.dark.text, on)),
                  whiteSpace: 'nowrap',
                }}
              >
                {label}
              </span>
            </div>
          </React.Fragment>
        );
      })}
      <SpecularBorder radius={999} dk={1} sweep={prog(t, 0.2, 1.6) * 1.4 - 0.2} />
    </div>
  );
};

export const Scene6Demo: React.FC = () => {
  const t = useT();
  const enter = prog(t, -0.9, 1.5, EASE);
  const push = 1 + Math.max(0, t) / 13 * 0.018;
  const badge = prog(t, BADGE_AT, 0.8, EASE);
  const bezel = Math.max(6, Math.round(SCREEN_W * 0.008));
  const bar = Math.max(30, Math.round(SCREEN_W * 0.03));

  return (
    <Stage dk={1} t={t} darkBase={C.dark.bg3}>
      <Stepper t={t} />
      <div style={{ position: 'absolute', left: 960 - (SCREEN_W + bezel * 2) / 2, top: 200 }}>
        <AppleDisplayFrame
          width={SCREEN_W}
          dk={1}
          slot="SLOT_VIDEO_FLUXO_REAL"
          aspect={SCREEN_ASPECT}
          slotStartAt={-0.3}
          title="SISGIP+ · Fluxo integrado"
          sweep={prog(t, 0.6, 1.8) * 1.4 - 0.2}
          transform={`translateY(${(1 - enter) * 110}px) rotateX(${(1 - enter) * 18}deg) scale(${(0.93 + 0.07 * enter) * push})`}
          opacity={Math.min(1, enter * 1.3)}
          badge={
            <div
              style={{
                position: 'absolute',
                top: bezel + (bar - 30) / 2,
                right: bezel + 14,
                height: 30,
                padding: '0 14px 0 10px',
                borderRadius: 999,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(48,209,88,0.12)',
                boxShadow: 'inset 0 0 0 1px rgba(48,209,88,0.35)',
                color: '#30D158',
                fontFamily: FONT_TEXT,
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: '-0.005em',
                opacity: badge,
                transform: `translateX(${(1 - badge) * 12}px)`,
              }}
            >
              <Icon name="seal" size={18} stroke={1.8} />
              {COPY.scene6Badge}
            </div>
          }
        />
      </div>
    </Stage>
  );
};
