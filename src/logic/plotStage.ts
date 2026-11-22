import { getPack, PACKS, type Pack } from "../data/words";
import { plotPrice } from "./config";
import { zoneOfPlot, type Crop, type SaveData } from "./gameState";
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

export const zoneOpen = (s: SaveData, zone: number) => s.zones.includes(zone);

// Gói mở khi khu của gói đã mở, và:
//  - Cấp 1 của mọi chủ đề: mở sẵn (để người mới có nhiều lựa chọn ngay từ đầu);
//  - Cấp 2, 3: học xong gói điều kiện (trường "unlock" trong file từ vựng).
export function isUnlocked(s: SaveData, pack: Pack) {
  if (!zoneOpen(s, pack.zone)) return false;
  if (!pack.unlock || pack.tier === 1) return true;
  const req = getPack(pack.unlock);
  return !!req && learnedCount(s, req) === req.words.length;
}

export const unlockedPacks = (s: SaveData) => PACKS.filter(p => isUnlocked(s, p));

// Giá mua ô đất tính theo số ô đã có TRONG CÙNG KHU (mỗi khu một bảng giá riêng).
export function plotPriceFor(s: SaveData, plotId: number) {
  const zone = zoneOfPlot(plotId);
  return plotPrice(s.plots.filter(p => p.owned && zoneOfPlot(p.id) === zone).length);
}

export function dueWordIds(s: SaveData, now = Date.now()) {
  return Object.entries(s.words)
    .filter(([, w]) => statusOf(w, now) === "due")
    .map(([id]) => id);
}
