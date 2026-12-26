import type { Bank } from "./synth";

const files = [
  "brush.mp3",
  "breath.mp3",
  ...["wood", "glass"].flatMap((id) => Array.from({ length: 4 }, (_, i) => id + i + ".wav")),
];

let requests: Promise<ArrayBuffer | null>[] | undefined;
export function preloadFoley() {
  return (requests ??= files.map(async (name) => {
    try {
      const response = await fetch("./foley/" + name);
      return response.ok ? await response.arrayBuffer() : null;
    } catch {
      return null;
    }
  }));
}

// Use the loudest 50 ms, so silence between strokes doesn't inflate the gain.
function level(samples: Float32Array, rate: number, target: number) {
  let peak = 0,
    energy = 0,
    loudest = 0;
  const window = Math.round(rate * 0.05);
  for (let i = 0; i < samples.length; i++) {
    peak = Math.max(peak, Math.abs(samples[i]));
    energy += samples[i] ** 2;
    if (i >= window) energy -= samples[i - window] ** 2;
    loudest = Math.max(loudest, energy);
  }
  const scale = Math.min(
    12,
    0.78 / Math.max(peak, 0.001),
    target / Math.sqrt(Math.max(0.000001, loudest / window)),
  );
  for (let i = 0; i < samples.length; i++) samples[i] *= scale;
}

export function balance(banks: Map<string, Bank>) {
  for (const [id, bank] of banks) {
    if (id.startsWith("thunder")) continue;
    for (const shot of bank.shots) level(shot.getChannelData(0), shot.sampleRate, 0.105);
    if (
      bank.loop &&
      !["rain", "wind", "ocean", "fire", "forest", "night", "stream", "fan", "drizzle"].includes(id)
    ) {
      level(bank.loop.getChannelData(0), bank.loop.sampleRate, 0.145);
    }
  }
}

export async function blendFoley(ctx: AudioContext, banks: Map<string, Bank>) {
  const decoded = await Promise.all(
    preloadFoley().map(async (request) => {
      const source = await request;
      if (!source) return null;
      try {
        return (await ctx.decodeAudioData(source.slice(0))).getChannelData(0);
      } catch {
        return null;
      }
    }),
  );
  const sr = ctx.sampleRate;
  for (const clip of decoded) if (clip) level(clip, sr, 0.17);
  for (const [id, bank] of banks) {
    const base = id === "wood" ? 2 : id === "glass" ? 6 : -1;
    if (base >= 0) {
      bank.shots = bank.shots.map((shot, index) => {
        const clip = decoded[base + (index % 4)];
        if (!clip) return shot;

        const tone = shot.getChannelData(0);
        const result = ctx.createBuffer(1, Math.max(tone.length, clip.length), sr);
        const data = result.getChannelData(0);
        for (let i = 0; i < data.length; i++)
          data[i] = (tone[i] ?? 0) * 0.16 + (clip[i] ?? 0) * 0.96;
        level(data, sr, 0.105);
        return result;
      });
    }
    const air = id === "breath" || id === "whisper";
    const contact =
      id.startsWith("ear") ||
      ["cotton", "brush", "scratch", "foam", "feather", "massage", "leather", "sponge"].includes(
        id,
      );
    const recording = air ? decoded[1] : contact ? decoded[0] : null;
    if (!recording || !bank.loop) continue;
    const original = bank.loop.getChannelData(0);
    const fade = Math.floor(sr * 0.09);
    const output = ctx.createBuffer(1, recording.length - fade, sr);
    const data = output.getChannelData(0);
    const amount = air ? 0.68 : id === "brush" ? 0.81 : 0.46;
    const offset = Math.floor(Math.random() * original.length);
    for (let i = 0; i < data.length; i++) {
      const w = Math.min(1, i / fade);
      const real = recording[i] * w + (recording[i + data.length] ?? 0) * (1 - w);
      const synth =
        original[(i + offset) % original.length] * w +
        original[(i + offset + data.length) % original.length] * (1 - w);
      data[i] = real * amount + synth * (1 - amount);
    }
    level(data, sr, 0.16);
    bank.loop = output;
  }
}

export function stereoMeter(ctx: AudioContext, output: AudioNode) {
  const split = ctx.createChannelSplitter(2);
  output.connect(split);
  const channels = [0, 1].map((index) => {
    const node = ctx.createAnalyser();
    node.fftSize = 2048;
    split.connect(node, index);
    const data = new Float32Array(node.fftSize);
    let value = 0;
    return () => {
      node.getFloatTimeDomainData(data);
      let energy = 0;
      for (const sample of data) energy += sample * sample;
      const rms = Math.sqrt(energy / data.length);
      const target = Math.max(0, Math.min(1, (20 * Math.log10(rms + 1e-7) + 62) / 48));
      value = Math.max(target, value * 0.84);
      return value;
    };
  });
  return (ears: { left: number; right: number }) => {
    ears.left = channels[0]();
    ears.right = channels[1]();
  };
}
