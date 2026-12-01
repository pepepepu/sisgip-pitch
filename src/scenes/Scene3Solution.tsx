import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COPY, MEDIA_ASSETS, type SlotId } from '../config';
import { AppleDisplayFrame, frameHeight } from '../components/AppleDisplayFrame';
import { MicroLabel } from '../components/MicroLabel';
import { SegmentedTabs } from '../components/SegmentedTabs';
import { Stage } from '../components/Stage';
import { assetState } from '../lib/assets';
import { DUR, EASE, EASE_IN_OUT, highlight, prog, useT } from '../lib/motion';
import { cueIn } from '../timeline';

/**
 * Cena 3 — A Solução. Segmented Control no topo, moldura 16:9 central
 * com as TELAS REAIS e micro-etiquetas sincronizadas à narração.
 * 3A claro · 3B escuro · 3C claro.
 */
const SCREEN_W = 1240;
const FRAME_TOP = 168;
const cue = cueIn('s3');
const L09 = cue.at('09');
const L10 = cue.at('10');
const L11 = cue.at('11');
/** troca de aba logo após o fim de cada fala */
const SWITCH = [cue.end('09', 0.2), cue.end('10', 0.2)];
const SWITCH_DUR = 1.0;

type Module = {
  slot: SlotId;
  title: string;
  start: number;
  labels: string[];
  labelTimes: number[];
};

const MODULES: Module[] = [
  { slot: 'SLOT_TELA_PROJETOS_SPRINTS', title: 'SISGIP+ · Gestão de Projetos', start: 0, labels: COPY.labels3A, labelTimes: [1.97, 3.67, 4.15, 4.85].map((o) => L09 + o) },
  { slot: 'SLOT_TELA_REQUISITOS', title: 'SISGIP+ · Engenharia de Requisitos', start: SWITCH[0] + 0.45, labels: COPY.labels3B, labelTimes: [2.74, 3.78, 4.6, 6.3].map((o) => L10 + o) },
  { slot: 'SLOT_TELA_VALIDACAO_BUGS', title: 'SISGIP+ · Validação e Qualidade', start: SWITCH[1] + 0.45, labels: COPY.labels3C, labelTimes: [3.5, 5.3, 7.2, 8.9].map((o) => L11 + o) },
];

// posições das micro-etiquetas ao redor da moldura (ordem de aparição)
const frameW = SCREEN_W + 2 * Math.max(6, Math.round(SCREEN_W * 0.008));
const frameL = 960 - frameW / 2;
const frameR = 960 + frameW / 2;
const frameB = FRAME_TOP + frameHeight(SCREEN_W);
const LABEL_POS: { x: number; y: number; anchor: 'left' | 'right' }[] = [
  { x: frameL - 92, y: FRAME_TOP + 120, anchor: 'left' },
  { x: frameR + 92, y: FRAME_TOP + 250, anchor: 'right' },
  { x: frameL - 70, y: frameB - 250, anchor: 'left' },
  { x: frameR + 70, y: frameB - 120, anchor: 'right' },
];

/** tema fixo de cada módulo: claro · escuro · claro */
const MODULE_DK = [0, 1, 0];

const ModuleView: React.FC<{ m: Module; i: number; t: number }> = ({ m, i, t }) => {
  const dk = MODULE_DK[i];
  // entrada (lateral, exceto o 1º que entra com inclinação 3D)
  const inP = i === 0 ? prog(t, -0.9, 1.5, EASE) : prog(t, SWITCH[i - 1], SWITCH_DUR + 0.2, EASE);
  const outP = i < 2 ? prog(t, SWITCH[i], SWITCH_DUR, EASE_IN_OUT) : 0;
  if (outP >= 1 || (i > 0 && inP <= 0)) return null;

  const local = t - m.start;
  const drift = Math.sin(local * 0.35) * 1.2;
  let transform: string;
  if (i === 0) {
    transform = `translateY(${(1 - inP) * 120}px) rotateX(${(1 - inP) * 24}deg) scale(${0.92 + 0.08 * inP})`;
  } else {
    transform = `translateX(${(1 - inP) * 1500}px) rotateY(${(1 - inP) * -20}deg) scale(${0.9 + 0.1 * inP})`;
  }
  if (outP > 0) transform = `translateX(${-outP * 1500}px) rotateY(${outP * 20}deg) scale(${1 - 0.1 * outP})`;
  transform += ` rotateY(${drift}deg) scale(${1 + Math.min(1, Math.max(0, local) / 13) * 0.015})`;

  const sweep = prog(t, m.start + 0.4, 1.6) * 1.4 - 0.2;
  const labelsOut = 1 - prog(t, (SWITCH[i] ?? 99) - 0.5, 0.5);

  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: frameL, top: FRAME_TOP }}>
        <AppleDisplayFrame
          width={SCREEN_W}
          dk={dk}
          slot={m.slot}
          slotStartAt={m.start - 0.6}
          title={m.title}
          sweep={sweep}
          transform={transform}
          opacity={Math.min(1, inP * 1.4) * (1 - outP)}
        />
      </div>
      {m.labels.map((label, k) => {
        const pos = LABEL_POS[k];
        const at = m.labelTimes[k];
        const active = highlight(t, at, m.labelTimes[k + 1] ?? at + 1.6);
        return (
          <div
            key={label}
            style={{
              position: 'absolute',
              top: pos.y,
              left: pos.anchor === 'left' ? pos.x : undefined,
              right: pos.anchor === 'right' ? 1920 - pos.x : undefined,
              opacity: labelsOut,
            }}
          >
            <MicroLabel text={label} t={t} at={at} dk={dk} active={active} size={24} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Captura funcional de integração (opcional) — só aparece se o arquivo existir. */
const IntegrationPiP: React.FC<{ t: number }> = ({ t }) => {
  const dk = MODULE_DK[1];
  const state = assetState(MEDIA_ASSETS.SLOT_TELA_INTEGRACAO.src);
  if (state === 'empty') return null;
  const p = prog(t, L10 + 5.8, 1.0, EASE) * (1 - prog(t, SWITCH[1] - 0.6, 0.6, EASE_IN_OUT));
  if (p <= 0) return null;
  return (
    <div style={{ position: 'absolute', right: 140, bottom: 90, opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
      <AppleDisplayFrame width={460} dk={dk} slot="SLOT_TELA_INTEGRACAO" slotStartAt={L10 + 5.4} title="Integração" />
    </div>
  );
};

export const Scene3Solution: React.FC = () => {
  const t = useT();
  const s1 = prog(t, SWITCH[0], SWITCH_DUR, EASE_IN_OUT);
  const s2 = prog(t, SWITCH[1], SWITCH_DUR, EASE_IN_OUT);
  const dk = s1 - s2; // claro → escuro → claro
  const active = s1 + s2;
  const tabsIn = prog(t, -0.8, DUR.in, EASE);

  return (
    <Stage dk={dk} t={t} darkBase="#000000">
      <div
        style={{
          position: 'absolute',
          top: 52,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: tabsIn,
          transform: `translateY(${(1 - tabsIn) * -24}px)`,
        }}
      >
        <SegmentedTabs items={COPY.modules} active={active} dk={dk} segmentWidth={404} height={66} />
      </div>
      {MODULES.map((m, i) => (
        <ModuleView key={m.slot} m={m} i={i} t={t} />
      ))}
      <IntegrationPiP t={t} />
    </Stage>
  );
};

