import React from 'react';
import { SPEAKERS } from '../config';
import { useSpeechLevel } from '../audio/VoiceEnvelope';
import { useAbsT, useT, smoothNoise } from '../lib/motion';
import { C, FONT_DISPLAY, FONT_TEXT, mix } from '../theme';
import { Icon } from './Icons';
import { MediaSlot } from './MediaSlot';
import { SpecularBorder } from './BentoCard';

/**
 * Rosto minimalista em linha (estilo símbolo de sistema), sem traços realistas.
 * mood: −1 (sobrecarregado) … 0 (neutro) … 1 (sorrindo)
 */
const Face: React.FC<{ size: number; role: 'prof' | 'dev'; mood: number; dk: number; t: number }> = ({ size, role, mood, dk, t }) => {
  const stroke = dk > 0.5 ? '#F5F5F7' : '#1D1D1F';
  // piscada a cada ~3,7 s
  const ph = (t + (role === 'dev' ? 1.3 : 0)) % 3.7;
  const blink = ph < 0.12 ? 1 - Math.abs(ph - 0.06) / 0.06 : 0;
  const eyeH = 7 * (1 - blink * 0.85);
  const my = 61 + Math.max(0, -mood) * 2;
  const curve = mood * 9;
  const brow = Math.max(0, -mood);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: 'block' }}>
      <g fill="none" stroke={stroke} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
        {/* sobrancelhas tensas no estado sobrecarregado */}
        {brow > 0.05 && (
          <>
            <path d={`M31 ${32.5 + brow * 1.2} Q37 ${31.5} 42 ${30.5 - brow * 2.2}`} opacity={brow * 0.8} />
            <path d={`M69 ${32.5 + brow * 1.2} Q63 ${31.5} 58 ${30.5 - brow * 2.2}`} opacity={brow * 0.8} />
          </>
        )}
        {role === 'prof' && (
          <>
            <rect x="26" y="38" width="20" height="15" rx="6" opacity={0.85} />
            <rect x="54" y="38" width="20" height="15" rx="6" opacity={0.85} />
            <path d="M46 44 Q50 41.5 54 44" opacity={0.85} />
          </>
        )}
        <path d={`M38 ${my} Q50 ${my + curve} 62 ${my}`} />
      </g>
      <rect x={36 - 2} y={45.5 - eyeH / 2} width={4} height={eyeH} rx={2} fill={stroke} />
      <rect x={64 - 2} y={45.5 - eyeH / 2} width={4} height={eyeH} rx={2} fill={stroke} />
    </svg>
  );
};

/** Onda sonora limpa (barras arredondadas) reativa ao nível de fala. */
export const SpeechWave: React.FC<{ level: number; t: number; bars?: number; height?: number; color: string; idle: string }> = ({
  level,
  t,
  bars = 7,
  height = 34,
  color,
  idle,
}) => {
  const shape = [0.45, 0.75, 1, 0.85, 1, 0.7, 0.45, 0.6, 0.8];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: height * 0.16, height }}>
      {Array.from({ length: bars }).map((_, i) => {
        const n = smoothNoise(t * 7.5, i * 1.7);
        const h = height * (0.14 + Math.min(1, level * 1.15) * shape[i % shape.length] * (0.35 + 0.65 * n));
        return (
          <div
            key={i}
            style={{
              width: Math.max(3, height * 0.13),
              height: Math.max(height * 0.14, h),
              borderRadius: 999,
              background: level > 0.04 ? color : idle,
              opacity: level > 0.04 ? 0.6 + 0.4 * Math.min(1, level * 1.5) : 1,
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * <SpeakerCard/> — presença do Professor ou do Desenvolvedor.
 *  variant 'spatial' → cartão vertical translúcido (protagonista em cena)
 *  variant 'pill'    → pílula compacta (diálogo lateral)
 * Foto/vídeo real opcional via SLOT_FOTO_PROFESSOR / SLOT_FOTO_DESENVOLVEDOR.
 */
export const SpeakerCard: React.FC<{
  role: 'prof' | 'dev';
  dk: number;
  variant?: 'spatial' | 'pill';
  mood?: number;
  /** 0–1 dessaturação / sobrecarga */
  desat?: number;
  sweep?: number;
  scale?: number;
  style?: React.CSSProperties;
}> = ({ role, dk, variant = 'spatial', mood = 0.4, desat = 0, sweep = -1, scale = 1, style }) => {
  const t = useT();
  const abs = useAbsT();
  const level = useSpeechLevel(role, abs);
  const speaking = Math.min(1, level * 2.2);
  const dark = dk > 0.5;
  const info = SPEAKERS[role];
  const slot = role === 'prof' ? 'SLOT_FOTO_PROFESSOR' : 'SLOT_FOTO_DESENVOLVEDOR';

  const glass = dark
    ? 'linear-gradient(180deg, rgba(48,48,52,0.72) 0%, rgba(26,26,29,0.78) 100%)'
    : 'linear-gradient(180deg, rgba(255,255,255,0.985) 0%, rgba(250,250,252,0.97) 100%)';
  const shadow = dark
    ? '0 40px 90px -30px rgba(0,0,0,0.9)'
    : '0 30px 70px -36px rgba(0,0,0,0.28), 0 2px 8px rgba(0,0,0,0.04)';
  const text = dark ? C.dark.text : C.light.text;
  const text2 = dark ? C.dark.text2 : C.light.text2;

  const avatarSize = variant === 'spatial' ? 148 : 76;
  const ring = `0 0 0 ${2 + speaking * 3}px rgba(10,132,255,${0.15 + speaking * 0.75}), 0 0 ${speaking * 46}px ${speaking * 6}px rgba(10,132,255,${speaking * 0.45})`;

  const avatar = (
    <div
      style={{
        position: 'relative',
        width: avatarSize,
        height: avatarSize,
        borderRadius: 999,
        background: dark
          ? 'radial-gradient(circle at 35% 30%, #3A3A3E 0%, #1F1F22 70%)'
          : 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #ECECF1 75%)',
        boxShadow: `${ring}, inset 0 0 0 1px ${dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.06)'}`,
        flexShrink: 0,
      }}
    >
      <div style={{ position: 'absolute', inset: 0, borderRadius: 999, overflow: 'hidden' }}>
        <MediaSlot
          id={slot}
          optional
          labelScale={0.5}
          fallback={<Face size={avatarSize} role={role} mood={mood} dk={dk} t={t} />}
        />
      </div>
      {/* selo do papel */}
      <div
        style={{
          position: 'absolute',
          right: -avatarSize * 0.04,
          bottom: -avatarSize * 0.02,
          width: avatarSize * 0.36,
          height: avatarSize * 0.36,
          borderRadius: 999,
          background: role === 'dev' ? 'linear-gradient(135deg, #0A84FF, #5E5CE6)' : dark ? '#2C2C2E' : '#FFFFFF',
          boxShadow: dark ? '0 0 0 3px #1C1C1E' : '0 0 0 3px #FFFFFF, 0 4px 10px rgba(0,0,0,0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: role === 'dev' ? '#FFFFFF' : text,
        }}
      >
        <Icon name={role === 'dev' ? 'code' : 'cap'} size={avatarSize * 0.21} stroke={2} />
      </div>
    </div>
  );

  const filter = desat > 0 ? `saturate(${1 - desat}) brightness(${1 - desat * 0.06})` : undefined;

  if (variant === 'pill') {
    return (
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: 22,
          padding: '18px 30px 18px 18px',
          borderRadius: 999,
          background: glass,
          boxShadow: shadow,
          transform: `scale(${scale})`,
          filter,
          ...style,
        }}
      >
        {avatar}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 190 }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 600, letterSpacing: '-0.02em', color: text }}>{info.name}</div>
          <div style={{ fontFamily: FONT_TEXT, fontSize: 18, color: text2, letterSpacing: '-0.01em' }}>{info.role}</div>
        </div>
        <SpeechWave level={level} t={t} color={C.blue} idle={mix('rgba(0,0,0,0.14)', 'rgba(255,255,255,0.22)', dk)} />
        <SpecularBorder radius={999} dk={dk} sweep={sweep} tint={speaking * 0.6} />
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'relative',
        width: 320,
        padding: '40px 28px 30px',
        borderRadius: 36,
        background: glass,
        boxShadow: shadow,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 22,
        transform: `scale(${scale})`,
        filter,
        ...style,
      }}
    >
      {avatar}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 600, letterSpacing: '-0.025em', color: text }}>{info.name}</div>
        <div style={{ fontFamily: FONT_TEXT, fontSize: 19, color: text2, marginTop: 6, letterSpacing: '-0.01em' }}>{info.role}</div>
      </div>
      <SpeechWave level={level} t={t} bars={9} height={38} color={C.blue} idle={mix('rgba(0,0,0,0.12)', 'rgba(255,255,255,0.2)', dk)} />
      <SpecularBorder radius={36} dk={dk} sweep={sweep} tint={speaking * 0.6} />
    </div>
  );
};
