import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COPY } from '../config';
import { BentoCard } from '../components/BentoCard';
import { Icon, type IconName } from '../components/Icons';
import { LogoSlot } from '../components/LogoSlot';
import { MaskedHeadline } from '../components/MaskedHeadline';
import { PlusGlyph, PlusSymbol } from '../components/PlusSymbol';
import { Stage } from '../components/Stage';
import { EASE, EASE_IN_OUT, lerp, prog, useT } from '../lib/motion';
import { C, FONT_DISPLAY, METAL_GRADIENT, TRACK_TITLE } from '../theme';

const PLUS_Y = 400;
const CARD_Y = 790;
const CARDS: { x: number; at: number; icon: IconName }[] = [
  { x: 960 - 560, at: 0.95, icon: 'grid' }, // "Mais organização"
  { x: 960, at: 2.35, icon: 'clock' }, // "mais tempo"
  { x: 960 + 560, at: 3.55, icon: 'bolt' }, // "e mais eficiência/otimização"
];

export const Scene2Reveal: React.FC = () => {
  const t = useT();
  const flash = 1 - prog(t, 0, 0.75, EASE);
  const enter = prog(t, 0, 1.5, EASE);
  const converge = prog(t, 4.9, 1.0, EASE_IN_OUT);
  const plusFade = prog(t, 5.25, 0.8, EASE_IN_OUT);
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.6);
  const logo = prog(t, 5.55, 1.1, EASE);

  return (
    <Stage dk={1} t={t}>
      {/* Raios: linhas finas que nascem do "+" */}
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: 1 - converge }}>
        <defs>
          <linearGradient id="s2ray" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0A84FF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        {CARDS.map((c, i) => {
          const p = prog(t, c.at - 0.45, 0.7, EASE);
          const x1 = 960;
          const y1 = PLUS_Y + 120;
          const x2 = lerp(c.x, 960, converge);
          const y2 = lerp(CARD_Y - 78, PLUS_Y, converge);
          const d = `M${x1} ${y1} C ${x1} ${y1 + 140}, ${x2} ${y2 - 160}, ${x2} ${y2}`;
          return <path key={i} d={d} stroke="url(#s2ray)" strokeWidth={1.5} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />;
        })}
      </svg>

      {/* O "+" esculpido em luz */}
      <AbsoluteFill style={{ alignItems: 'center' }}>
        <div
          style={{
            position: 'absolute',
            top: PLUS_Y - 150,
            opacity: 1 - plusFade,
            transform: `scale(${lerp(3.2, 1, enter) * lerp(1, 0.55, plusFade)}) rotate(${lerp(32, 0, enter) + Math.sin(t * 0.9) * 2.5}deg)`,
            filter: `blur(${(1 - enter) * 10}px)`,
          }}
        >
          <PlusSymbol
            size={300}
            variant="glass-dark"
            glow={0.55 + 0.3 * pulse}
            core={0.45 + 0.35 * pulse + 0.3 * converge}
            sweep={prog(t, 0.6, 1.8) * 1.4 - 0.2}
          />
        </div>
      </AbsoluteFill>

      {/* + Organização · + Tempo · + Otimização */}
      {CARDS.map((c, i) => {
        const p = prog(t, c.at, 0.8, EASE);
        const active = prog(t, c.at, 0.3) * (1 - prog(t, c.at + 1.1, 0.6));
        const x = lerp(c.x, 960, converge);
        const y = lerp(CARD_Y, PLUS_Y, converge);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x - 230,
              top: y - 78,
              opacity: p * (1 - prog(t, 5.1, 0.7)),
              transform: `translateY(${(1 - p) * 30}px) scale(${(0.94 + 0.06 * p) * lerp(1, 0.4, converge)})`,
            }}
          >
            <BentoCard dk={1} radius={30} highlight={active} padding={0} sweep={prog(t, c.at + 0.1, 1.2) * 1.4 - 0.2} style={{ width: 460, height: 156 }}>
              <div style={{ display: 'flex', alignItems: 'center', height: '100%', padding: '0 34px', gap: 22 }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 18,
                    background: 'rgba(10,132,255,0.14)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: C.blue,
                    boxShadow: 'inset 0 0 0 1px rgba(10,132,255,0.25)',
                  }}
                >
                  <Icon name={c.icon} size={34} stroke={1.8} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <PlusGlyph size={30} glow={0.5 + active * 0.5} />
                  <span
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 50,
                      fontWeight: 600,
                      letterSpacing: TRACK_TITLE,
                      backgroundImage: METAL_GRADIENT,
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                      paddingBottom: 6,
                    }}
                  >
                    {COPY.scene2Pillars[i]}
                  </span>
                </div>
              </div>
            </BentoCard>
          </div>
        );
      })}

      {/* Logo sobre halo + frase */}
      <AbsoluteFill style={{ alignItems: 'center' }}>
        <div
          style={{
            position: 'absolute',
            top: 300,
            opacity: logo,
            transform: `scale(${lerp(0.9, 1, logo)})`,
            filter: `blur(${(1 - logo) * 8}px)`,
          }}
        >
          <LogoSlot width={620} height={210} halo={logo} />
        </div>
        <div style={{ position: 'absolute', top: 610 }}>
          <MaskedHeadline lines={[COPY.tagline]} t={t} at={6.25} size={84} weight={600} gradient={METAL_GRADIENT} />
        </div>
      </AbsoluteFill>

      {/* Clarão residual do zoom através do "+" */}
      {flash > 0 && <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 50%, #F2F8FF 0%, #B9DAFF 45%, #0A84FF 100%)', opacity: flash }} />}
    </Stage>
  );
};
