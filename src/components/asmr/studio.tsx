import { useEffect, useState, useRef } from "react";
import {
  Headphones,
  Pause,
  Timer,
  Maximize2,
  Minimize2,
  Star,
  Bookmark,
  Trash2,
  X,
} from "lucide-react";
import { micLabels } from "./mic-art";
import { StageView } from "@/components/asmr/stage-view";
import {
  AMBIENCE,
  SCENES,
  EAR_PICKS,
  EAR_STEPS,
  MICS,
  SESSIONS,
  SPACES,
  TRIGGERS,
  TRIGGER_BY_ID,
  type MicId,
  type SessionDef,
  type SpaceMode,
} from "@/lib/asmr/play/catalog";
import { player } from "@/lib/asmr/play/engine";

const KEY = "auris-stage-v3";
const TIMERS = [15, 30, 45, 60];

type Clip = { url: string; name: string };

function blankAmb() {
  return Object.fromEntries(AMBIENCE.map((item) => [item.id, 0]));
}

type Saved = {
  trigger: string;
  volume: number;
  width: number;
  room: number;
  soft: number;
  space: SpaceMode;
  mic: MicId;
  amb: Record<string, number>;
  depth: number;
  fore: number;
};

type Preset = Saved & { name: string; washId: string | null; washVol: number };

function load(fromBrowser = false): Saved {
  const base: Saved = {
    trigger: "wood",
    volume: 0.72,
    width: 0.78,
    room: 0.22,
    soft: 0.28,
    space: "3d",
    mic: "ku100",
    amb: blankAmb(),
    depth: 0.82,
    fore: 0.75,
  };
  if (!fromBrowser) return base;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "{}") as Partial<Saved>;
    return {
      ...base,
      ...raw,
      trigger: raw.trigger && TRIGGER_BY_ID[raw.trigger] ? raw.trigger : base.trigger,
      space: raw.space === "8d" || raw.space === "12d" ? raw.space : "3d",
      mic: raw.mic && MICS.some((item) => item.id === raw.mic) ? raw.mic : "ku100",
      amb: { ...base.amb, ...(raw.amb ?? {}) },
      depth: typeof raw.depth === "number" ? raw.depth : base.depth,
      fore: typeof raw.fore === "number" ? raw.fore : base.fore,
    };
  } catch {
    return base;
  }
}

export function Studio() {
  const [saved] = useState(() => load());
  const [hydrated, setHydrated] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [onlyStars, setOnlyStars] = useState(false);
  const [presets, setPresets] = useState<Preset[]>([]);
  const [name, setName] = useState("");
  const [notice, setNotice] = useState("");
  const [expanded, setExpanded] = useState(false);
  const stage = useRef<HTMLElement>(null);
  const library = useRef<HTMLDialogElement>(null);
  const [triggerId, setTriggerId] = useState(saved.trigger);
  const [volume, setVolume] = useState(saved.volume);
  const [width, setWidth] = useState(saved.width);
  const [room, setRoom] = useState(saved.room);
  const [soft, setSoft] = useState(saved.soft);
  const [space, setSpace] = useState<SpaceMode>(saved.space);
  const [mic, setMic] = useState<MicId>(saved.mic);
  const [depth, setDepth] = useState(saved.depth);
  const [fore, setFore] = useState(saved.fore);
  const [washId, setWashId] = useState<string | null>(null);
  const [washVol, setWashVol] = useState(0.28);
  const [auto, setAuto] = useState(false);
  const [amb, setAmb] = useState<Record<string, number>>(saved.amb);
  const [states, setStates] = useState<Record<string, string | undefined>>({});
  useEffect(() => {
    player.onNature = (id, status) => setStates((prior) => ({ ...prior, [id]: status }));
    return () => {
      player.onNature = undefined;
    };
  }, []);
  function applyScene(levels: Partial<Record<string, number>>) {
    const next = blankAmb();
    for (const item of AMBIENCE) next[item.id] = levels[item.id] ?? 0;
    setAmb(next);
    player.queueAmbience(next);
    for (const item of AMBIENCE) player.setAmbience(item.id, next[item.id]);
  }
  const pending = AMBIENCE.filter((item) => states[item.id] === "loading");
  const failed = AMBIENCE.filter((item) => states[item.id] === "error");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [ritual, setRitual] = useState<number | null>(null);
  const [earSide, setEarSide] = useState<-1 | 1>(-1);
  const [timerMin, setTimerMin] = useState<number | null>(null);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [timerOpen, setTimerOpen] = useState(false);
  const [now, setNow] = useState(0);
  const [winding, setWinding] = useState(false);
  const [recording, setRecording] = useState(false);
  const [recSec, setRecSec] = useState(0);
  const [clip, setClip] = useState<Clip | null>(null);

  const trigger = TRIGGER_BY_ID[triggerId] ?? TRIGGERS[0];
  const spaceInfo = SPACES.find((item) => item.id === space) ?? SPACES[0];
  const micInfo = MICS.find((item) => item.id === mic) ?? MICS[0];
  const step = ritual === null ? null : EAR_STEPS[ritual];

  const starred = favorites.includes(triggerId);
  const visibleTools = onlyStars
    ? TRIGGERS.filter((tool) => favorites.includes(tool.id))
    : TRIGGERS;
  function restore(data: Saved) {
    setTriggerId(data.trigger);
    player.setTrigger(data.trigger);
    setVolume(data.volume);
    setWidth(data.width);
    setRoom(data.room);
    setSoft(data.soft);
    setDepth(data.depth);
    setFore(data.fore);
    setSpace(data.space);
    setMic(data.mic);
    setAmb(data.amb);
  }

  useEffect(() => {
    const data = load(true);
    restore(data);
    player.queueAmbience(data.amb);
    try {
      const list = JSON.parse(localStorage.getItem(KEY + "-stars") || "[]");
      const mixes = JSON.parse(localStorage.getItem(KEY + "-mixes") || "[]");
      if (Array.isArray(list)) setFavorites(list.filter((id) => TRIGGERS.some((t) => t.id === id)));
      if (Array.isArray(mixes))
        setPresets(mixes.filter((p) => p?.name && p.amb && TRIGGER_BY_ID[p.trigger]));
    } catch {
      setNotice("อ่านชุดเสียงในเครื่องไม่ได้");
    }
    setHydrated(true);
    const sync = () => setExpanded(document.fullscreenElement === stage.current);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  async function toggleStage() {
    if (expanded) {
      if (document.fullscreenElement) await document.exitFullscreen();
      setExpanded(false);
    } else {
      try {
        await stage.current!.requestFullscreen();
      } catch {
        setExpanded(true);
      }
    }
  }

  function saveList(key: string, items: unknown[]) {
    try {
      localStorage.setItem(KEY + key, JSON.stringify(items));
      setNotice("");
      return true;
    } catch {
      setNotice("บันทึกไม่ได้ โปรดตรวจพื้นที่เก็บข้อมูลของเบราว์เซอร์");
      return false;
    }
  }

  function toggleStar() {
    const next = starred ? favorites.filter((id) => id !== triggerId) : [...favorites, triggerId];
    if (saveList("-stars", next)) {
      setFavorites(next);
      if (!next.length) setOnlyStars(false);
    } else library.current?.showModal();
  }

  useEffect(() => {
    if (!hydrated) return;
    const data: Saved = {
      trigger: triggerId,
      volume,
      width,
      room,
      soft,
      space,
      mic,
      amb,
      depth,
      fore,
    };
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      /* private mode */
    }
    player.setMix({ volume, width, room, soft });
    player.setSpace(space);
    player.setMic(mic);
    player.setDepth(depth);
    player.setForeground(fore);
  }, [hydrated, triggerId, volume, width, room, soft, space, mic, amb, depth, fore]);

  useEffect(() => {
    player.setWash(washId, washVol);
  }, [washId, washVol]);

  useEffect(() => {
    if (!auto) return;
    const textures = [
      "ear-metal",
      "ear-wood",
      "ear-swab",
      "ear-spoon",
      "ear-bamboo",
      "brush",
      "cotton",
      "crinkle",
      "scratch",
      "breath",
      "leather",
    ];
    const taps = ["wood", "mic", "glass", "plastic", "clip", "spoon"];
    const beds = ["cotton", "brush", "whisper", "leather"];
    let mode: "rest" | "move" | "tap" = "rest";
    let left = 400;
    let side = -0.7;
    let drift = 0.12;
    let energy = 0.3;
    let clock = 0;
    player.unlock();
    const id = window.setInterval(() => {
      left -= 80;
      clock += 0.08;
      if (left <= 0) {
        const roll = Math.random();
        if (roll < 0.3) {
          mode = "rest";
          left = 800 + Math.random() * 3200;
          player.strokeAt(side, 0, 0);
        } else if (roll < 0.48) {
          mode = "tap";
          const tool = taps[(Math.random() * taps.length) | 0];
          left = 900 + Math.random() * 1800;
          side = Math.random() < 0.5 ? -0.72 : 0.72;
          player.setTrigger(tool);
          setTriggerId(tool);
        } else {
          mode = "move";
          const tool = textures[(Math.random() * textures.length) | 0];
          left = 2400 + Math.random() * 5600;
          side = Math.random() < 0.5 ? -0.78 : 0.78;
          drift = (Math.random() - 0.5) * 0.4;
          energy = 0.16 + Math.random() * 0.55;
          player.setTrigger(tool);
          setTriggerId(tool);
          if (Math.random() < 0.5) {
            const bed = beds[(Math.random() * beds.length) | 0];
            const level = 0.12 + Math.random() * 0.28;
            setWashId(bed);
            setWashVol(level);
          } else setWashId(null);
        }
      }
      if (mode === "move") {
        side += drift * 0.05 + (Math.random() - 0.5) * 0.012;
        if (side > 0.92 || side < -0.92) drift *= -1;
        const speed =
          Math.random() < 0.07 ? 0 : energy * (0.4 + 0.6 * Math.abs(Math.sin(clock * 1.3)));
        player.strokeAt(side, Math.sin(clock * 0.7) * 0.05, speed);
      } else if (mode === "tap" && Math.random() < 0.34) {
        player.tapAt(
          side + (Math.random() - 0.5) * 0.18,
          (Math.random() - 0.5) * 0.08,
          0.4 + Math.random() * 0.55,
        );
      }
    }, 80);
    return () => window.clearInterval(id);
  }, [auto]);

  useEffect(() => {
    if (!sessionId) return;
    const session: SessionDef | undefined = SESSIONS.find((item) => item.id === sessionId);
    if (!session) return;
    const steps =
      session.steps.length > 0
        ? session.steps
        : [...TRIGGERS]
            .sort(() => Math.random() - 0.5)
            .slice(0, 8)
            .map((item) => item.id);
    let index = 0;
    let elapsed = 0;
    let cursor = Math.random() * 6;
    let nextHit = 0;
    player.unlock();
    player.setTrigger(steps[0]);
    setTriggerId(steps[0]);
    for (const bed of ["rain", "fire", "fan", "ocean", "night"] as const) {
      const level = session[bed];
      if (!level) continue;
      player.setAmbience(bed, level);
      setAmb((prev) => ({ ...prev, [bed]: level }));
    }
    const id = window.setInterval(() => {
      elapsed += 90;
      if (elapsed > 5200) {
        elapsed = 0;
        nextHit = 0;
        index = (index + 1) % steps.length;
        player.setTrigger(steps[index]);
        setTriggerId(steps[index]);
      }
      cursor += 0.16;
      const u = Math.sin(cursor) * 0.9;
      const v = Math.cos(cursor * 0.55) * 0.22;
      const def = TRIGGER_BY_ID[steps[index]];
      if (!def || def.kind === "tap") {
        if (elapsed >= nextHit) {
          player.tapAt(u + (Math.random() - 0.5) * 0.08, v, 0.75 + Math.random() * 0.25);
          nextHit = elapsed + 240 + Math.random() * 320;
        }
      } else {
        player.strokeAt(u, v, 0.32 + Math.abs(Math.sin(cursor * 2.4)) * 0.5);
        if (def.kind === "mixed" && elapsed >= nextHit) {
          player.tapAt(u, v, 0.5);
          nextHit = elapsed + 700 + Math.random() * 600;
        }
      }
    }, 90);
    return () => window.clearInterval(id);
  }, [sessionId]);

  useEffect(() => {
    if (ritual === null) return;
    const current = EAR_STEPS[ritual];
    if (!current) return;
    player.setTrigger(current.tool);
    setTriggerId(current.tool);
    let t = 0;
    const id = window.setInterval(() => {
      t += 0.08;
      const side = earSide;
      let u = side * 0.78;
      let v = 0;
      let speed = 0.3;
      if (current.motion === "around") {
        u = side * 0.7 + Math.sin(t) * 0.16;
        v = Math.cos(t * 0.8) * 0.2;
        speed = 0.26;
      } else if (current.motion === "canal") {
        u = side * (2 / 3) + Math.sin(t * 1.3) * 0.035;
        v = Math.sin(t * 0.7) * 0.04;
        speed = 0.16 + (Math.sin(t * 3) > 0.55 ? 0.22 : 0);
      } else {
        u = side * 0.84 + Math.sin(t * 0.45) * 0.05;
        v = -0.04;
        speed = 0.2 + Math.max(0, Math.sin(t * 0.85)) * 0.5;
      }
      player.strokeAt(u, v, speed);
      if (current.tool === "oil" && Math.sin(t) > 0.97) player.tapAt(u, v, 0.35);
    }, 80);
    return () => window.clearInterval(id);
  }, [ritual, earSide]);

  useEffect(() => {
    if (!endsAt) return;
    setNow(Date.now());
    const id = window.setInterval(() => {
      const tick = Date.now();
      setNow(tick);
      if (tick >= endsAt && !winding) {
        setWinding(true);
        setEndsAt(null);
        setTimerMin(null);
        player.fadeOut(12);
        window.setTimeout(() => {
          setSessionId(null);
          setRitual(null);
          setWinding(false);
          player.setMix({ volume, width, room, soft });
          const empty = blankAmb();
          for (const item of AMBIENCE) player.setAmbience(item.id, 0);
          setAmb(empty);
        }, 12500);
      }
    }, 500);
    return () => window.clearInterval(id);
  }, [endsAt, soft, room, volume, width, winding]);

  useEffect(() => {
    if (!recording) return;
    const started = Date.now();
    const id = window.setInterval(() => {
      const sec = Math.min(90, Math.floor((Date.now() - started) / 1000));
      setRecSec(sec);
      if (sec >= 90) {
        window.clearInterval(id);
        void finishRec();
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [recording]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input,textarea,select,button,dialog,a")) return;
      if (event.repeat) return;
      if (event.code === "Space" || event.code === "Enter") {
        event.preventDefault();
        setSessionId(null);
        setRitual(null);
        const side = Math.random() < 0.5 ? -0.78 : 0.78;
        player.tapAt(side, 0.02, 1);
        return;
      }
      if (player.current().id !== "keys") return;
      const order = "qwertyuiopasdfghjklzxcvbnm";
      const index = order.indexOf(event.key.toLowerCase());
      if (index < 0) return;
      const u = ((index % 10) / 9) * 1.7 - 0.85;
      player.tapAt(u, 0.08, 0.9);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function finishRec() {
    if (!player.recording) {
      setRecording(false);
      return;
    }
    const file = await player.stopRec();
    setRecording(false);
    setRecSec(0);
    if (!file.blob.size) return;
    setClip((prev) => {
      if (prev) URL.revokeObjectURL(prev.url);
      return { url: URL.createObjectURL(file.blob), name: file.name };
    });
  }

  const choose = (id: string) => {
    setSessionId(null);
    setRitual(null);
    setAuto(false);
    setTriggerId(id);
    player.setTrigger(id);
  };

  const leftLabel = endsAt && now > 0 ? formatLeft(endsAt, now) : "จับเวลา";

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <main className="mx-auto flex w-full min-w-0 max-w-3xl lg:max-w-[1498px] lg:px-8 lg:pt-4 lg:gap-3 flex-col gap-5 px-4 pt-5 pb-10">
        <header className="lg:[&_.h-11]:h-9 lg:[&_.w-11]:w-9 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-surface">
              <Headphones className="text-copper" size={20} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h1 className="font-display text-2xl leading-none">Auris</h1>
              <p className="truncate text-sm text-muted">สตูดิโอ ASMR</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              className="flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm"
              aria-label="ชุดเสียงของฉัน"
              onClick={() => {
                setNotice("");
                library.current?.showModal();
              }}
            >
              <Bookmark size={16} />
              <span className="hidden sm:inline">ชุดเสียงของฉัน</span>
            </button>
            <button
              type="button"
              aria-pressed={recording}
              className={
                recording
                  ? "flex h-11 items-center rounded-full bg-copper px-3 text-sm font-medium text-bg"
                  : "flex h-11 items-center rounded-full border border-line bg-surface px-3 text-sm"
              }
              onClick={() => {
                if (recording) void finishRec();
                else {
                  player.startRec();
                  setRecording(true);
                  setRecSec(0);
                }
              }}
            >
              {recording ? `หยุด ${formatSec(recSec)}` : "อัด"}
            </button>
            <div className="relative">
              <button
                type="button"
                className="flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm"
                aria-expanded={timerOpen}
                onClick={() => setTimerOpen((open) => !open)}
              >
                <Timer size={16} aria-hidden="true" />
                <span>{leftLabel}</span>
              </button>
              {timerOpen ? (
                <div className="absolute right-0 z-30 mt-2 w-36 rounded-xl border border-line bg-surface p-1">
                  {TIMERS.map((minutes) => (
                    <button
                      key={minutes}
                      type="button"
                      className="h-11 w-full rounded-lg text-sm hover:bg-surface-2"
                      onClick={() => {
                        setTimerMin(minutes);
                        setEndsAt(Date.now() + minutes * 60_000);
                        setWinding(false);
                        setTimerOpen(false);
                      }}
                    >
                      {minutes} นาที
                    </button>
                  ))}
                  <button
                    type="button"
                    className="h-11 w-full rounded-lg text-sm text-muted"
                    onClick={() => {
                      setTimerMin(null);
                      setEndsAt(null);
                      setTimerOpen(false);
                    }}
                  >
                    ปิดนาฬิกา
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        <dialog ref={library} aria-label="ชุดเสียงของฉัน" className="auris-dialog">
          <div className="flex items-center justify-between">
            <h2 className="text-xl">ชุดเสียงของฉัน</h2>
            <button aria-label="ปิด" onClick={() => library.current?.close()}>
              <X size={20} />
            </button>
          </div>
          <p className="my-3 text-sm text-muted">
            เก็บเครื่องมือ ไมค์ มิติเสียง และระดับเสียงทุกชั้นในเบราว์เซอร์นี้
          </p>
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              if (!name.trim()) return;
              if (presets.some((p) => p.name === name.trim())) {
                setNotice("ชื่อนี้มีแล้ว ลองตั้งชื่อใหม่");
                return;
              }
              const next = [
                {
                  name: name.trim(),
                  trigger: triggerId,
                  volume,
                  width,
                  room,
                  soft,
                  space,
                  mic,
                  amb,
                  depth,
                  fore,
                  washId,
                  washVol,
                },
                ...presets,
              ];
              if (saveList("-mixes", next)) {
                setPresets(next);
                setName("");
                setNotice("บันทึกชุดเสียงแล้ว");
              }
            }}
          >
            <input
              className="min-w-0 grow rounded-md border border-line bg-bg px-3"
              aria-label="ชื่อชุดเสียง"
              placeholder="ชื่อชุดเสียง"
              maxLength={48}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <button
              disabled={!name.trim()}
              className="rounded-md bg-copper px-4 text-bg disabled:opacity-50"
            >
              บันทึก
            </button>
          </form>
          <p role="status" className="my-2 text-sm text-copper">
            {notice}
          </p>
          {presets.map((p) => (
            <div key={p.name} className="flex items-center gap-2 border-t border-line">
              <button
                className="min-w-0 grow py-3 text-left"
                onClick={() => {
                  setAuto(false);
                  setSessionId(null);
                  setRitual(null);
                  setOnlyStars(false);
                  restore(p);
                  setWashId(p.washId);
                  setWashVol(p.washVol);
                  applyScene(p.amb);
                  library.current?.close();
                }}
              >
                <span className="block truncate">{p.name}</span>
                <span className="text-sm text-muted">
                  {TRIGGER_BY_ID[p.trigger].name} · {micLabels[p.mic]} · {p.space.toUpperCase()}
                </span>
              </button>
              <button
                aria-label={"ลบ " + p.name}
                onClick={() => {
                  const next = presets.filter((item) => item !== p);
                  if (saveList("-mixes", next)) setPresets(next);
                }}
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </dialog>
        {clip ? (
          <section className="rounded-xl border border-line bg-surface p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-medium">คลิปที่อัด</h2>
              <a href={clip.url} download={clip.name} className="text-sm text-copper">
                ดาวน์โหลด
              </a>
            </div>
            <audio className="mt-3 w-full" controls src={clip.url} />
          </section>
        ) : null}

        <div className="studio-layout">
          <div className="studio-column studio-performance">
            <section
              ref={stage}
              data-expanded={expanded}
              className="studio-stage relative overflow-hidden rounded-xl border border-line bg-surface"
            >
              <button
                className="stage-action left-3"
                aria-label={starred ? "นำออกจากรายการโปรด" : "เพิ่มในรายการโปรด"}
                aria-pressed={starred}
                onClick={toggleStar}
              >
                <Star size={18} fill={starred ? "currentColor" : "none"} />
              </button>
              <button
                className="stage-action right-3"
                aria-label={expanded ? "ออกจากเต็มจอ" : "เต็มจอ"}
                onClick={toggleStage}
              >
                {expanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
              <StageView
                mic={mic}
                tool={trigger}
                label={step?.hint ?? trigger.hint}
                onGesture={(kind) => {
                  if (kind === "down") {
                    setSessionId(null);
                    setRitual(null);
                    setAuto(false);
                  }
                }}
              />
              <div className="px-4 pb-4">
                {expanded ? (
                  <div className="flex justify-center gap-2">
                    <select
                      aria-label="ไมค์บนเวที"
                      className="min-w-0 max-w-[47%] rounded-md bg-bg px-2 py-2"
                      value={mic}
                      onChange={(event) => setMic(event.target.value as MicId)}
                    >
                      {MICS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {micLabels[item.id]}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="เครื่องมือบนเวที"
                      value={triggerId}
                      className="min-w-0 max-w-[47%] rounded-md bg-bg px-2 py-2"
                      onChange={(event) => choose(event.target.value)}
                    >
                      {TRIGGERS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <p className="text-center font-medium">{trigger.name}</p>
                )}
                <p className="mt-1 min-h-10 text-center text-sm text-muted">
                  {step?.hint ?? trigger.hint}
                </p>
              </div>
            </section>

            <section className="studio-live rounded-xl border border-line bg-surface p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-medium">เล่นสด</h2>
                  <p className="mt-1 text-sm text-muted">สลับเอง มีช่วงเงียบ จังหวะไม่ซ้ำ</p>
                </div>
                <button
                  type="button"
                  aria-pressed={auto}
                  className={
                    auto
                      ? "h-11 shrink-0 rounded-full bg-copper px-4 text-sm font-medium text-bg"
                      : "h-11 shrink-0 rounded-full border border-line px-4 text-sm"
                  }
                  onClick={() => {
                    player.unlock();
                    setSessionId(null);
                    setRitual(null);
                    setAuto((on) => !on);
                  }}
                >
                  {auto ? "หยุด" : "เปิดออโต้"}
                </button>
              </div>
            </section>

            <section className="studio-space">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-medium">มิติเสียง</h2>
                <p className="text-sm text-muted">{spaceInfo.hint}</p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {SPACES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={space === item.id}
                    className={
                      space === item.id
                        ? "h-11 rounded-full bg-copper text-sm font-medium text-bg"
                        : "h-11 rounded-full border border-line bg-surface text-sm"
                    }
                    onClick={() => setSpace(item.id)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </section>

            <section className="studio-mic">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-medium">ไมค์</h2>
                <p className="min-w-0 text-right text-sm text-muted">{micInfo.hint}</p>
              </div>
              <div className="chip-row w-full min-w-0">
                {MICS.map((item) => {
                  const on = mic === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={on}
                      className={
                        on
                          ? "h-11 shrink-0 rounded-full bg-copper px-4 text-sm font-medium text-bg"
                          : "h-11 shrink-0 rounded-full border border-line bg-surface px-4 text-sm"
                      }
                      title={micLabels[item.id] + " · " + item.hint}
                      onClick={() => setMic(item.id)}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4">
                <Slider
                  label="ความลึก 2D ถึง 3D"
                  value={depth}
                  min={0}
                  max={100}
                  onChange={(value) => setDepth(value / 100)}
                />
              </div>
            </section>

            <section className="studio-sessions min-w-0">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-medium">เล่นเอง</h2>
                <p className="text-sm text-muted">{sessionId ? "กำลังเดินเองรอบหู" : "มือว่างได้"}</p>
              </div>
              <div className="chip-row w-full min-w-0">
                {SESSIONS.map((session) => {
                  const on = sessionId === session.id;
                  return (
                    <button
                      key={session.id}
                      type="button"
                      aria-pressed={on}
                      className={
                        on
                          ? "h-11 shrink-0 rounded-full bg-copper px-4 text-sm font-medium text-bg"
                          : "h-11 shrink-0 rounded-full border border-line bg-surface px-4 text-sm"
                      }
                      onClick={() => {
                        player.unlock();
                        setRitual(null);
                        setAuto(false);
                        setSessionId(on ? null : session.id);
                      }}
                    >
                      {on ? <Pause size={14} className="mr-1 inline" aria-hidden="true" /> : null}
                      {session.name}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="studio-column studio-library">
            <section className="studio-tools min-w-0">
              <div className="mb-3 flex items-baseline justify-between">
                <h2 className="text-lg font-medium">เครื่องมือ</h2>
                <button
                  className="star-filter"
                  aria-pressed={onlyStars}
                  onClick={() => setOnlyStars(!onlyStars)}
                >
                  <Star size={14} fill={onlyStars ? "currentColor" : "none"} />
                  {onlyStars ? "ดูทั้งหมด" : "โปรด"} · {favorites.length}
                </button>
              </div>
              {onlyStars && !favorites.length && (
                <p className="text-sm text-muted">แตะดาวบนเวทีเพื่อเก็บเครื่องมือที่ชอบ</p>
              )}
              <div className="chip-row w-full min-w-0 pb-1" role="listbox" aria-label="เลือกเครื่องมือ">
                {visibleTools.map((item) => {
                  const on = item.id === triggerId;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      title={item.name}
                      data-starred={favorites.includes(item.id)}
                      aria-label={item.name}
                      aria-selected={on}
                      className={
                        on
                          ? "flex h-16 w-20 shrink-0 flex-col items-center justify-center gap-1 rounded-xl bg-copper text-bg"
                          : "flex h-16 w-20 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border border-line bg-surface text-fg"
                      }
                      onClick={() => choose(item.id)}
                    >
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                      <span className="text-sm">{item.short}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="studio-steps rounded-xl border border-line bg-surface p-4">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-medium">สเตปแคะหู</h2>
                <p className="text-sm text-muted">
                  {ritual === null ? `${EAR_STEPS.length} แบบ` : "กำลังทำ"}
                </p>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {EAR_STEPS.map((item, index) => {
                  const on = ritual === index;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={on}
                      className={
                        on
                          ? "h-11 rounded-lg bg-copper text-sm font-medium text-bg"
                          : "h-11 rounded-lg border border-line bg-bg text-sm"
                      }
                      onClick={() => {
                        player.unlock();
                        setSessionId(null);
                        setAuto(false);
                        if (on) setRitual(null);
                        else {
                          setRitual(index);
                          setTriggerId(item.tool);
                          player.setTrigger(item.tool);
                        }
                      }}
                    >
                      {index + 1}. {item.name}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  aria-pressed={earSide < 0}
                  className={
                    earSide < 0
                      ? "h-11 rounded-full bg-copper text-sm text-bg"
                      : "h-11 rounded-full border border-line text-sm"
                  }
                  onClick={() => setEarSide(-1)}
                >
                  หูซ้าย
                </button>
                <button
                  type="button"
                  aria-pressed={earSide > 0}
                  className={
                    earSide > 0
                      ? "h-11 rounded-full bg-copper text-sm text-bg"
                      : "h-11 rounded-full border border-line text-sm"
                  }
                  onClick={() => setEarSide(1)}
                >
                  หูขวา
                </button>
              </div>
            </section>

            <section className="studio-picks min-w-0">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-medium">ลากแคะเอง</h2>
                <p className="text-sm text-muted">เลือกแบบ แล้วลากบนเวที</p>
              </div>
              <div className="chip-row w-full min-w-0">
                {EAR_PICKS.map((id) => {
                  const item = TRIGGER_BY_ID[id];
                  if (!item) return null;
                  const on = triggerId === id && ritual === null;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      className={
                        on
                          ? "h-11 shrink-0 rounded-full bg-copper px-4 text-sm font-medium text-bg"
                          : "h-11 shrink-0 rounded-full border border-line bg-surface px-4 text-sm"
                      }
                      onClick={() => choose(id)}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="studio-column studio-mixer">
            <section className="studio-mix rounded-xl border border-line bg-surface p-4">
              <h2 className="text-lg font-medium">มิกซ์</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Slider
                  label="ความดัง"
                  value={volume}
                  min={8}
                  max={100}
                  onChange={(value) => setVolume(value / 100)}
                />
                <Slider
                  label="กว้างหูซ้ายขวา"
                  value={width}
                  min={0}
                  max={100}
                  onChange={(value) => setWidth(value / 100)}
                />
                <Slider
                  label="ห้อง"
                  value={room}
                  min={0}
                  max={100}
                  onChange={(value) => setRoom(value / 100)}
                />
                <Slider
                  label="นุ่ม"
                  value={soft}
                  min={0}
                  max={100}
                  onChange={(value) => setSoft(value / 100)}
                />
              </div>
            </section>

            <section className="studio-layers rounded-xl border border-line bg-surface p-4">
              <h2 className="text-lg font-medium">สองชั้น</h2>
              <p className="mt-1 text-sm text-muted">ชั้นมืออยู่ใกล้หู ชั้นรองปูด้านหลัง ธรรมชาติอยู่กลางแบบ 2D</p>
              <div className="mt-3 grid gap-3">
                <Slider
                  label="ชั้นมือ"
                  value={fore}
                  min={0}
                  max={100}
                  onChange={(value) => setFore(value / 100)}
                />
                <Slider
                  label="ชั้นรอง"
                  value={washVol}
                  min={0}
                  max={100}
                  onChange={(value) => {
                    const level = value / 100;
                    setWashVol(level);
                    if (level < 0.02) setWashId(null);
                    else if (!washId) setWashId("cotton");
                  }}
                />
              </div>
              <div className="chip-row mt-3 w-full min-w-0">
                <button
                  type="button"
                  aria-pressed={washId === null}
                  className={
                    washId === null
                      ? "h-11 shrink-0 rounded-full bg-copper px-4 text-sm font-medium text-bg"
                      : "h-11 shrink-0 rounded-full border border-line bg-bg px-4 text-sm"
                  }
                  onClick={() => setWashId(null)}
                >
                  ไม่มี
                </button>
                {["cotton", "brush", "whisper", "crinkle", "leather"].map((id) => {
                  const item = TRIGGER_BY_ID[id];
                  const on = washId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      className={
                        on
                          ? "h-11 shrink-0 rounded-full bg-copper px-4 text-sm font-medium text-bg"
                          : "h-11 shrink-0 rounded-full border border-line bg-bg px-4 text-sm"
                      }
                      onClick={() => {
                        setWashId(id);
                        if (washVol < 0.08) setWashVol(0.28);
                      }}
                    >
                      {item?.short ?? id}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="studio-nature rounded-xl border border-line bg-surface p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-medium">ธรรมชาติ</h2>
                <button
                  className="rounded-full border border-line px-3 py-2 text-sm text-muted disabled:opacity-50"
                  disabled={!Object.values(amb).some(Boolean)}
                  onClick={() => applyScene({})}
                >
                  ปิดเสียงธรรมชาติ
                </button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2" aria-label="บรรยากาศสำเร็จรูป">
                {SCENES.map((scene) => {
                  const on = AMBIENCE.every(
                    (item) => (amb[item.id] ?? 0) === (scene.levels[item.id] ?? 0),
                  );
                  return (
                    <button
                      key={scene.name}
                      aria-pressed={on}
                      className="min-h-10 rounded-md border border-line bg-bg px-1 text-sm aria-pressed:border-copper aria-pressed:bg-copper aria-pressed:text-bg"
                      onClick={() => applyScene(scene.levels)}
                    >
                      {scene.name}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 text-sm text-muted" role="status">
                {pending.length
                  ? "กำลังโหลด " + pending.map((i) => i.name).join(" · ")
                  : "เลือกบรรยากาศแล้วปรับเสียงแต่ละชั้นได้"}
                {failed.map((item) => (
                  <button
                    key={item.id}
                    className="block py-2 text-copper"
                    onClick={() => player.setAmbience(item.id, amb[item.id] ?? 0)}
                  >
                    โหลด{item.name}ไม่ได้ · ลองใหม่
                  </button>
                ))}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {AMBIENCE.map((item) => (
                  <Slider
                    key={item.id}
                    label={item.name}
                    value={amb[item.id] ?? 0}
                    min={0}
                    max={100}
                    onChange={(value) => {
                      const level = value / 100;
                      setAmb((prev) => ({ ...prev, [item.id]: level }));
                      player.setAmbience(item.id, level);
                    }}
                  />
                ))}
              </div>
            </section>
          </div>
        </div>

        <p className="text-sm text-muted">
          ใส่หูฟัง โหมด 3D ตามนิ้ว 8D หมุนรอบหัว 12D เพิ่มสูงต่ำและใกล้ไกล วงทองแดงบนเวทีคือตำแหน่งเสียงตอนหมุน อัดได้
          90 วินาทีแล้วดาวน์โหลดฟังซ้ำ
          {timerMin ? ` นาฬิกา ${timerMin} นาที จะค่อยๆ หายไปตอนท้าย` : ""}
          {winding ? " กำลังค่อยๆ เบาลง" : ""}
        </p>
      </main>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  const shown = Math.round(value <= 1 ? value * 100 : value);
  const current = value <= 1 && max > 1 ? Math.round(value * 100) : value;
  return (
    <label className="flex flex-col">
      <span className="flex items-center justify-between text-sm text-muted">
        <span>{label}</span>
        <span className="text-fg">{shown}</span>
      </span>
      <input
        className="slider"
        type="range"
        min={min}
        max={max}
        value={current}
        aria-label={label}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

function formatLeft(endsAt: number, now: number) {
  const sec = Math.max(0, Math.ceil((endsAt - now) / 1000));
  return formatSec(sec);
}

function formatSec(sec: number) {
  const minutes = Math.floor(sec / 60);
  const seconds = sec % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
