import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CONTACT, COPY, showSlotLabels } from '../config';
import { AppleDisplayFrame } from '../components/AppleDisplayFrame';
import { SpecularBorder } from '../components/BentoCard';
import { LogoSlot } from '../components/LogoSlot';
import { MaskedHeadline } from '../components/MaskedHeadline';
import { PlusSymbol } from '../components/PlusSymbol';
import { PlusReveal } from '../components/PlusTransition';
import { SpeakerCard } from '../components/SpeakerCard';
import { Stage } from '../components/Stage';
import { BLOCKS, cueIn } from '../timeline';
import { EASE, EASE_IN, EASE_IN_OUT, lerp, prog, useT } from '../lib/motion';
import { C, METAL_GRADIENT, TYPE, typeStyle } from '../theme';

/**
 * Cena 8 — Encerramento. Professor (agora tranquilo) + navegação real +
 * Desenvolvedor → transição pelo "+" → End Card Apple em preto profundo.
 */
const END = BLOCKS.s8.endCard; // logo após "Eu não disse?"
const cue = cueIn('s8');
const L19 = cue.at('19');
const L19E = cue.end('19');
const SCREEN_W = 900;

const Dialogue: React.FC<{ t: number }> = ({ t }) => {
  const pin = prog(t, -0.5, 1.2, EASE);
  const din = prog(t, -0.3, 1.2, EASE);
  const fin = prog(t, -0.4, 1.4, EASE);
  const plusIn = prog(t, END - 1.25, 0.7, EASE);
  const push = prog(t, END - 1.0, 1.0, EASE_IN);
  const bezel = Math.max(6, Math.round(SCREEN_W * 0.008));
  return (
    <Stage dk={0} t={t}>
      <AbsoluteFill style={{ transform: `scale(${lerp(1, 1.12, push)})` }}>
        <div style={{ position: 'absolute', left: 300 - 160, top: 330, opacity: pin, transform: `translateX(${(1 - pin) * -50}px)` }}>
          <SpeakerCard role="prof" dk={0} mood={1} sweep={prog(t, 0.4, 1.4) * 1.4 - 0.2} />
        </div>
        <div style={{ position: 'absolute', left: 960 - (SCREEN_W + bezel * 2) / 2, top: 255 }}>
          <AppleDisplayFrame
            width={SCREEN_W}
            dk={0}
            slot="SLOT_TELA_NAVEGACAO_FINAL"
            slotStartAt={-0.6}
            title="SISGIP+"
            sweep={prog(t, 0.2, 1.6) * 1.4 - 0.2}
            transform={`translateY(${(1 - fin) * 60}px) rotateX(${(1 - fin) * 12}deg) scale(${0.95 + 0.05 * fin})`}
            opacity={fin}
          />
        </div>
        <div style={{ position: 'absolute', left: 1620 - 160, top: 330, opacity: din, transform: `translateX(${(1 - din) * 50}px)` }}>
          <SpeakerCard role="dev" dk={0} mood={0.9} />
        </div>
      </AbsoluteFill>
      {/* "+" de vidro claro surge antes de atravessar a câmera */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: plusIn * (1 - prog(t, END - 0.35, 0.3)) }}>
        <div style={{ transform: `scale(${lerp(0.6, 1, plusIn) * (1 + push * 2.4)})` }}>
          <PlusSymbol size={180} variant="glass-light" glow={0.5} core={0.25} sweep={prog(t, END - 1.1, 1.0) * 1.4 - 0.2} />
        </div>
      </AbsoluteFill>
    </Stage>
  );
};

const EndCard: React.FC<{ t: number }> = ({ t }) => {
  const logo = prog(t, END - 0.45, 1.1, EASE); // já em cena quando o "+" abre
  const pill = prog(t, L19 + 3.4, 0.9, EASE);
  const fadeOut = prog(t, L19E + 0.55, 0.5, EASE_IN_OUT);
  const hasContact = CONTACT.value.trim().length > 0;
  return (
    <Stage dk={1} t={t} ambient={0.8}>
      <AbsoluteFill style={{ alignItems: 'center', opacity: 1 - fadeOut }}>
        <div
          style={{
            position: 'absolute',
            top: 290,
            opacity: logo,
            transform: `scale(${lerp(0.92, 1, logo)})`,
            filter: `blur(${(1 - logo) * 8}px)`,
          }}
        >
          <LogoSlot width={560} height={190} halo={logo} />
        </div>
        <div style={{ position: 'absolute', top: 560 }}>
          <MaskedHeadline lines={[COPY.tagline]} t={t} at={L19 + 1.9} size={TYPE.display.size} weight={TYPE.display.weight} tracking={TYPE.display.tracking} gradient={METAL_GRADIENT} />
        </div>
        {(hasContact || showSlotLabels) && (
          <div
            style={{
              position: 'absolute',
              bottom: 112,
              opacity: pill * (hasContact ? 1 : 0.7),
              transform: `translateY(${(1 - pill) * 16}px)`,
            }}
          >
            <div
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                height: 58,
                padding: '0 30px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.06)',
                ...typeStyle('label'),
              }}
            >
              <span style={{ color: C.dark.text2, fontWeight: 500 }}>{CONTACT.label}</span>
              <span style={{ width: 1, height: 22, background: 'rgba(255,255,255,0.18)' }} />
              <span style={{ color: hasContact ? C.dark.text : C.dark.text2, fontWeight: 600, fontStyle: hasContact ? 'normal' : 'italic' }}>
                {hasContact ? CONTACT.value : 'insira o contato verificado em config.ts'}
              </span>
              <SpecularBorder radius={999} dk={1} sweep={prog(t, L19 + 3.7, 1.4) * 1.4 - 0.2} />
            </div>
          </div>
        )}
      </AbsoluteFill>
    </Stage>
  );
};

export const Scene8Closing: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      {t < END + 0.05 && <Dialogue t={t} />}
      <PlusReveal from={END - 0.9} dur={0.9} edge="light">
        <EndCard t={t} />
      </PlusReveal>
    </AbsoluteFill>
  );
};
