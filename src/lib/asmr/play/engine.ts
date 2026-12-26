import {
  AMBIENCE,
  MIC_BY_ID,
  TRIGGER_BY_ID,
  type MicId,
  type SpaceMode,
  type TriggerDef,
} from "@/lib/asmr/play/catalog";
import { balance, blendFoley, stereoMeter } from "./hybrid";
import { buildBanks, type Bank } from "@/lib/asmr/play/synth";

export type Mix = {
  volume: number;
  width: number;
  room: number;
  soft: number;
};

type Space = {
  x: number;
  y: number;
  z: number;
  gain: number;
  prox: number;
  pan: number;
  detail: number;
  canal: number;
};

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function place(u: number, v: number, width: number): Space {
  const uu = clamp(u, -1.25, 1.25);
  const vv = clamp(v, -1.15, 1.15);
  const az = (uu / 1.2) * (Math.PI / 2) * (0.45 + width * 0.7);
  const el = -vv * 0.38;
  // The visible ears are 72 SVG units from centre; coordinates use a 108-unit radius.
  const distance = Math.hypot(Math.abs(uu) - 2 / 3, vv);
  const close = Math.exp(-2.7 * distance ** 2);
  const canal = Math.exp(-55 * distance ** 2);
  const c = Math.cos(el);
  return {
    x: Math.sin(az) * c,
    y: Math.sin(el),
    z: (vv - 0.1) * 1.45 * Math.cos(az),
    gain: 0.52 + 0.56 * close,
    prox: 4 * close + 1.5 * canal,
    pan: clamp(uu / 1.2, -1, 1) * width,
    detail: 3.4 * close - 5 * Math.max(0, vv) - 1.4 * canal,
    canal: canal * 3,
  };
}

class Bus {
  input: GainNode;
  prox: BiquadFilterNode;
  detail: BiquadFilterNode;
  canal: BiquadFilterNode;
  panner: PannerNode;
  out: GainNode;
  pan: StereoPannerNode;

  constructor(ctx: AudioContext, dest: AudioNode, room: AudioNode) {
    this.input = ctx.createGain();
    this.prox = ctx.createBiquadFilter();
    this.prox.type = "lowshelf";
    this.prox.frequency.value = 180;
    this.panner = ctx.createPanner();
    this.panner.panningModel = "HRTF";
    this.panner.distanceModel = "linear";
    this.panner.refDistance = 1;
    this.panner.maxDistance = 10000;
    this.panner.rolloffFactor = 0;
    this.pan = ctx.createStereoPanner();
    this.out = ctx.createGain();
    this.input.connect(this.prox);
    this.detail = ctx.createBiquadFilter();
    this.detail.type = "highshelf";
    this.detail.frequency.value = 4200;
    this.canal = ctx.createBiquadFilter();
    this.canal.type = "peaking";
    this.canal.frequency.value = 2650;
    this.canal.Q.value = 1.25;
    this.prox.connect(this.detail).connect(this.canal).connect(this.panner);
    this.panner.connect(this.pan);
    this.pan.connect(this.out);
    this.out.connect(dest);
    const send = ctx.createGain();
    send.gain.value = 0.9;
    this.out.connect(send);
    send.connect(room);
  }

  set(space: Space, when: number, glide: number) {
    const set = (param: AudioParam, value: number) => {
      if (glide > 0) param.setTargetAtTime(value, when, glide);
      else {
        param.cancelScheduledValues(when);
        param.setValueAtTime(value, when);
      }
    };
    set(this.panner.positionX, space.x);
    set(this.panner.positionY, space.y);
    set(this.panner.positionZ, space.z);
    set(this.prox.gain, space.prox);
    set(this.detail.gain, space.detail);
    set(this.canal.gain, space.canal);
    set(this.out.gain, space.gain);
    set(this.pan.pan, space.pan);
  }

  setHrtf(on: boolean) {
    this.panner.panningModel = on ? "HRTF" : "equalpower";
  }
}

function roomBuffer(ctx: AudioContext) {
  const seconds = 0.48;
  const n = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let low = 0;
    for (let i = 0; i < n; i++) {
      const t = i / ctx.sampleRate;
      const white = Math.random() * 2 - 1;
      low += (white - low) * 0.18;
      const early = i < ctx.sampleRate * 0.028 && Math.random() > 0.992 ? white * 0.45 : 0;
      data[i] = (low * 0.65 + early) * Math.exp(-t / 0.11);
    }
  }
  return buffer;
}

export class PlayEngine {
  private ctx: AudioContext | null = null;
  private banks: Map<string, Bank> | null = null;
  private buses: Bus[] = [];
  private nextBus = 0;
  private master: GainNode | null = null;
  private wet: GainNode | null = null;
  private softFilter: BiquadFilterNode | null = null;
  private micLow: BiquadFilterNode | null = null;
  private micHigh: BiquadFilterNode | null = null;
  private micPeak: BiquadFilterNode | null = null;
  private texture = {
    src: null as AudioBufferSourceNode | null,
    fade: null as GainNode | null,
    filter: null as BiquadFilterNode | null,
    gain: null as GainNode | null,
    bus: null as Bus | null,
    bank: "",
  };
  private wash = {
    src: null as AudioBufferSourceNode | null,
    fade: null as GainNode | null,
    filter: null as BiquadFilterNode | null,
    gain: null as GainNode | null,
    bus: null as Bus | null,
    bank: "",
  };
  private amb = new Map<string, { gain: GainNode; src: AudioBufferSourceNode }>();
  private mix: Mix = { volume: 0.72, width: 0.78, room: 0.22, soft: 0.28 };
  private trigger: TriggerDef = TRIGGER_BY_ID.wood;
  private lastShot = new Map<string, number>();
  private lastStroke = new Map<string, number>();
  private pressure = 0.5;
  private strokeRate = 1;
  private nextGrain = 0;
  private grainVariant = 0;
  readLevels?: ReturnType<typeof stereoMeter>;
  private holding = false;
  private holdU = 0;
  private holdV = 0;
  private rollTimer = 0;
  private speed = 0;
  private u = 0;
  private v = 0;
  private popU = 9;
  private popV = 9;
  private pumping = false;
  private orbit = 0;
  private depth = 0.82;
  private fore = 0.8;
  private initialAmbience: Record<string, number> = {};
  queueAmbience(levels: Record<string, number>) {
    this.initialAmbience = levels;
  }
  private thunderLevel = 0;
  private thunderAt = 0;
  private washId: string | null = null;
  private washLevel = 0;
  private washU = -0.35;
  spaceMode: SpaceMode = "3d";
  private micId: MicId = "ku100";
  private rec: MediaRecorder | null = null;
  private recChunks: Blob[] = [];
  private recDest: MediaStreamAudioDestinationNode | null = null;
  private recMime = "audio/webm";
  private wavProc: ScriptProcessorNode | null = null;
  private wavMute: GainNode | null = null;
  private wavL: Float32Array[] = [];
  private wavR: Float32Array[] = [];
  ears = { left: 0, right: 0 };
  pose = { u: 0, v: 0 };
  ready = false;
  recording = false;

  unlock() {
    if (this.ctx) {
      if (this.ctx.state !== "running") void this.ctx.resume();
      return;
    }
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) throw new Error("เบราว์เซอร์นี้ไม่รองรับเสียง");
    const ctx = new Ctor({ latencyHint: "interactive" });
    this.ctx = ctx;
    this.banks = buildBanks(ctx);
    balance(this.banks);
    void blendFoley(ctx, this.banks).then(() => {
      // Swap a sounding loop only after the current stroke has died away.
      if (!this.holding && this.speed < 0.02) this.applyTexture(true);
      this.applyWash(true);
    });
    const listener = ctx.listener;
    listener.positionX.value = 0;
    listener.positionY.value = 0;
    listener.positionZ.value = 0;
    listener.forwardZ.value = -1;
    listener.upY.value = 1;

    const wet = ctx.createGain();
    wet.gain.value = this.mix.room * 0.35;
    const convolver = ctx.createConvolver();
    convolver.buffer = roomBuffer(ctx);
    const soft = ctx.createBiquadFilter();
    soft.type = "lowpass";
    soft.frequency.value = 18000 - this.mix.soft * 12000;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -19;
    comp.knee.value = 12;
    comp.ratio.value = 3.4;
    comp.attack.value = 0.004;
    comp.release.value = 0.18;
    const micLow = ctx.createBiquadFilter();
    micLow.type = "lowshelf";
    const micHigh = ctx.createBiquadFilter();
    micHigh.type = "highshelf";
    const micPeak = ctx.createBiquadFilter();
    micPeak.type = "peaking";
    micPeak.Q.value = 0.8;
    const master = ctx.createGain();
    master.gain.value = this.mix.volume;
    wet.connect(convolver);
    convolver.connect(soft);
    soft.connect(comp);
    comp.connect(micLow);
    micLow.connect(micHigh);
    micHigh.connect(micPeak);
    const guard = ctx.createDynamicsCompressor();
    guard.threshold.value = -5;
    guard.ratio.value = 16;
    guard.knee.value = 2;
    guard.attack.value = 0.001;
    guard.release.value = 0.12;
    micPeak.connect(guard).connect(master);
    this.readLevels = stereoMeter(ctx, master);
    master.connect(ctx.destination);

    this.master = master;
    this.wet = wet;
    this.softFilter = soft;
    this.micLow = micLow;
    this.micHigh = micHigh;
    this.micPeak = micPeak;
    for (let i = 0; i < 8; i++) this.buses.push(new Bus(ctx, soft, wet));
    this.texture.bus = new Bus(ctx, soft, wet);
    this.texture.filter = ctx.createBiquadFilter();
    this.texture.filter.type = "lowpass";
    this.texture.filter.frequency.value = 2400;
    this.texture.gain = ctx.createGain();
    this.texture.gain.gain.value = 0.0001;
    this.texture.filter.connect(this.texture.gain);
    this.texture.gain.connect(this.texture.bus.input);
    this.wash.bus = new Bus(ctx, soft, wet);
    this.wash.filter = ctx.createBiquadFilter();
    this.wash.filter.type = "lowpass";
    this.wash.filter.frequency.value = 1800;
    this.wash.gain = ctx.createGain();
    this.wash.gain.gain.value = 0.0001;
    this.wash.filter.connect(this.wash.gain);
    this.wash.gain.connect(this.wash.bus.input);
    for (const bed of AMBIENCE) this.startAmb(bed.id);
    this.applyMic(ctx.currentTime);
    this.applyWash(true);
    this.ready = true;
    for (const [id, level] of Object.entries(this.initialAmbience)) {
      if (level > 0) this.setAmbience(id, level);
    }
    this.pump();
    void ctx.resume();
  }

  setMix(partial: Partial<Mix>) {
    this.mix = { ...this.mix, ...partial };
    if (!this.ctx || !this.master || !this.wet || !this.softFilter) return;
    const now = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(clamp(this.mix.volume, 0.02, 1), now, 0.04);
    this.wet.gain.setTargetAtTime(this.mix.room * 0.4, now, 0.05);
    this.softFilter.frequency.setTargetAtTime(17000 - this.mix.soft * 12500, now, 0.05);
  }

  setSpace(mode: SpaceMode) {
    this.spaceMode = mode;
  }

  setDepth(amount: number) {
    this.depth = clamp(amount, 0, 1);
    if (this.ctx) this.applyMic(this.ctx.currentTime);
  }

  setForeground(amount: number) {
    this.fore = clamp(amount, 0, 1);
  }

  setWash(id: string | null, level: number) {
    const next = id && TRIGGER_BY_ID[id]?.texture ? id : null;
    const changed = next !== this.washId;
    this.washId = next;
    this.washLevel = clamp(level, 0, 1);
    this.applyWash(changed);
  }

  setMic(id: MicId) {
    this.micId = id;
    if (this.ctx) this.applyMic(this.ctx.currentTime);
  }

  private applyMic(now: number) {
    const mic = MIC_BY_ID[this.micId];
    if (!this.micLow || !this.micHigh || !this.micPeak) return;
    this.micLow.frequency.setTargetAtTime(mic.lowF, now, 0.05);
    this.micLow.gain.setTargetAtTime(mic.low * 1.15, now, 0.05);
    this.micHigh.frequency.setTargetAtTime(mic.highF, now, 0.05);
    this.micHigh.gain.setTargetAtTime(mic.high * 1.25, now, 0.05);
    this.micPeak.frequency.setTargetAtTime(mic.peakF, now, 0.05);
    this.micPeak.gain.setTargetAtTime(mic.peak * 1.35, now, 0.05);
    const hrtf = mic.hrtf && this.depth > 0.08;
    for (const bus of this.buses) bus.setHrtf(hrtf);
    this.texture.bus?.setHrtf(hrtf);
    this.wash.bus?.setHrtf(hrtf);
  }

  startRec() {
    this.unlock();
    this.clearRec();
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;
    const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find(
      (type) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(type),
    );
    if (mime) {
      const dest = ctx.createMediaStreamDestination();
      master.connect(dest);
      const rec = new MediaRecorder(dest.stream, { mimeType: mime });
      this.recChunks = [];
      rec.ondataavailable = (event) => {
        if (event.data.size) this.recChunks.push(event.data);
      };
      rec.start(250);
      this.rec = rec;
      this.recDest = dest;
      this.recMime = mime;
    } else {
      const proc = ctx.createScriptProcessor(4096, 2, 2);
      const mute = ctx.createGain();
      mute.gain.value = 0;
      this.wavL = [];
      this.wavR = [];
      proc.onaudioprocess = (event) => {
        if (!this.recording) return;
        this.wavL.push(new Float32Array(event.inputBuffer.getChannelData(0)));
        const right =
          event.inputBuffer.numberOfChannels > 1
            ? event.inputBuffer.getChannelData(1)
            : event.inputBuffer.getChannelData(0);
        this.wavR.push(new Float32Array(right));
      };
      master.connect(proc);
      proc.connect(mute);
      mute.connect(ctx.destination);
      this.wavProc = proc;
      this.wavMute = mute;
      this.recMime = "audio/wav";
    }
    this.recording = true;
  }

  stopRec() {
    const mime = this.recMime;
    const finish = (blob: Blob) => {
      this.clearRec();
      const ext = mime.includes("mp4") ? "m4a" : mime.includes("wav") ? "wav" : "webm";
      const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
      return { blob, name: `auris-${stamp}.${ext}` };
    };
    if (this.rec) {
      const rec = this.rec;
      return new Promise<{ blob: Blob; name: string }>((resolve) => {
        rec.onstop = () => resolve(finish(new Blob(this.recChunks, { type: mime })));
        if (rec.state !== "inactive") rec.stop();
        else resolve(finish(new Blob(this.recChunks, { type: mime })));
      });
    }
    const blob = encodeWav(merge(this.wavL), merge(this.wavR), this.ctx?.sampleRate ?? 48000);
    return Promise.resolve(finish(blob));
  }

  private clearRec() {
    this.recording = false;
    try {
      this.recDest?.disconnect();
    } catch {
      /* already gone */
    }
    try {
      this.wavProc?.disconnect();
      this.wavMute?.disconnect();
    } catch {
      /* already gone */
    }
    this.rec = null;
    this.recDest = null;
    this.wavProc = null;
    this.wavMute = null;
    this.recChunks = [];
    this.wavL = [];
    this.wavR = [];
  }

  fadeOut(seconds: number) {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const current = Math.max(0.0001, this.master.gain.value);
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(current, now);
    this.master.gain.linearRampToValueAtTime(0.0001, now + seconds);
  }

  setTrigger(id: string) {
    const next = TRIGGER_BY_ID[id];
    if (!next) return;
    this.up();
    this.trigger = next;
    this.speed = 0;
    this.applyTexture(true);
  }

  current() {
    return this.trigger;
  }

  private varyStroke() {
    const old = this.lastStroke.get(this.trigger.id) ?? -1;
    const variant = (old + 1 + Math.floor(Math.random() * 4)) % 5;
    this.lastStroke.set(this.trigger.id, variant);
    this.strokeRate = 0.88 + variant * 0.06;
  }

  press(u: number, v: number, pressure = 0.5) {
    this.unlock();
    this.speed = 0;
    this.pressure = clamp(pressure, 0, 1);
    this.varyStroke();
    this.holding = true;
    this.holdU = u;
    this.holdV = v;
    this.u = u;
    this.v = v;
    if (this.trigger.kind !== "texture") this.shot(u, v, 0.78 + this.pressure * 0.44);
    else this.speed = Math.max(this.speed, 0.25);
    this.armRoll();
    this.applyTexture(false);
  }

  move(u: number, v: number, speed: number, buttons: boolean, pressure?: number) {
    if (!this.ctx) return;
    this.u = u;
    this.v = v;
    if (this.speed < 0.08 && speed > 0.016) this.varyStroke();
    const force = pressure ?? (buttons ? 0.4 + Math.min(0.55, speed * 3) : 0.12);
    this.pressure += (force - this.pressure) * 0.36;
    if (buttons) {
      this.holdU = u;
      this.holdV = v;
      this.holding = true;
    }
    this.speed = Math.min(1.45, Math.max(speed * 5.5, this.speed * 0.6));
    const travelled = Math.hypot(u - this.popU, v - this.popV);
    const wantsPop = this.trigger.dragPops || (this.trigger.kind === "mixed" && speed > 0.045);
    if (wantsPop && travelled > 0.11) {
      this.popU = u;
      this.popV = v;
      this.shot(u, v, this.trigger.dragPops ? 0.75 : 0.55);
    }
    this.applyTexture(false);
  }

  up() {
    this.holding = false;
    window.clearTimeout(this.rollTimer);
    this.speed *= 0.3;
    this.applyTexture(false);
  }

  tapAt(u: number, v: number, level = 1) {
    this.unlock();
    this.u = u;
    this.v = v;
    this.shot(u, v, level);
  }

  strokeAt(u: number, v: number, speed: number) {
    this.unlock();
    this.u = u;
    this.v = v;
    if (this.speed < 0.08 && speed >= 0.08) this.varyStroke();
    this.pressure = clamp(0.3 + speed * 0.6, 0.25, 1);
    this.speed = speed;
    this.applyTexture(false);
  }

  setAmbience(id: string, level: number) {
    this.unlock();
    if (id === "thunder") {
      this.thunderLevel = clamp(level, 0, 1);
      if (this.thunderAt <= 0) this.thunderAt = 500;
      return;
    }
    const node = this.amb.get(id);
    if (!node || !this.ctx) return;
    node.gain.gain.setTargetAtTime(clamp(level, 0, 1) * 0.55, this.ctx.currentTime, 0.08);
  }

  private shot(u: number, v: number, level: number) {
    const ctx = this.ctx;
    const banks = this.banks;
    const id = this.trigger.shot;
    if (!ctx || !banks || !id) return;
    const bank = banks.get(id);
    if (!bank || bank.shots.length === 0) return;
    let index = (Math.random() * bank.shots.length) | 0;
    const previous = this.lastShot.get(id);
    if (previous !== undefined)
      index =
        (previous + 1 + Math.floor(Math.random() * (bank.shots.length - 1))) % bank.shots.length;
    if ((id === "wood" || id === "glass") && previous !== undefined && previous % 4 === index % 4) {
      index = (index + 1) % bank.shots.length;
    }
    this.lastShot.set(id, index);
    const bus = this.buses[this.nextBus++ % this.buses.length];
    const space = this.shape(u, v);
    const when = ctx.currentTime + 0.008;
    bus.set(space, when, 0);
    const src = ctx.createBufferSource();
    src.buffer = bank.shots[index];
    src.playbackRate.value = 0.955 + 0.05 * Math.random() + this.pressure * 0.04;
    const gain = ctx.createGain();
    const peak = this.trigger.gain * this.fore * level * (0.59 + Math.random() * 0.1);
    gain.gain.setValueAtTime(peak, when);
    src.connect(gain);
    gain.connect(bus.input);
    src.start(when);

    src.onended = () => {
      src.disconnect();
      gain.disconnect();
    };
  }

  private shape(u: number, v: number, commit = true) {
    let uu = u;
    let vv = v;
    let gainMul = 1;
    if (this.spaceMode === "8d") {
      const angle = this.orbit;
      uu = Math.cos(angle) * 0.76 + u * 0.22;
      vv = Math.sin(angle) * 0.2 + v * 0.12;
    } else if (this.spaceMode === "12d") {
      const angle = this.orbit;
      const near = 0.5 + 0.5 * Math.sin(angle * 0.23);
      uu = Math.sin(angle) * (0.48 + 0.55 * near) + u * 0.16;
      vv = Math.sin(angle * 0.41) * 0.72 + v * 0.16;
      gainMul = 0.68 + 0.55 * near;
    }
    if (commit) this.pose = { u: uu, v: vv };
    const mic = MIC_BY_ID[this.micId];
    const depth = mic.hrtf ? this.depth : Math.min(this.depth, 0.25);

    const space = place(uu, vv, this.mix.width * mic.width);
    space.x *= 0.22 + 0.78 * depth;
    space.y *= depth;
    if (this.spaceMode === "8d") space.z = Math.sin(this.orbit);
    if (this.spaceMode === "12d") space.z = -Math.cos(this.orbit);
    space.z = space.z * depth - (1 - depth);
    space.detail *= depth;
    space.canal *= depth;
    space.gain = 0.8 + (space.gain - 0.8) * depth;
    space.prox *= mic.prox * depth;
    space.gain *= mic.gain * gainMul;
    // Direction and proximity cues complement each profile's static EQ.
    if (mic.id === "shotgun") {
      const offAxis = Math.min(1, Math.abs(uu) * 0.74 + Math.max(0, space.z));
      space.gain *= 1 - offAxis * 0.65;
      space.detail -= offAxis * 5;
    } else if (mic.id === "canal") {
      space.canal *= 1.6;
    } else if (mic.id === "silicone") {
      space.canal *= 0.55;
      space.detail *= 0.5;
    } else if (mic.id === "ms") {
      space.gain *= 1 - Math.min(1, Math.abs(uu)) * 0.23;
    } else if (mic.id === "boundary") {
      space.gain *= 1 + clamp(vv, -1, 1) * 0.18;
    }
    space.pan = clamp(space.pan * (0.4 + 0.46 * depth), -1, 1);
    return space;
  }

  private startLoop(layer: typeof this.texture, buffer: AudioBuffer) {
    const ctx = this.ctx;
    if (!ctx || !layer.filter) return;
    const now = ctx.currentTime;
    if (layer.src && layer.fade) {
      layer.fade.gain.setTargetAtTime(0, now, 0.008);
      layer.src.stop(now + 0.055);
    }
    const fade = ctx.createGain();
    fade.gain.setValueAtTime(0, now);
    fade.gain.linearRampToValueAtTime(1, now + 0.022);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(fade).connect(layer.filter);
    src.onended = () => {
      src.disconnect();
      fade.disconnect();
    };
    src.start(now, Math.random() * buffer.duration);
    layer.src = src;
    layer.fade = fade;
  }

  private applyTexture(restart: boolean) {
    const ctx = this.ctx;
    const banks = this.banks;
    const id = this.trigger.texture;
    if (!ctx || !banks || !this.texture.gain || !this.texture.filter || !this.texture.bus) return;
    if (!id) {
      this.texture.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
      return;
    }
    if (
      restart ||
      this.texture.bank !== id ||
      (this.speed < 0.02 && this.texture.src?.buffer !== banks.get(id)?.loop)
    ) {
      this.texture.bank = id;
      const bank = banks.get(id);
      if (bank?.loop) {
        this.startLoop(this.texture, bank.loop);
      }
    }
    const moving = this.speed > 0.08;
    const contact = Math.exp(-18 * ((Math.abs(this.u) - 2 / 3) ** 2 + this.v ** 2));
    const force = this.pressure;
    const trim = id === "whisper" ? 2.15 : id === "breath" ? 1.48 : id === "brush" ? 1.32 : 1;
    const amount = moving
      ? trim *
        this.trigger.gain *
        this.fore *
        (0.78 + force * 0.38) *
        clamp(0.51 + this.speed * 0.7, 0.5, 1.15)
      : 0.0001;
    const base = this.trigger.tone ?? 900;
    const bright =
      base + 850 + force * 1100 + contact * 2300 + this.speed * (this.trigger.tone ? 2200 : 5200);
    this.texture.src?.playbackRate.setTargetAtTime(
      this.strokeRate * (0.92 + this.speed * 0.24 - force * 0.08),
      ctx.currentTime,
      0.055,
    );
    const now = ctx.currentTime;
    this.texture.gain.gain.setTargetAtTime(Math.max(0.0001, amount), now, moving ? 0.03 : 0.08);
    this.texture.filter.frequency.setTargetAtTime(clamp(bright, 280, 12000), now, 0.05);
    const focused =
      this.trigger.id === "ear" ||
      this.trigger.id.startsWith("ear-") ||
      this.trigger.id === "scratch" ||
      this.trigger.id === "file";
    this.texture.filter.Q.setTargetAtTime(focused ? 0.8 + force * 0.22 : 0.7, now, 0.05);
    // A short, windowed fragment adds fine contact variations without restarting the bed.
    const loop = this.texture.src?.buffer;
    if (moving && loop && contact > 0.15 && now >= this.nextGrain) {
      this.grainVariant = (this.grainVariant + 1 + Math.floor(Math.random() * 6)) % 7;
      this.nextGrain = now + (0.05 + Math.random() * 0.12) / (0.8 + this.speed);
      const grain = ctx.createBufferSource();
      grain.buffer = loop;
      grain.playbackRate.value = this.strokeRate * (1.08 + 0.25 * force);
      const envelope = ctx.createGain();
      envelope.gain.setValueAtTime(0, now);
      envelope.gain.linearRampToValueAtTime(contact * (0.14 + 0.28 * force), now + 0.012);
      envelope.gain.linearRampToValueAtTime(0, now + 0.085);
      grain.connect(envelope).connect(this.texture.filter);
      grain.start(now, (this.grainVariant / 7) * loop.duration);
      grain.stop(now + 0.09);
      grain.onended = () => {
        grain.disconnect();
        envelope.disconnect();
      };
    }
    const space = this.shape(this.u, this.v);
    this.texture.bus.set(space, now, 0.04);
  }

  private applyWash(force: boolean) {
    const ctx = this.ctx;
    const banks = this.banks;
    const id = this.washId;
    if (!ctx || !banks || !this.wash.gain || !this.wash.filter || !this.wash.bus) return;
    const def = id ? TRIGGER_BY_ID[id] : undefined;
    if (!def?.texture || this.washLevel < 0.02) {
      this.wash.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
      return;
    }
    if (force || this.wash.bank !== def.texture) {
      this.wash.bank = def.texture;
      const bank = banks.get(def.texture);
      if (bank?.loop) {
        this.startLoop(this.wash, bank.loop);
      }
    }
    const breath = 0.65 + 0.35 * Math.sin(ctx.currentTime * 0.35);
    const now = ctx.currentTime;
    this.wash.gain.gain.setTargetAtTime(def.gain * this.washLevel * breath, now, 0.15);
    this.wash.filter.frequency.setTargetAtTime(def.tone ?? 1600, now, 0.1);
    this.wash.bus.set(
      this.shape(this.washU, Math.sin(ctx.currentTime * 0.2) * 0.12, false),
      now,
      0.12,
    );
  }

  private tickThunder() {
    if (this.thunderLevel < 0.02 || !this.ctx || !this.banks || !this.softFilter) return;
    this.thunderAt -= 40;
    if (this.thunderAt > 0) return;
    const clap = Math.random() < 0.28 * this.thunderLevel;
    const bank = this.banks.get(clap ? "thunder-clap" : "thunder-far");
    const shot = bank?.shots[(Math.random() * (bank.shots.length || 1)) | 0];
    if (!shot) return;
    const src = this.ctx.createBufferSource();
    src.buffer = shot;
    const low = this.ctx.createBiquadFilter();
    low.type = "lowpass";
    low.frequency.value = clap ? 1600 + Math.random() * 1400 : 240 + Math.random() * 180;
    const pan = this.ctx.createStereoPanner();
    pan.pan.value = (Math.random() * 2 - 1) * 0.6;
    const gain = this.ctx.createGain();
    gain.gain.value = (clap ? 0.62 : 0.38) * this.thunderLevel * (0.65 + Math.random() * 0.45);
    src.connect(low);
    low.connect(pan);
    pan.connect(gain);
    gain.connect(this.softFilter);
    src.start();
    src.onended = () => {
      src.disconnect();
      low.disconnect();
      pan.disconnect();
      gain.disconnect();
    };
    const gap = (5000 + Math.random() * 16000) / (0.3 + this.thunderLevel);
    this.thunderAt = gap;
  }

  private armRoll() {
    window.clearTimeout(this.rollTimer);
    const roll = this.trigger.roll;
    if (!roll || this.trigger.kind === "texture") return;
    const tick = () => {
      if (!this.holding) return;
      this.shot(
        this.holdU + (Math.random() - 0.5) * 0.05,
        this.holdV + (Math.random() - 0.5) * 0.04,
        0.72,
      );
      this.rollTimer = window.setTimeout(tick, roll[0] + Math.random() * (roll[1] - roll[0]));
    };
    this.rollTimer = window.setTimeout(tick, roll[0]);
  }

  private startAmb(id: string) {
    const ctx = this.ctx;
    const bank = this.banks?.get(id);
    if (!ctx || !bank?.loop || !this.softFilter) return;
    const src = ctx.createBufferSource();
    src.buffer = bank.loop;
    src.loop = true;
    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    src.connect(gain);
    gain.connect(this.softFilter);
    src.start();
    this.amb.set(id, { gain, src });
  }

  private pump() {
    if (this.pumping) return;
    this.pumping = true;
    const loop = () => {
      if (this.spaceMode === "8d") this.orbit += 0.02;
      else if (this.spaceMode === "12d") this.orbit += 0.034;
      this.speed *= 0.86;
      if (this.speed < 0.02) this.speed = 0;
      this.washU = clamp(this.washU + (Math.random() - 0.48) * 0.03, -0.92, 0.92);
      this.applyTexture(false);
      this.applyWash(false);
      this.tickThunder();

      window.setTimeout(loop, 40);
    };
    loop();
  }
}

export const player = new PlayEngine();

function merge(chunks: Float32Array[]) {
  let length = 0;
  for (const chunk of chunks) length += chunk.length;
  const out = new Float32Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}

function encodeWav(left: Float32Array, right: Float32Array, sampleRate: number) {
  const count = Math.min(left.length, right.length);
  const buffer = new ArrayBuffer(44 + count * 4);
  const view = new DataView(buffer);
  const write = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  };
  write(0, "RIFF");
  view.setUint32(4, 36 + count * 4, true);
  write(8, "WAVE");
  write(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 2, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 4, true);
  view.setUint16(32, 4, true);
  view.setUint16(34, 16, true);
  write(36, "data");
  view.setUint32(40, count * 4, true);
  let offset = 44;
  for (let i = 0; i < count; i++) {
    view.setInt16(offset, clamp(left[i], -1, 1) * 32767, true);
    view.setInt16(offset + 2, clamp(right[i] ?? left[i], -1, 1) * 32767, true);
    offset += 4;
  }
  return new Blob([buffer], { type: "audio/wav" });
}
