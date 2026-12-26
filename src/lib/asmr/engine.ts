import type { MixItem, SoundId, SpatialMode } from "@/lib/asmr/types";
import { clamp } from "@/lib/asmr/types";
import { createVoice, makeKit, type Kit, type Voice } from "@/lib/asmr/voices";

type Active = {
  id: SoundId;
  voice: Voice;
  gain: GainNode;
  panner: PannerNode | null;
  pan: number;
  level: { value: number };
  phase: number;
};

export type FieldPoint = {
  id: SoundId;
  angle: number;
  depth: number;
};

function hashPhase(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 33 + id.charCodeAt(i)) >>> 0;
  return ((hash % 360) * Math.PI) / 180;
}

function makeRoom(ctx: AudioContext) {
  const seconds = 0.32;
  const n = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, n, ctx.sampleRate);
  const taps = [0.011, 0.019, 0.029, 0.043, 0.067];
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < n; i++) {
      const t = i / n;
      data[i] = (Math.random() * 2 - 1) * (1 - t) ** 3 * 0.35;
    }
    for (const tap of taps) {
      const index = Math.min(n - 1, Math.floor(tap * ctx.sampleRate));
      data[index] += (channel === 0 ? 0.28 : 0.22) * (0.6 + Math.random() * 0.4);
    }
  }
  return buffer;
}

class AsmrEngine {
  private ctx: AudioContext | null = null;
  private kit: Kit | null = null;
  private bus: GainNode | null = null;
  private warmth: BiquadFilterNode | null = null;
  private wet: GainNode | null = null;
  private master: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private time = new Uint8Array(128);
  private layers = new Map<SoundId, Active>();
  private spatial: SpatialMode = "close";
  private orbitHz = 0.04;
  private masterTarget = 0.8;
  private looping = false;
  private timer = 0;
  private touchedAt = new Map<SoundId, number>();

  unlock() {
    this.ensure();
    if (this.ctx && this.ctx.state !== "running") void this.ctx.resume();
    this.ensureLoop();
  }

  suspend() {
    if (this.ctx && this.ctx.state === "running") void this.ctx.suspend();
  }

  setMaster(value: number) {
    this.masterTarget = clamp(value, 0.0001, 1);
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(this.masterTarget, now, 0.04);
  }

  fadeMaster(seconds: number) {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const current = Math.max(0.0001, this.master.gain.value || this.masterTarget);
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(current, now);
    this.master.gain.linearRampToValueAtTime(0.0001, now + seconds);
  }

  setWarmth(value: number) {
    if (!this.ctx || !this.warmth) return;
    const freq = 3600 + clamp(value) * 11200;
    this.warmth.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.06);
  }

  setSpatial(mode: SpatialMode) {
    this.spatial = mode;
    if (!this.ctx || !this.wet) return;
    const amount = mode === "close" ? 0.018 : mode === "3d" ? 0.07 : 0.1;
    this.wet.gain.setTargetAtTime(amount, this.ctx.currentTime, 0.08);
  }

  setOrbit(hz: number) {
    this.orbitHz = clamp(hz, 0.015, 0.12);
  }

  upsert(id: SoundId, volume: number, pan: number) {
    const existing = this.layers.get(id);
    if (existing) {
      existing.level.value = volume;
      existing.pan = pan;
      this.pushGain(existing);
      return;
    }
    this.spawn(id, volume, pan);
  }

  setVolume(id: SoundId, volume: number) {
    const layer = this.layers.get(id);
    if (!layer) return;
    layer.level.value = volume;
    this.pushGain(layer);
  }

  setPan(id: SoundId, pan: number) {
    const layer = this.layers.get(id);
    if (!layer) return;
    layer.pan = pan;
  }

  remove(id: SoundId) {
    const layer = this.layers.get(id);
    if (!layer || !this.ctx) return;
    this.layers.delete(id);
    layer.voice.halt();
    const now = this.ctx.currentTime;
    layer.gain.gain.cancelScheduledValues(now);
    layer.gain.gain.setValueAtTime(Math.max(0.0001, layer.gain.gain.value), now);
    layer.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    window.setTimeout(() => {
      layer.voice.dispose();
      try {
        layer.gain.disconnect();
      } catch {
        /* already gone */
      }
      try {
        layer.panner?.disconnect();
      } catch {
        /* already gone */
      }
    }, 160);
  }

  sync(items: MixItem[]) {
    if (!this.ctx) return;
    const want = new Set(items.map((item) => item.id));
    for (const id of [...this.layers.keys()]) {
      if (!want.has(id)) this.remove(id);
    }
    for (const item of items) this.upsert(item.id, item.volume, item.pan);
  }

  touch(id: SoundId, energy: number, side: number) {
    const ctx = this.ensure();
    if (ctx.state !== "running") void ctx.resume();
    if (!this.layers.has(id)) this.spawn(id, 0.68, side);
    const layer = this.layers.get(id);
    if (!layer?.voice.touch) return;
    const pan = clamp(side, -1, 1);
    layer.pan = pan;
    const now = ctx.currentTime;
    layer.voice.lastSteer = now;
    const prev = this.touchedAt.get(id) ?? 0;
    if (now - prev < 0.042) return;
    this.touchedAt.set(id, now);
    layer.voice.touch(now + 0.015, clamp(energy, 0, 1), pan);
  }

  getPoints(): FieldPoint[] {
    const now = typeof performance === "undefined" ? 0 : performance.now();
    const points: FieldPoint[] = [];
    for (const layer of this.layers.values()) {
      const pose = this.pose(layer, now);
      points.push({ id: layer.id, angle: pose.angle, depth: pose.depth });
    }
    return points;
  }

  getLevel() {
    if (!this.analyser) return 0;
    this.analyser.getByteTimeDomainData(this.time);
    let sum = 0;
    for (let i = 0; i < this.time.length; i++) {
      const sample = (this.time[i] - 128) / 128;
      sum += sample * sample;
    }
    return Math.min(1, Math.sqrt(sum / this.time.length) * 3.4);
  }

  private pushGain(layer: Active) {
    if (!this.ctx) return;
    const target = Math.max(0.0001, layer.level.value * 0.92);
    layer.gain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.03);
  }

  private spawn(id: SoundId, volume: number, pan: number) {
    const ctx = this.ensure();
    if (!this.kit || !this.bus) return;
    const level = { value: volume };
    const voice = createVoice(id, ctx, this.kit, () => level.value);
    const gain = ctx.createGain();
    gain.gain.value = Math.max(0.0001, volume * 0.92);
    voice.output.connect(gain);
    let panner: PannerNode | null = null;
    if (voice.stereo) {
      gain.connect(this.bus);
    } else {
      panner = ctx.createPanner();
      panner.panningModel = "HRTF";
      panner.distanceModel = "inverse";
      panner.refDistance = 2.4;
      panner.maxDistance = 20;
      panner.rolloffFactor = 0.28;
      panner.coneInnerAngle = 360;
      panner.coneOuterAngle = 360;
      panner.coneOuterGain = 1;
      gain.connect(panner);
      panner.connect(this.bus);
      if (this.wet) panner.connect(this.wet);
    }
    const layer: Active = {
      id,
      voice,
      gain,
      panner,
      pan,
      level,
      phase: hashPhase(id),
    };
    this.layers.set(id, layer);
    this.place(layer, performance.now(), true);
  }

  private pose(layer: Active, nowMs: number) {
    const bias = layer.voice.space.bias;
    const pan = clamp(layer.pan, -1, 1);
    if (layer.voice.stereo) {
      return { x: 0, y: 0, z: -0.4, angle: 0, depth: 0.22 };
    }
    if (this.spatial === "close") {
      const side = clamp(pan * 0.9 + bias, -1, 1);
      const angle = side * (Math.PI / 2);
      return {
        angle,
        depth: 0.5,
        x: Math.sin(angle) * 0.34,
        y: 0,
        z: -Math.cos(angle) * 0.2 - 0.04,
      };
    }
    if (this.spatial === "3d") {
      const angle = pan * (Math.PI / 2) + bias * 0.35;
      const radius = 1.15;
      return {
        angle,
        depth: 0.88,
        x: Math.sin(angle) * radius,
        y: 0.06,
        z: -Math.cos(angle) * radius,
      };
    }
    const angle = (nowMs / 1000) * this.orbitHz * Math.PI * 2 + layer.phase + pan * 0.55 + bias * 0.2;
    const radius = 1.28;
    return {
      angle,
      depth: 0.92,
      x: Math.sin(angle) * radius,
      y: Math.sin(angle * 2) * 0.2,
      z: -Math.cos(angle) * radius,
    };
  }

  private place(layer: Active, nowMs: number, immediate: boolean) {
    if (!layer.panner || !this.ctx) return;
    const pose = this.pose(layer, nowMs);
    const { panner } = layer;
    if (immediate) {
      panner.positionX.value = pose.x;
      panner.positionY.value = pose.y;
      panner.positionZ.value = pose.z;
      return;
    }
    const now = this.ctx.currentTime;
    panner.positionX.setTargetAtTime(pose.x, now, 0.05);
    panner.positionY.setTargetAtTime(pose.y, now, 0.05);
    panner.positionZ.setTargetAtTime(pose.z, now, 0.05);
  }

  private updateSpace() {
    const nowMs = performance.now();
    for (const layer of this.layers.values()) this.place(layer, nowMs, false);
  }

  private ensureLoop() {
    if (this.looping) return;
    this.looping = true;
    const loop = () => {
      const ctx = this.ctx;
      if (!ctx) return;
      if (ctx.state === "running") {
        const horizon = ctx.currentTime + 0.2;
        for (const layer of this.layers.values()) {
          if (!layer.voice.alive) continue;
          try {
            layer.voice.pump(horizon);
          } catch {
            /* one bad event should not stop the clock */
          }
        }
      }
      this.updateSpace();
      this.timer = window.setTimeout(loop, 32);
    };
    loop();
  }

  private ensure() {
    if (this.ctx) return this.ctx;
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) throw new Error("เบราว์เซอร์นี้ไม่รองรับเสียง");
    const ctx = new Ctor({ latencyHint: "interactive" });
    this.ctx = ctx;
    this.kit = makeKit(ctx);

    const listener = ctx.listener;
    listener.positionX.value = 0;
    listener.positionY.value = 0;
    listener.positionZ.value = 0;
    listener.forwardX.value = 0;
    listener.forwardY.value = 0;
    listener.forwardZ.value = -1;
    listener.upX.value = 0;
    listener.upY.value = 1;
    listener.upZ.value = 0;

    const bus = ctx.createGain();
    const warmth = ctx.createBiquadFilter();
    warmth.type = "lowpass";
    warmth.frequency.value = 9000;
    warmth.Q.value = 0.5;
    const hipass = ctx.createBiquadFilter();
    hipass.type = "highpass";
    hipass.frequency.value = 28;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 14;
    comp.ratio.value = 2.4;
    comp.attack.value = 0.008;
    comp.release.value = 0.22;
    const master = ctx.createGain();
    master.gain.value = this.masterTarget;
    const wet = ctx.createGain();
    wet.gain.value = 0.018;
    const convolver = ctx.createConvolver();
    convolver.normalize = true;
    convolver.buffer = makeRoom(ctx);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.82;

    bus.connect(warmth);
    warmth.connect(hipass);
    hipass.connect(comp);
    comp.connect(master);
    master.connect(ctx.destination);
    master.connect(analyser);
    wet.connect(convolver);
    convolver.connect(bus);

    this.bus = bus;
    this.warmth = warmth;
    this.wet = wet;
    this.master = master;
    this.analyser = analyser;
    this.time = new Uint8Array(analyser.fftSize);
    return ctx;
  }
}

export const engine = new AsmrEngine();
