export type SpatialMode = "close" | "3d" | "8d";

export type CategoryId = "ear" | "breath" | "nature" | "focus" | "tone";

export type FilterId = "all" | "fav" | CategoryId;

export type SoundId =
  | "ear-clean"
  | "cotton"
  | "brush"
  | "massage"
  | "mouth"
  | "tapping"
  | "scratch"
  | "crinkle"
  | "air"
  | "whisper"
  | "fan"
  | "binaural"
  | "rain"
  | "drops"
  | "ocean"
  | "stream"
  | "fire"
  | "wind"
  | "thunder"
  | "birds"
  | "purr"
  | "keyboard"
  | "pen"
  | "page"
  | "clock"
  | "cafe"
  | "vinyl"
  | "bowl"
  | "chimes"
  | "piano"
  | "heartbeat"
  | "bubbles"
  | "spray";

export type MixItem = {
  id: SoundId;
  volume: number;
  pan: number;
};

export type Preset = {
  id: string;
  name: string;
  note: string;
  spatial: SpatialMode;
  warmth: number;
  orbit?: number;
  layers: MixItem[];
};

export function clamp(n: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, n));
}
