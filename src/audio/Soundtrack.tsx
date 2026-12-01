import React from 'react';
import { Audio, Sequence, useVideoConfig } from 'remotion';
import { AUDIO } from '../config';
import { assetState, assetUrl } from '../lib/assets';
import { FLOW_STEP_TIMES, PLUS_HIT, SCENES, SFX_CUES, TOTAL_SECONDS, VOICE_LINES, type SfxKind } from '../timeline';
import { useDuckCurve } from './VoiceEnvelope';

export const Soundtrack: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  const duck = useDuckCurve();
  const total = TOTAL_SECONDS;

  const music = AUDIO.music;
  const musicOk = assetState(music.src) === 'ok';
  const fallback = Math.max(0, PLUS_HIT - 1.3);
  const rawStart = typeof music.startAtSeconds === 'number' ? music.startAtSeconds : fallback;
  const musicStartSec = Number.isFinite(rawStart) ? Math.max(0, rawStart) : fallback;
  const musicStartFrame = Math.round(musicStartSec * fps);
  const musicDurationFrames = Math.max(1, durationInFrames - musicStartFrame);

  const sfxCues = [
    ...SFX_CUES,
    ...FLOW_STEP_TIMES.map((s) => ({ at: SCENES.s6.start + s, kind: 'click' as SfxKind })),
  ];

  return (
    <>
      {assetState(AUDIO.voiceover.src) === 'ok' && (
        <Sequence from={Math.round(AUDIO.voiceover.offsetSeconds * fps)} layout="none" name="Locução (faixa única)">
          <Audio src={assetUrl(AUDIO.voiceover.src)} volume={AUDIO.voiceover.volume} />
        </Sequence>
      )}

      {VOICE_LINES.filter((l) => assetState(l.src) === 'ok').map((l) => (
        <Sequence key={l.id} from={Math.round(l.at * fps)} layout="none" name={`Fala ${l.id} · ${l.speaker}`}>
          <Audio src={assetUrl(l.src)} volume={AUDIO.voiceover.volume} />
        </Sequence>
      ))}

      {musicOk && (
        <Sequence from={musicStartFrame} durationInFrames={musicDurationFrames} layout="none" name="Trilha">
          <Audio
            src={assetUrl(music.src)}
            startFrom={0}
            loop={music.loop}
            volume={(f) => {
              const localSec = f / fps;
              const globalSec = (musicStartFrame + f) / fps;
              if (globalSec < musicStartSec) return 0;
              const base = music.volume + (music.duckedVolume - music.volume) * duck(globalSec);
              const fin = Math.max(0, Math.min(1, localSec / Math.max(0.01, music.fadeInSeconds)));
              const fout = Math.max(0, Math.min(1, (total - globalSec) / Math.max(0.01, music.fadeOutSeconds)));
              return Math.max(0, base * fin * fout);
            }}
          />
        </Sequence>
      )}

      {sfxCues.map((c, i) => {
        const src = AUDIO.sfx[c.kind];
        if (assetState(src) !== 'ok') return null;
        return (
          <Sequence key={i} from={Math.max(0, Math.round(c.at * fps))} durationInFrames={Math.round(4 * fps)} layout="none" name={`SFX ${c.kind}`}>
            <Audio src={assetUrl(src)} volume={AUDIO.sfx.volume} />
          </Sequence>
        );
      })}
    </>
  );
};