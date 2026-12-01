import React from 'react';
import { rand } from '../lib/motion';
import { C, FONT_TEXT } from '../theme';
import { Icon, type IconName } from './Icons';

/**
 * Janela translúcida ABSTRATA (sem marca, sem interface real do SISGIP+).
 * Representa o caos de ferramentas/arquivos dispersos da Cena 1.
 * O conteúdo é só "esqueleto" (barras e formas), nunca uma tela inventada.
 */
export type WindowKind = 'team' | 'repo' | 'doc' | 'tasks' | 'sheet' | 'bug' | 'feedback';

const KIND_ICON: Record<WindowKind, IconName> = {
  team: 'users',
  repo: 'branch',
  doc: 'doc',
  tasks: 'checklist',
  sheet: 'table',
  bug: 'bug',
  feedback: 'bubble',
};

const Bar: React.FC<{ w: number | string; h?: number; c?: string; r?: number; style?: React.CSSProperties }> = ({ w, h = 9, c = 'rgba(0,0,0,0.08)', r = 99, style }) => (
  <div style={{ width: w, height: h, borderRadius: r, background: c, flexShrink: 0, ...style }} />
);

const Skeleton: React.FC<{ kind: WindowKind; w: number; h: number; seed: number; dk: number }> = ({ kind, w, h, seed, dk }) => {
  const g = dk > 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.075)';
  const g2 = dk > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.12)';
  const rows = Math.max(2, Math.floor((h - 70) / 34));
  const inner = w - 48;
  const R = (i: number) => rand(seed * 31 + i * 7.13);

  if (kind === 'repo') {
    const cols = ['rgba(10,132,255,0.35)', 'rgba(94,92,230,0.32)', g2, 'rgba(255,159,10,0.32)'];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {Array.from({ length: rows + 1 }).map((_, i) => {
          const indent = [0, 1, 2, 2, 1, 0, 1, 2][i % 8] * 22;
          return (
            <div key={i} style={{ display: 'flex', gap: 8, paddingLeft: indent }}>
              <Bar w={inner * (0.12 + R(i) * 0.14)} c={cols[i % cols.length]} />
              <Bar w={inner * (0.18 + R(i + 40) * 0.3)} c={g} />
            </div>
          );
        })}
      </div>
    );
  }
  if (kind === 'sheet') {
    const cols = 4;
    return (
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 6 }}>
        {Array.from({ length: cols * (rows + 1) }).map((_, i) => (
          <div key={i} style={{ height: 22, borderRadius: 5, background: i < cols ? g2 : g, opacity: i < cols ? 1 : 0.55 + R(i) * 0.45 }} />
        ))}
      </div>
    );
  }
  if (kind === 'doc') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        <Bar w={inner * 0.55} h={14} c={g2} />
        {Array.from({ length: rows }).map((_, i) => (
          <Bar key={i} w={inner * (i % 4 === 3 ? 0.5 : 0.82 + R(i) * 0.18)} c={g} />
        ))}
      </div>
    );
  }
  // linhas com marcador (equipe, tarefas, bugs, feedbacks)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {Array.from({ length: rows }).map((_, i) => {
        let marker: React.ReactNode;
        if (kind === 'team' || kind === 'feedback') {
          marker = <div style={{ width: 24, height: 24, borderRadius: 99, background: g2, flexShrink: 0 }} />;
        } else if (kind === 'bug') {
          const sev = ['#FF453A', '#FF9F0A', '#FFD60A'][Math.floor(R(i) * 3)];
          marker = <div style={{ width: 12, height: 12, margin: 6, borderRadius: 99, background: sev, opacity: 0.75, flexShrink: 0 }} />;
        } else {
          const done = R(i + 9) > 0.45;
          marker = (
            <div
              style={{
                width: 20,
                height: 20,
                margin: 2,
                borderRadius: 6,
                border: `2px solid ${done ? 'rgba(10,132,255,0.55)' : g2}`,
                background: done ? 'rgba(10,132,255,0.18)' : 'transparent',
                flexShrink: 0,
                boxSizing: 'border-box',
              }}
            />
          );
        }
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {marker}
            <Bar w={inner * (kind === 'feedback' ? 0.45 + R(i) * 0.35 : 0.35 + R(i) * 0.4)} c={g} h={kind === 'feedback' ? 18 : 9} />
            {kind === 'bug' && <Bar w={54} h={18} c={g2} style={{ marginLeft: 'auto' }} />}
          </div>
        );
      })}
    </div>
  );
};

export const GlassWindow: React.FC<{
  w: number;
  h: number;
  kind: WindowKind;
  label: string;
  seed?: number;
  dk?: number;
  /** cartão de destaque (título maior, sem barra de janela) */
  card?: boolean;
  highlight?: number;
  style?: React.CSSProperties;
}> = ({ w, h, kind, label, seed = 1, dk = 0, card = false, highlight = 0, style }) => {
  const dark = dk > 0.5;
  const text = dark ? C.dark.text : C.light.text;
  const text2 = dark ? C.dark.text2 : C.light.text2;
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: card ? 30 : 20,
        background: dark ? 'rgba(36,36,40,0.95)' : 'rgba(255,255,255,0.965)',
        boxShadow: dark
          ? '0 30px 60px -30px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(255,255,255,0.10)'
          : `0 26px 50px -28px rgba(0,0,0,0.30), 0 1px 3px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(0,0,0,${0.06 + highlight * 0.0}), 0 0 0 ${highlight * 2}px rgba(10,132,255,${highlight * 0.6})`,
        overflow: 'hidden',
        boxSizing: 'border-box',
        fontFamily: FONT_TEXT,
        ...style,
      }}
    >
      {card ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '26px 26px 18px' }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: dark ? 'rgba(255,255,255,0.08)' : '#F2F2F7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: highlight > 0.5 ? C.blue : text,
            }}
          >
            <Icon name={KIND_ICON[kind]} size={28} />
          </div>
          <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.02em', color: text }}>{label}</div>
        </div>
      ) : (
        <div
          style={{
            height: 40,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '0 16px',
            borderBottom: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'}`,
            background: dark ? 'rgba(255,255,255,0.03)' : 'rgba(250,250,252,0.9)',
          }}
        >
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 10, height: 10, borderRadius: 99, background: dark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.12)' }} />
          ))}
          <div style={{ marginLeft: 10, display: 'flex', alignItems: 'center', gap: 8, color: text2 }}>
            <Icon name={KIND_ICON[kind]} size={18} stroke={1.8} />
            <span style={{ fontSize: 16, fontWeight: 500, letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>{label}</span>
          </div>
        </div>
      )}
      <div style={{ padding: card ? '4px 26px 24px' : '18px 24px' }}>
        <Skeleton kind={kind} w={w} h={card ? h - 50 : h} seed={seed} dk={dk} />
      </div>
    </div>
  );
};
