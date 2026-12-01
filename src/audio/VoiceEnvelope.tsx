import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { continueRender, delayRender } from 'remotion';
import { getAudioData } from '@remotion/media-utils';
import { AUDIO, type Speaker } from '../config';
import { TOTAL_SECONDS, VOICE_LINES } from '../timeline';
import { assetState, assetUrl } from '../lib/assets';

/**
 * Envelope de voz (0–1) a 100 Hz para todo o vídeo, por personagem.
 *  • Fala com arquivo próprio      → forma de onda real daquele arquivo
 *  • Faixa única de locução         → forma de onda real, atribuída por cue
 *  • Sem áudio                      → envelope sintético dentro do cue (preview)
 * Alimenta: onda dos <SpeakerCard/> e ducking automático da trilha.
 */
const RATE = 100;
const N = Math.ceil(TOTAL_SECONDS * RATE) + 1;

type Envelopes = {
  narrador: Float32Array;
  dev: Float32Array;
  prof: Float32Array;
  any: Float32Array;
  /** 0–1 quanto a trilha deve estar "abaixada" */
  duck: Float32Array;
  real: boolean;
};

const Ctx = createContext<Envelopes | null>(null);

const synthLine = (local: number, dur: number, seed: number) => {
  const ramp = Math.min(1, local / 0.07, (dur - local) / 0.12);
  const syll = Math.pow(Math.abs(Math.sin(local * Math.PI * 4.3 + seed)), 0.7);
  const drift = 0.55 + 0.45 * Math.sin(local * 1.9 + seed * 3.7) ** 2;
  return Math.max(0, ramp) * (0.32 + 0.68 * syll * drift);
};

const rmsEnvelope = (samples: Float32Array, sampleRate: number) => {
  const hop = Math.round(sampleRate / RATE);
  const out = new Float32Array(Math.ceil(samples.length / hop));
  for (let i = 0; i < out.length; i++) {
    let s = 0;
    const a = i * hop;
    const b = Math.min(samples.length, a + hop);
    for (let j = a; j < b; j++) s += samples[j] * samples[j];
    out[i] = Math.sqrt(s / Math.max(1, b - a));
  }
  // normaliza pelo percentil 95 (ignora silêncio)
  const sorted = Array.from(out).filter((v) => v > 1e-4).sort((x, y) => x - y);
  const ref = sorted.length ? sorted[Math.floor(sorted.length * 0.95)] : 1;
  for (let i = 0; i < out.length; i++) out[i] = Math.min(1, Math.sqrt(out[i] / (ref || 1)));
  return out;
};

const mono = (channels: Float32Array[]) => {
  if (channels.length === 1) return channels[0];
  const out = new Float32Array(channels[0].length);
  for (const ch of channels) for (let i = 0; i < out.length; i++) out[i] += ch[i] / channels.length;
  return out;
};

const speakerAt = (sec: number): Speaker => {
  for (const l of VOICE_LINES) if (sec >= l.at && sec <= l.at + l.dur) return l.speaker;
  return 'narrador';
};

const build = (real: { line?: Map<string, Float32Array>; full?: Float32Array }): Envelopes => {
  const env: Envelopes = {
    narrador: new Float32Array(N),
    dev: new Float32Array(N),
    prof: new Float32Array(N),
    any: new Float32Array(N),
    duck: new Float32Array(N),
    real: !!(real.full || (real.line && real.line.size)),
  };
  const cueMask = new Float32Array(N);

  VOICE_LINES.forEach((l, idx) => {
    const own = real.line?.get(l.id);
    const dur = own ? own.length / RATE : l.dur;
    const i0 = Math.round(l.at * RATE);
    const i1 = Math.min(N, Math.round((l.at + dur) * RATE));
    for (let i = Math.max(0, i0); i < i1; i++) {
      cueMask[i] = 1;
      if (real.full) continue; // a faixa única é aplicada abaixo
      const v = own ? own[i - i0] ?? 0 : synthLine((i - i0) / RATE, dur, idx * 1.37);
      env[l.speaker][i] = Math.max(env[l.speaker][i], v);
      env.any[i] = Math.max(env.any[i], v);
    }
  });

  if (real.full) {
    const off = Math.round(AUDIO.voiceover.offsetSeconds * RATE);
    for (let k = 0; k < real.full.length; k++) {
      const i = k + off;
      if (i < 0 || i >= N) continue;
      const v = real.full[k];
      const sp = speakerAt(i / RATE);
      env[sp][i] = Math.max(env[sp][i], v);
      env.any[i] = Math.max(env.any[i], v);
    }
  }

  // Ducking: detecção + attack/release (com 60 ms de antecipação)
  const { mode, threshold, attackMs, releaseMs } = AUDIO.ducking;
  if (mode !== 'off') {
    const useReal = mode === 'auto' && env.real;
    const look = 6;
    const up = 1 / Math.max(1, attackMs / (1000 / RATE));
    const down = 1 / Math.max(1, releaseMs / (1000 / RATE));
    let g = 0;
    for (let i = 0; i < N; i++) {
      const j = Math.min(N - 1, i + look);
      const active = useReal ? (env.any[j] > threshold ? 1 : 0) : cueMask[j];
      g = active > g ? Math.min(active, g + up) : Math.max(active, g - down);
      env.duck[i] = g;
    }
  }
  return env;
};

export const VoiceEnvelopeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const synthetic = useMemo(() => build({}), []);
  const [env, setEnv] = useState<Envelopes>(synthetic);

  const sources = useMemo(() => {
    const lines = VOICE_LINES.filter((l) => assetState(l.src) === 'ok');
    const full = assetState(AUDIO.voiceover.src) === 'ok' ? AUDIO.voiceover.src : null;
    return { lines, full };
  }, []);

  const [handle] = useState(() =>
    sources.lines.length || sources.full
      ? delayRender('Analisando forma de onda da locução', { timeoutInMilliseconds: 120000 })
      : null,
  );

  useEffect(() => {
    if (handle === null) return;
    let cancelled = false;
    (async () => {
      try {
        const lineMap = new Map<string, Float32Array>();
        for (const l of sources.lines) {
          const data = await getAudioData(assetUrl(l.src));
          lineMap.set(l.id, rmsEnvelope(mono(data.channelWaveforms), data.sampleRate));
        }
        let full: Float32Array | undefined;
        if (sources.full) {
          const data = await getAudioData(assetUrl(sources.full));
          full = rmsEnvelope(mono(data.channelWaveforms), data.sampleRate);
        }
        if (!cancelled) setEnv(build({ line: lineMap, full }));
      } catch (e) {
        console.error('[SISGIP] Falha ao analisar a locução — usando cues.', e);
      } finally {
        continueRender(handle);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [handle, sources]);

  return <Ctx.Provider value={env}>{children}</Ctx.Provider>;
};

const sample = (arr: Float32Array, sec: number) => {
  const x = sec * RATE;
  const i = Math.floor(x);
  if (i < 0 || i >= arr.length - 1) return 0;
  const f = x - i;
  return arr[i] * (1 - f) + arr[i + 1] * f;
};

/** Nível de fala (0–1) de um personagem no segundo absoluto `sec`. */
export const useSpeechLevel = (speaker: Speaker | 'any', sec: number) => {
  const env = useContext(Ctx);
  if (!env) return 0;
  // suaviza (média de 3 amostras) para a onda não "tremer"
  const a = env[speaker];
  return (sample(a, sec - 0.02) + sample(a, sec) + sample(a, sec + 0.02)) / 3;
};

/** Ganho de ducking 0–1 no segundo absoluto. */
export const useDuckCurve = () => {
  const env = useContext(Ctx);
  return (sec: number) => (env ? sample(env.duck, sec) : 0);
};
