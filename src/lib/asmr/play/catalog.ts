import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Brush,
  CircleDashed,
  Cloud,
  CupSoda,
  Disc,
  Droplet,
  Droplets,
  Ear,
  Feather,
  Fingerprint,
  Gem,
  Keyboard,
  MessageCircle,
  Mic,
  Package,
  PenLine,
  Sparkles,
  SprayCan,
  SquaresUnite,
  TreePine,
  Waves,
  Hand,
  Link,
  Music2,
  Scissors,
  Utensils,
  Wind,
} from "lucide-react";

export type Kind = "tap" | "texture" | "mixed";

export type TriggerDef = {
  id: string;
  name: string;
  short: string;
  hint: string;
  kind: Kind;
  icon: LucideIcon;
  shot?: string;
  texture?: string;
  gain: number;
  roll?: [number, number];
  dragPops?: boolean;
  tone?: number;
};

export const TRIGGERS: TriggerDef[] = [
  { id: "wood", name: "เคาะไม้", short: "ไม้", hint: "แตะไม้กลวง หรือกดค้างให้เล็บรัว", kind: "tap", icon: TreePine, shot: "wood", gain: 0.9, roll: [70, 150] },
  { id: "glass", name: "เคาะแก้ว", short: "แก้ว", hint: "แตะโหลแก้ว กดค้างให้กังวานรัวเบาๆ", kind: "tap", icon: Gem, shot: "glass", gain: 0.72, roll: [140, 260] },
  { id: "plastic", name: "เคาะพลาสติก", short: "พลาสติก", hint: "แตะกล่องกลวง เสียงคลิกสั้น", kind: "tap", icon: Package, shot: "plastic", gain: 0.85, roll: [55, 120] },
  { id: "mic", name: "เคาะไมค์", short: "ไมค์", hint: "แตะใกล้หู ได้เสียงทุ้มชิดไมค์", kind: "tap", icon: Mic, shot: "mic", gain: 0.7, roll: [120, 240] },
  { id: "metal", name: "เคาะโลหะ", short: "โลหะ", hint: "แตะชามโลหะ มีหางเสียงยาว", kind: "tap", icon: Disc, shot: "metal", gain: 0.62, roll: [160, 280] },
  { id: "ceramic", name: "เคาะถ้วย", short: "ถ้วย", hint: "แตะเซรามิก กังวานกลางๆ", kind: "tap", icon: CupSoda, shot: "ceramic", gain: 0.7, roll: [130, 240] },
  { id: "keys", name: "คีย์บอร์ด", short: "คีย์", hint: "แตะหรือพิมพ์บนแป้นจริง ซ้ายขวาตามปุ่ม", kind: "tap", icon: Keyboard, shot: "keys", gain: 0.8, roll: [70, 160] },
  { id: "water", name: "หยดน้ำ", short: "น้ำ", hint: "แตะให้หยด กดค้างให้หยดช้าๆ", kind: "tap", icon: Droplets, shot: "water", gain: 0.9, roll: [180, 420] },
  { id: "bubble", name: "บับเบิล", short: "บับเบิล", hint: "แตะหรือลากเพื่อจิ้มแตก", kind: "tap", icon: CircleDashed, shot: "bubble", gain: 0.85, roll: [90, 180], dragPops: true },
  { id: "brush", name: "แปรงไมค์", short: "แปรง", hint: "ลากช้าๆ ผ่านหู ความเร็วทำให้เสียงสว่างขึ้น", kind: "texture", icon: Brush, texture: "brush", gain: 0.62 },
  { id: "crinkle", name: "กรอบแกรบ", short: "กรอบ", hint: "ลากบนซอง หรือแตะเพื่อขยำ", kind: "mixed", icon: Sparkles, texture: "crinkle", shot: "page", gain: 0.7 },
  { id: "scratch", name: "ขูดผ้า", short: "ขูด", hint: "ลากสั้นๆ บนผ้าหุ้มไมค์", kind: "texture", icon: Fingerprint, texture: "scratch", gain: 0.7 },
  { id: "sand", name: "ทราย", short: "ทราย", hint: "ลากเพื่อหั่นทราย แตะเพื่อกดให้กรุบ", kind: "mixed", icon: Waves, texture: "sand", shot: "poke", gain: 0.68 },
  { id: "paper", name: "กระดาษ", short: "กระดาษ", hint: "ลากเร็วๆ เพื่อพลิกหน้า", kind: "mixed", icon: BookOpen, texture: "paper", shot: "page", gain: 0.72 },
  { id: "pencil", name: "ดินสอ", short: "ดินสอ", hint: "ลากเพื่อเขียน แตะเพื่อจิ้มจุด", kind: "mixed", icon: PenLine, texture: "pencil", shot: "bead", gain: 0.62 },
  { id: "foam", name: "โฟม", short: "โฟม", hint: "ลากในโฟม หรือแตะให้ฟูบ", kind: "mixed", icon: Cloud, texture: "foam", shot: "poke", gain: 0.6 },
  { id: "slime", name: "สไลม์", short: "สไลม์", hint: "ลากให้ยืด แตะให้แฉะ", kind: "mixed", icon: Droplet, texture: "slime", shot: "poke", gain: 0.7 },
  { id: "beads", name: "ลูกปัด", short: "ลูกปัด", hint: "ลากผ่านลูกปัดให้กระทบกัน", kind: "tap", icon: SquaresUnite, shot: "bead", gain: 0.75, dragPops: true },
  { id: "leather", name: "หนัง", short: "หนัง", hint: "ลูบหนังช้าๆ ใกล้ไมค์", kind: "texture", icon: Feather, texture: "leather", gain: 0.58 },
  { id: "sponge", name: "ฟองน้ำ", short: "ฟองน้ำ", hint: "ลากหรือบีบฟองน้ำเปียก", kind: "mixed", icon: Cloud, texture: "sponge", shot: "water", gain: 0.6 },
  { id: "ear", name: "แคะทั่วไป", short: "แคะ", hint: "ลากช้าๆ ในรูหู เสียงเสียดจังหวะไม่สม่ำเสมอ", kind: "texture", icon: Ear, texture: "ear", gain: 0.55, tone: 2800 },
  { id: "ear-metal", name: "ที่แคะโลหะ", short: "โลหะ", hint: "ปลายโลหะบาง ขูดคม มีเสียงติ๊งเบาๆ", kind: "texture", icon: Gem, texture: "ear-metal", gain: 0.48, tone: 4200 },
  { id: "ear-wood", name: "ที่แคะไม้", short: "ไม้", hint: "ไม้กลม อุ่นและทุ้มกว่าโลหะ", kind: "texture", icon: TreePine, texture: "ear-wood", gain: 0.58, tone: 1400 },
  { id: "ear-bamboo", name: "ไม้ไผ่", short: "ไผ่", hint: "ไผ่กลวง เบาและแห้ง", kind: "texture", icon: TreePine, texture: "ear-bamboo", gain: 0.5, tone: 2200 },
  { id: "ear-spoon", name: "ช้อนแคะ", short: "ช้อนหู", hint: "ช้อนเล็ก ตักช้าๆ ในรูหู", kind: "texture", icon: Utensils, texture: "ear-spoon", gain: 0.56, tone: 1800 },
  { id: "ear-swab", name: "สำลีปั่น", short: "ปั่น", hint: "สำลีปั่นนุ่ม เสียงฝอยในรูหู", kind: "texture", icon: Feather, texture: "ear-swab", gain: 0.5, tone: 3200 },
  { id: "ear-plastic", name: "แคะพลาสติก", short: "พลาส", hint: "พลาสติกเบา คลิกสั้นและใส", kind: "texture", icon: Package, texture: "ear-plastic", gain: 0.46, tone: 3600 },
  { id: "ear-loop", name: "ห่วงแคะ", short: "ห่วง", hint: "ห่วงวนเป็นจังหวะสม่ำเสมอ", kind: "texture", icon: CircleDashed, texture: "ear-loop", gain: 0.52, tone: 2600 },
  { id: "ear-feather", name: "ขนนุ่ม", short: "ขน", hint: "ขนนุ่มปัดในหู เบามาก", kind: "texture", icon: Feather, texture: "ear-feather", gain: 0.42, tone: 4800 },
  { id: "cotton", name: "สำลี", short: "สำลี", hint: "ปัดสำลีนุ่มๆ รอบใบหู", kind: "texture", icon: Feather, texture: "cotton", gain: 0.48, tone: 5200 },
  { id: "breath", name: "เป่าลมปาก", short: "ลมปาก", hint: "ลากคือลมหายใจยาว แตะคือพ่นครั้งเดียว", kind: "mixed", icon: Wind, texture: "breath", shot: "puff", gain: 0.62, tone: 1600 },
  { id: "whisper", name: "กระซิบ", short: "กระซิบ", hint: "ลากใกล้หู ได้ลมกระซิบไม่มีคำ", kind: "texture", icon: MessageCircle, texture: "whisper", gain: 0.5, tone: 1400 },
  { id: "oil", name: "น้ำมัน", short: "น้ำมัน", hint: "แตะให้หยด ลากเพื่อนวดน้ำมัน", kind: "mixed", icon: Droplet, texture: "oil", shot: "water", gain: 0.55, tone: 700 },
  { id: "spoon", name: "ช้อนไม้", short: "ช้อน", hint: "เคาะช้อนไม้ใกล้หู", kind: "tap", icon: Utensils, shot: "spoon", gain: 0.75, roll: [140, 260] },
  { id: "fork", name: "ส้อม", short: "ส้อม", hint: "แตะส้อมให้กังวานยาว", kind: "tap", icon: Music2, shot: "fork", gain: 0.55, roll: [220, 400] },
  { id: "zipper", name: "ซิป", short: "ซิป", hint: "ลากซิปช้าๆ ผ่านไมค์", kind: "texture", icon: Link, texture: "zipper", gain: 0.5, tone: 2600 },
  { id: "file", name: "ตะไบ", short: "ตะไบ", hint: "ลากตะไบสั้นๆ เสียงคม", kind: "texture", icon: PenLine, texture: "file", gain: 0.42, tone: 4600 },
  { id: "massage", name: "นวด", short: "นวด", hint: "กดและลูบช้าๆ เสียงทุ้มลึก", kind: "mixed", icon: Hand, texture: "massage", shot: "mic", gain: 0.7, tone: 500 },
  { id: "clip", name: "กิ๊บ", short: "กิ๊บ", hint: "ดีดกิ๊บโลหะใกล้หู", kind: "tap", icon: Scissors, shot: "clip", gain: 0.7, roll: [180, 320] },
  { id: "spray", name: "สเปรย์", short: "สเปรย์", hint: "แตะเพื่อพ่นสั้นๆ ใกล้หู", kind: "tap", icon: SprayCan, shot: "page", gain: 0.4, roll: [400, 700] },
];

export const TRIGGER_BY_ID = Object.fromEntries(TRIGGERS.map((item) => [item.id, item]));

export type SessionDef = {
  id: string;
  name: string;
  note: string;
  steps: string[];
  rain?: number;
  fire?: number;
  fan?: number;
  ocean?: number;
  night?: number;
};

export const SESSIONS: SessionDef[] = [
  { id: "ears", name: "หูต่อหู", note: "แปรง กรอบ ขูด สลับข้าง", steps: ["brush", "crinkle", "scratch", "foam", "wood", "plastic", "mic"] },
  { id: "taps", name: "ทัวร์เคาะ", note: "ไม้ แก้ว โลหะ ส้อม", steps: ["wood", "glass", "spoon", "fork", "plastic", "mic", "clip", "bubble"] },
  { id: "rain", name: "ฝนกล่อม", note: "หยดน้ำ กระดาษ ฝน", steps: ["brush", "water", "paper", "foam", "mic", "cotton"], rain: 0.45 },
  { id: "spa", name: "สปาหู", note: "แคะหลายแบบ สลับลมปาก", steps: ["ear-swab", "ear-metal", "ear-wood", "ear-spoon", "breath", "cotton"], ocean: 0.18 },
  { id: "night", name: "กลางคืน", note: "ขูด หนัง จักจั่น", steps: ["scratch", "leather", "mic", "whisper", "massage"], night: 0.4 },
  { id: "desk", name: "โต๊ะเรียน", note: "ดินสอ พิมพ์ กองไฟ", steps: ["pencil", "paper", "keys", "wood", "zipper"], fire: 0.28 },
  { id: "crunch", name: "กรุบกรอบ", note: "ทราย โฟม สไลม์", steps: ["sand", "foam", "slime", "crinkle", "bubble", "beads"] },
  { id: "shuffle", name: "สุ่ม", note: "สลับทริกเกอร์เอง", steps: [] },
];

export type SpaceMode = "3d" | "8d" | "12d";

export const SPACES: { id: SpaceMode; name: string; hint: string }[] = [
  { id: "3d", name: "3D", hint: "เสียงอยู่ตรงที่นิ้วแตะ" },
  { id: "8d", name: "8D", hint: "เสียงหมุนรอบศีรษะช้าๆ" },
  { id: "12d", name: "12D", hint: "หมุน สูงต่ำ และใกล้ไกลพร้อมกัน" },
];

export type MicId = "ku100" | "threedio" | "tascam" | "yeti" | "stereo" | "silicone" | "canal" | "xy" | "ortf" | "ms" | "ribbon" | "tube" | "dynamic" | "shotgun" | "boundary";

export const MICS: {
  id: MicId;
  name: string;
  hint: string;
  low: number;
  lowF: number;
  high: number;
  highF: number;
  peak: number;
  peakF: number;
  width: number;
  prox: number;
  gain: number;
  hrtf: boolean;
}[] = [
  { id: "ku100", name: "KU100", hint: "Neumann KU100 ใส เป็นธรรมชาติ กว้างแบบหุ่น", low: 0.4, lowF: 160, high: 0.8, highF: 8000, peak: 0.4, peakF: 3500, width: 1.05, prox: 0.85, gain: 1, hrtf: true },
  { id: "threedio", name: "3Dio", hint: "3Dio ชิดหูซ้ายขวา ใกล้และชัด", low: 2.2, lowF: 140, high: 3.2, highF: 5200, peak: 2.4, peakF: 3400, width: 1.28, prox: 1.75, gain: 0.9, hrtf: true },
  { id: "tascam", name: "Tascam", hint: "DR-05X อุ่นดิบแบบเครื่องบันทึกพกพา", low: 2.4, lowF: 200, high: -4.5, highF: 7200, peak: 1.6, peakF: 1300, width: 0.78, prox: 0.9, gain: 1.05, hrtf: true },
  { id: "yeti", name: "Yeti", hint: "Blue Yeti ทุ้มใกล้ ไมค์คอนเดนเซอร์", low: 5.2, lowF: 140, high: -1.2, highF: 6500, peak: 2, peakF: 2400, width: 0.66, prox: 1.45, gain: 1.02, hrtf: true },
  { id: "stereo", name: "2D", hint: "สเตอริโอแบน ไม่จำลองศีรษะ ใช้ปูพื้น", low: 0, lowF: 180, high: 0, highF: 8000, peak: 0, peakF: 2000, width: 0.85, prox: 0.15, gain: 1, hrtf: false },
  {"id":"silicone","name":"Soft Ear","hint":"ใบหูนุ่ม ลดเสียงเสียดแหลม เหมาะกับสำลี","low":2,"lowF":210,"high":-3,"highF":4900,"peak":1.8,"peakF":1700,"width":1.16,"prox":1.35,"gain":0.98,"hrtf":true},
  {"id":"canal","name":"In-Ear","hint":"เน้นเสียงสัมผัสใกล้หูและรายละเอียดการแคะ","low":-1,"lowF":190,"high":1.6,"highF":6600,"peak":3,"peakF":2800,"width":1.32,"prox":1.25,"gain":0.88,"hrtf":true},
  {"id":"xy","name":"X/Y","hint":"ภาพเสียงตรงกลางชัด เหมาะกับเสียงเคาะ","low":-0.5,"lowF":130,"high":1.8,"highF":7800,"peak":1.1,"peakF":2300,"width":0.76,"prox":0.65,"gain":1,"hrtf":true},
  {"id":"ortf","name":"ORTF","hint":"สเตอริโอกว้าง แยกเสียงซ้ายขวาได้ชัด","low":0.6,"lowF":145,"high":1.6,"highF":8800,"peak":-1,"peakF":1400,"width":1.4,"prox":0.6,"gain":0.99,"hrtf":true},
  {"id":"ms","name":"M/S","hint":"เสียงกลางเด่น เก็บรายละเอียดด้านข้าง","low":1,"lowF":180,"high":0.3,"highF":6000,"peak":1.8,"peakF":1150,"width":0.94,"prox":0.78,"gain":0.99,"hrtf":true},
  {"id":"ribbon","name":"Ribbon","hint":"โทนเรียบนุ่ม ลดความคมของแก้วและโลหะ","low":2.8,"lowF":240,"high":-5.6,"highF":4600,"peak":-1.5,"peakF":2800,"width":0.87,"prox":1.24,"gain":1,"hrtf":true},
  {"id":"tube","name":"Tube","hint":"เสียงอุ่น มีเนื้อ เหมาะกับลมหายใจ","low":3.1,"lowF":270,"high":-1.1,"highF":7000,"peak":1.9,"peakF":760,"width":0.88,"prox":1.1,"gain":0.93,"hrtf":true},
  {"id":"dynamic","name":"Dynamic","hint":"เสียงหนาใกล้ตัว ลดเสียงฟุ้งปลายแหลม","low":4.4,"lowF":135,"high":-4,"highF":5100,"peak":2.3,"peakF":1900,"width":0.52,"prox":1.6,"gain":0.9,"hrtf":true},
  {"id":"shotgun","name":"Shotgun","hint":"เน้นเสียงตรงหน้า ลดเสียงด้านข้างและด้านหลัง","low":-3.5,"lowF":240,"high":1.5,"highF":6100,"peak":2.8,"peakF":3700,"width":0.48,"prox":0.5,"gain":0.96,"hrtf":true},
  {"id":"boundary","name":"Table","hint":"เน้นแรงกระทบและเสียงบนพื้นโต๊ะ","low":3.2,"lowF":190,"high":-1.4,"highF":7300,"peak":2.8,"peakF":490,"width":1.12,"prox":0.53,"gain":0.94,"hrtf":true},
];

export const MIC_BY_ID = Object.fromEntries(MICS.map((item) => [item.id, item])) as Record<MicId, (typeof MICS)[number]>;

export const EAR_PICKS = [
  "ear-swab",
  "ear-metal",
  "ear-wood",
  "ear-bamboo",
  "ear-spoon",
  "ear-plastic",
  "ear-loop",
  "ear-feather",
  "ear",
] as const;

export const EAR_STEPS: { id: string; name: string; tool: string; hint: string; motion: "around" | "canal" | "blow" }[] = [
  { id: "swab", name: "ปั่น", tool: "ear-swab", hint: "สำลีปั่นวนช้าๆ ในรูหู", motion: "canal" },
  { id: "metal", name: "โลหะ", tool: "ear-metal", hint: "ที่แคะโลหะ ขูดสั้นๆ อย่าเร่ง", motion: "canal" },
  { id: "wood", name: "ไม้", tool: "ear-wood", hint: "ที่แคะไม้ อุ่นและช้า", motion: "canal" },
  { id: "bamboo", name: "ไผ่", tool: "ear-bamboo", hint: "ไม้ไผ่กลวง ปัดเบาๆ", motion: "canal" },
  { id: "spoon", name: "ช้อน", tool: "ear-spoon", hint: "ช้อนแคะตักช้าๆ", motion: "canal" },
  { id: "plastic", name: "พลาส", tool: "ear-plastic", hint: "พลาสติกจิ้มเบาๆ", motion: "canal" },
  { id: "loop", name: "ห่วง", tool: "ear-loop", hint: "ห่วงวนเป็นวงในรูหู", motion: "canal" },
  { id: "feather", name: "ขน", tool: "ear-feather", hint: "ขนนุ่มปัดขอบรูหู", motion: "around" },
  { id: "blow", name: "เป่า", tool: "breath", hint: "เป่าลมปากอุ่นๆ หลังแคะ", motion: "blow" },
  { id: "finish", name: "เช็ด", tool: "cotton", hint: "เช็ดปิดท้ายด้วยสำลีแห้ง", motion: "around" },
];

export const AMBIENCE = [
  { id: "drizzle", name: "ฝนปรอย" },
  { id: "rain", name: "ฝนหนัก" },
  { id: "wind", name: "ลมพัดใบไม้" },
  { id: "thunder", name: "ฟ้าร้อง" },
  { id: "ocean", name: "คลื่น" },
  { id: "forest", name: "นกยามเช้า" },
  { id: "night", name: "กบและจิ้งหรีด" },
  { id: "stream", name: "ลำธาร" },
  { id: "fire", name: "กองไฟ" },
  { id: "fan", name: "พัดลม" },
  { id: "roof", name: "ฝนบนหลังคา" },
  { id: "window", name: "ฝนนอกหน้าต่าง" },
  { id: "leaves", name: "ฝนบนใบไม้" },
  { id: "tent", name: "ฝนบนเต็นท์" },
  { id: "waves", name: "คลื่นชายฝั่ง" },
  { id: "crickets", name: "จิ้งหรีด" },
  { id: "chime", name: "กระดิ่งลม" },
] as const;

export type AmbienceId=(typeof AMBIENCE)[number]["id"];
export const SCENES: {name:string;levels:Partial<Record<AmbienceId,number>>}[]=[
  {name:"แคมป์กลางฝน",levels:{tent:0.62,wind:0.18,thunder:0.22}},
  {name:"ห้องนอน",levels:{window:0.54,fan:0.17}},
  {name:"ป่ายามเช้า",levels:{forest:0.48,stream:0.32,wind:0.19}},
  {name:"ป่ายามค่ำ",levels:{night:0.44,crickets:0.2,wind:0.12}},
  {name:"ริมทะเล",levels:{ocean:0.43,waves:0.3,wind:0.1}},
  {name:"ข้างกองไฟ",levels:{fire:0.56,roof:0.27}},
  {name:"พายุฝน",levels:{rain:0.5,thunder:0.42,leaves:0.22}},
  {name:"สวนญี่ปุ่น",levels:{stream:0.46,forest:0.24,chime:0.16}},
];
