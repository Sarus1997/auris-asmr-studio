type State = "loading" | "playing" | "error";
type Layer = { volume: GainNode; timer?: number; sources: Set<AudioBufferSourceNode> };
export type Notify = (id: string, state?: State) => void;
const rampIn = Float32Array.from({ length: 64 }, (_, i) => Math.sin(((i / 63) * Math.PI) / 2));
const rampOut = rampIn.slice().reverse();

async function mixField(buffer: AudioBuffer, id: string) {
  const worker = new Worker(new URL("./nature.worker.ts", import.meta.url), { type: "module" });
  try {
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, i) =>
      buffer.getChannelData(i).slice(),
    );
    const mixed = await new Promise<Float32Array<ArrayBuffer>[]>((resolve, reject) => {
      worker.onmessage = (e) => resolve(e.data);
      worker.onerror = reject;
      worker.postMessage(
        { channels, dark: ["thunder", "ocean", "waves", "wind", "fan"].includes(id) },
        channels.map((c) => c.buffer),
      );
    });
    mixed.forEach((samples, i) => buffer.copyToChannel(samples, i));
  } finally {
    worker.terminate();
  }
}

export class NatureMixer {
  private layers = new Map<string, Layer>();
  private cache = new Map<string, Promise<AudioBuffer>>();
  private ctx: AudioContext;
  private output: AudioNode;
  private notify: Notify;
  constructor(ctx: AudioContext, output: AudioNode, notify: Notify) {
    this.ctx = ctx;
    this.output = output;
    this.notify = notify;
  }

  private async load(id: string) {
    const response = await fetch("./nature/" + id + ".mp3");
    if (!response.ok) throw Error("Missing ambience " + id);
    // Decode at the source rate, rather than upsampling a minute of audio for each layer.
    const decoder = new OfflineAudioContext(2, 1, 32000);
    const buffer = await decoder.decodeAudioData(await response.arrayBuffer());
    if (buffer.duration < 55) throw Error("Incomplete ambience " + id);
    try {
      await mixField(buffer, id);
    } catch {
      /* Playback still works if workers are disabled. */
    }
    return buffer;
  }

  private trim() {
    const idle = [...this.cache.keys()].filter((id) => !this.layers.has(id));
    for (const id of idle.slice(0, -2)) this.cache.delete(id);
  }

  set(id: string, level: number) {
    const old = this.layers.get(id);
    const now = this.ctx.currentTime;
    if (!level) {
      if (old) {
        this.layers.delete(id);
        window.clearTimeout(old.timer);
        old.volume.gain.setTargetAtTime(0, now, 0.075);
        for (const source of old.sources) source.stop(now + 0.45);
        this.trim();
      }
      this.notify(id);
      return;
    }
    const gain = level * (id === "thunder" ? 0.64 : 0.86);
    if (old) {
      old.volume.gain.setTargetAtTime(gain, now, 0.065);
      return;
    }
    const volume = this.ctx.createGain();
    volume.gain.value = gain;
    volume.connect(this.output);
    const layer: Layer = { volume, sources: new Set() };
    this.layers.set(id, layer);
    this.notify(id, "loading");
    const request = this.cache.get(id) ?? this.load(id);
    this.cache.delete(id);
    this.cache.set(id, request);
    request
      .then((buffer) => {
        if (this.layers.get(id) !== layer) return;
        if (id === "thunder") this.thunder(layer, buffer);
        else this.crossfade(layer, buffer);
        this.notify(id, "playing");
      })
      .catch(() => {
        if (this.cache.get(id) === request) this.cache.delete(id);
        if (this.layers.get(id) !== layer) return;
        this.layers.delete(id);
        volume.disconnect();
        this.notify(id, "error");
      });
  }

  private source(layer: Layer, buffer: AudioBuffer) {
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const fade = this.ctx.createGain();
    src.connect(fade).connect(layer.volume);
    layer.sources.add(src);
    src.onended = () => {
      layer.sources.delete(src);
      src.disconnect();
      fade.disconnect();
    };
    return { src, fade: fade.gain };
  }

  private crossfade(layer: Layer, buffer: AudioBuffer) {
    let previous = -100;
    const schedule = (when: number, fadeIn: number) => {
      const { src, fade } = this.source(layer, buffer);
      const duration = 31 + Math.random() * 10;
      let offset = Math.random() * (buffer.duration - duration - 1);
      if (Math.abs(previous - offset) < 5)
        offset = (offset + 10) % (buffer.duration - duration - 1);
      previous = offset;
      const fadeOut = 5 + Math.random() * 7;
      const next = when + duration - fadeOut;
      fade.setValueCurveAtTime(rampIn, when, fadeIn);
      fade.setValueCurveAtTime(rampOut, next, fadeOut);
      src.start(when, offset, duration);
      return { next, fadeOut };
    };
    // Keep several segments scheduled on the audio clock even when the tab is throttled.
    let cursor = schedule(this.ctx.currentTime + 0.04, 0.45);
    const fill = () => {
      const now = this.ctx.currentTime;
      while (cursor.next < now + 80) {
        cursor = schedule(
          Math.max(now + 0.02, cursor.next),
          cursor.next < now ? 0.45 : cursor.fadeOut,
        );
      }
      layer.timer = window.setTimeout(fill, 14000);
    };
    fill();
  }

  private thunder(layer: Layer, buffer: AudioBuffer) {
    // The recording contains distinct strikes near 3, 22 and 54 seconds.
    const offsets = [2, 20, 53];
    let last = -1;
    const play = () => {
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      layer.sources.add(src);
      last = (last + 1 + Math.floor(Math.random() * 2)) % 3;
      const distant = last === 1 || Math.random() < 0.48;
      const filter = this.ctx.createBiquadFilter();
      filter.frequency.value = distant ? 560 : 4200;
      const pan = this.ctx.createStereoPanner();
      pan.pan.value = Math.random() * 1.2 - 0.6;
      const envelope = this.ctx.createGain();
      src.connect(filter).connect(pan).connect(envelope).connect(layer.volume);
      const now = this.ctx.currentTime + 0.03;
      const length = last === 1 ? 11 : 15;
      const g = envelope.gain;
      g.setValueAtTime(0, now);
      g.linearRampToValueAtTime(distant ? 0.54 : 0.95, now + 0.6);
      g.linearRampToValueAtTime(0, now + length);
      src.playbackRate.value = 0.94 + Math.random() * 0.1;
      src.start(now, offsets[last]);
      src.onended = () => {
        layer.sources.delete(src);
        src.disconnect();
        filter.disconnect();
        pan.disconnect();
        envelope.disconnect();
      };
      src.stop(now + length);
      layer.timer = window.setTimeout(play, (length + 6 + Math.random() * 25) * 1000);
    };
    play();
  }
}
