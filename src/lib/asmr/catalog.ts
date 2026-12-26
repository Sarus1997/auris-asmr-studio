import type { LucideIcon } from "lucide-react";
import {
  AudioLines,
  Bell,
  Bird,
  BookOpen,
  Brush,
  Cat,
  CircleDashed,
  CircleDot,
  Clock,
  CloudLightning,
  CloudRain,
  Coffee,
  Disc,
  Droplet,
  Droplets,
  Ear,
  Fan,
  Feather,
  Fingerprint,
  Flame,
  Hand,
  Heart,
  Keyboard,
  Leaf,
  MessageCircle,
  Music,
  Package,
  PenLine,
  Pointer,
  Sparkles,
  SprayCan,
  Waves,
  Wind,
} from "lucide-react";
import type { CategoryId, FilterId, Preset, SoundId } from "@/lib/asmr/types";

export type SoundDef = {
  id: SoundId;
  name: string;
  hint: string;
  category: CategoryId;
  icon: LucideIcon;
  level: number;
  pan: number;
  gentle: boolean;
};

export const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "ทั้งหมด" },
  { id: "fav", label: "โปรด" },
  { id: "ear", label: "ใกล้หู" },
  { id: "breath", label: "ลมหายใจ" },
  { id: "nature", label: "ธรรมชาติ" },
  { id: "focus", label: "โฟกัส" },
  { id: "tone", label: "โทน" },
];

export const SOUNDS: SoundDef[] = [
  { id: "ear-clean", name: "แคะหู", hint: "ขูดเบา สลับข้างหู", category: "ear", icon: Ear, level: 0.72, pan: 0, gentle: true },
  { id: "cotton", name: "สำลี", hint: "ปัดนุ่มช้าๆ", category: "ear", icon: Feather, level: 0.55, pan: 0.6, gentle: true },
  { id: "brush", name: "แปรง", hint: "ขนแปรงไล้สลับข้าง", category: "ear", icon: Brush, level: 0.58, pan: -0.65, gentle: true },
  { id: "massage", name: "นวดหู", hint: "นิ้วสั่นใกล้ไมค์", category: "ear", icon: Hand, level: 0.5, pan: 0.15, gentle: true },
  { id: "mouth", name: "เสียงปาก", hint: "ป๊อปและคลิกเบา", category: "ear", icon: Sparkles, level: 0.42, pan: -0.3, gentle: true },
  { id: "tapping", name: "เคาะ", hint: "เคาะไม่เป็นจังหวะ", category: "ear", icon: Pointer, level: 0.48, pan: 0.72, gentle: true },
  { id: "scratch", name: "ขูดผิว", hint: "เล็บบนพื้นผิว", category: "ear", icon: Fingerprint, level: 0.5, pan: -0.78, gentle: true },
  { id: "crinkle", name: "กรอบแกรบ", hint: "ถุงหรือกระดาษบาง", category: "ear", icon: Package, level: 0.46, pan: 0.4, gentle: true },
  { id: "air", name: "เป่าลม", hint: "ลมอุ่นเป็นช่วง", category: "breath", icon: Wind, level: 0.48, pan: -0.35, gentle: true },
  { id: "whisper", name: "กระซิบ", hint: "กระซิบไม่มีคำ", category: "breath", icon: MessageCircle, level: 0.62, pan: 0.5, gentle: true },
  { id: "fan", name: "พัดลม", hint: "ลมห่าง สม่ำเสมอ", category: "breath", icon: Fan, level: 0.4, pan: 0, gentle: true },
  { id: "binaural", name: "คลื่นคู่", hint: "ทีตา 4Hz ซ้ายขวา", category: "breath", icon: AudioLines, level: 0.36, pan: 0, gentle: false },
  { id: "rain", name: "ฝน", hint: "ฝนพรำต่อเนื่อง", category: "nature", icon: CloudRain, level: 0.55, pan: 0, gentle: true },
  { id: "drops", name: "หยดน้ำ", hint: "หยดทีละเม็ด", category: "nature", icon: Droplets, level: 0.48, pan: 0.35, gentle: true },
  { id: "ocean", name: "คลื่น", hint: "ทะเลไกลๆ", category: "nature", icon: Waves, level: 0.46, pan: 0, gentle: true },
  { id: "stream", name: "ลำธาร", hint: "น้ำไหลเอื่อย", category: "nature", icon: Droplet, level: 0.48, pan: -0.25, gentle: true },
  { id: "fire", name: "กองไฟ", hint: "ไม้แตกเบา", category: "nature", icon: Flame, level: 0.52, pan: 0.2, gentle: true },
  { id: "wind", name: "ลม", hint: "ลมโชยเป็นช่วง", category: "nature", icon: Leaf, level: 0.4, pan: -0.15, gentle: true },
  { id: "thunder", name: "ฟ้าร้อง", hint: "ฟ้าร้องไกลมาก", category: "nature", icon: CloudLightning, level: 0.32, pan: 0, gentle: false },
  { id: "birds", name: "นก", hint: "นกร้องห่างๆ", category: "nature", icon: Bird, level: 0.36, pan: 0.55, gentle: true },
  { id: "purr", name: "ครางแมว", hint: "จังหวะครางต่ำ", category: "nature", icon: Cat, level: 0.44, pan: -0.1, gentle: true },
  { id: "keyboard", name: "คีย์บอร์ด", hint: "พิมพ์เป็นชุด", category: "focus", icon: Keyboard, level: 0.48, pan: 0.12, gentle: true },
  { id: "pen", name: "ปากกา", hint: "ขีดบนกระดาษ", category: "focus", icon: PenLine, level: 0.46, pan: -0.5, gentle: true },
  { id: "page", name: "พลิกหน้า", hint: "กระดาษทีละแผ่น", category: "focus", icon: BookOpen, level: 0.44, pan: 0.38, gentle: true },
  { id: "clock", name: "นาฬิกา", hint: "ติ๊กต๊อกเรียบๆ", category: "focus", icon: Clock, level: 0.34, pan: -0.2, gentle: true },
  { id: "cafe", name: "คาเฟ่", hint: "คุยไกลๆ ไม่มีคำ", category: "focus", icon: Coffee, level: 0.4, pan: 0, gentle: true },
  { id: "vinyl", name: "แผ่นเสียง", hint: "เข็มและฝุ่น", category: "focus", icon: Disc, level: 0.38, pan: 0.1, gentle: true },
  { id: "bowl", name: "ชามร้อง", hint: "เสียงกังวานยาว", category: "tone", icon: CircleDot, level: 0.42, pan: -0.15, gentle: true },
  { id: "chimes", name: "กระดิ่งลม", hint: "กระดิ่งสุ่ม", category: "tone", icon: Bell, level: 0.44, pan: -0.4, gentle: true },
  { id: "piano", name: "เปียโน", hint: "โน้ตช้าๆ", category: "tone", icon: Music, level: 0.36, pan: 0.25, gentle: true },
  { id: "heartbeat", name: "หัวใจ", hint: "ตุบเบาสม่ำเสมอ", category: "tone", icon: Heart, level: 0.34, pan: 0, gentle: true },
  { id: "bubbles", name: "ฟอง", hint: "ฟองลอยขึ้น", category: "tone", icon: CircleDashed, level: 0.4, pan: 0.3, gentle: true },
  { id: "spray", name: "สเปรย์", hint: "พ่นสั้นเป็นครั้ง", category: "tone", icon: SprayCan, level: 0.36, pan: -0.45, gentle: false },
];

const byId = new Map(SOUNDS.map((sound) => [sound.id, sound]));

export function getSound(id: SoundId) {
  const sound = byId.get(id);
  if (!sound) throw new Error(`unknown sound ${id}`);
  return sound;
}

export function isSoundId(value: string): value is SoundId {
  return byId.has(value as SoundId);
}

export const PRESETS: Preset[] = [
  {
    id: "spa",
    name: "สปาหู",
    note: "แคะหู สำลี แปรง",
    spatial: "close",
    warmth: 0.58,
    layers: [
      { id: "ear-clean", volume: 0.72, pan: 0 },
      { id: "cotton", volume: 0.46, pan: 0.66 },
      { id: "brush", volume: 0.54, pan: -0.7 },
      { id: "air", volume: 0.32, pan: -0.2 },
    ],
  },
  {
    id: "sleep",
    name: "กล่อมหลับ",
    note: "ฝน หัวใจ ชาม",
    spatial: "3d",
    warmth: 0.38,
    layers: [
      { id: "rain", volume: 0.5, pan: 0 },
      { id: "heartbeat", volume: 0.28, pan: 0 },
      { id: "bowl", volume: 0.34, pan: -0.25 },
      { id: "ocean", volume: 0.22, pan: 0.2 },
    ],
  },
  {
    id: "focus",
    name: "สมาธิ",
    note: "ฝน คาเฟ่ นาฬิกา",
    spatial: "3d",
    warmth: 0.5,
    layers: [
      { id: "rain", volume: 0.4, pan: 0 },
      { id: "cafe", volume: 0.36, pan: 0.25 },
      { id: "clock", volume: 0.22, pan: -0.35 },
      { id: "piano", volume: 0.2, pan: 0.45 },
    ],
  },
  {
    id: "whisper",
    name: "กระซิบ",
    note: "กระซิบใกล้หู",
    spatial: "close",
    warmth: 0.64,
    layers: [
      { id: "whisper", volume: 0.66, pan: 0.55 },
      { id: "air", volume: 0.4, pan: -0.48 },
      { id: "cotton", volume: 0.28, pan: 0.15 },
    ],
  },
  {
    id: "orbit",
    name: "วงโคจร",
    note: "8D รอบศีรษะ",
    spatial: "8d",
    warmth: 0.7,
    orbit: 0.035,
    layers: [
      { id: "chimes", volume: 0.48, pan: 0 },
      { id: "bowl", volume: 0.4, pan: 0.8 },
      { id: "drops", volume: 0.4, pan: -0.7 },
      { id: "cotton", volume: 0.26, pan: 0.35 },
    ],
  },
  {
    id: "night",
    name: "ค่ำคืน",
    note: "ไฟ ลม แผ่นเสียง",
    spatial: "3d",
    warmth: 0.34,
    layers: [
      { id: "fire", volume: 0.55, pan: 0.28 },
      { id: "wind", volume: 0.32, pan: -0.2 },
      { id: "vinyl", volume: 0.34, pan: 0 },
      { id: "clock", volume: 0.16, pan: 0.5 },
    ],
  },
  {
    id: "forest",
    name: "ป่าฝน",
    note: "ฝน ลำธาร นก",
    spatial: "3d",
    warmth: 0.52,
    layers: [
      { id: "rain", volume: 0.56, pan: 0 },
      { id: "stream", volume: 0.4, pan: -0.35 },
      { id: "drops", volume: 0.34, pan: 0.5 },
      { id: "birds", volume: 0.26, pan: 0.75 },
      { id: "thunder", volume: 0.2, pan: 0 },
    ],
  },
  {
    id: "desk",
    name: "โต๊ะทำงาน",
    note: "พิมพ์ ปากกา กระดาษ",
    spatial: "close",
    warmth: 0.66,
    layers: [
      { id: "keyboard", volume: 0.5, pan: 0.16 },
      { id: "pen", volume: 0.42, pan: -0.55 },
      { id: "page", volume: 0.36, pan: 0.42 },
      { id: "cafe", volume: 0.24, pan: 0 },
    ],
  },
];

export const MODE_COPY: Record<"close" | "3d" | "8d", string> = {
  close: "ใกล้หู — ชิดไมค์ สลับซ้ายขวาได้",
  "3d": "3D — วางค้างรอบศีรษะ เลื่อนซ้ายขวาในมิกเซอร์",
  "8d": "8D — เสียงโคจรรอบตัวช้าๆ ใส่หูฟัง",
};
