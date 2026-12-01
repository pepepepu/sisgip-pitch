import React from 'react';
import { Img } from 'remotion';
import { COPY, CREDITS, type CreditName } from '../config';
import { MaskedHeadline, MaskedWord } from '../components/MaskedHeadline';
import { Eyebrow } from '../components/MicroLabel';
import { PlusGlyph } from '../components/PlusSymbol';
import { Stage } from '../components/Stage';
import { assetUrl, resolveSrc } from '../lib/assets';
import { DUR, EASE, prog, useT } from '../lib/motion';
import { C, FONT_TEXT, TYPE, typeStyle } from '../theme';

/**
 * Cena 7 — Equipes e Professores. Grade 2×2 sem cartões:
 * título da equipe + lista de integrantes (foto à esquerda, nome à direita).
 * Fotos individuais em public/media/fotos/membros/<nome-sem-acento>.(png|jpg|webp);
 * sem foto, o integrante ganha um círculo com as iniciais.
 */
const COL_W = 660;
const COL_GAP = 110;
const LEFT = 960 - (COL_W * 2 + COL_GAP) / 2;
const GRID_TOP = 232;
const ROW_GAP = 44;
const TITLE_H = 64; // título + respiro + hairline
const AVATAR = 40;
const LINE = 46; // altura de cada integrante
const NAME_SIZE = 22;

const nameOf = (n: CreditName) => (typeof n === 'string' ? n : n.name);
/** "Kaíque Teixeira Rodrigues" → "kaique-teixeira-rodrigues" */
const memberSlug = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const memberPhoto = (name: string) => resolveSrc(`media/fotos/membros/${memberSlug(name)}`);
const LOWER = new Set(['de', 'da', 'do', 'das', 'dos', 'e']);
const initials = (name: string) => {
  const parts = name.split(/\s+/).filter((w) => !LOWER.has(w.toLowerCase()));
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
};

const Avatar: React.FC<{ name: string }> = ({ name }) => {
  const photo = memberPhoto(name);
  const base: React.CSSProperties = {
    width: AVATAR,
    height: AVATAR,
    borderRadius: 999,
    flexShrink: 0,
    boxShadow: '0 4px 10px -4px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.08)',
  };
  if (photo) return <Img src={assetUrl(photo)} style={{ ...base, objectFit: 'cover', objectPosition: 'center 30%' }} />;
  return (
    <div
      style={{
        ...base,
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F2F2F7 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT_TEXT,
        fontSize: 15,
        fontWeight: 600,
        letterSpacing: '0.01em',
        color: C.light.text2,
      }}
    >
      {initials(name)}
    </div>
  );
};

/** altura de cada linha da grade = maior equipe daquela linha */
const rowHeight = (r: number) => TITLE_H + Math.max(...CREDITS.slice(r * 2, r * 2 + 2).map((g) => g.names.length)) * LINE;

export const Scene7Credits: React.FC = () => {
  const t = useT();
  const eyebrow = prog(t, -0.8, DUR.in, EASE);
  return (
    <Stage dk={0} t={t}>
      <div style={{ position: 'absolute', top: 64, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <div style={{ opacity: eyebrow, transform: `translateY(${(1 - eyebrow) * 10}px)`, display: 'flex', alignItems: 'center', gap: 10 }}>
          <PlusGlyph size={18} glow={0.3} />
          <Eyebrow color={C.light.text2} size={TYPE.eyebrow.size}>
            {COPY.scene7Eyebrow}
          </Eyebrow>
        </div>
        <MaskedHeadline lines={[COPY.scene7Title]} t={t} at={-0.6} size={TYPE.title.size} weight={TYPE.title.weight} tracking={TYPE.title.tracking} color={C.light.text} />
      </div>

      {CREDITS.map((g, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = LEFT + col * (COL_W + COL_GAP);
        const y = GRID_TOP + (row === 0 ? 0 : rowHeight(0) + ROW_GAP);
        const at = -0.3 + i * 0.18;
        const rule = prog(t, at + 0.1, 0.9, EASE);
        return (
          <div key={g.title} style={{ position: 'absolute', left: x, top: y, width: COL_W }}>
            {/* título da equipe */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 44 }}>
              <div style={{ opacity: prog(t, at, DUR.in), transform: `scale(${0.6 + 0.4 * prog(t, at, DUR.in, EASE)})` }}>
                <PlusGlyph size={22} glow={0.35} />
              </div>
              <div style={typeStyle('item', C.light.text)}>
                <MaskedWord t={t} at={at}>
                  {g.title}
                </MaskedWord>
              </div>
              <div style={{ marginLeft: 'auto', opacity: prog(t, at + 0.3, DUR.in), ...typeStyle('caption', C.light.text2) }}>
                {g.names.length} integrantes
              </div>
            </div>
            <div style={{ height: 1, marginTop: 8, marginBottom: TITLE_H - 53, background: 'rgba(0,0,0,0.12)', transformOrigin: 'left', transform: `scaleX(${rule})` }} />

            {/* integrantes */}
            {g.names.map((n, k) => {
              const q = prog(t, at + 0.2 + k * 0.06, DUR.in, EASE);
              const name = nameOf(n);
              const role = typeof n === 'string' ? null : n.role;
              return (
                <div
                  key={k}
                  style={{
                    height: LINE,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    opacity: q,
                    transform: `translateX(${(1 - q) * -24}px)`,
                  }}
                >
                  <Avatar name={name} />
                  <div style={{ fontFamily: FONT_TEXT, fontSize: NAME_SIZE, fontWeight: 500, letterSpacing: '-0.012em', color: C.light.text, whiteSpace: 'nowrap' }}>
                    {name}
                  </div>
                  {role && <div style={{ ...typeStyle('caption', C.blue), fontSize: 18, whiteSpace: 'nowrap' }}>{role}</div>}
                </div>
              );
            })}
          </div>
        );
      })}
    </Stage>
  );
};
