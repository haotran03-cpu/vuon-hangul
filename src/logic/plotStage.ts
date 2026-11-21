import { getPack, PACKS, type Pack } from "../data/words";
import type { Crop, SaveData } from "./gameState";
import { statusOf } from "./srs";

export type GrowStage = "seed" | "sprout" | "young" | "ready";

export function growStage(crop: Crop, now = Date.now()): GrowStage {
  if (now >= crop.readyAt) return "ready";
  const t = (now - crop.plantedAt) / (crop.readyAt - crop.plantedAt);
  if (t < 0.34) return "seed";
  if (t < 0.67) return "sprout";
  return "young";
}

export function timeLeft(crop: Crop, now = Date.now()) {
  const s = Math.max(0, Math.ceil((crop.readyAt - now) / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export const learnedCount = (s: SaveData, pack: Pack) =>
  pack.words.filter(w => s.words[w.id]).length;

// Gói mở khi: không cần điều kiện, hoặc đã thu hoạch đủ mọi từ của gói điều kiện.
export function isUnlocked(s: SaveData, pack: Pack) {
  if (!pack.unlock) return true;
  const req = getPack(pack.unlock);
  return learnedCount(s, req) === req.words.length;
}

export const unlockedPacks = (s: SaveData) => PACKS.filter(p => isUnlocked(s, p));

export function dueWordIds(s: SaveData, now = Date.now()) {
  return Object.entries(s.words)
    .filter(([, w]) => statusOf(w, now) === "due")
    .map(([id]) => id);
}
