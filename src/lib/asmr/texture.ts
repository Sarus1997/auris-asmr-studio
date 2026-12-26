export type NoiseKit = {
  white: AudioBuffer;
  pink: AudioBuffer;
  brown: AudioBuffer;
  velvet: AudioBuffer;
};

function rand(a: number, b: number) {
  return a + Math.random() * (b - a);
}

function stopLater(node: AudioNode, ctx: AudioContext, time: number) {
  const src = node as AudioScheduledSourceNode;
  if (typeof src.stop === "function") {
    try {
      src.stop(time);
    } catch {
      /* already stopped */
    }
  }
  window.setTimeout(() => {
    try {
      node.disconnect();
    } catch {
      /* already gone */
    }
  }, Math.max(80, (time - ctx.currentTime) * 1000 + 60));
}

/** Narrow, sticky drag — velvet noise through a wandering bandpass. */
export function scrape(
  ctx: AudioContext,
  kit: NoiseKit,
  dest: AudioNode,
  time: number,
  dur: number,
  peak: number,
  low: number,
  high: number,
) {
  const safeDur = Math.max(0.03, dur);
  const safePeak = Math.max(0.004, peak) * 4.6;
  const src = ctx.createBufferSource();
  src.buffer = kit.velvet;
  src.loop = true;
  src.playbackRate.setValueAtTime(rand(0.8, 1.25), time);

  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.setValueAtTime(rand(2.6, 4.4), time);
  const startF = Math.max(90, low * rand(0.85, 1.15));
  bp.frequency.setValueAtTime(startF, time);
  const steps = 5;
  for (let i = 1; i <= steps; i++) {
    const u = i / steps;
    const f = (low + (high - low) * u) * rand(0.72, 1.18);
    bp.frequency.linearRampToValueAtTime(Math.max(100, Math.min(9000, f)), time + safeDur * u);
  }

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(safePeak * rand(0.45, 0.85), time + Math.min(0.035, safeDur * 0.25));
  const dips = Math.max(2, Math.round(safeDur * 14));
  for (let i = 1; i < dips; i++) {
    const sticky = Math.random() < 0.22 ? rand(0.08, 0.2) : rand(0.4, 1);
    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.0008, safePeak * sticky),
      time + (safeDur * i) / dips,
    );
  }
  gain.gain.exponentialRampToValueAtTime(0.0001, time + safeDur);

  const bodySrc = ctx.createBufferSource();
  bodySrc.buffer = kit.pink;
  bodySrc.loop = true;
  const bodyFilter = ctx.createBiquadFilter();
  bodyFilter.type = "lowpass";
  bodyFilter.frequency.setValueAtTime(rand(380, 620), time);
  const bodyGain = ctx.createGain();
  bodyGain.gain.setValueAtTime(0.0001, time);
  bodyGain.gain.exponentialRampToValueAtTime(safePeak * 0.42, time + safeDur * 0.3);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, time + safeDur);

  src.connect(bp);
  bp.connect(gain);
  gain.connect(dest);
  bodySrc.connect(bodyFilter);
  bodyFilter.connect(bodyGain);
  bodyGain.connect(dest);

  const offset = Math.random() * Math.max(0.05, kit.velvet.duration - safeDur - 0.05);
  src.start(time, offset);
  bodySrc.start(time, Math.random() * 2);
  src.stop(time + safeDur + 0.02);
  bodySrc.stop(time + safeDur + 0.02);
  src.onended = () => {
    src.disconnect();
    bp.disconnect();
    gain.disconnect();
    bodySrc.disconnect();
    bodyFilter.disconnect();
    bodyGain.disconnect();
  };
}

/** Soft cloth / cotton — slow, wide, no sticky clicks. */
export function cloth(
  ctx: AudioContext,
  kit: NoiseKit,
  dest: AudioNode,
  time: number,
  dur: number,
  peak: number,
) {
  const safeDur = Math.max(0.05, dur);
  const safePeak = Math.max(0.003, peak) * 3.6;
  const src = ctx.createBufferSource();
  src.buffer = kit.pink;
  src.loop = true;
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.setValueAtTime(rand(2800, 4200), time);
  hp.frequency.linearRampToValueAtTime(rand(4800, 7600), time + safeDur);
  const gain = ctx.createGain();
  const attack = Math.min(0.12, safeDur * 0.35);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(safePeak, time + attack);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0008, safePeak * rand(0.35, 0.7)), time + safeDur * 0.7);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + safeDur);
  src.connect(hp);
  hp.connect(gain);
  gain.connect(dest);
  src.start(time, Math.random() * 2);
  src.stop(time + safeDur + 0.02);
  src.onended = () => {
    src.disconnect();
    hp.disconnect();
    gain.disconnect();
  };
}

/** A single breath: inhale is shorter and brighter, exhale is warmer. */
export function breath(
  ctx: AudioContext,
  kit: NoiseKit,
  dest: AudioNode,
  time: number,
  dur: number,
  peak: number,
  inhale: boolean,
) {
  const safeDur = Math.max(0.35, dur);
  const safePeak = Math.max(0.003, peak) * 3.8;
  const src = ctx.createBufferSource();
  src.buffer = kit.pink;
  src.loop = true;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = inhale ? 0.85 : 0.65;
  const open = inhale ? rand(1600, 2400) : rand(520, 900);
  const close = inhale ? rand(900, 1400) : rand(1100, 1800);
  bp.frequency.setValueAtTime(open, time);
  bp.frequency.exponentialRampToValueAtTime(close, time + safeDur * 0.55);
  bp.frequency.exponentialRampToValueAtTime(Math.max(200, open * 0.7), time + safeDur);
  const gain = ctx.createGain();
  const attack = inhale ? safeDur * 0.42 : safeDur * 0.22;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(safePeak, time + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + safeDur);

  const flutter = ctx.createGain();
  flutter.gain.setValueAtTime(1, time);
  const bumps = 4 + ((Math.random() * 4) | 0);
  for (let i = 1; i < bumps; i++) {
    flutter.gain.linearRampToValueAtTime(rand(0.72, 1), time + (safeDur * i) / bumps);
  }

  src.connect(bp);
  bp.connect(flutter);
  flutter.connect(gain);
  gain.connect(dest);
  src.start(time, Math.random() * 2);
  src.stop(time + safeDur + 0.03);
  src.onended = () => {
    src.disconnect();
    bp.disconnect();
    flutter.disconnect();
    gain.disconnect();
  };
}

export function droplet(ctx: AudioContext, kit: NoiseKit, dest: AudioNode, time: number, peak: number) {
  const safe = Math.max(0.001, peak);
  const freq = rand(680, 2400);
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, time);
  osc.frequency.exponentialRampToValueAtTime(Math.max(80, freq * rand(0.62, 0.82)), time + 0.09);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(safe, time + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + rand(0.07, 0.14));
  const click = ctx.createBufferSource();
  click.buffer = kit.velvet;
  click.playbackRate.value = rand(0.6, 1.2);
  const clickFilter = ctx.createBiquadFilter();
  clickFilter.type = "highpass";
  clickFilter.frequency.value = 1800;
  const clickGain = ctx.createGain();
  clickGain.gain.setValueAtTime(safe * 0.45, time);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.012);
  osc.connect(gain);
  gain.connect(dest);
  click.connect(clickFilter);
  clickFilter.connect(clickGain);
  clickGain.connect(dest);
  osc.start(time);
  osc.stop(time + 0.16);
  click.start(time, Math.random() * 2);
  click.stop(time + 0.03);
  osc.onended = () => {
    osc.disconnect();
    gain.disconnect();
    click.disconnect();
    clickFilter.disconnect();
    clickGain.disconnect();
  };
}

export function crackle(ctx: AudioContext, kit: NoiseKit, dest: AudioNode, time: number, peak: number) {
  const safe = Math.max(0.001, peak);
  const src = ctx.createBufferSource();
  src.buffer = kit.velvet;
  src.playbackRate.value = rand(0.5, 1.6);
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = rand(900, 4200);
  bp.Q.value = rand(1.2, 3);
  const gain = ctx.createGain();
  const dur = rand(0.008, 0.04);
  gain.gain.setValueAtTime(safe, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
  src.connect(bp);
  bp.connect(gain);
  gain.connect(dest);
  src.start(time, Math.random() * 3);
  src.stop(time + dur + 0.02);
  src.onended = () => {
    src.disconnect();
    bp.disconnect();
    gain.disconnect();
  };
}

/** Plastic key: tick then a lower thock. */
export function keyClick(ctx: AudioContext, kit: NoiseKit, dest: AudioNode, time: number, peak: number) {
  const safe = Math.max(0.001, peak);
  const tick = ctx.createBufferSource();
  tick.buffer = kit.white;
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = rand(2200, 4600);
  const tickGain = ctx.createGain();
  tickGain.gain.setValueAtTime(safe * 0.7, time);
  tickGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.012);
  const thock = ctx.createOscillator();
  thock.type = "triangle";
  const f = rand(140, 280);
  thock.frequency.setValueAtTime(f, time + 0.006);
  thock.frequency.exponentialRampToValueAtTime(Math.max(50, f * 0.7), time + 0.04);
  const thockGain = ctx.createGain();
  thockGain.gain.setValueAtTime(0.0001, time);
  thockGain.gain.exponentialRampToValueAtTime(safe * 0.45, time + 0.008);
  thockGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);
  tick.connect(hp);
  hp.connect(tickGain);
  tickGain.connect(dest);
  thock.connect(thockGain);
  thockGain.connect(dest);
  tick.start(time, Math.random());
  tick.stop(time + 0.02);
  thock.start(time + 0.004);
  thock.stop(time + 0.06);
  thock.onended = () => {
    tick.disconnect();
    hp.disconnect();
    tickGain.disconnect();
    thock.disconnect();
    thockGain.disconnect();
  };
}

/** Skin or wood tap: inharmonic modes plus a contact click. */
export function tap(ctx: AudioContext, kit: NoiseKit, dest: AudioNode, time: number, peak: number, skin: boolean) {
  const safe = Math.max(0.001, peak);
  const fundamental = skin ? rand(90, 180) : rand(240, 720);
  const ratios = skin ? [1, 1.7, 2.6, 3.8] : [1, 2.05, 3.4, 5.6];
  const decays = skin ? [0.09, 0.06, 0.04, 0.03] : [0.16, 0.1, 0.06, 0.04];
  ratios.forEach((ratio, index) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(fundamental * ratio, time);
    const gain = ctx.createGain();
    const amp = safe / (1 + index * 0.85);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(amp, time + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + decays[index]);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + decays[index] + 0.02);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
  });
  const click = ctx.createBufferSource();
  click.buffer = kit.velvet;
  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = skin ? 700 : 1400;
  const clickGain = ctx.createGain();
  clickGain.gain.setValueAtTime(safe * 0.35, time);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.01);
  click.connect(filter);
  filter.connect(clickGain);
  clickGain.connect(dest);
  click.start(time, Math.random() * 2);
  click.stop(time + 0.02);
  stopLater(click, ctx, time + 0.03);
}

/** Ear-canal body: a little hollow resonance, not a flat hiss. */
export function closeMic(ctx: AudioContext, dest: AudioNode) {
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 140;
  hp.Q.value = 0.7;
  const canal = ctx.createBiquadFilter();
  canal.type = "peaking";
  canal.frequency.value = rand(2100, 2900);
  canal.Q.value = 2.2;
  canal.gain.value = 4.5;
  const shelf = ctx.createBiquadFilter();
  shelf.type = "highshelf";
  shelf.frequency.value = 7200;
  shelf.gain.value = -2.5;
  hp.connect(canal);
  canal.connect(shelf);
  shelf.connect(dest);
  return hp;
}
