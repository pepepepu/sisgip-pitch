import React from 'react';
import { COPY, CREDITS } from '../config';
import { AppleDisplayFrame } from '../components/AppleDisplayFrame';
import { MaskedHeadline } from '../components/MaskedHeadline';
import { Eyebrow } from '../components/MicroLabel';
import { PlusGlyph } from '../components/PlusSymbol';
import { Stage } from '../components/Stage';
import { EASE, prog, useT } from '../lib/motion';
import { C, FONT_TEXT } from '../theme';

/**
 * Cena 7 — Equipes e Professores. Grade editorial estilo "Apple Credits":
 * fotos reais em molduras claras + nomes completos (vindos de CREDITS).
 */
const COL_W = 392;
const GAP = 40;
const PHOTO_W = COL_W - 12; // largura da foto dentro do bezel
const LEFT = 960 - (CREDITS.length * COL_W + (CREDITS.length - 1) * GAP) / 2;

const nameSize = (n: number) => (n <= 5 ? 24 : n <= 7 ? 22 : n <= 9 ? 19 : 17);

export const Scene7Credits: React.FC = () => {
  const t = useT();
  const eyebrow = prog(t, 0.1, 0.8, EASE);
  return (
    <Stage dk={0} t={t}>
      <div style={{ position: 'absolute', top: 70, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <div style={{ opacity: eyebrow, transform: `translateY(${(1 - eyebrow) * 10}px)`, display: 'flex', alignItems: 'center', gap: 10 }}>
          <PlusGlyph size={18} glow={0.3} />
          <Eyebrow color={C.light.text2} size={26}>
            {COPY.scene7Eyebrow}
          </Eyebrow>
        </div>
        <MaskedHeadline lines={[COPY.scene7Title]} t={t} at={0.25} size={76} weight={600} color={C.light.text} />
      </div>

      {CREDITS.map((g, i) => {
        const p = prog(t, 0.55 + i * 0.22, 1.0, EASE);
        const x = LEFT + i * (COL_W + GAP);
        const fs = nameSize(g.names.length);
        return (
          <div key={g.slot} style={{ position: 'absolute', left: x, top: 262, width: COL_W }}>
            <div style={{ opacity: p, transform: `translateY(${(1 - p) * 50}px) scale(${0.95 + 0.05 * p})` }}>
              <AppleDisplayFrame width={PHOTO_W} dk={0} slot={g.slot} aspect={4 / 3} title={g.title} sweep={prog(t, 0.9 + i * 0.22, 1.3) * 1.4 - 0.2} />
            </div>
            <div style={{ marginTop: 34, display: 'flex', flexDirection: 'column', gap: fs * 0.42, paddingLeft: 6 }}>
              {g.names.map((n, k) => {
                const q = prog(t, 1.05 + i * 0.22 + k * 0.06, 0.8, EASE);
                return (
                  <div key={k} style={{ overflow: 'hidden' }}>
                    <div
                      style={{
                        fontFamily: FONT_TEXT,
                        fontSize: fs,
                        fontWeight: 500,
                        letterSpacing: '-0.012em',
                        lineHeight: 1.25,
                        color: C.light.text,
                        transform: `translateY(${(1 - q) * 100}%)`,
                        opacity: q,
                      }}
                    >
                      {n}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </Stage>
  );
};
