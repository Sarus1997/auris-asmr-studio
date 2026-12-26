export type Bank = {
  shots: AudioBuffer[];
  loop: AudioBuffer | null;
};

function tanh(x: number) {
  const e = Math.exp(2 * x);
  return (e - 1) / (e + 1);
}

function finish(data: Float32Array, peak = 0.86) {
  let max = 0;
  for (let i = 0; i < data.length; i++) max = Math.max(max, Math.abs(data[i]));
  if (max < 1e-5) return data;
  const scale = peak / max;
  for (let i = 0; i < data.length; i++) data[i] = tanh(data[i] * scale * 1.15);
  return data;
}

function loopify(data: Float32Array, sr: number) {
  const fade = Math.floor(sr * 0.05);
  const out = new Float32Array(data.length - fade);
  out.set(data.subarray(0, out.length));
  for (let i = 0; i < fade; i++) {
    const w = i / fade;
    out[i] = out[i] * w + data[data.length - fade + i] * (1 - w);
  }
  return out;
}

function buf(ctx: AudioContext, data: Float32Array) {
  const audio = ctx.createBuffer(1, data.length, ctx.sampleRate);
  audio.getChannelData(0).set(data);
  return audio;
}

function noiseBurst(out: Float32Array, sr: number, dur: number, amp: number, bright: number) {
  const n = Math.min(out.length, Math.floor(sr * dur));
  let prev = 0;
  for (let i = 0; i < n; i++) {
    const white = Math.random() * 2 - 1;
    const sample = white * bright + (white - prev) * (1 - bright);
    prev = white;
    const env = Math.exp(-i / (sr * dur * 0.42));
    out[i] += sample * env * amp;
  }
}

function mode(
  out: Float32Array,
  sr: number,
  freq: number,
  amp: number,
  decay: number,
  sweep = 1,
) {
  let phase = Math.random() * Math.PI * 2;
  let level = amp;
  const damp = Math.exp(-1 / (sr * Math.max(0.02, decay)));
  for (let i = 0; i < out.length; i++) {
    const t = i / sr;
    const f = freq * (1 - (1 - sweep) * Math.min(1, t / 0.08));
    phase += (2 * Math.PI * f) / sr;
    out[i] += Math.sin(phase) * level;
    level *= damp;
  }
}

type ShotOpts = {
  seconds: number;
  modes: Array<[number, number, number]>;
  click: number;
  clickDur: number;
  bright: number;
  sweep?: number;
  vary?: number;
};

function renderShot(sr: number, opts: ShotOpts) {
  const n = Math.floor(sr * opts.seconds);
  const out = new Float32Array(n);
  const vary = opts.vary ?? 0.035;
  noiseBurst(out, sr, opts.clickDur, opts.click, opts.bright);
  for (const [freq, amp, decay] of opts.modes) {
    const f = freq * (1 + (Math.random() * 2 - 1) * vary);
    mode(out, sr, f, amp, decay * (0.85 + Math.random() * 0.3), opts.sweep ?? 1);
  }
  return finish(out, 0.9);
}

function pink(n: number) {
  const out = new Float32Array(n);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let last = 0;
  for (let i = 0; i < n; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.055;
    b1 = 0.985 * b1 + white * 0.09;
    b2 = 0.94 * b2 + white * 0.15;
    last = (last + 0.02 * white) / 1.02;
    out[i] = (b0 + b1 + b2 + last) * 0.35;
  }
  return out;
}

function texture(sr: number, seconds: number, color: (i: number, src: number) => number) {
  const n = Math.floor(sr * seconds);
  const src = pink(n);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = color(i, src[i]);
  return finish(loopify(out, sr), 0.8);
}

function onePole(sr: number, seconds: number, cut: number, lowpass: boolean) {
  const coef = Math.exp((-2 * Math.PI * cut) / sr);
  return texture(sr, seconds, (() => {
    let state = 0;
    return (_i: number, src: number) => {
      state = state * coef + src * (1 - coef);
      return lowpass ? state : src - state;
    };
  })());
}

export function buildBanks(ctx: AudioContext): Map<string, Bank> {
  const sr = ctx.sampleRate;
  const banks = new Map<string, Bank>();
  const shots = (id: string, count: number, make: () => Float32Array, loop: AudioBuffer | null = null) => {
    const list: AudioBuffer[] = [];
    for (let i = 0; i < count; i++) list.push(buf(ctx, make()));
    banks.set(id, { shots: list, loop });
  };
  const loopOnly = (id: string, data: Float32Array) => {
    banks.set(id, { shots: [], loop: buf(ctx, data) });
  };

  shots("wood", 10, () =>
    renderShot(sr, {
      seconds: 0.34,
      click: 0.55,
      clickDur: 0.008,
      bright: 0.25,
      modes: [
        [150 + Math.random() * 40, 0.55, 0.12],
        [280 + Math.random() * 50, 0.38, 0.09],
        [460 + Math.random() * 70, 0.22, 0.07],
        [740 + Math.random() * 90, 0.14, 0.05],
        [1180, 0.08, 0.04],
      ],
    }),
  );
  shots("glass", 8, () =>
    renderShot(sr, {
      seconds: 1.15,
      click: 0.42,
      clickDur: 0.004,
      bright: 0.05,
      vary: 0.02,
      modes: [
        [880 + Math.random() * 220, 0.28, 0.85],
        [1460 + Math.random() * 180, 0.2, 0.7],
        [2140, 0.12, 0.5],
        [2980, 0.08, 0.38],
        [3720, 0.05, 0.28],
      ],
    }),
  );
  shots("plastic", 10, () =>
    renderShot(sr, {
      seconds: 0.16,
      click: 0.85,
      clickDur: 0.005,
      bright: 0.15,
      modes: [
        [520 + Math.random() * 80, 0.28, 0.045],
        [980, 0.16, 0.03],
        [1700, 0.08, 0.02],
      ],
    }),
  );
  shots("mic", 8, () =>
    renderShot(sr, {
      seconds: 0.22,
      click: 0.2,
      clickDur: 0.012,
      bright: 0.8,
      modes: [
        [62 + Math.random() * 14, 0.9, 0.09],
        [110, 0.45, 0.07],
        [190, 0.18, 0.05],
      ],
    }),
  );
  shots("metal", 8, () =>
    renderShot(sr, {
      seconds: 0.9,
      click: 0.5,
      clickDur: 0.003,
      bright: 0.08,
      modes: [
        [640 + Math.random() * 80, 0.22, 0.55],
        [1280, 0.18, 0.42],
        [1910, 0.12, 0.32],
        [2740, 0.08, 0.24],
        [3600, 0.05, 0.16],
      ],
    }),
  );
  shots("ceramic", 8, () =>
    renderShot(sr, {
      seconds: 0.7,
      click: 0.48,
      clickDur: 0.004,
      bright: 0.2,
      modes: [
        [490 + Math.random() * 60, 0.32, 0.32],
        [980, 0.2, 0.22],
        [1560, 0.12, 0.14],
        [2280, 0.06, 0.08],
      ],
    }),
  );
  shots("keys", 12, () =>
    renderShot(sr, {
      seconds: 0.12,
      click: 0.7,
      clickDur: 0.003,
      bright: 0.1,
      modes: [
        [160 + Math.random() * 140, 0.55, 0.035],
        [2400 + Math.random() * 400, 0.12, 0.012],
      ],
    }),
  );
  shots("water", 10, () => {
    const out = renderShot(sr, {
      seconds: 0.28,
      click: 0.35,
      clickDur: 0.01,
      bright: 0.4,
      sweep: 0.62,
      modes: [[420 + Math.random() * 900, 0.55, 0.09]],
    });
    return out;
  });
  shots("bubble", 12, () =>
    renderShot(sr, {
      seconds: 0.07,
      click: 0.25,
      clickDur: 0.004,
      bright: 0.3,
      modes: [[380 + Math.random() * 1100, 0.7, 0.02]],
    }),
  );
  shots("bead", 10, () =>
    renderShot(sr, {
      seconds: 0.08,
      click: 0.65,
      clickDur: 0.003,
      bright: 0.2,
      modes: [[900 + Math.random() * 1600, 0.4, 0.025]],
    }),
  );
  shots("page", 6, () => {
    const n = Math.floor(sr * 0.45);
    const out = new Float32Array(n);
    const count = 14 + ((Math.random() * 10) | 0);
    for (let k = 0; k < count; k++) {
      const at = Math.floor((k / count) * n * 0.85);
      const len = Math.floor(sr * (0.012 + Math.random() * 0.02));
      for (let i = 0; i < len && at + i < n; i++) {
        const env = Math.sin((i / len) * Math.PI);
        out[at + i] += (Math.random() * 2 - 1) * env * (0.25 + Math.sin((k / count) * Math.PI) * 0.5);
      }
    }
    return finish(out, 0.85);
  });
  shots("poke", 8, () =>
    renderShot(sr, {
      seconds: 0.16,
      click: 0.4,
      clickDur: 0.008,
      bright: 0.55,
      sweep: 0.7,
      modes: [[180 + Math.random() * 80, 0.7, 0.06]],
    }),
  );

  loopOnly("brush", onePole(sr, 2.2, 2400, true));
  loopOnly("cotton", onePole(sr, 2.2, 5200, false));
  loopOnly("crinkle", (() => {
    const n = Math.floor(sr * 2.2);
    const out = new Float32Array(n);
    let next = 0;
    for (let i = 0; i < n; i++) {
      if (i >= next) {
        const len = Math.floor(sr * (0.004 + Math.random() * 0.012));
        const amp = 0.3 + Math.random() * 0.7;
        for (let k = 0; k < len && i + k < n; k++) out[i + k] += (Math.random() * 2 - 1) * amp * (1 - k / len);
        next = i + Math.floor(sr * (0.008 + Math.random() * 0.03));
      }
    }
    return finish(loopify(out, sr), 0.82);
  })());
  loopOnly("scratch", onePole(sr, 2.2, 1600, true));
  loopOnly("sand", (() => {
    const n = Math.floor(sr * 2.2);
    const out = new Float32Array(n);
    let next = 0;
    for (let i = 0; i < n; i++) {
      if (i >= next) {
        out[i] += (Math.random() * 2 - 1) * (0.4 + Math.random());
        next += Math.floor((sr / 70) * (0.4 + Math.random()));
      }
    }
    let state = 0;
    const coef = Math.exp((-2 * Math.PI * 700) / sr);
    for (let i = 0; i < n; i++) {
      state = state * coef + out[i] * (1 - coef);
      out[i] = state;
    }
    return finish(loopify(out, sr), 0.8);
  })());
  loopOnly("paper", onePole(sr, 2.0, 3400, false));
  loopOnly("pencil", onePole(sr, 2.0, 4200, false));
  loopOnly("foam", (() => {
    const n = Math.floor(sr * 2.2);
    const out = new Float32Array(n);
    for (let k = 0; k < 90; k++) {
      const at = (Math.random() * (n - 200)) | 0;
      const f = 900 + Math.random() * 2200;
      let phase = 0;
      let amp = 0.15 + Math.random() * 0.35;
      const damp = Math.exp(-1 / (sr * 0.012));
      for (let i = 0; i < 400 && at + i < n; i++) {
        phase += (2 * Math.PI * f) / sr;
        out[at + i] += Math.sin(phase) * amp;
        amp *= damp;
      }
    }
    return finish(loopify(out, sr), 0.75);
  })());
  loopOnly("slime", onePole(sr, 2.2, 480, true));
  loopOnly("leather", onePole(sr, 2.2, 900, true));
  loopOnly("sponge", onePole(sr, 2.2, 600, true));
  loopOnly("ear", grit(sr, 2.4, 14, 3400));
  loopOnly("ear-metal", pick(sr, "metal"));
  loopOnly("ear-wood", pick(sr, "wood"));
  loopOnly("ear-bamboo", pick(sr, "bamboo"));
  loopOnly("ear-spoon", pick(sr, "spoon"));
  loopOnly("ear-swab", pick(sr, "swab"));
  loopOnly("ear-plastic", pick(sr, "plastic"));
  loopOnly("ear-loop", pick(sr, "loop"));
  loopOnly("ear-feather", pick(sr, "feather"));
  loopOnly("whisper", breath(sr, 3.4, 700, 0.45));
  loopOnly("breath", breath(sr, 3.6, 1100, 0.9));
  loopOnly("oil", grit(sr, 2.4, 6, 500));
  loopOnly("zipper", grit(sr, 1.8, 28, 2400));
  loopOnly("file", grit(sr, 2.2, 22, 4800));
  loopOnly("massage", grit(sr, 2.6, 4, 180));
  loopOnly("rain", fieldRain(sr, true));
  loopOnly("fire", (() => {
    const n = Math.floor(sr * 4);
    const out = new Float32Array(n);
    let last = 0;
    for (let i = 0; i < n; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.01 * white) / 1.01;
      out[i] = last * 0.8;
      if (Math.random() < 0.01) {
        const len = Math.floor(sr * (0.005 + Math.random() * 0.02));
        const amp = 0.2 + Math.random() * 0.8;
        for (let k = 0; k < len && i + k < n; k++) out[i + k] += (Math.random() * 2 - 1) * amp * (1 - k / len);
      }
    }
    return finish(loopify(out, sr), 0.72);
  })());
  shots("puff", 8, () => {
    const n = Math.floor(sr * 0.35);
    const out = new Float32Array(n);
    let hp = 0;
    const coef = Math.exp((-2 * Math.PI * 1400) / sr);
    for (let i = 0; i < n; i++) {
      const env = Math.exp(-i / (sr * 0.12));
      const white = Math.random() * 2 - 1;
      hp = hp * coef + white * (1 - coef);
      out[i] = (white - hp) * env;
    }
    return finish(out, 0.8);
  });
  shots("spoon", 8, () =>
    renderShot(sr, {
      seconds: 0.28,
      click: 0.4,
      clickDur: 0.007,
      bright: 0.35,
      modes: [
        [210 + Math.random() * 30, 0.5, 0.1],
        [430, 0.22, 0.07],
        [860, 0.1, 0.04],
      ],
    }),
  );
  shots("fork", 8, () =>
    renderShot(sr, {
      seconds: 1.05,
      click: 0.55,
      clickDur: 0.003,
      bright: 0.08,
      modes: [
        [1180 + Math.random() * 200, 0.22, 0.7],
        [1760, 0.16, 0.55],
        [2640, 0.1, 0.4],
        [3520, 0.06, 0.28],
      ],
    }),
  );
  shots("clip", 8, () =>
    renderShot(sr, {
      seconds: 0.09,
      click: 0.8,
      clickDur: 0.002,
      bright: 0.1,
      modes: [[1800 + Math.random() * 900, 0.35, 0.03]],
    }),
  );
  loopOnly("ocean", ocean(sr));
  loopOnly("forest", forest(sr));
  loopOnly("night", night(sr));
  loopOnly("stream", stream(sr));
  loopOnly("drizzle", fieldRain(sr, false));
  loopOnly("wind", gust(sr));
  loopOnly("fan", onePole(sr, 3, 380, true));
  shots("thunder-far", 6, () => rumble(sr, true));
  shots("thunder-clap", 5, () => rumble(sr, false));

  return banks;
}

function fieldRain(sr: number, heavy: boolean) {
  const seconds = heavy ? 8 : 10;
  const n = Math.floor(sr * seconds);
  const out = new Float32Array(n);
  let hiss = 0;
  const coef = Math.exp((-2 * Math.PI * (heavy ? 1800 : 4200)) / sr);
  const rate = heavy ? 0.018 : 0.0022;
  for (let i = 0; i < n; i++) {
    const white = Math.random() * 2 - 1;
    hiss = hiss * coef + white * (1 - coef);
    out[i] = hiss * (heavy ? 0.34 : 0.07);
    if (Math.random() < rate) {
      let amp = (heavy ? 0.22 : 0.4) + Math.random() * 0.45;
      const freq = (heavy ? 500 : 1500) + Math.random() * (heavy ? 1100 : 2200);
      let phase = 0;
      const damp = Math.exp(-1 / (sr * (heavy ? 0.018 : 0.01)));
      for (let k = 0; k < 1400 && i + k < n; k++) {
        phase += (2 * Math.PI * freq) / sr;
        out[i + k] += (Math.sin(phase) * 0.45 + (Math.random() * 2 - 1) * 0.25) * amp;
        amp *= damp;
      }
    }
  }
  return finish(loopify(out, sr), heavy ? 0.78 : 0.6);
}

function gust(sr: number) {
  const seconds = 12;
  const n = Math.floor(sr * seconds);
  const out = new Float32Array(n);
  let low = 0;
  let air = 0;
  const lowCoef = Math.exp((-2 * Math.PI * 280) / sr);
  const airCoef = Math.exp((-2 * Math.PI * 1600) / sr);
  let env = 0.3;
  let target = 0.3;
  for (let i = 0; i < n; i++) {
    if (i % 5000 === 0) target = 0.12 + Math.random() * 0.88;
    env += (target - env) * 0.00035;
    const white = Math.random() * 2 - 1;
    low = low * lowCoef + white * (1 - lowCoef);
    air = air * airCoef + white * (1 - airCoef);
    out[i] = low * env * 0.9 + (white - air) * env * 0.12;
  }
  return finish(loopify(out, sr), 0.72);
}

function rumble(sr: number, far: boolean) {
  const seconds = far ? 2.8 + Math.random() * 1.4 : 1.5;
  const n = Math.floor(sr * seconds);
  const out = new Float32Array(n);
  let low = 0;
  const coef = Math.exp((-2 * Math.PI * (far ? 160 : 700)) / sr);
  const crack = far ? 0 : Math.floor(sr * 0.03);
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const env = Math.exp(-t / (far ? 1.15 : 0.5)) * (1 - Math.exp(-t / 0.03));
    const white = Math.random() * 2 - 1;
    low = low * coef + white * (1 - coef);
    out[i] = low * env;
    if (!far && i < crack) out[i] += white * (1 - i / crack);
  }
  let phase = 0;
  const freq = far ? 42 + Math.random() * 18 : 68;
  for (let i = 0; i < n; i++) {
    phase += (2 * Math.PI * freq) / sr;
    out[i] += Math.sin(phase) * Math.exp(-i / sr / (far ? 1.5 : 0.45)) * (far ? 0.6 : 0.28);
  }
  return finish(out, 0.9);
}

function pick(sr: number, kind: "metal" | "wood" | "bamboo" | "spoon" | "swab" | "plastic" | "loop" | "feather") {
  const spec = {
    metal: { rate: 12, bright: 5400, grain: 0.01, body: 2100, ping: 0.22, steady: false },
    wood: { rate: 6, bright: 1600, grain: 0.032, body: 380, ping: 0, steady: false },
    bamboo: { rate: 8, bright: 2400, grain: 0.018, body: 880, ping: 0.05, steady: false },
    spoon: { rate: 4, bright: 2000, grain: 0.046, body: 640, ping: 0.1, steady: false },
    swab: { rate: 18, bright: 3600, grain: 0.022, body: 480, ping: 0, steady: false },
    plastic: { rate: 14, bright: 4200, grain: 0.007, body: 1400, ping: 0.04, steady: false },
    loop: { rate: 5.5, bright: 3000, grain: 0.028, body: 760, ping: 0.06, steady: true },
    feather: { rate: 4, bright: 6200, grain: 0.012, body: 240, ping: 0, steady: false },
  }[kind];
  const seconds = 2.8;
  const n = Math.floor(sr * seconds);
  const out = new Float32Array(n);
  let next = 0;
  let state = 0;
  const coef = Math.exp((-2 * Math.PI * spec.bright) / sr);
  const bodyCoef = Math.exp((-2 * Math.PI * spec.body) / sr);
  let body = 0;
  for (let i = 0; i < n; i++) {
    if (i >= next) {
      const len = Math.floor(sr * spec.grain * (spec.steady ? 1 : 0.6 + Math.random()));
      const amp = (kind === "feather" ? 0.15 : 0.35) + Math.random() * (kind === "swab" ? 0.25 : 0.65);
      for (let k = 0; k < len && i + k < n; k++) {
        const env = Math.sin((k / len) * Math.PI);
        out[i + k] += (Math.random() * 2 - 1) * amp * env;
      }
      if (spec.ping > 0 && Math.random() < 0.45) {
        let phase = 0;
        let level = spec.ping;
        const freq = spec.body * (1.4 + Math.random() * 0.4);
        const damp = Math.exp(-1 / (sr * 0.03));
        for (let k = 0; k < len * 2 && i + k < n; k++) {
          phase += (2 * Math.PI * freq) / sr;
          out[i + k] += Math.sin(phase) * level;
          level *= damp;
        }
      }
      const gap = spec.steady ? 1 : 0.35 + Math.random();
      next = i + Math.floor((sr / spec.rate) * gap);
    }
    state = state * coef + out[i] * (1 - coef);
    body = body * bodyCoef + out[i] * (1 - bodyCoef);
    const soft = kind === "swab" || kind === "feather" ? 0.35 : 0.15;
    out[i] = state * (1 - soft) + body * soft;
  }
  return finish(loopify(out, sr), kind === "feather" ? 0.55 : 0.82);
}

function grit(sr: number, seconds: number, rate: number, bright: number) {
  const n = Math.floor(sr * seconds);
  const out = new Float32Array(n);
  let next = 0;
  let state = 0;
  const coef = Math.exp((-2 * Math.PI * bright) / sr);
  for (let i = 0; i < n; i++) {
    if (i >= next) {
      const len = Math.floor(sr * (0.006 + Math.random() * 0.035));
      const amp = 0.25 + Math.random() * 0.75;
      for (let k = 0; k < len && i + k < n; k++) {
        out[i + k] += (Math.random() * 2 - 1) * amp * Math.sin((k / len) * Math.PI);
      }
      next = i + Math.floor((sr / rate) * (0.3 + Math.random()));
    }
    state = state * coef + out[i] * (1 - coef);
    out[i] = state;
  }
  return finish(loopify(out, sr), 0.8);
}

function breath(sr: number, seconds: number, cut: number, air: number) {
  const n = Math.floor(sr * seconds);
  const out = new Float32Array(n);
  let hp = 0;
  const coef = Math.exp((-2 * Math.PI * cut) / sr);
  for (let i = 0; i < n; i++) {
    const cycle = (i / sr) / seconds;
    let env = 0;
    if (cycle < 0.12) env = cycle / 0.12;
    else if (cycle < 0.58) env = (1 - (cycle - 0.12) / 0.46) ** 1.35;
    const white = Math.random() * 2 - 1;
    hp = hp * coef + white * (1 - coef);
    out[i] = (white - hp) * env * air + hp * env * (1 - air) * 0.35;
  }
  return finish(loopify(out, sr), 0.78);
}

function ocean(sr: number) {
  const seconds = 8;
  const n = Math.floor(sr * seconds);
  const out = new Float32Array(n);
  let low = 0;
  const coef = Math.exp((-2 * Math.PI * 380) / sr);
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const swell = 0.28 + 0.72 * Math.max(0, Math.sin((t / seconds) * Math.PI * 2)) ** 1.5;
    const white = Math.random() * 2 - 1;
    low = low * coef + white * (1 - coef);
    out[i] = low * swell;
  }
  return finish(loopify(out, sr), 0.72);
}

function forest(sr: number) {
  const seconds = 7;
  const n = Math.floor(sr * seconds);
  const out = new Float32Array(n);
  let low = 0;
  const coef = Math.exp((-2 * Math.PI * 700) / sr);
  for (let i = 0; i < n; i++) {
    const white = Math.random() * 2 - 1;
    low = low * coef + white * (1 - coef);
    out[i] = low * 0.12;
  }
  for (let k = 0; k < 5; k++) {
    const at = Math.floor(Math.random() * (n - sr));
    const f = 1400 + Math.random() * 1800;
    let phase = 0;
    const len = Math.floor(sr * (0.08 + Math.random() * 0.16));
    for (let i = 0; i < len; i++) {
      const env = Math.sin((i / len) * Math.PI);
      phase += (2 * Math.PI * (f + Math.sin(i / 40) * 80)) / sr;
      out[at + i] += Math.sin(phase) * env * 0.18;
    }
  }
  return finish(loopify(out, sr), 0.7);
}

function night(sr: number) {
  const seconds = 4;
  const n = Math.floor(sr * seconds);
  const out = new Float32Array(n);
  for (let k = 0; k < 18; k++) {
    const at = Math.floor(Math.random() * (n - 800));
    const f = 3200 + Math.random() * 2200;
    let phase = 0;
    const len = Math.floor(sr * 0.045);
    for (let i = 0; i < len; i++) {
      phase += (2 * Math.PI * f) / sr;
      const env = Math.sin((i / len) * Math.PI);
      out[at + i] += Math.sin(phase) * env * 0.22;
    }
  }
  return finish(loopify(out, sr), 0.65);
}

function stream(sr: number) {
  const seconds = 4;
  const n = Math.floor(sr * seconds);
  const out = new Float32Array(n);
  let mid = 0;
  const coef = Math.exp((-2 * Math.PI * 900) / sr);
  for (let i = 0; i < n; i++) {
    const white = Math.random() * 2 - 1;
    mid = mid * coef + white * (1 - coef);
    out[i] = mid * 0.45;
    if (Math.random() < 0.01) {
      let amp = 0.2 + Math.random() * 0.4;
      const f = 500 + Math.random() * 700;
      let phase = 0;
      const damp = Math.exp(-1 / (sr * 0.04));
      for (let k = 0; k < 700 && i + k < n; k++) {
        phase += (2 * Math.PI * f) / sr;
        out[i + k] += Math.sin(phase) * amp * 0.25;
        amp *= damp;
      }
    }
  }
  return finish(loopify(out, sr), 0.7);
}
