import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as CircleDashed, C as Feather, D as Disc, E as Droplet, M as BookOpen, O as CupSoda, S as Fingerprint, T as Droplets, _ as Link, a as TreePine, b as Hand, c as SprayCan, d as PenLine, f as Pause, g as MessageCircle, h as Mic, j as Brush, k as Cloud, l as Sparkles, m as Music2, n as Waves, o as Timer, p as Package, r as Utensils, s as SquaresUnite, t as Wind, u as Scissors, v as Keyboard, w as Ear, x as Gem, y as Headphones } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-CjDmbjB5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TRIGGERS = [
	{
		id: "wood",
		name: "เคาะไม้",
		short: "ไม้",
		hint: "แตะไม้กลวง หรือกดค้างให้เล็บรัว",
		kind: "tap",
		icon: TreePine,
		shot: "wood",
		gain: .9,
		roll: [70, 150]
	},
	{
		id: "glass",
		name: "เคาะแก้ว",
		short: "แก้ว",
		hint: "แตะโหลแก้ว กดค้างให้กังวานรัวเบาๆ",
		kind: "tap",
		icon: Gem,
		shot: "glass",
		gain: .72,
		roll: [140, 260]
	},
	{
		id: "plastic",
		name: "เคาะพลาสติก",
		short: "พลาสติก",
		hint: "แตะกล่องกลวง เสียงคลิกสั้น",
		kind: "tap",
		icon: Package,
		shot: "plastic",
		gain: .85,
		roll: [55, 120]
	},
	{
		id: "mic",
		name: "เคาะไมค์",
		short: "ไมค์",
		hint: "แตะใกล้หู ได้เสียงทุ้มชิดไมค์",
		kind: "tap",
		icon: Mic,
		shot: "mic",
		gain: .7,
		roll: [120, 240]
	},
	{
		id: "metal",
		name: "เคาะโลหะ",
		short: "โลหะ",
		hint: "แตะชามโลหะ มีหางเสียงยาว",
		kind: "tap",
		icon: Disc,
		shot: "metal",
		gain: .62,
		roll: [160, 280]
	},
	{
		id: "ceramic",
		name: "เคาะถ้วย",
		short: "ถ้วย",
		hint: "แตะเซรามิก กังวานกลางๆ",
		kind: "tap",
		icon: CupSoda,
		shot: "ceramic",
		gain: .7,
		roll: [130, 240]
	},
	{
		id: "keys",
		name: "คีย์บอร์ด",
		short: "คีย์",
		hint: "แตะหรือพิมพ์บนแป้นจริง ซ้ายขวาตามปุ่ม",
		kind: "tap",
		icon: Keyboard,
		shot: "keys",
		gain: .8,
		roll: [70, 160]
	},
	{
		id: "water",
		name: "หยดน้ำ",
		short: "น้ำ",
		hint: "แตะให้หยด กดค้างให้หยดช้าๆ",
		kind: "tap",
		icon: Droplets,
		shot: "water",
		gain: .9,
		roll: [180, 420]
	},
	{
		id: "bubble",
		name: "บับเบิล",
		short: "บับเบิล",
		hint: "แตะหรือลากเพื่อจิ้มแตก",
		kind: "tap",
		icon: CircleDashed,
		shot: "bubble",
		gain: .85,
		roll: [90, 180],
		dragPops: true
	},
	{
		id: "brush",
		name: "แปรงไมค์",
		short: "แปรง",
		hint: "ลากช้าๆ ผ่านหู ความเร็วทำให้เสียงสว่างขึ้น",
		kind: "texture",
		icon: Brush,
		texture: "brush",
		gain: .62
	},
	{
		id: "crinkle",
		name: "กรอบแกรบ",
		short: "กรอบ",
		hint: "ลากบนซอง หรือแตะเพื่อขยำ",
		kind: "mixed",
		icon: Sparkles,
		texture: "crinkle",
		shot: "page",
		gain: .7
	},
	{
		id: "scratch",
		name: "ขูดผ้า",
		short: "ขูด",
		hint: "ลากสั้นๆ บนผ้าหุ้มไมค์",
		kind: "texture",
		icon: Fingerprint,
		texture: "scratch",
		gain: .7
	},
	{
		id: "sand",
		name: "ทราย",
		short: "ทราย",
		hint: "ลากเพื่อหั่นทราย แตะเพื่อกดให้กรุบ",
		kind: "mixed",
		icon: Waves,
		texture: "sand",
		shot: "poke",
		gain: .68
	},
	{
		id: "paper",
		name: "กระดาษ",
		short: "กระดาษ",
		hint: "ลากเร็วๆ เพื่อพลิกหน้า",
		kind: "mixed",
		icon: BookOpen,
		texture: "paper",
		shot: "page",
		gain: .72
	},
	{
		id: "pencil",
		name: "ดินสอ",
		short: "ดินสอ",
		hint: "ลากเพื่อเขียน แตะเพื่อจิ้มจุด",
		kind: "mixed",
		icon: PenLine,
		texture: "pencil",
		shot: "bead",
		gain: .62
	},
	{
		id: "foam",
		name: "โฟม",
		short: "โฟม",
		hint: "ลากในโฟม หรือแตะให้ฟูบ",
		kind: "mixed",
		icon: Cloud,
		texture: "foam",
		shot: "poke",
		gain: .6
	},
	{
		id: "slime",
		name: "สไลม์",
		short: "สไลม์",
		hint: "ลากให้ยืด แตะให้แฉะ",
		kind: "mixed",
		icon: Droplet,
		texture: "slime",
		shot: "poke",
		gain: .7
	},
	{
		id: "beads",
		name: "ลูกปัด",
		short: "ลูกปัด",
		hint: "ลากผ่านลูกปัดให้กระทบกัน",
		kind: "tap",
		icon: SquaresUnite,
		shot: "bead",
		gain: .75,
		dragPops: true
	},
	{
		id: "leather",
		name: "หนัง",
		short: "หนัง",
		hint: "ลูบหนังช้าๆ ใกล้ไมค์",
		kind: "texture",
		icon: Feather,
		texture: "leather",
		gain: .58
	},
	{
		id: "sponge",
		name: "ฟองน้ำ",
		short: "ฟองน้ำ",
		hint: "ลากหรือบีบฟองน้ำเปียก",
		kind: "mixed",
		icon: Cloud,
		texture: "sponge",
		shot: "water",
		gain: .6
	},
	{
		id: "ear",
		name: "แคะทั่วไป",
		short: "แคะ",
		hint: "ลากช้าๆ ในรูหู เสียงเสียดจังหวะไม่สม่ำเสมอ",
		kind: "texture",
		icon: Ear,
		texture: "ear",
		gain: .55,
		tone: 2800
	},
	{
		id: "ear-metal",
		name: "ที่แคะโลหะ",
		short: "โลหะ",
		hint: "ปลายโลหะบาง ขูดคม มีเสียงติ๊งเบาๆ",
		kind: "texture",
		icon: Gem,
		texture: "ear-metal",
		gain: .48,
		tone: 4200
	},
	{
		id: "ear-wood",
		name: "ที่แคะไม้",
		short: "ไม้",
		hint: "ไม้กลม อุ่นและทุ้มกว่าโลหะ",
		kind: "texture",
		icon: TreePine,
		texture: "ear-wood",
		gain: .58,
		tone: 1400
	},
	{
		id: "ear-bamboo",
		name: "ไม้ไผ่",
		short: "ไผ่",
		hint: "ไผ่กลวง เบาและแห้ง",
		kind: "texture",
		icon: TreePine,
		texture: "ear-bamboo",
		gain: .5,
		tone: 2200
	},
	{
		id: "ear-spoon",
		name: "ช้อนแคะ",
		short: "ช้อนหู",
		hint: "ช้อนเล็ก ตักช้าๆ ในรูหู",
		kind: "texture",
		icon: Utensils,
		texture: "ear-spoon",
		gain: .56,
		tone: 1800
	},
	{
		id: "ear-swab",
		name: "สำลีปั่น",
		short: "ปั่น",
		hint: "สำลีปั่นนุ่ม เสียงฝอยในรูหู",
		kind: "texture",
		icon: Feather,
		texture: "ear-swab",
		gain: .5,
		tone: 3200
	},
	{
		id: "ear-plastic",
		name: "แคะพลาสติก",
		short: "พลาส",
		hint: "พลาสติกเบา คลิกสั้นและใส",
		kind: "texture",
		icon: Package,
		texture: "ear-plastic",
		gain: .46,
		tone: 3600
	},
	{
		id: "ear-loop",
		name: "ห่วงแคะ",
		short: "ห่วง",
		hint: "ห่วงวนเป็นจังหวะสม่ำเสมอ",
		kind: "texture",
		icon: CircleDashed,
		texture: "ear-loop",
		gain: .52,
		tone: 2600
	},
	{
		id: "ear-feather",
		name: "ขนนุ่ม",
		short: "ขน",
		hint: "ขนนุ่มปัดในหู เบามาก",
		kind: "texture",
		icon: Feather,
		texture: "ear-feather",
		gain: .42,
		tone: 4800
	},
	{
		id: "cotton",
		name: "สำลี",
		short: "สำลี",
		hint: "ปัดสำลีนุ่มๆ รอบใบหู",
		kind: "texture",
		icon: Feather,
		texture: "cotton",
		gain: .48,
		tone: 5200
	},
	{
		id: "breath",
		name: "เป่าลมปาก",
		short: "ลมปาก",
		hint: "ลากคือลมหายใจยาว แตะคือพ่นครั้งเดียว",
		kind: "mixed",
		icon: Wind,
		texture: "breath",
		shot: "puff",
		gain: .62,
		tone: 1600
	},
	{
		id: "whisper",
		name: "กระซิบ",
		short: "กระซิบ",
		hint: "ลากใกล้หู ได้ลมกระซิบไม่มีคำ",
		kind: "texture",
		icon: MessageCircle,
		texture: "whisper",
		gain: .5,
		tone: 1400
	},
	{
		id: "oil",
		name: "น้ำมัน",
		short: "น้ำมัน",
		hint: "แตะให้หยด ลากเพื่อนวดน้ำมัน",
		kind: "mixed",
		icon: Droplet,
		texture: "oil",
		shot: "water",
		gain: .55,
		tone: 700
	},
	{
		id: "spoon",
		name: "ช้อนไม้",
		short: "ช้อน",
		hint: "เคาะช้อนไม้ใกล้หู",
		kind: "tap",
		icon: Utensils,
		shot: "spoon",
		gain: .75,
		roll: [140, 260]
	},
	{
		id: "fork",
		name: "ส้อม",
		short: "ส้อม",
		hint: "แตะส้อมให้กังวานยาว",
		kind: "tap",
		icon: Music2,
		shot: "fork",
		gain: .55,
		roll: [220, 400]
	},
	{
		id: "zipper",
		name: "ซิป",
		short: "ซิป",
		hint: "ลากซิปช้าๆ ผ่านไมค์",
		kind: "texture",
		icon: Link,
		texture: "zipper",
		gain: .5,
		tone: 2600
	},
	{
		id: "file",
		name: "ตะไบ",
		short: "ตะไบ",
		hint: "ลากตะไบสั้นๆ เสียงคม",
		kind: "texture",
		icon: PenLine,
		texture: "file",
		gain: .42,
		tone: 4600
	},
	{
		id: "massage",
		name: "นวด",
		short: "นวด",
		hint: "กดและลูบช้าๆ เสียงทุ้มลึก",
		kind: "mixed",
		icon: Hand,
		texture: "massage",
		shot: "mic",
		gain: .7,
		tone: 500
	},
	{
		id: "clip",
		name: "กิ๊บ",
		short: "กิ๊บ",
		hint: "ดีดกิ๊บโลหะใกล้หู",
		kind: "tap",
		icon: Scissors,
		shot: "clip",
		gain: .7,
		roll: [180, 320]
	},
	{
		id: "spray",
		name: "สเปรย์",
		short: "สเปรย์",
		hint: "แตะเพื่อพ่นสั้นๆ ใกล้หู",
		kind: "tap",
		icon: SprayCan,
		shot: "page",
		gain: .4,
		roll: [400, 700]
	}
];
var TRIGGER_BY_ID = Object.fromEntries(TRIGGERS.map((item) => [item.id, item]));
var SESSIONS = [
	{
		id: "ears",
		name: "หูต่อหู",
		note: "แปรง กรอบ ขูด สลับข้าง",
		steps: [
			"brush",
			"crinkle",
			"scratch",
			"foam",
			"wood",
			"plastic",
			"mic"
		]
	},
	{
		id: "taps",
		name: "ทัวร์เคาะ",
		note: "ไม้ แก้ว โลหะ ส้อม",
		steps: [
			"wood",
			"glass",
			"spoon",
			"fork",
			"plastic",
			"mic",
			"clip",
			"bubble"
		]
	},
	{
		id: "rain",
		name: "ฝนกล่อม",
		note: "หยดน้ำ กระดาษ ฝน",
		steps: [
			"brush",
			"water",
			"paper",
			"foam",
			"mic",
			"cotton"
		],
		rain: .45
	},
	{
		id: "spa",
		name: "สปาหู",
		note: "แคะหลายแบบ สลับลมปาก",
		steps: [
			"ear-swab",
			"ear-metal",
			"ear-wood",
			"ear-spoon",
			"breath",
			"cotton"
		],
		ocean: .18
	},
	{
		id: "night",
		name: "กลางคืน",
		note: "ขูด หนัง จักจั่น",
		steps: [
			"scratch",
			"leather",
			"mic",
			"whisper",
			"massage"
		],
		night: .4
	},
	{
		id: "desk",
		name: "โต๊ะเรียน",
		note: "ดินสอ พิมพ์ กองไฟ",
		steps: [
			"pencil",
			"paper",
			"keys",
			"wood",
			"zipper"
		],
		fire: .28
	},
	{
		id: "crunch",
		name: "กรุบกรอบ",
		note: "ทราย โฟม สไลม์",
		steps: [
			"sand",
			"foam",
			"slime",
			"crinkle",
			"bubble",
			"beads"
		]
	},
	{
		id: "shuffle",
		name: "สุ่ม",
		note: "สลับทริกเกอร์เอง",
		steps: []
	}
];
var SPACES = [
	{
		id: "3d",
		name: "3D",
		hint: "เสียงอยู่ตรงที่นิ้วแตะ"
	},
	{
		id: "8d",
		name: "8D",
		hint: "เสียงหมุนรอบศีรษะช้าๆ"
	},
	{
		id: "12d",
		name: "12D",
		hint: "หมุน สูงต่ำ และใกล้ไกลพร้อมกัน"
	}
];
var MICS = [
	{
		id: "ku100",
		name: "KU100",
		hint: "Neumann KU100 ใส เป็นธรรมชาติ กว้างแบบหุ่น",
		low: .4,
		lowF: 160,
		high: .8,
		highF: 8e3,
		peak: .4,
		peakF: 3500,
		width: 1.05,
		prox: .85,
		gain: 1,
		hrtf: true
	},
	{
		id: "threedio",
		name: "3Dio",
		hint: "3Dio ชิดหูซ้ายขวา ใกล้และชัด",
		low: 2.2,
		lowF: 140,
		high: 3.2,
		highF: 5200,
		peak: 2.4,
		peakF: 3400,
		width: 1.28,
		prox: 1.75,
		gain: .9,
		hrtf: true
	},
	{
		id: "tascam",
		name: "Tascam",
		hint: "DR-05X อุ่นดิบแบบเครื่องบันทึกพกพา",
		low: 2.4,
		lowF: 200,
		high: -4.5,
		highF: 7200,
		peak: 1.6,
		peakF: 1300,
		width: .78,
		prox: .9,
		gain: 1.05,
		hrtf: true
	},
	{
		id: "yeti",
		name: "Yeti",
		hint: "Blue Yeti ทุ้มใกล้ ไมค์คอนเดนเซอร์",
		low: 5.2,
		lowF: 140,
		high: -1.2,
		highF: 6500,
		peak: 2,
		peakF: 2400,
		width: .66,
		prox: 1.45,
		gain: 1.02,
		hrtf: true
	},
	{
		id: "stereo",
		name: "2D",
		hint: "สเตอริโอแบน ไม่จำลองศีรษะ ใช้ปูพื้น",
		low: 0,
		lowF: 180,
		high: 0,
		highF: 8e3,
		peak: 0,
		peakF: 2e3,
		width: .85,
		prox: .15,
		gain: 1,
		hrtf: false
	}
];
var MIC_BY_ID = Object.fromEntries(MICS.map((item) => [item.id, item]));
var EAR_PICKS = [
	"ear-swab",
	"ear-metal",
	"ear-wood",
	"ear-bamboo",
	"ear-spoon",
	"ear-plastic",
	"ear-loop",
	"ear-feather",
	"ear"
];
var EAR_STEPS = [
	{
		id: "swab",
		name: "ปั่น",
		tool: "ear-swab",
		hint: "สำลีปั่นวนช้าๆ ในรูหู",
		motion: "canal"
	},
	{
		id: "metal",
		name: "โลหะ",
		tool: "ear-metal",
		hint: "ที่แคะโลหะ ขูดสั้นๆ อย่าเร่ง",
		motion: "canal"
	},
	{
		id: "wood",
		name: "ไม้",
		tool: "ear-wood",
		hint: "ที่แคะไม้ อุ่นและช้า",
		motion: "canal"
	},
	{
		id: "bamboo",
		name: "ไผ่",
		tool: "ear-bamboo",
		hint: "ไม้ไผ่กลวง ปัดเบาๆ",
		motion: "canal"
	},
	{
		id: "spoon",
		name: "ช้อน",
		tool: "ear-spoon",
		hint: "ช้อนแคะตักช้าๆ",
		motion: "canal"
	},
	{
		id: "plastic",
		name: "พลาส",
		tool: "ear-plastic",
		hint: "พลาสติกจิ้มเบาๆ",
		motion: "canal"
	},
	{
		id: "loop",
		name: "ห่วง",
		tool: "ear-loop",
		hint: "ห่วงวนเป็นวงในรูหู",
		motion: "canal"
	},
	{
		id: "feather",
		name: "ขน",
		tool: "ear-feather",
		hint: "ขนนุ่มปัดขอบรูหู",
		motion: "around"
	},
	{
		id: "blow",
		name: "เป่า",
		tool: "breath",
		hint: "เป่าลมปากอุ่นๆ หลังแคะ",
		motion: "blow"
	},
	{
		id: "finish",
		name: "เช็ด",
		tool: "cotton",
		hint: "เช็ดปิดท้ายด้วยสำลีแห้ง",
		motion: "around"
	}
];
var AMBIENCE = [
	{
		id: "drizzle",
		name: "ฝนปรอย"
	},
	{
		id: "rain",
		name: "ฝนหนัก"
	},
	{
		id: "wind",
		name: "ลมพายุ"
	},
	{
		id: "thunder",
		name: "ฟ้าร้อง"
	},
	{
		id: "ocean",
		name: "คลื่น"
	},
	{
		id: "forest",
		name: "ป่า"
	},
	{
		id: "night",
		name: "จักจั่น"
	},
	{
		id: "stream",
		name: "ลำธาร"
	},
	{
		id: "fire",
		name: "กองไฟ"
	},
	{
		id: "fan",
		name: "พัดลม"
	}
];
function tanh(x) {
	const e = Math.exp(2 * x);
	return (e - 1) / (e + 1);
}
function finish(data, peak = .86) {
	let max = 0;
	for (let i = 0; i < data.length; i++) max = Math.max(max, Math.abs(data[i]));
	if (max < 1e-5) return data;
	const scale = peak / max;
	for (let i = 0; i < data.length; i++) data[i] = tanh(data[i] * scale * 1.15);
	return data;
}
function loopify(data, sr) {
	const fade = Math.floor(sr * .05);
	const out = new Float32Array(data.length - fade);
	out.set(data.subarray(0, out.length));
	for (let i = 0; i < fade; i++) {
		const w = i / fade;
		out[i] = out[i] * w + data[data.length - fade + i] * (1 - w);
	}
	return out;
}
function buf(ctx, data) {
	const audio = ctx.createBuffer(1, data.length, ctx.sampleRate);
	audio.getChannelData(0).set(data);
	return audio;
}
function noiseBurst(out, sr, dur, amp, bright) {
	const n = Math.min(out.length, Math.floor(sr * dur));
	let prev = 0;
	for (let i = 0; i < n; i++) {
		const white = Math.random() * 2 - 1;
		const sample = white * bright + (white - prev) * (1 - bright);
		prev = white;
		const env = Math.exp(-i / (sr * dur * .42));
		out[i] += sample * env * amp;
	}
}
function mode(out, sr, freq, amp, decay, sweep = 1) {
	let phase = Math.random() * Math.PI * 2;
	let level = amp;
	const damp = Math.exp(-1 / (sr * Math.max(.02, decay)));
	for (let i = 0; i < out.length; i++) {
		const t = i / sr;
		const f = freq * (1 - (1 - sweep) * Math.min(1, t / .08));
		phase += 2 * Math.PI * f / sr;
		out[i] += Math.sin(phase) * level;
		level *= damp;
	}
}
function renderShot(sr, opts) {
	const n = Math.floor(sr * opts.seconds);
	const out = new Float32Array(n);
	const vary = opts.vary ?? .035;
	noiseBurst(out, sr, opts.clickDur, opts.click, opts.bright);
	for (const [freq, amp, decay] of opts.modes) mode(out, sr, freq * (1 + (Math.random() * 2 - 1) * vary), amp, decay * (.85 + Math.random() * .3), opts.sweep ?? 1);
	return finish(out, .9);
}
function pink(n) {
	const out = new Float32Array(n);
	let b0 = 0;
	let b1 = 0;
	let b2 = 0;
	let last = 0;
	for (let i = 0; i < n; i++) {
		const white = Math.random() * 2 - 1;
		b0 = .997 * b0 + white * .055;
		b1 = .985 * b1 + white * .09;
		b2 = .94 * b2 + white * .15;
		last = (last + .02 * white) / 1.02;
		out[i] = (b0 + b1 + b2 + last) * .35;
	}
	return out;
}
function texture(sr, seconds, color) {
	const n = Math.floor(sr * seconds);
	const src = pink(n);
	const out = new Float32Array(n);
	for (let i = 0; i < n; i++) out[i] = color(i, src[i]);
	return finish(loopify(out, sr), .8);
}
function onePole(sr, seconds, cut, lowpass) {
	const coef = Math.exp(-2 * Math.PI * cut / sr);
	return texture(sr, seconds, (() => {
		let state = 0;
		return (_i, src) => {
			state = state * coef + src * (1 - coef);
			return lowpass ? state : src - state;
		};
	})());
}
function buildBanks(ctx) {
	const sr = ctx.sampleRate;
	const banks = /* @__PURE__ */ new Map();
	const shots = (id, count, make, loop = null) => {
		const list = [];
		for (let i = 0; i < count; i++) list.push(buf(ctx, make()));
		banks.set(id, {
			shots: list,
			loop
		});
	};
	const loopOnly = (id, data) => {
		banks.set(id, {
			shots: [],
			loop: buf(ctx, data)
		});
	};
	shots("wood", 10, () => renderShot(sr, {
		seconds: .34,
		click: .55,
		clickDur: .008,
		bright: .25,
		modes: [
			[
				150 + Math.random() * 40,
				.55,
				.12
			],
			[
				280 + Math.random() * 50,
				.38,
				.09
			],
			[
				460 + Math.random() * 70,
				.22,
				.07
			],
			[
				740 + Math.random() * 90,
				.14,
				.05
			],
			[
				1180,
				.08,
				.04
			]
		]
	}));
	shots("glass", 8, () => renderShot(sr, {
		seconds: 1.15,
		click: .42,
		clickDur: .004,
		bright: .05,
		vary: .02,
		modes: [
			[
				880 + Math.random() * 220,
				.28,
				.85
			],
			[
				1460 + Math.random() * 180,
				.2,
				.7
			],
			[
				2140,
				.12,
				.5
			],
			[
				2980,
				.08,
				.38
			],
			[
				3720,
				.05,
				.28
			]
		]
	}));
	shots("plastic", 10, () => renderShot(sr, {
		seconds: .16,
		click: .85,
		clickDur: .005,
		bright: .15,
		modes: [
			[
				520 + Math.random() * 80,
				.28,
				.045
			],
			[
				980,
				.16,
				.03
			],
			[
				1700,
				.08,
				.02
			]
		]
	}));
	shots("mic", 8, () => renderShot(sr, {
		seconds: .22,
		click: .2,
		clickDur: .012,
		bright: .8,
		modes: [
			[
				62 + Math.random() * 14,
				.9,
				.09
			],
			[
				110,
				.45,
				.07
			],
			[
				190,
				.18,
				.05
			]
		]
	}));
	shots("metal", 8, () => renderShot(sr, {
		seconds: .9,
		click: .5,
		clickDur: .003,
		bright: .08,
		modes: [
			[
				640 + Math.random() * 80,
				.22,
				.55
			],
			[
				1280,
				.18,
				.42
			],
			[
				1910,
				.12,
				.32
			],
			[
				2740,
				.08,
				.24
			],
			[
				3600,
				.05,
				.16
			]
		]
	}));
	shots("ceramic", 8, () => renderShot(sr, {
		seconds: .7,
		click: .48,
		clickDur: .004,
		bright: .2,
		modes: [
			[
				490 + Math.random() * 60,
				.32,
				.32
			],
			[
				980,
				.2,
				.22
			],
			[
				1560,
				.12,
				.14
			],
			[
				2280,
				.06,
				.08
			]
		]
	}));
	shots("keys", 12, () => renderShot(sr, {
		seconds: .12,
		click: .7,
		clickDur: .003,
		bright: .1,
		modes: [[
			160 + Math.random() * 140,
			.55,
			.035
		], [
			2400 + Math.random() * 400,
			.12,
			.012
		]]
	}));
	shots("water", 10, () => {
		return renderShot(sr, {
			seconds: .28,
			click: .35,
			clickDur: .01,
			bright: .4,
			sweep: .62,
			modes: [[
				420 + Math.random() * 900,
				.55,
				.09
			]]
		});
	});
	shots("bubble", 12, () => renderShot(sr, {
		seconds: .07,
		click: .25,
		clickDur: .004,
		bright: .3,
		modes: [[
			380 + Math.random() * 1100,
			.7,
			.02
		]]
	}));
	shots("bead", 10, () => renderShot(sr, {
		seconds: .08,
		click: .65,
		clickDur: .003,
		bright: .2,
		modes: [[
			900 + Math.random() * 1600,
			.4,
			.025
		]]
	}));
	shots("page", 6, () => {
		const n = Math.floor(sr * .45);
		const out = new Float32Array(n);
		const count = 14 + (Math.random() * 10 | 0);
		for (let k = 0; k < count; k++) {
			const at = Math.floor(k / count * n * .85);
			const len = Math.floor(sr * (.012 + Math.random() * .02));
			for (let i = 0; i < len && at + i < n; i++) {
				const env = Math.sin(i / len * Math.PI);
				out[at + i] += (Math.random() * 2 - 1) * env * (.25 + Math.sin(k / count * Math.PI) * .5);
			}
		}
		return finish(out, .85);
	});
	shots("poke", 8, () => renderShot(sr, {
		seconds: .16,
		click: .4,
		clickDur: .008,
		bright: .55,
		sweep: .7,
		modes: [[
			180 + Math.random() * 80,
			.7,
			.06
		]]
	}));
	loopOnly("brush", onePole(sr, 2.2, 2400, true));
	loopOnly("cotton", onePole(sr, 2.2, 5200, false));
	loopOnly("crinkle", (() => {
		const n = Math.floor(sr * 2.2);
		const out = new Float32Array(n);
		let next = 0;
		for (let i = 0; i < n; i++) if (i >= next) {
			const len = Math.floor(sr * (.004 + Math.random() * .012));
			const amp = .3 + Math.random() * .7;
			for (let k = 0; k < len && i + k < n; k++) out[i + k] += (Math.random() * 2 - 1) * amp * (1 - k / len);
			next = i + Math.floor(sr * (.008 + Math.random() * .03));
		}
		return finish(loopify(out, sr), .82);
	})());
	loopOnly("scratch", onePole(sr, 2.2, 1600, true));
	loopOnly("sand", (() => {
		const n = Math.floor(sr * 2.2);
		const out = new Float32Array(n);
		let next = 0;
		for (let i = 0; i < n; i++) if (i >= next) {
			out[i] += (Math.random() * 2 - 1) * (.4 + Math.random());
			next += Math.floor(sr / 70 * (.4 + Math.random()));
		}
		let state = 0;
		const coef = Math.exp(-2 * Math.PI * 700 / sr);
		for (let i = 0; i < n; i++) {
			state = state * coef + out[i] * (1 - coef);
			out[i] = state;
		}
		return finish(loopify(out, sr), .8);
	})());
	loopOnly("paper", onePole(sr, 2, 3400, false));
	loopOnly("pencil", onePole(sr, 2, 4200, false));
	loopOnly("foam", (() => {
		const n = Math.floor(sr * 2.2);
		const out = new Float32Array(n);
		for (let k = 0; k < 90; k++) {
			const at = Math.random() * (n - 200) | 0;
			const f = 900 + Math.random() * 2200;
			let phase = 0;
			let amp = .15 + Math.random() * .35;
			const damp = Math.exp(-1 / (sr * .012));
			for (let i = 0; i < 400 && at + i < n; i++) {
				phase += 2 * Math.PI * f / sr;
				out[at + i] += Math.sin(phase) * amp;
				amp *= damp;
			}
		}
		return finish(loopify(out, sr), .75);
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
	loopOnly("whisper", breath(sr, 3.4, 700, .45));
	loopOnly("breath", breath(sr, 3.6, 1100, .9));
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
			last = (last + .01 * white) / 1.01;
			out[i] = last * .8;
			if (Math.random() < .01) {
				const len = Math.floor(sr * (.005 + Math.random() * .02));
				const amp = .2 + Math.random() * .8;
				for (let k = 0; k < len && i + k < n; k++) out[i + k] += (Math.random() * 2 - 1) * amp * (1 - k / len);
			}
		}
		return finish(loopify(out, sr), .72);
	})());
	shots("puff", 8, () => {
		const n = Math.floor(sr * .35);
		const out = new Float32Array(n);
		let hp = 0;
		const coef = Math.exp(-2 * Math.PI * 1400 / sr);
		for (let i = 0; i < n; i++) {
			const env = Math.exp(-i / (sr * .12));
			const white = Math.random() * 2 - 1;
			hp = hp * coef + white * (1 - coef);
			out[i] = (white - hp) * env;
		}
		return finish(out, .8);
	});
	shots("spoon", 8, () => renderShot(sr, {
		seconds: .28,
		click: .4,
		clickDur: .007,
		bright: .35,
		modes: [
			[
				210 + Math.random() * 30,
				.5,
				.1
			],
			[
				430,
				.22,
				.07
			],
			[
				860,
				.1,
				.04
			]
		]
	}));
	shots("fork", 8, () => renderShot(sr, {
		seconds: 1.05,
		click: .55,
		clickDur: .003,
		bright: .08,
		modes: [
			[
				1180 + Math.random() * 200,
				.22,
				.7
			],
			[
				1760,
				.16,
				.55
			],
			[
				2640,
				.1,
				.4
			],
			[
				3520,
				.06,
				.28
			]
		]
	}));
	shots("clip", 8, () => renderShot(sr, {
		seconds: .09,
		click: .8,
		clickDur: .002,
		bright: .1,
		modes: [[
			1800 + Math.random() * 900,
			.35,
			.03
		]]
	}));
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
function fieldRain(sr, heavy) {
	const n = Math.floor(sr * (heavy ? 8 : 10));
	const out = new Float32Array(n);
	let hiss = 0;
	const coef = Math.exp(-2 * Math.PI * (heavy ? 1800 : 4200) / sr);
	const rate = heavy ? .018 : .0022;
	for (let i = 0; i < n; i++) {
		const white = Math.random() * 2 - 1;
		hiss = hiss * coef + white * (1 - coef);
		out[i] = hiss * (heavy ? .34 : .07);
		if (Math.random() < rate) {
			let amp = (heavy ? .22 : .4) + Math.random() * .45;
			const freq = (heavy ? 500 : 1500) + Math.random() * (heavy ? 1100 : 2200);
			let phase = 0;
			const damp = Math.exp(-1 / (sr * (heavy ? .018 : .01)));
			for (let k = 0; k < 1400 && i + k < n; k++) {
				phase += 2 * Math.PI * freq / sr;
				out[i + k] += (Math.sin(phase) * .45 + (Math.random() * 2 - 1) * .25) * amp;
				amp *= damp;
			}
		}
	}
	return finish(loopify(out, sr), heavy ? .78 : .6);
}
function gust(sr) {
	const n = Math.floor(sr * 12);
	const out = new Float32Array(n);
	let low = 0;
	let air = 0;
	const lowCoef = Math.exp(-2 * Math.PI * 280 / sr);
	const airCoef = Math.exp(-2 * Math.PI * 1600 / sr);
	let env = .3;
	let target = .3;
	for (let i = 0; i < n; i++) {
		if (i % 5e3 === 0) target = .12 + Math.random() * .88;
		env += (target - env) * 35e-5;
		const white = Math.random() * 2 - 1;
		low = low * lowCoef + white * (1 - lowCoef);
		air = air * airCoef + white * (1 - airCoef);
		out[i] = low * env * .9 + (white - air) * env * .12;
	}
	return finish(loopify(out, sr), .72);
}
function rumble(sr, far) {
	const seconds = far ? 2.8 + Math.random() * 1.4 : 1.5;
	const n = Math.floor(sr * seconds);
	const out = new Float32Array(n);
	let low = 0;
	const coef = Math.exp(-2 * Math.PI * (far ? 160 : 700) / sr);
	const crack = far ? 0 : Math.floor(sr * .03);
	for (let i = 0; i < n; i++) {
		const t = i / sr;
		const env = Math.exp(-t / (far ? 1.15 : .5)) * (1 - Math.exp(-t / .03));
		const white = Math.random() * 2 - 1;
		low = low * coef + white * (1 - coef);
		out[i] = low * env;
		if (!far && i < crack) out[i] += white * (1 - i / crack);
	}
	let phase = 0;
	const freq = far ? 42 + Math.random() * 18 : 68;
	for (let i = 0; i < n; i++) {
		phase += 2 * Math.PI * freq / sr;
		out[i] += Math.sin(phase) * Math.exp(-i / sr / (far ? 1.5 : .45)) * (far ? .6 : .28);
	}
	return finish(out, .9);
}
function pick(sr, kind) {
	const spec = {
		metal: {
			rate: 12,
			bright: 5400,
			grain: .01,
			body: 2100,
			ping: .22,
			steady: false
		},
		wood: {
			rate: 6,
			bright: 1600,
			grain: .032,
			body: 380,
			ping: 0,
			steady: false
		},
		bamboo: {
			rate: 8,
			bright: 2400,
			grain: .018,
			body: 880,
			ping: .05,
			steady: false
		},
		spoon: {
			rate: 4,
			bright: 2e3,
			grain: .046,
			body: 640,
			ping: .1,
			steady: false
		},
		swab: {
			rate: 18,
			bright: 3600,
			grain: .022,
			body: 480,
			ping: 0,
			steady: false
		},
		plastic: {
			rate: 14,
			bright: 4200,
			grain: .007,
			body: 1400,
			ping: .04,
			steady: false
		},
		loop: {
			rate: 5.5,
			bright: 3e3,
			grain: .028,
			body: 760,
			ping: .06,
			steady: true
		},
		feather: {
			rate: 4,
			bright: 6200,
			grain: .012,
			body: 240,
			ping: 0,
			steady: false
		}
	}[kind];
	const n = Math.floor(sr * 2.8);
	const out = new Float32Array(n);
	let next = 0;
	let state = 0;
	const coef = Math.exp(-2 * Math.PI * spec.bright / sr);
	const bodyCoef = Math.exp(-2 * Math.PI * spec.body / sr);
	let body = 0;
	for (let i = 0; i < n; i++) {
		if (i >= next) {
			const len = Math.floor(sr * spec.grain * (spec.steady ? 1 : .6 + Math.random()));
			const amp = (kind === "feather" ? .15 : .35) + Math.random() * (kind === "swab" ? .25 : .65);
			for (let k = 0; k < len && i + k < n; k++) {
				const env = Math.sin(k / len * Math.PI);
				out[i + k] += (Math.random() * 2 - 1) * amp * env;
			}
			if (spec.ping > 0 && Math.random() < .45) {
				let phase = 0;
				let level = spec.ping;
				const freq = spec.body * (1.4 + Math.random() * .4);
				const damp = Math.exp(-1 / (sr * .03));
				for (let k = 0; k < len * 2 && i + k < n; k++) {
					phase += 2 * Math.PI * freq / sr;
					out[i + k] += Math.sin(phase) * level;
					level *= damp;
				}
			}
			const gap = spec.steady ? 1 : .35 + Math.random();
			next = i + Math.floor(sr / spec.rate * gap);
		}
		state = state * coef + out[i] * (1 - coef);
		body = body * bodyCoef + out[i] * (1 - bodyCoef);
		const soft = kind === "swab" || kind === "feather" ? .35 : .15;
		out[i] = state * (1 - soft) + body * soft;
	}
	return finish(loopify(out, sr), kind === "feather" ? .55 : .82);
}
function grit(sr, seconds, rate, bright) {
	const n = Math.floor(sr * seconds);
	const out = new Float32Array(n);
	let next = 0;
	let state = 0;
	const coef = Math.exp(-2 * Math.PI * bright / sr);
	for (let i = 0; i < n; i++) {
		if (i >= next) {
			const len = Math.floor(sr * (.006 + Math.random() * .035));
			const amp = .25 + Math.random() * .75;
			for (let k = 0; k < len && i + k < n; k++) out[i + k] += (Math.random() * 2 - 1) * amp * Math.sin(k / len * Math.PI);
			next = i + Math.floor(sr / rate * (.3 + Math.random()));
		}
		state = state * coef + out[i] * (1 - coef);
		out[i] = state;
	}
	return finish(loopify(out, sr), .8);
}
function breath(sr, seconds, cut, air) {
	const n = Math.floor(sr * seconds);
	const out = new Float32Array(n);
	let hp = 0;
	const coef = Math.exp(-2 * Math.PI * cut / sr);
	for (let i = 0; i < n; i++) {
		const cycle = i / sr / seconds;
		let env = 0;
		if (cycle < .12) env = cycle / .12;
		else if (cycle < .58) env = (1 - (cycle - .12) / .46) ** 1.35;
		const white = Math.random() * 2 - 1;
		hp = hp * coef + white * (1 - coef);
		out[i] = (white - hp) * env * air + hp * env * (1 - air) * .35;
	}
	return finish(loopify(out, sr), .78);
}
function ocean(sr) {
	const seconds = 8;
	const n = Math.floor(sr * seconds);
	const out = new Float32Array(n);
	let low = 0;
	const coef = Math.exp(-2 * Math.PI * 380 / sr);
	for (let i = 0; i < n; i++) {
		const t = i / sr;
		const swell = .28 + .72 * Math.max(0, Math.sin(t / seconds * Math.PI * 2)) ** 1.5;
		const white = Math.random() * 2 - 1;
		low = low * coef + white * (1 - coef);
		out[i] = low * swell;
	}
	return finish(loopify(out, sr), .72);
}
function forest(sr) {
	const n = Math.floor(sr * 7);
	const out = new Float32Array(n);
	let low = 0;
	const coef = Math.exp(-2 * Math.PI * 700 / sr);
	for (let i = 0; i < n; i++) {
		const white = Math.random() * 2 - 1;
		low = low * coef + white * (1 - coef);
		out[i] = low * .12;
	}
	for (let k = 0; k < 5; k++) {
		const at = Math.floor(Math.random() * (n - sr));
		const f = 1400 + Math.random() * 1800;
		let phase = 0;
		const len = Math.floor(sr * (.08 + Math.random() * .16));
		for (let i = 0; i < len; i++) {
			const env = Math.sin(i / len * Math.PI);
			phase += 2 * Math.PI * (f + Math.sin(i / 40) * 80) / sr;
			out[at + i] += Math.sin(phase) * env * .18;
		}
	}
	return finish(loopify(out, sr), .7);
}
function night(sr) {
	const n = Math.floor(sr * 4);
	const out = new Float32Array(n);
	for (let k = 0; k < 18; k++) {
		const at = Math.floor(Math.random() * (n - 800));
		const f = 3200 + Math.random() * 2200;
		let phase = 0;
		const len = Math.floor(sr * .045);
		for (let i = 0; i < len; i++) {
			phase += 2 * Math.PI * f / sr;
			const env = Math.sin(i / len * Math.PI);
			out[at + i] += Math.sin(phase) * env * .22;
		}
	}
	return finish(loopify(out, sr), .65);
}
function stream(sr) {
	const n = Math.floor(sr * 4);
	const out = new Float32Array(n);
	let mid = 0;
	const coef = Math.exp(-2 * Math.PI * 900 / sr);
	for (let i = 0; i < n; i++) {
		const white = Math.random() * 2 - 1;
		mid = mid * coef + white * (1 - coef);
		out[i] = mid * .45;
		if (Math.random() < .01) {
			let amp = .2 + Math.random() * .4;
			const f = 500 + Math.random() * 700;
			let phase = 0;
			const damp = Math.exp(-1 / (sr * .04));
			for (let k = 0; k < 700 && i + k < n; k++) {
				phase += 2 * Math.PI * f / sr;
				out[i + k] += Math.sin(phase) * amp * .25;
				amp *= damp;
			}
		}
	}
	return finish(loopify(out, sr), .7);
}
function clamp(n, min, max) {
	return Math.min(max, Math.max(min, n));
}
function place(u, v, width) {
	const uu = clamp(u, -1.25, 1.25);
	const vv = clamp(v, -1.15, 1.15);
	const az = uu / 1.2 * (Math.PI / 2) * (.45 + width * .7);
	const el = -vv * .38;
	const dl = Math.hypot(uu + .82, vv);
	const dr = Math.hypot(uu - .82, vv);
	const close = 1 / (1 + 1.35 * Math.min(dl, dr) ** 2);
	const c = Math.cos(el);
	return {
		x: Math.sin(az) * c,
		y: Math.sin(el),
		z: -Math.cos(az) * c,
		gain: .42 + .7 * close,
		prox: 8 * close * close,
		pan: clamp(uu / 1.2, -1, 1) * width,
		left: clamp(.5 - uu * .45, 0, 1) * (.35 + .65 * close),
		right: clamp(.5 + uu * .45, 0, 1) * (.35 + .65 * close)
	};
}
var Bus = class {
	input;
	prox;
	panner;
	out;
	pan;
	constructor(ctx, dest, room) {
		this.input = ctx.createGain();
		this.prox = ctx.createBiquadFilter();
		this.prox.type = "lowshelf";
		this.prox.frequency.value = 180;
		this.panner = ctx.createPanner();
		this.panner.panningModel = "HRTF";
		this.panner.distanceModel = "linear";
		this.panner.refDistance = 1;
		this.panner.maxDistance = 1e4;
		this.panner.rolloffFactor = 0;
		this.pan = ctx.createStereoPanner();
		this.out = ctx.createGain();
		this.input.connect(this.prox);
		this.prox.connect(this.panner);
		this.panner.connect(this.pan);
		this.pan.connect(this.out);
		this.out.connect(dest);
		const send = ctx.createGain();
		send.gain.value = .9;
		this.out.connect(send);
		send.connect(room);
	}
	set(space, when, glide) {
		const set = (param, value) => {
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
		set(this.out.gain, space.gain);
		set(this.pan.pan, space.pan);
	}
	setHrtf(on) {
		this.panner.panningModel = on ? "HRTF" : "equalpower";
	}
};
function roomBuffer(ctx) {
	const n = Math.floor(ctx.sampleRate * .48);
	const buffer = ctx.createBuffer(2, n, ctx.sampleRate);
	for (let channel = 0; channel < 2; channel++) {
		const data = buffer.getChannelData(channel);
		let low = 0;
		for (let i = 0; i < n; i++) {
			const t = i / ctx.sampleRate;
			const white = Math.random() * 2 - 1;
			low += (white - low) * .18;
			const early = i < ctx.sampleRate * .028 && Math.random() > .992 ? white * .45 : 0;
			data[i] = (low * .65 + early) * Math.exp(-t / .11);
		}
	}
	return buffer;
}
var PlayEngine = class {
	ctx = null;
	banks = null;
	buses = [];
	nextBus = 0;
	master = null;
	wet = null;
	softFilter = null;
	micLow = null;
	micHigh = null;
	micPeak = null;
	texture = {
		src: null,
		filter: null,
		gain: null,
		bus: null,
		bank: ""
	};
	wash = {
		src: null,
		filter: null,
		gain: null,
		bus: null,
		bank: ""
	};
	amb = /* @__PURE__ */ new Map();
	mix = {
		volume: .72,
		width: .78,
		room: .22,
		soft: .28
	};
	trigger = TRIGGER_BY_ID.wood;
	lastShot = -1;
	holding = false;
	holdU = 0;
	holdV = 0;
	rollTimer = 0;
	speed = 0;
	u = 0;
	v = 0;
	popU = 9;
	popV = 9;
	pumping = false;
	orbit = 0;
	depth = .82;
	fore = .8;
	thunderLevel = 0;
	thunderAt = 0;
	washId = null;
	washLevel = 0;
	washU = -.35;
	spaceMode = "3d";
	micId = "ku100";
	rec = null;
	recChunks = [];
	recDest = null;
	recMime = "audio/webm";
	wavProc = null;
	wavMute = null;
	wavL = [];
	wavR = [];
	ears = {
		left: 0,
		right: 0
	};
	pose = {
		u: 0,
		v: 0
	};
	ready = false;
	recording = false;
	unlock() {
		if (this.ctx) {
			if (this.ctx.state !== "running") this.ctx.resume();
			return;
		}
		const Ctor = window.AudioContext || window.webkitAudioContext;
		if (!Ctor) throw new Error("เบราว์เซอร์นี้ไม่รองรับเสียง");
		const ctx = new Ctor({ latencyHint: "interactive" });
		this.ctx = ctx;
		this.banks = buildBanks(ctx);
		const listener = ctx.listener;
		listener.positionX.value = 0;
		listener.positionY.value = 0;
		listener.positionZ.value = 0;
		listener.forwardZ.value = -1;
		listener.upY.value = 1;
		const wet = ctx.createGain();
		wet.gain.value = this.mix.room * .35;
		const convolver = ctx.createConvolver();
		convolver.buffer = roomBuffer(ctx);
		const soft = ctx.createBiquadFilter();
		soft.type = "lowpass";
		soft.frequency.value = 18e3 - this.mix.soft * 12e3;
		const comp = ctx.createDynamicsCompressor();
		comp.threshold.value = -14;
		comp.knee.value = 12;
		comp.ratio.value = 2.2;
		comp.attack.value = .004;
		comp.release.value = .18;
		const micLow = ctx.createBiquadFilter();
		micLow.type = "lowshelf";
		const micHigh = ctx.createBiquadFilter();
		micHigh.type = "highshelf";
		const micPeak = ctx.createBiquadFilter();
		micPeak.type = "peaking";
		micPeak.Q.value = .8;
		const master = ctx.createGain();
		master.gain.value = this.mix.volume;
		wet.connect(convolver);
		convolver.connect(soft);
		soft.connect(comp);
		comp.connect(micLow);
		micLow.connect(micHigh);
		micHigh.connect(micPeak);
		micPeak.connect(master);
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
		this.texture.gain.gain.value = 1e-4;
		this.texture.filter.connect(this.texture.gain);
		this.texture.gain.connect(this.texture.bus.input);
		this.wash.bus = new Bus(ctx, soft, wet);
		this.wash.filter = ctx.createBiquadFilter();
		this.wash.filter.type = "lowpass";
		this.wash.filter.frequency.value = 1800;
		this.wash.gain = ctx.createGain();
		this.wash.gain.gain.value = 1e-4;
		this.wash.filter.connect(this.wash.gain);
		this.wash.gain.connect(this.wash.bus.input);
		for (const bed of AMBIENCE) this.startAmb(bed.id);
		this.applyMic(ctx.currentTime);
		this.applyWash(true);
		this.ready = true;
		this.pump();
		ctx.resume();
	}
	setMix(partial) {
		this.mix = {
			...this.mix,
			...partial
		};
		if (!this.ctx || !this.master || !this.wet || !this.softFilter) return;
		const now = this.ctx.currentTime;
		this.master.gain.setTargetAtTime(clamp(this.mix.volume, .02, 1), now, .04);
		this.wet.gain.setTargetAtTime(this.mix.room * .4, now, .05);
		this.softFilter.frequency.setTargetAtTime(17e3 - this.mix.soft * 12500, now, .05);
	}
	setSpace(mode) {
		this.spaceMode = mode;
	}
	setDepth(amount) {
		this.depth = clamp(amount, 0, 1);
		if (this.ctx) this.applyMic(this.ctx.currentTime);
	}
	setForeground(amount) {
		this.fore = clamp(amount, 0, 1);
	}
	setWash(id, level) {
		const next = id && TRIGGER_BY_ID[id]?.texture ? id : null;
		const changed = next !== this.washId;
		this.washId = next;
		this.washLevel = clamp(level, 0, 1);
		this.applyWash(changed);
	}
	setMic(id) {
		this.micId = id;
		if (this.ctx) this.applyMic(this.ctx.currentTime);
	}
	applyMic(now) {
		const mic = MIC_BY_ID[this.micId];
		if (!this.micLow || !this.micHigh || !this.micPeak) return;
		this.micLow.frequency.setTargetAtTime(mic.lowF, now, .05);
		this.micLow.gain.setTargetAtTime(mic.low, now, .05);
		this.micHigh.frequency.setTargetAtTime(mic.highF, now, .05);
		this.micHigh.gain.setTargetAtTime(mic.high, now, .05);
		this.micPeak.frequency.setTargetAtTime(mic.peakF, now, .05);
		this.micPeak.gain.setTargetAtTime(mic.peak, now, .05);
		const hrtf = mic.hrtf && this.depth > .08;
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
		const mime = [
			"audio/webm;codecs=opus",
			"audio/webm",
			"audio/mp4"
		].find((type) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(type));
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
				const right = event.inputBuffer.numberOfChannels > 1 ? event.inputBuffer.getChannelData(1) : event.inputBuffer.getChannelData(0);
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
		const finish = (blob) => {
			this.clearRec();
			const ext = mime.includes("mp4") ? "m4a" : mime.includes("wav") ? "wav" : "webm";
			return {
				blob,
				name: `auris-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 16).replace(/[:T]/g, "-")}.${ext}`
			};
		};
		if (this.rec) {
			const rec = this.rec;
			return new Promise((resolve) => {
				rec.onstop = () => resolve(finish(new Blob(this.recChunks, { type: mime })));
				if (rec.state !== "inactive") rec.stop();
				else resolve(finish(new Blob(this.recChunks, { type: mime })));
			});
		}
		const blob = encodeWav(merge(this.wavL), merge(this.wavR), this.ctx?.sampleRate ?? 48e3);
		return Promise.resolve(finish(blob));
	}
	clearRec() {
		this.recording = false;
		try {
			this.recDest?.disconnect();
		} catch {}
		try {
			this.wavProc?.disconnect();
			this.wavMute?.disconnect();
		} catch {}
		this.rec = null;
		this.recDest = null;
		this.wavProc = null;
		this.wavMute = null;
		this.recChunks = [];
		this.wavL = [];
		this.wavR = [];
	}
	fadeOut(seconds) {
		if (!this.ctx || !this.master) return;
		const now = this.ctx.currentTime;
		const current = Math.max(1e-4, this.master.gain.value);
		this.master.gain.cancelScheduledValues(now);
		this.master.gain.setValueAtTime(current, now);
		this.master.gain.linearRampToValueAtTime(1e-4, now + seconds);
	}
	setTrigger(id) {
		const next = TRIGGER_BY_ID[id];
		if (!next) return;
		this.trigger = next;
		this.speed = 0;
		this.applyTexture(true);
	}
	current() {
		return this.trigger;
	}
	press(u, v) {
		this.unlock();
		this.holding = true;
		this.holdU = u;
		this.holdV = v;
		this.u = u;
		this.v = v;
		if (this.trigger.kind !== "texture") this.shot(u, v, 1);
		else this.speed = Math.max(this.speed, .25);
		this.armRoll();
		this.applyTexture(false);
	}
	move(u, v, speed, buttons) {
		if (!this.ctx) return;
		this.u = u;
		this.v = v;
		if (buttons) {
			this.holdU = u;
			this.holdV = v;
			this.holding = true;
		}
		this.speed = Math.max(speed * 5.5, this.speed * .6);
		const travelled = Math.hypot(u - this.popU, v - this.popV);
		if ((this.trigger.dragPops || this.trigger.kind === "mixed" && speed > .045) && travelled > .11) {
			this.popU = u;
			this.popV = v;
			this.shot(u, v, this.trigger.dragPops ? .75 : .55);
		}
		this.applyTexture(false);
	}
	up() {
		this.holding = false;
		window.clearTimeout(this.rollTimer);
		this.speed *= .3;
		this.applyTexture(false);
	}
	tapAt(u, v, level = 1) {
		this.unlock();
		this.u = u;
		this.v = v;
		this.shot(u, v, level);
	}
	strokeAt(u, v, speed) {
		this.unlock();
		this.u = u;
		this.v = v;
		this.speed = speed;
		this.applyTexture(false);
	}
	setAmbience(id, level) {
		this.unlock();
		if (id === "thunder") {
			this.thunderLevel = clamp(level, 0, 1);
			if (this.thunderAt <= 0) this.thunderAt = 500;
			return;
		}
		const node = this.amb.get(id);
		if (!node || !this.ctx) return;
		node.gain.gain.setTargetAtTime(clamp(level, 0, 1) * .55, this.ctx.currentTime, .08);
	}
	shot(u, v, level) {
		const ctx = this.ctx;
		const banks = this.banks;
		const id = this.trigger.shot;
		if (!ctx || !banks || !id) return;
		const bank = banks.get(id);
		if (!bank || bank.shots.length === 0) return;
		let index = Math.random() * bank.shots.length | 0;
		if (index === this.lastShot) index = (index + 1) % bank.shots.length;
		this.lastShot = index;
		const bus = this.buses[this.nextBus++ % this.buses.length];
		const space = this.shape(u, v);
		const when = ctx.currentTime + .008;
		bus.set(space, when, 0);
		this.followEars(space);
		const src = ctx.createBufferSource();
		src.buffer = bank.shots[index];
		const gain = ctx.createGain();
		const peak = this.trigger.gain * this.fore * level * (.82 + Math.random() * .28);
		gain.gain.setValueAtTime(peak, when);
		src.connect(gain);
		gain.connect(bus.input);
		src.start(when);
		src.stop(when + src.buffer.duration + .02);
		src.onended = () => {
			src.disconnect();
			gain.disconnect();
		};
	}
	shape(u, v, commit = true) {
		let uu = u;
		let vv = v;
		let gainMul = 1;
		if (this.spaceMode === "8d") {
			const angle = this.orbit;
			uu = Math.cos(angle) * .76 + u * .22;
			vv = Math.sin(angle) * .2 + v * .12;
		} else if (this.spaceMode === "12d") {
			const angle = this.orbit;
			const near = .5 + .5 * Math.sin(angle * .23);
			uu = Math.sin(angle) * (.48 + .55 * near) + u * .16;
			vv = Math.sin(angle * .41) * .72 + v * .16;
			gainMul = .68 + .55 * near;
		}
		if (commit) this.pose = {
			u: uu,
			v: vv
		};
		const mic = MIC_BY_ID[this.micId];
		const depth = mic.hrtf ? this.depth : Math.min(this.depth, .25);
		const spread = .15 + .85 * depth;
		const space = place(uu * spread, vv * spread, this.mix.width * mic.width);
		space.prox *= mic.prox * depth;
		space.gain *= mic.gain * gainMul;
		space.pan *= .4 + .6 * depth;
		return space;
	}
	followEars(space) {
		this.ears.left += (space.left - this.ears.left) * .45;
		this.ears.right += (space.right - this.ears.right) * .45;
	}
	applyTexture(force) {
		const ctx = this.ctx;
		const banks = this.banks;
		const id = this.trigger.texture;
		if (!ctx || !banks || !this.texture.gain || !this.texture.filter || !this.texture.bus) return;
		if (!id) {
			this.texture.gain.gain.setTargetAtTime(1e-4, ctx.currentTime, .05);
			return;
		}
		if (force || this.texture.bank !== id) {
			this.texture.bank = id;
			const bank = banks.get(id);
			if (bank?.loop) {
				try {
					this.texture.src?.stop();
				} catch {}
				const src = ctx.createBufferSource();
				src.buffer = bank.loop;
				src.loop = true;
				src.connect(this.texture.filter);
				src.start();
				this.texture.src = src;
			}
		}
		const moving = this.speed > .08;
		const amount = moving ? this.trigger.gain * this.fore * clamp(.25 + this.speed, .25, 1.15) : 1e-4;
		const bright = (this.trigger.tone ?? 900) + this.speed * (this.trigger.tone ? 2200 : 5200);
		const now = ctx.currentTime;
		this.texture.gain.gain.setTargetAtTime(Math.max(1e-4, amount), now, moving ? .03 : .08);
		this.texture.filter.frequency.setTargetAtTime(clamp(bright, 280, 12e3), now, .05);
		const focused = this.trigger.id === "ear" || this.trigger.id.startsWith("ear-") || this.trigger.id === "scratch" || this.trigger.id === "file";
		this.texture.filter.Q.setTargetAtTime(focused ? 2.2 : .7, now, .05);
		const space = this.shape(this.u, this.v);
		this.texture.bus.set(space, now, .04);
		if (moving) this.followEars(space);
	}
	applyWash(force) {
		const ctx = this.ctx;
		const banks = this.banks;
		const id = this.washId;
		if (!ctx || !banks || !this.wash.gain || !this.wash.filter || !this.wash.bus) return;
		const def = id ? TRIGGER_BY_ID[id] : void 0;
		if (!def?.texture || this.washLevel < .02) {
			this.wash.gain.gain.setTargetAtTime(1e-4, ctx.currentTime, .12);
			return;
		}
		if (force || this.wash.bank !== def.texture) {
			this.wash.bank = def.texture;
			const bank = banks.get(def.texture);
			if (bank?.loop) {
				try {
					this.wash.src?.stop();
				} catch {}
				const src = ctx.createBufferSource();
				src.buffer = bank.loop;
				src.loop = true;
				src.connect(this.wash.filter);
				src.start();
				this.wash.src = src;
			}
		}
		const breath = .65 + .35 * Math.sin(ctx.currentTime * .35);
		const now = ctx.currentTime;
		this.wash.gain.gain.setTargetAtTime(def.gain * this.washLevel * breath, now, .15);
		this.wash.filter.frequency.setTargetAtTime(def.tone ?? 1600, now, .1);
		this.wash.bus.set(this.shape(this.washU, Math.sin(ctx.currentTime * .2) * .12, false), now, .12);
	}
	tickThunder() {
		if (this.thunderLevel < .02 || !this.ctx || !this.banks || !this.softFilter) return;
		this.thunderAt -= 40;
		if (this.thunderAt > 0) return;
		const clap = Math.random() < .28 * this.thunderLevel;
		const bank = this.banks.get(clap ? "thunder-clap" : "thunder-far");
		const shot = bank?.shots[Math.random() * (bank.shots.length || 1) | 0];
		if (!shot) return;
		const src = this.ctx.createBufferSource();
		src.buffer = shot;
		const low = this.ctx.createBiquadFilter();
		low.type = "lowpass";
		low.frequency.value = clap ? 1600 + Math.random() * 1400 : 240 + Math.random() * 180;
		const pan = this.ctx.createStereoPanner();
		pan.pan.value = (Math.random() * 2 - 1) * .6;
		const gain = this.ctx.createGain();
		gain.gain.value = (clap ? .62 : .38) * this.thunderLevel * (.65 + Math.random() * .45);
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
		const gap = (5e3 + Math.random() * 16e3) / (.3 + this.thunderLevel);
		this.thunderAt = gap;
	}
	armRoll() {
		window.clearTimeout(this.rollTimer);
		const roll = this.trigger.roll;
		if (!roll || this.trigger.kind === "texture") return;
		const tick = () => {
			if (!this.holding) return;
			this.shot(this.holdU + (Math.random() - .5) * .05, this.holdV + (Math.random() - .5) * .04, .72);
			this.rollTimer = window.setTimeout(tick, roll[0] + Math.random() * (roll[1] - roll[0]));
		};
		this.rollTimer = window.setTimeout(tick, roll[0]);
	}
	startAmb(id) {
		const ctx = this.ctx;
		const bank = this.banks?.get(id);
		if (!ctx || !bank?.loop || !this.softFilter) return;
		const src = ctx.createBufferSource();
		src.buffer = bank.loop;
		src.loop = true;
		const gain = ctx.createGain();
		gain.gain.value = 1e-4;
		src.connect(gain);
		gain.connect(this.softFilter);
		src.start();
		this.amb.set(id, {
			gain,
			src
		});
	}
	pump() {
		if (this.pumping) return;
		this.pumping = true;
		const loop = () => {
			if (this.spaceMode === "8d") this.orbit += .02;
			else if (this.spaceMode === "12d") this.orbit += .034;
			this.speed *= .86;
			if (this.speed < .02) this.speed = 0;
			this.washU = clamp(this.washU + (Math.random() - .48) * .03, -.92, .92);
			this.applyTexture(false);
			this.applyWash(false);
			this.tickThunder();
			this.ears.left *= .94;
			this.ears.right *= .94;
			window.setTimeout(loop, 40);
		};
		loop();
	}
};
var player = new PlayEngine();
function merge(chunks) {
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
function encodeWav(left, right, sampleRate) {
	const count = Math.min(left.length, right.length);
	const buffer = new ArrayBuffer(44 + count * 4);
	const view = new DataView(buffer);
	const write = (offset, text) => {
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
var W = 360;
var H = 250;
var CX = 180;
var CY = 128;
function fromEvent(svg, event) {
	const rect = svg.getBoundingClientRect();
	const x = (event.clientX - rect.left) / rect.width * W;
	const y = (event.clientY - rect.top) / rect.height * H;
	return {
		x,
		y,
		u: (x - CX) / 108,
		v: (y - CY) / 108
	};
}
function StageView({ label, onGesture }) {
	const svgRef = (0, import_react.useRef)(null);
	const leftRef = (0, import_react.useRef)(null);
	const rightRef = (0, import_react.useRef)(null);
	const ripplesRef = (0, import_react.useRef)(null);
	const dotRef = (0, import_react.useRef)(null);
	const orbitRef = (0, import_react.useRef)(null);
	const ripples = (0, import_react.useRef)([]);
	const last = (0, import_react.useRef)({
		u: 0,
		v: 0,
		t: 0
	});
	const active = (0, import_react.useRef)(false);
	const gestureRef = (0, import_react.useRef)(onGesture);
	gestureRef.current = onGesture;
	(0, import_react.useEffect)(() => {
		let frame = 0;
		const draw = () => {
			frame = requestAnimationFrame(draw);
			const now = performance.now();
			leftRef.current?.setAttribute("opacity", (.28 + player.ears.left * .85).toFixed(3));
			rightRef.current?.setAttribute("opacity", (.28 + player.ears.right * .85).toFixed(3));
			if (orbitRef.current) {
				const moving = player.spaceMode !== "3d";
				orbitRef.current.setAttribute("opacity", moving ? "0.9" : "0");
				orbitRef.current.setAttribute("cx", (CX + player.pose.u * 108).toFixed(1));
				orbitRef.current.setAttribute("cy", (CY + player.pose.v * 108).toFixed(1));
			}
			const group = ripplesRef.current;
			if (!group) return;
			ripples.current = ripples.current.filter((ripple) => now - ripple.born < 700);
			const nodes = [...group.querySelectorAll("circle")];
			ripples.current.forEach((ripple, index) => {
				const age = (now - ripple.born) / 700;
				let node = nodes[index];
				if (!node) {
					node = document.createElementNS("http://www.w3.org/2000/svg", "circle");
					node.setAttribute("fill", "none");
					node.setAttribute("stroke", "var(--color-copper)");
					group.appendChild(node);
				}
				node.setAttribute("cx", (CX + ripple.u * 108).toFixed(1));
				node.setAttribute("cy", (CY + ripple.v * 108).toFixed(1));
				node.setAttribute("r", (6 + age * 36).toFixed(1));
				node.setAttribute("stroke-opacity", (1 - age).toFixed(3));
			});
			nodes.slice(ripples.current.length).forEach((node) => node.remove());
		};
		frame = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(frame);
	}, []);
	const read = (event) => {
		const svg = svgRef.current;
		if (!svg) return null;
		const point = fromEvent(svg, event);
		const now = performance.now();
		const dt = Math.max(8, now - last.current.t);
		const speed = Math.hypot(point.u - last.current.u, point.v - last.current.v) / (dt / 16);
		last.current = {
			u: point.u,
			v: point.v,
			t: now
		};
		if (dotRef.current) {
			dotRef.current.setAttribute("cx", point.x.toFixed(1));
			dotRef.current.setAttribute("cy", point.y.toFixed(1));
			dotRef.current.setAttribute("opacity", "1");
		}
		return {
			...point,
			speed
		};
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		ref: svgRef,
		viewBox: `0 0 ${W} ${H}`,
		className: "h-64 w-full touch-none select-none sm:h-72",
		role: "application",
		"aria-label": label,
		onPointerDown: (event) => {
			const point = read(event);
			if (!point) return;
			event.currentTarget.setPointerCapture(event.pointerId);
			active.current = true;
			ripples.current.push({
				u: point.u,
				v: point.v,
				born: performance.now()
			});
			gestureRef.current("down");
			player.press(point.u, point.v);
		},
		onPointerMove: (event) => {
			const point = read(event);
			if (!point) return;
			const buttons = active.current || (event.buttons & 1) === 1;
			if (!buttons && point.speed < .01) return;
			if (buttons || point.speed > .02) gestureRef.current("move");
			player.move(point.u, point.v, point.speed, buttons);
		},
		onPointerUp: () => {
			active.current = false;
			player.up();
		},
		onPointerCancel: () => {
			active.current = false;
			player.up();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
				id: "table",
				cx: "50%",
				cy: "45%",
				r: "65%",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: "var(--color-surface-2)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: "var(--color-bg)"
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: W,
				height: H,
				rx: "28",
				fill: "url(#table)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: CX,
				cy: "210",
				rx: "120",
				ry: "16",
				fill: "var(--color-bg)",
				opacity: "0.45"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: CX,
				cy: CY,
				r: "58",
				fill: "none",
				stroke: "var(--color-line)",
				strokeWidth: "1.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: CX,
				cy: CY,
				r: "34",
				fill: "var(--color-bg)",
				stroke: "var(--color-fg)",
				strokeOpacity: "0.35"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				ref: leftRef,
				cx: "108",
				cy: CY,
				rx: "18",
				ry: "30",
				fill: "var(--color-copper)",
				opacity: "0.28"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "108",
				cy: CY,
				rx: "11",
				ry: "20",
				fill: "none",
				stroke: "var(--color-fg)",
				strokeOpacity: "0.7"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				ref: rightRef,
				cx: "252",
				cy: CY,
				rx: "18",
				ry: "30",
				fill: "var(--color-copper)",
				opacity: "0.28"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "252",
				cy: CY,
				rx: "11",
				ry: "20",
				fill: "none",
				stroke: "var(--color-fg)",
				strokeOpacity: "0.7"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: CX,
				cy: CY,
				r: "7",
				fill: "var(--color-copper)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "108",
				y: "214",
				textAnchor: "middle",
				fill: "var(--color-muted)",
				fontSize: "13",
				fontFamily: "Sarabun, sans-serif",
				children: "ซ้าย"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "252",
				y: "214",
				textAnchor: "middle",
				fill: "var(--color-muted)",
				fontSize: "13",
				fontFamily: "Sarabun, sans-serif",
				children: "ขวา"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: CX,
				y: "28",
				textAnchor: "middle",
				fill: "var(--color-muted)",
				fontSize: "12",
				fontFamily: "Sarabun, sans-serif",
				children: "ไมค์หุ่น"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { ref: ripplesRef }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				ref: orbitRef,
				cx: CX,
				cy: CY,
				r: "7",
				fill: "none",
				stroke: "var(--color-copper)",
				strokeWidth: "2",
				opacity: "0"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				ref: dotRef,
				cx: CX,
				cy: CY,
				r: "5",
				fill: "var(--color-fg)",
				opacity: "0"
			})
		]
	});
}
var KEY = "auris-stage-v3";
var TIMERS = [
	15,
	30,
	45,
	60
];
function blankAmb() {
	return Object.fromEntries(AMBIENCE.map((item) => [item.id, 0]));
}
function load() {
	const base = {
		trigger: "wood",
		volume: .72,
		width: .78,
		room: .22,
		soft: .28,
		space: "3d",
		mic: "ku100",
		amb: blankAmb(),
		depth: .82,
		fore: .75
	};
	if (typeof window === "undefined") return base;
	try {
		const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
		return {
			...base,
			...raw,
			trigger: raw.trigger && TRIGGER_BY_ID[raw.trigger] ? raw.trigger : base.trigger,
			space: raw.space === "8d" || raw.space === "12d" ? raw.space : "3d",
			mic: raw.mic && MICS.some((item) => item.id === raw.mic) ? raw.mic : "ku100",
			amb: {
				...base.amb,
				...raw.amb ?? {}
			},
			depth: typeof raw.depth === "number" ? raw.depth : base.depth,
			fore: typeof raw.fore === "number" ? raw.fore : base.fore
		};
	} catch {
		return base;
	}
}
function Studio() {
	const saved = load();
	const [triggerId, setTriggerId] = (0, import_react.useState)(saved.trigger);
	const [volume, setVolume] = (0, import_react.useState)(saved.volume);
	const [width, setWidth] = (0, import_react.useState)(saved.width);
	const [room, setRoom] = (0, import_react.useState)(saved.room);
	const [soft, setSoft] = (0, import_react.useState)(saved.soft);
	const [space, setSpace] = (0, import_react.useState)(saved.space);
	const [mic, setMic] = (0, import_react.useState)(saved.mic);
	const [depth, setDepth] = (0, import_react.useState)(saved.depth);
	const [fore, setFore] = (0, import_react.useState)(saved.fore);
	const [washId, setWashId] = (0, import_react.useState)(null);
	const [washVol, setWashVol] = (0, import_react.useState)(.28);
	const [auto, setAuto] = (0, import_react.useState)(false);
	const [amb, setAmb] = (0, import_react.useState)(saved.amb);
	const [sessionId, setSessionId] = (0, import_react.useState)(null);
	const [ritual, setRitual] = (0, import_react.useState)(null);
	const [earSide, setEarSide] = (0, import_react.useState)(-1);
	const [timerMin, setTimerMin] = (0, import_react.useState)(null);
	const [endsAt, setEndsAt] = (0, import_react.useState)(null);
	const [timerOpen, setTimerOpen] = (0, import_react.useState)(false);
	const [now, setNow] = (0, import_react.useState)(0);
	const [winding, setWinding] = (0, import_react.useState)(false);
	const [recording, setRecording] = (0, import_react.useState)(false);
	const [recSec, setRecSec] = (0, import_react.useState)(0);
	const [clip, setClip] = (0, import_react.useState)(null);
	const trigger = TRIGGER_BY_ID[triggerId] ?? TRIGGERS[0];
	const spaceInfo = SPACES.find((item) => item.id === space) ?? SPACES[0];
	const micInfo = MICS.find((item) => item.id === mic) ?? MICS[0];
	const step = ritual === null ? null : EAR_STEPS[ritual];
	(0, import_react.useEffect)(() => {
		const data = {
			trigger: triggerId,
			volume,
			width,
			room,
			soft,
			space,
			mic,
			amb,
			depth,
			fore
		};
		try {
			localStorage.setItem(KEY, JSON.stringify(data));
		} catch {}
		player.setMix({
			volume,
			width,
			room,
			soft
		});
		player.setSpace(space);
		player.setMic(mic);
		player.setDepth(depth);
		player.setForeground(fore);
	}, [
		triggerId,
		volume,
		width,
		room,
		soft,
		space,
		mic,
		amb,
		depth,
		fore
	]);
	(0, import_react.useEffect)(() => {
		player.setWash(washId, washVol);
	}, [washId, washVol]);
	(0, import_react.useEffect)(() => {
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
			"leather"
		];
		const taps = [
			"wood",
			"mic",
			"glass",
			"plastic",
			"clip",
			"spoon"
		];
		const beds = [
			"cotton",
			"brush",
			"whisper",
			"leather"
		];
		let mode = "rest";
		let left = 400;
		let side = -.7;
		let drift = .12;
		let energy = .3;
		let clock = 0;
		player.unlock();
		const id = window.setInterval(() => {
			left -= 80;
			clock += .08;
			if (left <= 0) {
				const roll = Math.random();
				if (roll < .3) {
					mode = "rest";
					left = 800 + Math.random() * 3200;
					player.strokeAt(side, 0, 0);
				} else if (roll < .48) {
					mode = "tap";
					const tool = taps[Math.random() * taps.length | 0];
					left = 900 + Math.random() * 1800;
					side = Math.random() < .5 ? -.72 : .72;
					player.setTrigger(tool);
					setTriggerId(tool);
				} else {
					mode = "move";
					const tool = textures[Math.random() * textures.length | 0];
					left = 2400 + Math.random() * 5600;
					side = Math.random() < .5 ? -.78 : .78;
					drift = (Math.random() - .5) * .4;
					energy = .16 + Math.random() * .55;
					player.setTrigger(tool);
					setTriggerId(tool);
					if (Math.random() < .5) {
						const bed = beds[Math.random() * beds.length | 0];
						const level = .12 + Math.random() * .28;
						setWashId(bed);
						setWashVol(level);
					} else setWashId(null);
				}
			}
			if (mode === "move") {
				side += drift * .05 + (Math.random() - .5) * .012;
				if (side > .92 || side < -.92) drift *= -1;
				const speed = Math.random() < .07 ? 0 : energy * (.4 + .6 * Math.abs(Math.sin(clock * 1.3)));
				player.strokeAt(side, Math.sin(clock * .7) * .05, speed);
			} else if (mode === "tap" && Math.random() < .34) player.tapAt(side + (Math.random() - .5) * .18, (Math.random() - .5) * .08, .4 + Math.random() * .55);
		}, 80);
		return () => window.clearInterval(id);
	}, [auto]);
	(0, import_react.useEffect)(() => {
		if (!sessionId) return;
		const session = SESSIONS.find((item) => item.id === sessionId);
		if (!session) return;
		const steps = session.steps.length > 0 ? session.steps : [...TRIGGERS].sort(() => Math.random() - .5).slice(0, 8).map((item) => item.id);
		let index = 0;
		let elapsed = 0;
		let cursor = Math.random() * 6;
		let nextHit = 0;
		player.unlock();
		player.setTrigger(steps[0]);
		setTriggerId(steps[0]);
		for (const bed of [
			"rain",
			"fire",
			"fan",
			"ocean",
			"night"
		]) {
			const level = session[bed];
			if (!level) continue;
			player.setAmbience(bed, level);
			setAmb((prev) => ({
				...prev,
				[bed]: level
			}));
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
			cursor += .16;
			const u = Math.sin(cursor) * .9;
			const v = Math.cos(cursor * .55) * .22;
			const def = TRIGGER_BY_ID[steps[index]];
			if (!def || def.kind === "tap") {
				if (elapsed >= nextHit) {
					player.tapAt(u + (Math.random() - .5) * .08, v, .75 + Math.random() * .25);
					nextHit = elapsed + 240 + Math.random() * 320;
				}
			} else {
				player.strokeAt(u, v, .32 + Math.abs(Math.sin(cursor * 2.4)) * .5);
				if (def.kind === "mixed" && elapsed >= nextHit) {
					player.tapAt(u, v, .5);
					nextHit = elapsed + 700 + Math.random() * 600;
				}
			}
		}, 90);
		return () => window.clearInterval(id);
	}, [sessionId]);
	(0, import_react.useEffect)(() => {
		if (ritual === null) return;
		const current = EAR_STEPS[ritual];
		if (!current) return;
		player.setTrigger(current.tool);
		setTriggerId(current.tool);
		let t = 0;
		const id = window.setInterval(() => {
			t += .08;
			const side = earSide;
			let u = side * .78;
			let v = 0;
			let speed = .3;
			if (current.motion === "around") {
				u = side * .7 + Math.sin(t) * .16;
				v = Math.cos(t * .8) * .2;
				speed = .26;
			} else if (current.motion === "canal") {
				u = side * .9 + Math.sin(t * 1.3) * .035;
				v = Math.sin(t * .7) * .04;
				speed = .16 + (Math.sin(t * 3) > .55 ? .22 : 0);
			} else {
				u = side * .84 + Math.sin(t * .45) * .05;
				v = -.04;
				speed = .2 + Math.max(0, Math.sin(t * .85)) * .5;
			}
			player.strokeAt(u, v, speed);
			if (current.tool === "oil" && Math.sin(t) > .97) player.tapAt(u, v, .35);
		}, 80);
		return () => window.clearInterval(id);
	}, [ritual, earSide]);
	(0, import_react.useEffect)(() => {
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
					player.setMix({
						volume,
						width,
						room,
						soft
					});
					const empty = blankAmb();
					for (const item of AMBIENCE) player.setAmbience(item.id, 0);
					setAmb(empty);
				}, 12500);
			}
		}, 500);
		return () => window.clearInterval(id);
	}, [
		endsAt,
		soft,
		room,
		volume,
		width,
		winding
	]);
	(0, import_react.useEffect)(() => {
		if (!recording) return;
		const started = Date.now();
		const id = window.setInterval(() => {
			const sec = Math.min(90, Math.floor((Date.now() - started) / 1e3));
			setRecSec(sec);
			if (sec >= 90) {
				window.clearInterval(id);
				finishRec();
			}
		}, 250);
		return () => window.clearInterval(id);
	}, [recording]);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			const target = event.target;
			if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
			if (event.repeat) return;
			if (event.code === "Space" || event.code === "Enter") {
				event.preventDefault();
				setSessionId(null);
				setRitual(null);
				const side = Math.random() < .5 ? -.78 : .78;
				player.tapAt(side, .02, 1);
				return;
			}
			if (player.current().id !== "keys") return;
			const index = "qwertyuiopasdfghjklzxcvbnm".indexOf(event.key.toLowerCase());
			if (index < 0) return;
			const u = index % 10 / 9 * 1.7 - .85;
			player.tapAt(u, .08, .9);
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
			return {
				url: URL.createObjectURL(file.blob),
				name: file.name
			};
		});
	}
	const choose = (id) => {
		setSessionId(null);
		setRitual(null);
		setAuto(false);
		setTriggerId(id);
		player.setTrigger(id);
	};
	const leftLabel = endsAt && now > 0 ? formatLeft(endsAt, now) : "จับเวลา";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-5 px-4 pt-5 pb-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-surface",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, {
								className: "text-copper",
								size: 20,
								strokeWidth: 1.75,
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-2xl leading-none",
								children: "Auris"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm text-muted",
								children: "สตูดิโอ ASMR"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": recording,
							className: recording ? "flex h-11 items-center rounded-full bg-copper px-3 text-sm font-medium text-bg" : "flex h-11 items-center rounded-full border border-line bg-surface px-3 text-sm",
							onClick: () => {
								if (recording) finishRec();
								else {
									player.startRec();
									setRecording(true);
									setRecSec(0);
								}
							},
							children: recording ? `หยุด ${formatSec(recSec)}` : "อัด"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm",
								"aria-expanded": timerOpen,
								onClick: () => setTimerOpen((open) => !open),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, {
									size: 16,
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: leftLabel })]
							}), timerOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-0 z-30 mt-2 w-36 rounded-xl border border-line bg-surface p-1",
								children: [TIMERS.map((minutes) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "h-11 w-full rounded-lg text-sm hover:bg-surface-2",
									onClick: () => {
										setTimerMin(minutes);
										setEndsAt(Date.now() + minutes * 6e4);
										setWinding(false);
										setTimerOpen(false);
									},
									children: [minutes, " นาที"]
								}, minutes)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-11 w-full rounded-lg text-sm text-muted",
									onClick: () => {
										setTimerMin(null);
										setEndsAt(null);
										setTimerOpen(false);
									},
									children: "ปิดนาฬิกา"
								})]
							}) : null]
						})]
					})]
				}),
				clip ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border border-line bg-surface p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium",
							children: "คลิปที่อัด"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: clip.url,
							download: clip.name,
							className: "text-sm text-copper",
							children: "ดาวน์โหลด"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
						className: "mt-3 w-full",
						controls: true,
						src: clip.url
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "overflow-hidden rounded-xl border border-line bg-surface",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageView, {
						label: step?.hint ?? trigger.hint,
						onGesture: (kind) => {
							if (kind === "down") {
								setSessionId(null);
								setRitual(null);
								setAuto(false);
							}
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center font-medium",
							children: trigger.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 min-h-10 text-center text-sm text-muted",
							children: step?.hint ?? trigger.hint
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "rounded-xl border border-line bg-surface p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium",
							children: "เล่นสด"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "สลับเอง มีช่วงเงียบ จังหวะไม่ซ้ำ"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": auto,
							className: auto ? "h-11 shrink-0 rounded-full bg-copper px-4 text-sm font-medium text-bg" : "h-11 shrink-0 rounded-full border border-line px-4 text-sm",
							onClick: () => {
								player.unlock();
								setSessionId(null);
								setRitual(null);
								setAuto((on) => !on);
							},
							children: auto ? "หยุด" : "เปิดออโต้"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-medium",
						children: "มิติเสียง"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: spaceInfo.hint
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-2",
					children: SPACES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": space === item.id,
						className: space === item.id ? "h-11 rounded-full bg-copper text-sm font-medium text-bg" : "h-11 rounded-full border border-line bg-surface text-sm",
						onClick: () => setSpace(item.id),
						children: item.name
					}, item.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium",
							children: "ไมค์"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "min-w-0 truncate text-sm text-muted",
							children: micInfo.hint
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "chip-row w-full min-w-0",
						children: MICS.map((item) => {
							const on = mic === item.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": on,
								className: on ? "h-11 shrink-0 rounded-full bg-copper px-4 text-sm font-medium text-bg" : "h-11 shrink-0 rounded-full border border-line bg-surface px-4 text-sm",
								onClick: () => setMic(item.id),
								children: item.name
							}, item.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
							label: "ความลึก 2D ถึง 3D",
							value: depth,
							min: 0,
							max: 100,
							onChange: (value) => setDepth(value / 100)
						})
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium",
							children: "สองชั้น"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "ชั้นมืออยู่ใกล้หู ชั้นรองปูด้านหลัง ธรรมชาติอยู่กลางแบบ 2D"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "ชั้นมือ",
								value: fore,
								min: 0,
								max: 100,
								onChange: (value) => setFore(value / 100)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "ชั้นรอง",
								value: washVol,
								min: 0,
								max: 100,
								onChange: (value) => {
									const level = value / 100;
									setWashVol(level);
									if (level < .02) setWashId(null);
									else if (!washId) setWashId("cotton");
								}
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "chip-row mt-3 w-full min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": washId === null,
								className: washId === null ? "h-11 shrink-0 rounded-full bg-copper px-4 text-sm font-medium text-bg" : "h-11 shrink-0 rounded-full border border-line bg-bg px-4 text-sm",
								onClick: () => setWashId(null),
								children: "ไม่มี"
							}), [
								"cotton",
								"brush",
								"whisper",
								"crinkle",
								"leather"
							].map((id) => {
								const item = TRIGGER_BY_ID[id];
								const on = washId === id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": on,
									className: on ? "h-11 shrink-0 rounded-full bg-copper px-4 text-sm font-medium text-bg" : "h-11 shrink-0 rounded-full border border-line bg-bg px-4 text-sm",
									onClick: () => {
										setWashId(id);
										if (washVol < .08) setWashVol(.28);
									},
									children: item?.short ?? id
								}, id);
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-medium",
								children: "สเตปแคะหู"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: ritual === null ? `${EAR_STEPS.length} แบบ` : "กำลังทำ"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 grid grid-cols-3 gap-2",
							children: EAR_STEPS.map((item, index) => {
								const on = ritual === index;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": on,
									className: on ? "h-11 rounded-lg bg-copper text-sm font-medium text-bg" : "h-11 rounded-lg border border-line bg-bg text-sm",
									onClick: () => {
										player.unlock();
										setSessionId(null);
										setAuto(false);
										if (on) setRitual(null);
										else {
											setRitual(index);
											setTriggerId(item.tool);
											player.setTrigger(item.tool);
										}
									},
									children: [
										index + 1,
										". ",
										item.name
									]
								}, item.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": earSide < 0,
								className: earSide < 0 ? "h-11 rounded-full bg-copper text-sm text-bg" : "h-11 rounded-full border border-line text-sm",
								onClick: () => setEarSide(-1),
								children: "หูซ้าย"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": earSide > 0,
								className: earSide > 0 ? "h-11 rounded-full bg-copper text-sm text-bg" : "h-11 rounded-full border border-line text-sm",
								onClick: () => setEarSide(1),
								children: "หูขวา"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium",
							children: "ลากแคะเอง"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "เลือกแบบ แล้วลากบนเวที"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "chip-row w-full min-w-0",
						children: EAR_PICKS.map((id) => {
							const item = TRIGGER_BY_ID[id];
							if (!item) return null;
							const on = triggerId === id && ritual === null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": on,
								className: on ? "h-11 shrink-0 rounded-full bg-copper px-4 text-sm font-medium text-bg" : "h-11 shrink-0 rounded-full border border-line bg-surface px-4 text-sm",
								onClick: () => choose(id),
								children: item.name
							}, id);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium",
							children: "เล่นเอง"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: sessionId ? "กำลังเดินเองรอบหู" : "มือว่างได้"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "chip-row w-full min-w-0",
						children: SESSIONS.map((session) => {
							const on = sessionId === session.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": on,
								className: on ? "h-11 shrink-0 rounded-full bg-copper px-4 text-sm font-medium text-bg" : "h-11 shrink-0 rounded-full border border-line bg-surface px-4 text-sm",
								onClick: () => {
									player.unlock();
									setRitual(null);
									setAuto(false);
									setSessionId(on ? null : session.id);
								},
								children: [on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {
									size: 14,
									className: "mr-1 inline",
									"aria-hidden": "true"
								}) : null, session.name]
							}, session.id);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-baseline justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium",
							children: "เครื่องมือ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [TRIGGERS.length, " แบบ"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "chip-row w-full min-w-0 pb-1",
						role: "listbox",
						"aria-label": "เลือกเครื่องมือ",
						children: TRIGGERS.map((item) => {
							const on = item.id === triggerId;
							const Icon = item.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "option",
								"aria-selected": on,
								className: on ? "flex h-16 w-20 shrink-0 flex-col items-center justify-center gap-1 rounded-xl bg-copper text-bg" : "flex h-16 w-20 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border border-line bg-surface text-fg",
								onClick: () => choose(item.id),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									size: 18,
									strokeWidth: 1.75,
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm",
									children: item.short
								})]
							}, item.id);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border border-line bg-surface p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-medium",
						children: "มิกซ์"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-3 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "ความดัง",
								value: volume,
								min: 8,
								max: 100,
								onChange: (value) => setVolume(value / 100)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "กว้างหูซ้ายขวา",
								value: width,
								min: 0,
								max: 100,
								onChange: (value) => setWidth(value / 100)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "ห้อง",
								value: room,
								min: 0,
								max: 100,
								onChange: (value) => setRoom(value / 100)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "นุ่ม",
								value: soft,
								min: 0,
								max: 100,
								onChange: (value) => setSoft(value / 100)
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium",
							children: "ธรรมชาติ"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "ฝนและฟ้าร้องอยู่ด้านหน้าแบบ 2D ไม่หมุนตามเครื่องมือ"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 grid gap-3 sm:grid-cols-2",
							children: AMBIENCE.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: item.name,
								value: amb[item.id] ?? 0,
								min: 0,
								max: 100,
								onChange: (value) => {
									const level = value / 100;
									setAmb((prev) => ({
										...prev,
										[item.id]: level
									}));
									player.setAmbience(item.id, level);
								}
							}, item.id))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"ใส่หูฟัง โหมด 3D ตามนิ้ว 8D หมุนรอบหัว 12D เพิ่มสูงต่ำและใกล้ไกล วงทองแดงบนเวทีคือตำแหน่งเสียงตอนหมุน อัดได้ 90 วินาทีแล้วดาวน์โหลดฟังซ้ำ",
						timerMin ? ` นาฬิกา ${timerMin} นาที จะค่อยๆ หายไปตอนท้าย` : "",
						winding ? " กำลังค่อยๆ เบาลง" : ""
					]
				})
			]
		})
	});
}
function Slider({ label, value, min, max, onChange }) {
	const shown = Math.round(value <= 1 ? value * 100 : value);
	const current = value <= 1 && max > 1 ? Math.round(value * 100) : value;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center justify-between text-sm text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-fg",
				children: shown
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "slider",
			type: "range",
			min,
			max,
			value: current,
			"aria-label": label,
			onChange: (event) => onChange(Number(event.target.value))
		})]
	});
}
function formatLeft(endsAt, now) {
	return formatSec(Math.max(0, Math.ceil((endsAt - now) / 1e3)));
}
function formatSec(sec) {
	return `${Math.floor(sec / 60)}:${(sec % 60).toString().padStart(2, "0")}`;
}
var SplitComponent = Studio;
export { SplitComponent as component };
