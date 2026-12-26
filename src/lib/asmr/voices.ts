import type { SoundId } from "@/lib/asmr/types";
import { breath, cloth, closeMic, crackle, droplet, keyClick, scrape, tap } from "@/lib/asmr/texture";

export type Kit = {
  white: AudioBuffer;
  pink: AudioBuffer;
  brown: AudioBuffer;
  velvet: AudioBuffer;
};

export type Voice = {
  output: AudioNode;
  stereo: boolean;
  space: { bias: number };
  alive: boolean;
  lastSteer: number;
  touch: ((when: number, energy: number, side: number) => void) | null;
  halt: () => void;
  pump: (horizon: number) => void;
  dispose: () => void;
};

const FADE_STEPS = 24;
const FADE_UP = new Float32Array(FADE_STEPS);
const FADE_DOWN = new Float32Array(FADE_STEPS);
for (let i = 0; i < FADE_STEPS; i++) {
  const t = i / (FADE_STEPS - 1);
  FADE_UP[i] = Math.sin(t * Math.PI * 0.5);
  FADE_DOWN[i] = Math.cos(t * Math.PI * 0.5);
}

function normalize(data: Float32Array, peak: number) {
  let max = 0;
  for (let i = 0; i < data.length; i++) max = Math.max(max, Math.abs(data[i]));
  if (max < 1e-6) return;
  const scale = peak / max;
  for (let i = 0; i < data.length; i++) data[i] *= scale;
}

export function makeKit(ctx: AudioContext): Kit {
  const seconds = 6;
  const n = Math.floor(ctx.sampleRate * seconds);
  const white = ctx.createBuffer(1, n, ctx.sampleRate);
  const pink = ctx.createBuffer(1, n, ctx.sampleRate);
  const brown = ctx.createBuffer(1, n, ctx.sampleRate);
  const w = white.getChannelData(0);
  const p = pink.getChannelData(0);
  const b = brown.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;
  let last = 0;
  for (let i = 0; i < n; i++) {
    const noise = Math.random() * 2 - 1;
    w[i] = noise;
    b0 = 0.99886 * b0 + noise * 0.0555179;
    b1 = 0.99332 * b1 + noise * 0.0750759;
    b2 = 0.969 * b2 + noise * 0.153852;
    b3 = 0.8665 * b3 + noise * 0.3104856;
    b4 = 0.55 * b4 + noise * 0.5329522;
    b5 = -0.7616 * b5 - noise * 0.016898;
    p[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + noise * 0.5362;
    b6 = noise * 0.115926;
    last = (last + 0.02 * noise) / 1.02;
    b[i] = last;
  }
  normalize(w, 0.4);
  normalize(p, 0.4);
  normalize(b, 0.4);
  const velvet = ctx.createBuffer(1, n, ctx.sampleRate);
  const v = velvet.getChannelData(0);
  let nextImpulse = 0;
  for (let i = 0; i < n; i++) {
    if (i >= nextImpulse) {
      v[i] = Math.random() < 0.5 ? 1 : -1;
      nextImpulse += (ctx.sampleRate / 2800) * (0.35 + Math.random() * 1.4);
    }
  }
  normalize(v, 0.55);
  return { white, pink, brown, velvet };
}

function rand(a: number, b: number) {
  return a + Math.random() * (b - a);
}

function pick<T>(items: readonly T[]): T {
  return items[(Math.random() * items.length) | 0];
}

function steered(voice: { lastSteer: number }, time: number) {
  return time - voice.lastSteer < 0.32;
}

type Alive = { on: boolean };

function shell(ctx: AudioContext, stereo = false): Voice & { aliveRef: Alive; extras: AudioScheduledSourceNode[] } {
  const output = ctx.createGain();
  output.gain.value = 1;
  const aliveRef: Alive = { on: true };
  const extras: AudioScheduledSourceNode[] = [];
  return {
    output,
    stereo,
    space: { bias: 0 },
    alive: true,
    lastSteer: 0,
    touch: null,
    aliveRef,
    extras,
    pump: () => {},
    halt() {
      this.alive = false;
      aliveRef.on = false;
    },
    dispose() {
      this.halt();
      for (const node of extras) {
        try {
          node.stop();
        } catch {
          /* already stopped */
        }
        try {
          node.disconnect();
        } catch {
          /* already disconnected */
        }
      }
      try {
        output.disconnect();
      } catch {
        /* already disconnected */
      }
    },
  };
}

function looper(ctx: AudioContext, buffer: AudioBuffer, dest: AudioNode, alive: Alive) {
  const xfade = 0.22;
  const dur = buffer.duration;
  const period = Math.max(0.4, dur - xfade);
  let next = 0;
  return (horizon: number) => {
    if (!alive.on) return;
    const now = ctx.currentTime;
    if (next < now + 0.01) next = now + 0.03;
    let guard = 0;
    while (next < horizon && guard++ < 3) {
      const time = next;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const gain = ctx.createGain();
      try {
        gain.gain.setValueCurveAtTime(FADE_UP, time, xfade);
        gain.gain.setValueCurveAtTime(FADE_DOWN, time + dur - xfade, xfade);
      } catch {
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.linearRampToValueAtTime(1, time + xfade);
        gain.gain.linearRampToValueAtTime(0.0001, time + dur);
      }
      src.connect(gain);
      gain.connect(dest);
      src.start(time);
      src.stop(time + dur + 0.02);
      src.onended = () => {
        src.disconnect();
        gain.disconnect();
      };
      next += period;
    }
  };
}

function stepper(ctx: AudioContext, alive: Alive, run: (time: number) => number) {
  let next = 0;
  return (horizon: number) => {
    if (!alive.on) return;
    const now = ctx.currentTime;
    if (next < now + 0.005) next = now + 0.04;
    let guard = 0;
    while (next < horizon && guard++ < 28) {
      const delta = run(next);
      next += Math.max(0.028, delta);
    }
  };
}

function grain(
  ctx: AudioContext,
  buffer: AudioBuffer,
  dest: AudioNode,
  time: number,
  dur: number,
  peak: number,
  freq: number,
  q: number,
  type: BiquadFilterType = "bandpass",
) {
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(Math.max(48, freq), time);
  filter.Q.value = q;
  const gain = ctx.createGain();
  const attack = Math.max(0.004, Math.min(0.02, dur * 0.32));
  const safe = Math.max(0.001, peak);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(safe, time + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(dur, attack + 0.012));
  src.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  src.start(time, Math.random() * Math.max(0.05, buffer.duration - 0.1));
  src.stop(time + dur + 0.03);
  src.onended = () => {
    src.disconnect();
    filter.disconnect();
    gain.disconnect();
  };
  return filter;
}

function tone(
  ctx: AudioContext,
  dest: AudioNode,
  time: number,
  freq: number,
  dur: number,
  peak: number,
  type: OscillatorType = "sine",
  attack = 0.012,
) {
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(30, freq), time);
  const gain = ctx.createGain();
  const safe = Math.max(0.001, peak);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(safe, time + Math.max(0.004, attack));
  gain.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(dur, attack + 0.02));
  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + dur + 0.03);
  osc.onended = () => {
    osc.disconnect();
    gain.disconnect();
  };
  return osc;
}

function bed(
  ctx: AudioContext,
  kit: Kit,
  voice: Voice & { aliveRef: Alive },
  color: keyof Kit,
  type: BiquadFilterType,
  freq: number,
  q: number,
  level: number,
) {
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = freq;
  filter.Q.value = q;
  const gain = ctx.createGain();
  gain.gain.value = level;
  filter.connect(gain);
  gain.connect(voice.output);
  const pump = looper(ctx, kit[color], filter, voice.aliveRef);
  return { filter, gain, pump };
}

export function createVoice(id: SoundId, ctx: AudioContext, kit: Kit, intensity: () => number): Voice {
  const voice = shell(ctx, id === "binaural");
  const amt = () => 0.4 + intensity() * 0.75;

  switch (id) {
    case "ear-clean": {
      const mic = closeMic(ctx, voice.output);
      let side = Math.random() < 0.5 ? -0.86 : 0.86;
      voice.touch = (when, energy, nextSide) => {
        voice.lastSteer = when;
        voice.space.bias = nextSide * 0.2;
        if (energy < 0.05) return;
        scrape(ctx, kit, mic, when, 0.055, 0.2 * energy * amt(), rand(1500, 2400), rand(3200, 5600));
      };
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        if (steered(voice, time)) return 0.18;
        if (Math.random() < 0.24) return rand(0.55, 1.7);
        if (Math.random() < 0.34) side *= -1;
        voice.space.bias = side;
        const dur = rand(0.32, 0.9);
        scrape(ctx, kit, mic, time, dur, rand(0.1, 0.16) * amt(), rand(1300, 2200), rand(2600, 5400));
        return dur + rand(0.16, 0.55);
      });
      break;
    }
    case "cotton": {
      const mic = closeMic(ctx, voice.output);
      voice.touch = (when, energy, nextSide) => {
        voice.lastSteer = when;
        voice.space.bias = nextSide * 0.2;
        if (energy < 0.04) return;
        cloth(ctx, kit, mic, when, 0.07, 0.11 * energy * amt());
      };
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        if (steered(voice, time)) return 0.16;
        voice.space.bias = Math.sin(time * 0.7) * 0.78;
        if (Math.random() < 0.18) return rand(0.35, 0.9);
        const dur = rand(0.18, 0.42);
        cloth(ctx, kit, mic, time, dur, rand(0.045, 0.08) * amt());
        return dur + rand(0.05, 0.16);
      });
      break;
    }
    case "brush": {
      const mic = closeMic(ctx, voice.output);
      let side = -0.75;
      const sweep = (time: number, dur: number, level: number) => {
        const n = 8 + ((Math.random() * 5) | 0);
        for (let i = 0; i < n; i++) {
          scrape(
            ctx,
            kit,
            mic,
            time + (dur * i) / n,
            rand(0.04, 0.07),
            level * rand(0.35, 0.7),
            rand(1800, 2800),
            rand(3600, 6200),
          );
        }
        cloth(ctx, kit, mic, time, dur, level * 0.45);
      };
      voice.touch = (when, energy, nextSide) => {
        voice.lastSteer = when;
        voice.space.bias = nextSide * 0.2;
        if (energy < 0.05) return;
        scrape(ctx, kit, mic, when, 0.045, 0.09 * energy * amt(), rand(2000, 3200), rand(4000, 6400));
        if (energy > 0.35) cloth(ctx, kit, mic, when, 0.06, 0.04 * energy * amt());
      };
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        if (steered(voice, time)) return 0.2;
        side *= -1;
        voice.space.bias = side;
        const dur = rand(0.45, 0.75);
        sweep(time, dur, 0.07 * amt());
        return dur + rand(0.35, 0.8);
      });
      break;
    }
    case "massage": {
      const mic = closeMic(ctx, voice.output);
      let side = 0.8;
      voice.touch = (when, energy, nextSide) => {
        voice.lastSteer = when;
        voice.space.bias = nextSide * 0.15;
        if (energy < 0.05) return;
        scrape(ctx, kit, mic, when, 0.05, 0.12 * energy * amt(), 280, 900);
      };
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        if (steered(voice, time)) return 0.16;
        side *= -1;
        voice.space.bias = side;
        const count = 10 + ((Math.random() * 6) | 0);
        for (let i = 0; i < count; i++) {
          scrape(ctx, kit, mic, time + i * rand(0.07, 0.1), 0.06, 0.07 * amt(), rand(240, 520), rand(700, 1200));
        }
        return count * 0.09 + rand(0.4, 0.9);
      });
      break;
    }
    case "mouth": {
      const mic = closeMic(ctx, voice.output);
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        voice.space.bias = Math.random() < 0.5 ? -0.55 : 0.55;
        const kind = Math.random();
        if (kind < 0.5) tap(ctx, kit, mic, time, 0.09 * amt(), true);
        else if (kind < 0.8) {
          grain(ctx, kit.white, mic, time, 0.016, 0.06 * amt(), rand(3200, 5600), 5);
        } else {
          breath(ctx, kit, mic, time, rand(0.28, 0.45), 0.04 * amt(), false);
        }
        return rand(0.7, 1.9);
      });
      break;
    }
    case "tapping": {
      const mic = closeMic(ctx, voice.output);
      voice.touch = (when, energy, nextSide) => {
        voice.lastSteer = when;
        voice.space.bias = nextSide * 0.2;
        if (energy < 0.08) return;
        tap(ctx, kit, mic, when, 0.12 * energy * amt(), Math.random() < 0.6);
      };
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        if (steered(voice, time)) return 0.12;
        voice.space.bias = Math.random() < 0.5 ? -0.82 : 0.82;
        tap(ctx, kit, mic, time, rand(0.07, 0.12) * amt(), Math.random() < 0.45);
        return rand(0.42, 1.35);
      });
      break;
    }
    case "scratch": {
      const mic = closeMic(ctx, voice.output);
      voice.touch = (when, energy, nextSide) => {
        voice.lastSteer = when;
        voice.space.bias = nextSide * 0.2;
        if (energy < 0.05) return;
        scrape(ctx, kit, mic, when, 0.05, 0.16 * energy * amt(), rand(700, 1200), rand(1600, 2800));
      };
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        if (steered(voice, time)) return 0.16;
        voice.space.bias = Math.sin(time * 0.45) * 0.7;
        if (Math.random() < 0.2) return rand(0.4, 1.1);
        const dur = rand(0.16, 0.42);
        scrape(ctx, kit, mic, time, dur, 0.1 * amt(), rand(600, 1100), rand(1400, 2600));
        return dur + rand(0.08, 0.28);
      });
      break;
    }
    case "crinkle": {
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        voice.space.bias = rand(-0.6, 0.6);
        const count = 5 + ((Math.random() * 7) | 0);
        for (let i = 0; i < count; i++) {
          crackle(ctx, kit, voice.output, time + i * rand(0.015, 0.04), rand(0.05, 0.1) * amt());
        }
        return rand(0.55, 1.4);
      });
      break;
    }
    case "air": {
      let inhale = false;
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        if (steered(voice, time)) return 0.2;
        voice.space.bias = Math.sin(time * 0.45) * 0.55;
        inhale = !inhale;
        const dur = inhale ? rand(0.7, 1.15) : rand(1.5, 2.6);
        breath(ctx, kit, voice.output, time, dur, (inhale ? 0.05 : 0.11) * amt(), inhale);
        return dur + rand(0.25, 0.7);
      });
      voice.touch = (when, energy, nextSide) => {
        voice.lastSteer = when;
        voice.space.bias = nextSide * 0.3;
        if (energy < 0.04) return;
        breath(ctx, kit, voice.output, when, 0.35, 0.1 * energy * amt(), false);
      };
      break;
    }
    case "whisper": {
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 280;
      const f1 = ctx.createBiquadFilter();
      const f2 = ctx.createBiquadFilter();
      const f3 = ctx.createBiquadFilter();
      for (const [filter, freq, q] of [
        [f1, 520, 6],
        [f2, 1700, 7],
        [f3, 2700, 5],
      ] as const) {
        filter.type = "bandpass";
        filter.frequency.value = freq;
        filter.Q.value = q;
      }
      const g1 = ctx.createGain();
      const g2 = ctx.createGain();
      const g3 = ctx.createGain();
      g1.gain.value = 0.55;
      g2.gain.value = 0.34;
      g3.gain.value = 0.16;
      const amp = ctx.createGain();
      amp.gain.value = 0.0001;
      hp.connect(f1);
      f1.connect(g1);
      g1.connect(amp);
      hp.connect(f2);
      f2.connect(g2);
      g2.connect(amp);
      hp.connect(f3);
      f3.connect(g3);
      g3.connect(amp);
      amp.connect(voice.output);
      const loop = looper(ctx, kit.pink, hp, voice.aliveRef);
      const vowels: ReadonlyArray<readonly [number, number, number]> = [
        [730, 1090, 2440],
        [390, 1990, 2550],
        [270, 2290, 3010],
        [570, 840, 2410],
        [310, 870, 2240],
        [460, 1500, 2600],
      ];
      let left = 4 + ((Math.random() * 3) | 0);
      const speak = stepper(ctx, voice.aliveRef, (time) => {
        if (left <= 0) {
          breath(ctx, kit, voice.output, time, rand(0.7, 1.2), 0.045 * amt(), Math.random() < 0.5);
          left = 4 + ((Math.random() * 3) | 0);
          return rand(1.1, 1.9);
        }
        left -= 1;
        const vow = pick(vowels);
        const dur = rand(0.22, 0.7);
        f1.frequency.setTargetAtTime(vow[0] * rand(0.92, 1.08), time, 0.045);
        f2.frequency.setTargetAtTime(vow[1] * rand(0.92, 1.08), time, 0.045);
        f3.frequency.setTargetAtTime(vow[2] * rand(0.92, 1.08), time, 0.06);
        const level = rand(0.12, 0.22) * amt();
        amp.gain.cancelScheduledValues(time);
        amp.gain.setValueAtTime(Math.max(0.0001, amp.gain.value), time);
        amp.gain.linearRampToValueAtTime(level, time + 0.04);
        amp.gain.setValueAtTime(level * rand(0.55, 1), time + dur * 0.45);
        amp.gain.exponentialRampToValueAtTime(0.0008, time + dur);
        voice.space.bias = Math.sin(time * 0.33) > 0 ? rand(0.35, 0.75) : rand(-0.75, -0.35);
        if (Math.random() < 0.45) {
          grain(ctx, kit.white, voice.output, time, 0.035, 0.035 * amt(), rand(4500, 7800), 0.7, "highpass");
        }
        return dur + rand(0.04, 0.16);
      });
      voice.pump = (horizon) => {
        loop(horizon);
        speak(horizon);
      };
      break;
    }
    case "fan": {
      const layer = bed(ctx, kit, voice, "pink", "bandpass", 320, 0.45, 0.11);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07;
      const depth = ctx.createGain();
      depth.gain.value = 28;
      lfo.connect(depth);
      depth.connect(layer.filter.frequency);
      lfo.start();
      voice.extras.push(lfo);
      voice.pump = (horizon) => layer.pump(horizon);
      break;
    }
    case "binaural": {
      const merger = ctx.createChannelMerger(2);
      const left = ctx.createOscillator();
      const right = ctx.createOscillator();
      left.type = "sine";
      right.type = "sine";
      left.frequency.value = 120;
      right.frequency.value = 124;
      const gL = ctx.createGain();
      const gR = ctx.createGain();
      gL.gain.value = 0.16;
      gR.gain.value = 0.16;
      left.connect(gL);
      right.connect(gR);
      gL.connect(merger, 0, 0);
      gR.connect(merger, 0, 1);
      merger.connect(voice.output);
      left.start();
      right.start();
      voice.extras.push(left, right);
      voice.pump = () => {
        const level = 0.1 + intensity() * 0.12;
        gL.gain.setTargetAtTime(level, ctx.currentTime, 0.2);
        gR.gain.setTargetAtTime(level, ctx.currentTime, 0.2);
      };
      break;
    }
    case "rain": {
      const layer = bed(ctx, kit, voice, "pink", "lowpass", 1400, 0.45, 0.07);
      const drops = stepper(ctx, voice.aliveRef, (time) => {
        const near = Math.random() < 0.18;
        voice.space.bias = near ? rand(-0.85, 0.85) : rand(-0.3, 0.3);
        droplet(ctx, kit, voice.output, time, (near ? 0.09 : 0.035) * amt());
        if (Math.random() < 0.35) droplet(ctx, kit, voice.output, time + rand(0.02, 0.08), 0.02 * amt());
        return rand(0.08, 0.28) / (0.55 + intensity());
      });
      let next = 0;
      voice.pump = (horizon) => {
        layer.pump(horizon);
        drops(horizon);
        const now = ctx.currentTime;
        if (next > now) return;
        next = now + rand(1.4, 2.8);
        layer.gain.gain.setTargetAtTime(rand(0.045, 0.09) * amt(), now, 0.6);
        layer.filter.frequency.setTargetAtTime(rand(900, 1900), now, 0.8);
      };
      break;
    }
    case "drops": {
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        voice.space.bias = rand(-0.75, 0.75);
        droplet(ctx, kit, voice.output, time, rand(0.06, 0.1) * amt());
        return rand(0.35, 1.4);
      });
      break;
    }
    case "ocean": {
      const layer = bed(ctx, kit, voice, "brown", "lowpass", 420, 0.5, 0.04);
      let next = 0;
      voice.pump = (horizon) => {
        layer.pump(horizon);
        if (!voice.alive) return;
        const now = ctx.currentTime;
        if (next < now) next = now + 0.05;
        if (next > horizon) return;
        const dur = rand(7, 12);
        const peak = 0.1 * amt();
        layer.gain.gain.cancelScheduledValues(next);
        layer.gain.gain.setValueAtTime(Math.max(0.01, layer.gain.gain.value), next);
        layer.gain.gain.linearRampToValueAtTime(peak, next + dur * 0.62);
        layer.gain.gain.linearRampToValueAtTime(0.02, next + dur);
        next += dur;
      };
      break;
    }
    case "stream": {
      const layer = bed(ctx, kit, voice, "pink", "bandpass", 640, 0.45, 0.08);
      const babble = stepper(ctx, voice.aliveRef, (time) => {
        grain(ctx, kit.white, voice.output, time, rand(0.03, 0.07), 0.03 * amt(), rand(900, 2200), 0.8);
        return rand(0.07, 0.18);
      });
      voice.pump = (horizon) => {
        layer.pump(horizon);
        babble(horizon);
      };
      break;
    }
    case "fire": {
      const layer = bed(ctx, kit, voice, "brown", "lowpass", 220, 0.6, 0.08);
      const crack = stepper(ctx, voice.aliveRef, (time) => {
        voice.space.bias = rand(-0.4, 0.4);
        if (Math.random() < 0.28) {
          const count = 2 + ((Math.random() * 4) | 0);
          for (let i = 0; i < count; i++) {
            crackle(ctx, kit, voice.output, time + i * rand(0.02, 0.05), rand(0.05, 0.12) * amt());
          }
          return rand(0.18, 0.4);
        }
        crackle(ctx, kit, voice.output, time, rand(0.04, 0.09) * amt());
        return rand(0.08, 0.32);
      });
      let next = 0;
      voice.pump = (horizon) => {
        layer.pump(horizon);
        crack(horizon);
        const now = ctx.currentTime;
        if (next > now) return;
        next = now + rand(0.8, 1.8);
        layer.gain.gain.setTargetAtTime(rand(0.05, 0.1) * amt(), now, 0.4);
      };
      break;
    }
    case "wind": {
      const layer = bed(ctx, kit, voice, "pink", "lowpass", 700, 0.5, 0.03);
      let next = 0;
      voice.pump = (horizon) => {
        layer.pump(horizon);
        if (!voice.alive) return;
        const now = ctx.currentTime;
        if (next < now) next = now;
        if (next > horizon) return;
        const dur = rand(3.2, 7);
        layer.filter.frequency.setTargetAtTime(rand(380, 1100), next, 0.4);
        layer.gain.gain.cancelScheduledValues(next);
        layer.gain.gain.setValueAtTime(Math.max(0.01, layer.gain.gain.value), next);
        layer.gain.gain.linearRampToValueAtTime(0.08 * amt(), next + dur * 0.45);
        layer.gain.gain.linearRampToValueAtTime(0.02, next + dur);
        next += dur;
      };
      break;
    }
    case "thunder": {
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        const dur = rand(1.5, 2.6);
        const filter = grain(ctx, kit.brown, voice.output, time, dur, 0.22 * amt(), rand(70, 140), 0.6, "lowpass");
        filter.frequency.exponentialRampToValueAtTime(rand(40, 70), time + dur);
        if (Math.random() < 0.5) {
          grain(ctx, kit.white, voice.output, time + rand(0.1, 0.4), 0.2, 0.04 * amt(), rand(300, 800), 0.5, "lowpass");
        }
        return rand(14, 28);
      });
      break;
    }
    case "birds": {
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        voice.space.bias = rand(-0.2, 0.95);
        const osc = ctx.createOscillator();
        osc.type = "sine";
        const f0 = rand(1500, 3400);
        osc.frequency.setValueAtTime(f0, time);
        osc.frequency.exponentialRampToValueAtTime(f0 * rand(1.25, 1.9), time + 0.07);
        osc.frequency.exponentialRampToValueAtTime(Math.max(200, f0 * rand(0.85, 1.05)), time + 0.16);
        const gain = ctx.createGain();
        const peak = 0.045 * amt();
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(peak, time + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.18);
        osc.connect(gain);
        gain.connect(voice.output);
        osc.start(time);
        osc.stop(time + 0.22);
        osc.onended = () => {
          osc.disconnect();
          gain.disconnect();
        };
        if (Math.random() < 0.55) {
          tone(ctx, voice.output, time + 0.2, f0 * rand(1.05, 1.3), 0.12, peak * 0.7, "sine", 0.01);
        }
        return rand(1.3, 4.2);
      });
      break;
    }
    case "purr": {
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 220;
      const gain = ctx.createGain();
      gain.gain.value = 0.0001;
      filter.connect(gain);
      gain.connect(voice.output);
      const base = ctx.createConstantSource();
      base.offset.value = 0.05;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 26;
      const depth = ctx.createGain();
      depth.gain.value = 0.04;
      base.connect(gain.gain);
      lfo.connect(depth);
      depth.connect(gain.gain);
      const body = ctx.createOscillator();
      body.type = "sine";
      body.frequency.value = 52;
      const bodyGain = ctx.createGain();
      bodyGain.gain.value = 0.02;
      body.connect(bodyGain);
      bodyGain.connect(voice.output);
      base.start();
      lfo.start();
      body.start();
      voice.extras.push(base, lfo, body);
      const loop = looper(ctx, kit.brown, filter, voice.aliveRef);
      voice.pump = (horizon) => {
        loop(horizon);
        const level = 0.035 * amt();
        base.offset.setTargetAtTime(level, ctx.currentTime, 0.2);
        depth.gain.setTargetAtTime(level * 0.85, ctx.currentTime, 0.2);
      };
      break;
    }
    case "keyboard": {
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        const count = 4 + ((Math.random() * 11) | 0);
        let cursor = time;
        for (let i = 0; i < count; i++) {
          voice.space.bias = rand(-0.3, 0.4);
          keyClick(ctx, kit, voice.output, cursor, rand(0.06, 0.1) * amt());
          cursor += rand(0.07, 0.16);
        }
        return cursor - time + rand(0.7, 2.1);
      });
      break;
    }
    case "pen": {
      const mic = closeMic(ctx, voice.output);
      voice.touch = (when, energy, nextSide) => {
        voice.lastSteer = when;
        voice.space.bias = nextSide * 0.2;
        if (energy < 0.05) return;
        scrape(ctx, kit, mic, when, 0.05, 0.1 * energy * amt(), rand(2200, 3400), rand(4200, 6800));
      };
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        if (steered(voice, time)) return 0.12;
        voice.space.bias = -0.4 + Math.sin(time * 1.1) * 0.2;
        if (Math.random() < 0.12) return rand(0.35, 0.8);
        const dur = rand(0.05, 0.12);
        scrape(ctx, kit, mic, time, dur, 0.07 * amt(), rand(2400, 3600), rand(4800, 7200));
        return dur + rand(0.03, 0.07);
      });
      break;
    }
    case "page": {
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        voice.space.bias = rand(-0.15, 0.7);
        const count = 10 + ((Math.random() * 8) | 0);
        for (let i = 0; i < count; i++) {
          const t = i / count;
          crackle(ctx, kit, voice.output, time + i * 0.022, (0.03 + Math.sin(t * Math.PI) * 0.06) * amt());
        }
        cloth(ctx, kit, voice.output, time, 0.35, 0.04 * amt());
        return rand(5, 11);
      });
      break;
    }
    case "clock": {
      let tock = false;
      let next = 0;
      voice.pump = (horizon) => {
        if (!voice.alive) return;
        const now = ctx.currentTime;
        if (next < now + 0.01) next = Math.ceil(now * 2) / 2;
        let guard = 0;
        while (next < horizon && guard++ < 4) {
          tock = !tock;
          voice.space.bias = tock ? -0.35 : 0.35;
          grain(ctx, kit.white, voice.output, next, 0.012, (tock ? 0.055 : 0.07) * amt(), tock ? 1700 : 2600, 3);
          tone(ctx, voice.output, next, tock ? 880 : 1320, 0.03, 0.018 * amt(), "sine", 0.002);
          next += 1;
        }
      };
      break;
    }
    case "cafe": {
      const a = bed(ctx, kit, voice, "pink", "lowpass", 900, 0.5, 0.045);
      const b = bed(ctx, kit, voice, "pink", "bandpass", 1400, 0.4, 0.03);
      const cups = stepper(ctx, voice.aliveRef, (time) => {
        if (Math.random() < 0.7) {
          grain(ctx, kit.white, voice.output, time, 0.02, 0.04 * amt(), rand(1500, 3000), 2);
        }
        return rand(1.8, 4.5);
      });
      let next = 0;
      voice.pump = (horizon) => {
        a.pump(horizon);
        b.pump(horizon);
        cups(horizon);
        const now = ctx.currentTime;
        if (next > now) return;
        next = now + rand(1.3, 2.6);
        a.gain.gain.setTargetAtTime(rand(0.035, 0.07) * amt(), now, 0.7);
        b.gain.gain.setTargetAtTime(rand(0.02, 0.05) * amt(), now, 0.9);
      };
      break;
    }
    case "vinyl": {
      const layer = bed(ctx, kit, voice, "brown", "highpass", 1800, 0.4, 0.025);
      const crack = stepper(ctx, voice.aliveRef, (time) => {
        const pop = Math.random() < 0.08;
        grain(
          ctx,
          kit.white,
          voice.output,
          time,
          pop ? 0.04 : 0.012,
          (pop ? 0.07 : 0.035) * amt(),
          rand(2000, 7000),
          pop ? 0.6 : 1.4,
          "highpass",
        );
        return rand(0.06, 0.28);
      });
      voice.pump = (horizon) => {
        layer.pump(horizon);
        crack(horizon);
      };
      break;
    }
    case "bowl": {
      const fundamental = 196;
      const a = ctx.createOscillator();
      const b = ctx.createOscillator();
      a.type = "sine";
      b.type = "sine";
      a.frequency.value = fundamental;
      b.frequency.value = fundamental * 1.004;
      const mix = ctx.createGain();
      mix.gain.value = 0.02;
      a.connect(mix);
      b.connect(mix);
      mix.connect(voice.output);
      a.start();
      b.start();
      voice.extras.push(a, b);
      const strikes = stepper(ctx, voice.aliveRef, (time) => {
        const partials = [1, 2.01, 2.97, 5.12];
        partials.forEach((ratio, index) => {
          tone(
            ctx,
            voice.output,
            time,
            fundamental * ratio,
            6.5 - index,
            (0.07 / (1 + index * 0.65)) * amt(),
            "sine",
            0.008,
          );
        });
        return rand(8, 14);
      });
      voice.pump = (horizon) => {
        strikes(horizon);
        mix.gain.setTargetAtTime(0.012 * amt(), ctx.currentTime, 0.4);
      };
      break;
    }
    case "chimes": {
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        voice.space.bias = rand(-0.95, 0.95);
        const base = rand(520, 1600);
        [1, 2.71, 5.35, 8.7].forEach((ratio, index) => {
          tone(ctx, voice.output, time, base * ratio, 4.2 - index * 0.45, (0.05 / (1 + index)) * amt(), "sine", 0.004);
        });
        return rand(1.8, 5.2);
      });
      break;
    }
    case "piano": {
      const notes = [196, 220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33];
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        const freq = pick(notes);
        voice.space.bias = rand(-0.4, 0.55);
        tone(ctx, voice.output, time, freq, rand(2.2, 3.6), 0.055 * amt(), "triangle", 0.05);
        tone(ctx, voice.output, time, freq * 2, rand(1.4, 2.2), 0.018 * amt(), "sine", 0.04);
        return rand(2.4, 6.2);
      });
      break;
    }
    case "heartbeat": {
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        const thump = (at: number, freq: number, amp: number) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, at);
          osc.frequency.exponentialRampToValueAtTime(Math.max(28, freq * 0.55), at + 0.12);
          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.0001, at);
          gain.gain.exponentialRampToValueAtTime(amp, at + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
          osc.connect(gain);
          gain.connect(voice.output);
          osc.start(at);
          osc.stop(at + 0.18);
          osc.onended = () => {
            osc.disconnect();
            gain.disconnect();
          };
          grain(ctx, kit.brown, voice.output, at, 0.05, amp * 0.35, 80, 0.8, "lowpass");
        };
        const level = 0.14 * amt();
        thump(time, rand(52, 64), level);
        thump(time + rand(0.16, 0.22), rand(40, 50), level * 0.62);
        return rand(0.86, 1.18);
      });
      break;
    }
    case "bubbles": {
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        voice.space.bias = rand(-0.6, 0.6);
        const osc = ctx.createOscillator();
        osc.type = "sine";
        const start = rand(280, 520);
        osc.frequency.setValueAtTime(start, time);
        osc.frequency.exponentialRampToValueAtTime(start * rand(1.6, 2.4), time + 0.16);
        const gain = ctx.createGain();
        const peak = 0.05 * amt();
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(peak, time + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.2);
        osc.connect(gain);
        gain.connect(voice.output);
        osc.start(time);
        osc.stop(time + 0.22);
        osc.onended = () => {
          osc.disconnect();
          gain.disconnect();
        };
        return rand(0.28, 1.05);
      });
      break;
    }
    case "spray": {
      voice.pump = stepper(ctx, voice.aliveRef, (time) => {
        voice.space.bias = rand(-0.8, 0.2);
        grain(ctx, kit.white, voice.output, time, rand(0.28, 0.48), 0.07 * amt(), rand(2200, 4800), 0.55, "highpass");
        return rand(3.2, 6.5);
      });
      break;
    }
    default: {
      const neverId: never = id;
      void neverId;
    }
  }

  return voice;
}
