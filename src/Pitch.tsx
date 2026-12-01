import React from 'react';
import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { Soundtrack } from './audio/Soundtrack';
import { VoiceEnvelopeProvider } from './audio/VoiceEnvelope';
import { ExitPush, FadeReveal, PlusReveal } from './components/PlusTransition';
import { RenderFlags } from './lib/assets';
import { SceneClock } from './lib/motion';
import { Scene1Problem } from './scenes/Scene1Problem';
import { Scene2Reveal } from './scenes/Scene2Reveal';
import { Scene3Solution } from './scenes/Scene3Solution';
import { Scene4Differentials } from './scenes/Scene4Differentials';
import { Scene5Market } from './scenes/Scene5Market';
import { Scene6Demo } from './scenes/Scene6Demo';
import { Scene7Credits } from './scenes/Scene7Credits';
import { Scene8Closing } from './scenes/Scene8Closing';
import { ENTRY_TRANSITIONS, SCENES, type SceneKey } from './timeline';

export type PitchProps = { forceChroma: boolean };

const ORDER: { key: SceneKey; Comp: React.FC; edge: 'dark' | 'light' }[] = [
  { key: 's1', Comp: Scene1Problem, edge: 'light' },
  { key: 's2', Comp: Scene2Reveal, edge: 'dark' },
  { key: 's3', Comp: Scene3Solution, edge: 'light' },
  { key: 's4', Comp: Scene4Differentials, edge: 'dark' },
  { key: 's5', Comp: Scene5Market, edge: 'light' },
  { key: 's6', Comp: Scene6Demo, edge: 'dark' },
  { key: 's7', Comp: Scene7Credits, edge: 'light' },
  { key: 's8', Comp: Scene8Closing, edge: 'light' },
];

/**
 * Composição principal — 8 cenas nos tempos exatos do roteiro (2:30).
 * Cada cena começa `lead` segundos antes para a transição de entrada; o
 * relógio interno (useT) continua alinhado ao roteiro.
 */
export const Pitch: React.FC<PitchProps> = ({ forceChroma }) => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <RenderFlags.Provider value={{ forceChroma }}>
      <VoiceEnvelopeProvider>
        <AbsoluteFill style={{ background: '#000' }}>
          {ORDER.map(({ key, Comp, edge }, i) => {
            const s = SCENES[key];
            const tr = ENTRY_TRANSITIONS[key];
            const next = ORDER[i + 1] ? ENTRY_TRANSITIONS[ORDER[i + 1].key] : null;
            const from = Math.round((s.start - tr.lead) * fps);
            const to = Math.min(durationInFrames, Math.round(s.end * fps));
            const body = (
              <ExitPush at={s.end - s.start - (next?.lead ?? 0)} dur={next?.lead ?? 0} mode={next?.type ?? 'cut'}>
                <Comp />
              </ExitPush>
            );
            return (
              <Sequence key={key} from={from} durationInFrames={to - from} name={s.label}>
                <SceneClock offset={tr.lead} absStart={s.start}>
                  {tr.type === 'plus' ? (
                    <PlusReveal from={-tr.lead} dur={tr.lead} edge={edge}>
                      {body}
                    </PlusReveal>
                  ) : tr.type === 'fade' ? (
                    <FadeReveal lead={tr.lead}>{body}</FadeReveal>
                  ) : (
                    body
                  )}
                </SceneClock>
              </Sequence>
            );
          })}
        </AbsoluteFill>
        <Soundtrack />
      </VoiceEnvelopeProvider>
    </RenderFlags.Provider>
  );
};
