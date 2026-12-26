import type { MixItem, SoundId, SpatialMode } from "@/lib/asmr/types";

export type RoutineId = "spa" | "whisper" | "sleep" | "desk";

export type LiveAct = {
  label: string;
  seconds: number;
  spatial: SpatialMode;
  layers: MixItem[];
  drive?: { id: SoundId; side: number };
};

export const ROUTINES: { id: RoutineId; name: string; note: string }[] = [
  { id: "spa", name: "สปาหู", note: "แคะ สำลี แปรง สลับข้าง" },
  { id: "whisper", name: "กระซิบ", note: "ใกล้หู หายใจเป็นจังหวะ" },
  { id: "sleep", name: "กล่อมหลับ", note: "ฝน หัวใจ คลื่น" },
  { id: "desk", name: "โต๊ะทำงาน", note: "พิมพ์ เขียน พลิกหน้า" },
];

function rand(a: number, b: number) {
  return a + Math.random() * (b - a);
}

function layer(id: SoundId, volume: number, pan: number): MixItem {
  return { id, volume, pan };
}

/** 0 between strokes, a soft arc while the hand is moving. */
export function strokeEnergy(elapsed: number) {
  const cycle = 0.7;
  const pos = elapsed % cycle;
  if (pos > 0.48) return 0;
  const env = Math.sin((pos / 0.48) * Math.PI) ** 0.8;
  return env * (0.78 + Math.random() * 0.35);
}

export function makeRoutine(id: RoutineId): LiveAct[] {
  if (id === "whisper") return whisper();
  if (id === "sleep") return sleep();
  if (id === "desk") return desk();
  return spa();
}

function spa(): LiveAct[] {
  const left = Math.random() < 0.5;
  const a = left ? -0.84 : 0.84;
  const b = -a;
  const sideName = (side: number) => (side < 0 ? "ซ้าย" : "ขวา");
  return [
    {
      label: "เป่าลมอุ่นเข้าใกล้",
      seconds: rand(2.4, 3.6),
      spatial: "close",
      layers: [layer("air", 0.46, a * 0.6)],
    },
    {
      label: `แคะหูข้าง${sideName(a)}`,
      seconds: rand(8, 12),
      spatial: "close",
      layers: [layer("ear-clean", 0.78, a), layer("air", 0.16, a * 0.4)],
      drive: { id: "ear-clean", side: a },
    },
    {
      label: `ปัดสำลีข้าง${sideName(a)}`,
      seconds: rand(3.6, 5.4),
      spatial: "close",
      layers: [layer("cotton", 0.62, a * 0.9)],
      drive: { id: "cotton", side: a * 0.9 },
    },
    {
      label: "พักหายใจ แล้วสลับข้าง",
      seconds: rand(1.8, 2.8),
      spatial: "close",
      layers: [layer("air", 0.4, 0)],
    },
    {
      label: `แคะหูข้าง${sideName(b)}`,
      seconds: rand(8, 13),
      spatial: "close",
      layers: [layer("ear-clean", 0.78, b), layer("air", 0.14, b * 0.35)],
      drive: { id: "ear-clean", side: b },
    },
    {
      label: `ไล้ขนแปรงข้าง${sideName(b)}`,
      seconds: rand(4.2, 6.4),
      spatial: "close",
      layers: [layer("brush", 0.66, b)],
      drive: { id: "brush", side: b },
    },
    {
      label: "นวดรอบใบหู",
      seconds: rand(4, 6),
      spatial: "close",
      layers: [layer("massage", 0.58, b * 0.4)],
      drive: { id: "massage", side: b * 0.45 },
    },
    {
      label: `กระซิบข้าง${sideName(b)}`,
      seconds: rand(5, 8),
      spatial: "close",
      layers: [layer("whisper", 0.58, b * 0.75), layer("air", 0.18, b * 0.3)],
    },
    {
      label: "เช็ดเบาๆ ก่อนพัก",
      seconds: rand(3, 4.5),
      spatial: "close",
      layers: [layer("cotton", 0.5, a * 0.5)],
      drive: { id: "cotton", side: a * 0.5 },
    },
  ];
}

function whisper(): LiveAct[] {
  const a = Math.random() < 0.5 ? -0.7 : 0.7;
  return [
    {
      label: "หายใจเข้าใกล้ไมค์",
      seconds: rand(2.6, 3.8),
      spatial: "close",
      layers: [layer("air", 0.5, a * 0.4)],
    },
    {
      label: a < 0 ? "กระซิบข้างซ้าย" : "กระซิบข้างขวา",
      seconds: rand(6, 9),
      spatial: "close",
      layers: [layer("whisper", 0.7, a), layer("air", 0.16, a * 0.3)],
    },
    {
      label: "เงียบสักครู่",
      seconds: rand(1.4, 2.2),
      spatial: "close",
      layers: [layer("cotton", 0.28, a)],
      drive: { id: "cotton", side: a },
    },
    {
      label: a < 0 ? "ย้ายไปกระซิบข้างขวา" : "ย้ายไปกระซิบข้างซ้าย",
      seconds: rand(6, 9),
      spatial: "close",
      layers: [layer("whisper", 0.68, -a), layer("air", 0.2, -a * 0.35)],
    },
    {
      label: "เป่าลมเบาๆ",
      seconds: rand(2.4, 3.6),
      spatial: "close",
      layers: [layer("air", 0.48, -a * 0.8)],
    },
  ];
}

function sleep(): LiveAct[] {
  return [
    {
      label: "ฝนเริ่มพรำ",
      seconds: rand(14, 18),
      spatial: "3d",
      layers: [layer("rain", 0.58, 0), layer("heartbeat", 0.22, 0)],
    },
    {
      label: "คลื่นไกลๆ",
      seconds: rand(12, 16),
      spatial: "3d",
      layers: [layer("rain", 0.4, 0), layer("ocean", 0.36, 0.15), layer("heartbeat", 0.18, 0)],
    },
    {
      label: "ชามร้องเบา",
      seconds: rand(12, 16),
      spatial: "3d",
      layers: [layer("rain", 0.46, 0), layer("bowl", 0.32, -0.2)],
    },
    {
      label: "ฟ้าร้องไกลมาก",
      seconds: rand(10, 14),
      spatial: "3d",
      layers: [layer("rain", 0.5, 0), layer("thunder", 0.22, 0), layer("wind", 0.18, -0.2)],
    },
  ];
}

function desk(): LiveAct[] {
  return [
    {
      label: "พิมพ์เป็นชุด",
      seconds: rand(5, 8),
      spatial: "close",
      layers: [layer("keyboard", 0.64, 0.12), layer("cafe", 0.22, 0)],
    },
    {
      label: "หยุดคิด",
      seconds: rand(1.6, 2.6),
      spatial: "close",
      layers: [layer("cafe", 0.32, 0), layer("clock", 0.16, -0.3)],
    },
    {
      label: "ขีดปากกาบนกระดาษ",
      seconds: rand(6, 9),
      spatial: "close",
      layers: [layer("pen", 0.6, -0.48), layer("cafe", 0.16, 0)],
    },
    {
      label: "พลิกหน้ากระดาษ",
      seconds: rand(2.2, 3.4),
      spatial: "close",
      layers: [layer("page", 0.55, 0.4), layer("cafe", 0.18, 0)],
    },
    {
      label: "พิมพ์ต่อ",
      seconds: rand(5, 8),
      spatial: "close",
      layers: [layer("keyboard", 0.6, -0.08), layer("pen", 0.2, 0.35), layer("cafe", 0.16, 0)],
    },
  ];
}

const CONTACT = new Set<SoundId>(["ear-clean", "cotton", "brush", "massage", "scratch", "pen", "tapping", "air"]);

export function fingerTool(act: LiveAct | undefined): SoundId {
  if (act?.drive) return act.drive.id;
  const found = act?.layers.find((item) => CONTACT.has(item.id));
  return found?.id ?? "ear-clean";
}
