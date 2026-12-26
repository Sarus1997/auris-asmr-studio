import { create } from "zustand";
import { SOUNDS, getSound, isSoundId } from "@/lib/asmr/catalog";
import { engine } from "@/lib/asmr/engine";
import { fingerTool, makeRoutine, strokeEnergy, type LiveAct, type RoutineId } from "@/lib/asmr/live";
import { clamp, type FilterId, type MixItem, type Preset, type SoundId, type SpatialMode } from "@/lib/asmr/types";

const KEY = "auris-mix-v1";
const MAX_LAYERS = 8;

type Persisted = {
  items: MixItem[];
  favorites: SoundId[];
  spatial: SpatialMode;
  warmth: number;
  master: number;
  orbit: number;
};

type State = Persisted & {
  booted: boolean;
  playing: boolean;
  winding: boolean;
  filter: FilterId;
  timerMin: number | null;
  endsAt: number | null;
  notice: string | null;
  mixerOpen: boolean;
  liveOn: boolean;
  routine: RoutineId;
  liveLabel: string;
  toggle: (id: SoundId) => void;
  setVolume: (id: SoundId, volume: number) => void;
  setPan: (id: SoundId, pan: number) => void;
  setSpatial: (mode: SpatialMode) => void;
  setWarmth: (value: number) => void;
  setMaster: (value: number) => void;
  setOrbit: (value: number) => void;
  setFilter: (filter: FilterId) => void;
  toggleFavorite: (id: SoundId) => void;
  setMixerOpen: (open: boolean) => void;
  setTimer: (minutes: number | null) => void;
  play: () => void;
  pause: () => void;
  clear: () => void;
  applyPreset: (preset: Preset) => void;
  shuffle: () => void;
  windDown: () => void;
  startLive: (routine: RoutineId) => void;
  stopLive: () => void;
  stroke: (energy: number, side: number) => void;
};

let fadeGen = 0;
let noticeTimer = 0;
let liveTimer = 0;
let liveScript: LiveAct[] = [];
let liveIndex = 0;
let liveStarted = 0;
let fingerUntil = 0;
let liveSnapshot: { items: MixItem[]; spatial: SpatialMode } | null = null;

function flash(set: (partial: Partial<State>) => void, text: string) {
  set({ notice: text });
  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => set({ notice: null }), 2800);
}

function remember(getState: () => State) {
  const state = getState();
  if (state.liveOn && liveSnapshot) {
    persist({
      ...state,
      items: liveSnapshot.items,
      spatial: liveSnapshot.spatial,
    });
    return;
  }
  persist(state);
}

function applyLiveAct(act: LiveAct) {
  useAsmr.setState({
    items: act.layers.map((layer) => ({ ...layer })),
    liveLabel: act.label,
  });
  engine.sync(act.layers);
}

function advanceLive(force = false) {
  const state = useAsmr.getState();
  if (!state.liveOn || !state.playing || state.winding) return;
  const now = performance.now();
  if (now < fingerUntil && !force) {
    liveStarted += 48;
    return;
  }
  const act = liveScript[liveIndex];
  if (!act) return;
  if (liveStarted === 0) liveStarted = now;
  const elapsed = (now - liveStarted) / 1000;
  if (force || elapsed >= act.seconds) {
    liveIndex = (liveIndex + 1) % liveScript.length;
    if (liveIndex === 0) liveScript = makeRoutine(state.routine);
    liveStarted = now;
    applyLiveAct(liveScript[liveIndex]);
    return;
  }
  if (act.drive) engine.touch(act.drive.id, strokeEnergy(elapsed), act.drive.side);
}

function runLiveClock() {
  window.clearInterval(liveTimer);
  liveTimer = window.setInterval(() => advanceLive(false), 48);
}

function persist(state: Persisted) {
  try {
    const data: Persisted = {
      items: state.items,
      favorites: state.favorites,
      spatial: state.spatial,
      warmth: state.warmth,
      master: state.master,
      orbit: state.orbit,
    };
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* private mode */
  }
}

function readPersisted(): Partial<Persisted> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const data = JSON.parse(raw) as Partial<Persisted>;
    const items = Array.isArray(data.items)
      ? data.items
          .filter(
            (item): item is MixItem =>
              !!item &&
              typeof item.id === "string" &&
              isSoundId(item.id) &&
              typeof item.volume === "number" &&
              typeof item.pan === "number",
          )
          .slice(0, MAX_LAYERS)
          .map((item) => ({
            id: item.id,
            volume: clamp(item.volume),
            pan: clamp(item.pan, -1, 1),
          }))
      : [];
    const favorites = Array.isArray(data.favorites)
      ? data.favorites.filter((id): id is SoundId => typeof id === "string" && isSoundId(id))
      : [];
    const spatial: SpatialMode =
      data.spatial === "3d" || data.spatial === "8d" || data.spatial === "close" ? data.spatial : "close";
    return {
      items,
      favorites,
      spatial,
      warmth: typeof data.warmth === "number" ? clamp(data.warmth) : undefined,
      master: typeof data.master === "number" ? clamp(data.master, 0.05, 1) : undefined,
      orbit: typeof data.orbit === "number" ? clamp(data.orbit, 0.015, 0.12) : undefined,
    };
  } catch {
    return {};
  }
}

export const useAsmr = create<State>((set, get) => ({
  items: [],
  favorites: [],
  spatial: "close",
  warmth: 0.58,
  master: 0.8,
  orbit: 0.04,
  booted: false,
  playing: false,
  winding: false,
  filter: "all",
  timerMin: null,
  endsAt: null,
  notice: null,
  mixerOpen: false,
  liveOn: false,
  routine: "spa",
  liveLabel: "",

  toggle: (id) => {
    if (get().liveOn) get().stopLive();
    const { items, playing, booted } = get();
    const found = items.some((item) => item.id === id);
    if (found) {
      const next = items.filter((item) => item.id !== id);
      set({ items: next });
      if (booted) engine.remove(id);
    } else {
      if (items.length >= MAX_LAYERS) {
        flash(set, "เปิดพร้อมกันได้ 8 เสียง — ปิดบางเสียงก่อน");
        return;
      }
      const sound = getSound(id);
      const item = { id, volume: sound.level, pan: sound.pan };
      set({ items: [...items, item] });
      if (playing) engine.upsert(item.id, item.volume, item.pan);
    }
    remember(get);
  },

  setVolume: (id, volume) => {
    const next = clamp(volume);
    set({
      items: get().items.map((item) => (item.id === id ? { ...item, volume: next } : item)),
    });
    if (get().booted) engine.setVolume(id, next);
    remember(get);
  },

  setPan: (id, pan) => {
    const next = clamp(pan, -1, 1);
    set({
      items: get().items.map((item) => (item.id === id ? { ...item, pan: next } : item)),
    });
    if (get().booted) engine.setPan(id, next);
    remember(get);
  },

  setSpatial: (mode) => {
    set({ spatial: mode });
    if (get().booted) engine.setSpatial(mode);
    remember(get);
  },

  setWarmth: (value) => {
    const warmth = clamp(value);
    set({ warmth });
    if (get().booted) engine.setWarmth(warmth);
    remember(get);
  },

  setMaster: (value) => {
    const master = clamp(value, 0.05, 1);
    set({ master });
    if (get().playing && !get().winding) engine.setMaster(master);
    remember(get);
  },

  setOrbit: (value) => {
    const orbit = clamp(value, 0.015, 0.12);
    set({ orbit });
    if (get().booted) engine.setOrbit(orbit);
    remember(get);
  },

  setFilter: (filter) => set({ filter }),

  toggleFavorite: (id) => {
    const favorites = get().favorites.includes(id)
      ? get().favorites.filter((item) => item !== id)
      : [...get().favorites, id];
    set({ favorites });
    remember(get);
  },

  setMixerOpen: (mixerOpen) => set({ mixerOpen }),

  setTimer: (minutes) => {
    if (minutes == null) {
      set({ timerMin: null, endsAt: null });
      return;
    }
    set({ timerMin: minutes, endsAt: Date.now() + minutes * 60_000 });
  },

  play: () => {
    fadeGen += 1;
    try {
      engine.unlock();
    } catch {
      flash(set, "เปิดเสียงในเบราว์เซอร์นี้ไม่ได้");
      return;
    }
    const state = get();
    engine.setMaster(state.master);
    engine.setWarmth(state.warmth);
    engine.setSpatial(state.spatial);
    engine.setOrbit(state.orbit);
    engine.sync(state.items);
    if (state.liveOn) liveStarted = performance.now();
    set({ booted: true, playing: true, winding: false });
  },

  pause: () => {
    if (!get().playing) return;
    fadeGen += 1;
    engine.suspend();
    set({ playing: false, winding: false });
  },

  clear: () => {
    if (get().liveOn) get().stopLive();
    if (get().booted) engine.sync([]);
    set({ items: [], mixerOpen: false });
    remember(get);
  },

  applyPreset: (preset) => {
    if (get().liveOn) get().stopLive();
    set({
      items: preset.layers.map((layer) => ({ ...layer })),
      spatial: preset.spatial,
      warmth: preset.warmth,
      orbit: preset.orbit ?? get().orbit,
      mixerOpen: false,
    });
    remember(get);
    get().play();
  },

  shuffle: () => {
    const pool = [...SOUNDS.filter((sound) => sound.gentle)].sort(() => Math.random() - 0.5);
    const picked = [];
    const seen = new Set<string>();
    for (const sound of pool) {
      if (picked.length >= 4) break;
      if (seen.has(sound.category) && picked.length < 3) continue;
      seen.add(sound.category);
      picked.push(sound);
    }
    const modes: SpatialMode[] = ["close", "3d", "8d"];
    get().applyPreset({
      id: "shuffle",
      name: "สุ่ม",
      note: "",
      spatial: modes[(Math.random() * modes.length) | 0],
      warmth: 0.4 + Math.random() * 0.35,
      orbit: 0.028 + Math.random() * 0.04,
      layers: picked.map((sound) => ({
        id: sound.id,
        volume: clamp(sound.level * (0.8 + Math.random() * 0.3)),
        pan: clamp(sound.pan + (Math.random() * 0.3 - 0.15), -1, 1),
      })),
    });
  },

  windDown: () => {
    if (get().winding) return;
    if (!get().playing) {
      set({ endsAt: null, timerMin: null });
      return;
    }
    const token = ++fadeGen;
    set({ winding: true, endsAt: null, timerMin: null });
    engine.fadeMaster(8);
    window.setTimeout(() => {
      if (token !== fadeGen) return;
      engine.suspend();
      if (get().liveOn) get().stopLive();
      engine.setMaster(get().master);
      set({ playing: false, winding: false });
    }, 8300);
  },
  stroke: (energy, side) => {
    const state = get();
    if (!state.liveOn || !state.playing) return;
    fingerUntil = performance.now() + 650;
    const id = fingerTool(liveScript[liveIndex]);
    const pan = clamp(side, -1, 1);
    if (!state.items.some((item) => item.id === id)) {
      const next = [...state.items, { id, volume: 0.7, pan }].slice(0, MAX_LAYERS);
      set({ items: next, liveLabel: "คุณกำลังขยับเอง" });
      engine.sync(next);
    } else if (state.liveLabel !== "คุณกำลังขยับเอง") {
      set({ liveLabel: "คุณกำลังขยับเอง" });
    }
    engine.setPan(id, pan);
    engine.touch(id, energy, pan);
  },

  startLive: (routine) => {
    if (!liveSnapshot) {
      liveSnapshot = {
        items: get().items.map((item) => ({ ...item })),
        spatial: get().spatial,
      };
    }
    window.clearInterval(liveTimer);
    liveScript = makeRoutine(routine);
    liveIndex = 0;
    liveStarted = performance.now();
    fingerUntil = 0;
    set({
      liveOn: true,
      routine,
      spatial: liveScript[0]?.spatial ?? get().spatial,
      mixerOpen: false,
      liveLabel: liveScript[0]?.label ?? "",
    });
    get().play();
    applyLiveAct(liveScript[0]);
    runLiveClock();
  },

  stopLive: () => {
    window.clearInterval(liveTimer);
    liveTimer = 0;
    fingerUntil = 0;
    const snapshot = liveSnapshot;
    liveSnapshot = null;
    liveScript = [];
    const items = snapshot?.items ?? [];
    const spatial = snapshot?.spatial ?? get().spatial;
    set({ liveOn: false, liveLabel: "", items, spatial });
    if (get().booted) {
      engine.setSpatial(spatial);
      engine.sync(items);
    }
    persist(get());
  },
}));

export function loadSavedMix() {
  const data = readPersisted();
  useAsmr.setState({
    items: data.items ?? [],
    favorites: data.favorites ?? [],
    spatial: data.spatial ?? "close",
    warmth: data.warmth ?? 0.58,
    master: data.master ?? 0.8,
    orbit: data.orbit ?? 0.04,
  });
}
