import { getPack, type Word } from "../data/words";
import { GROW_MS, HARVEST_COINS, REVIEW_COINS, SEED_PRICE, plotPrice } from "./config";
import { getState, setState } from "./store";
import { isUnlocked } from "./plotStage";
import { newWordState, review } from "./srs";

// Mỗi action: đọc state hiện tại → kiểm tra điều kiện → tạo state mới → setState.
// Trả về { ok, msg } để UI hiện thông báo.

type Result = { ok: true; msg?: string } | { ok: false; msg: string };

export function buySeed(packId: string): Result {
  const s = getState();
  const pack = getPack(packId);
  const price = SEED_PRICE[pack.tier];
  if (!isUnlocked(s, pack)) return { ok: false, msg: "Gói này chưa mở khóa." };
  if (s.coins < price) return { ok: false, msg: `Cần ${price} coin, bạn đang có ${s.coins}.` };
  setState({ ...s, coins: s.coins - price, seeds: { ...s.seeds, [packId]: (s.seeds[packId] ?? 0) + 1 } });
  return { ok: true, msg: `Đã mua 1 túi hạt ${pack.topicVi} ${pack.tier}.` };
}

export function buyPlot(plotId: number): Result {
  const s = getState();
  const owned = s.plots.filter(p => p.owned).length;
  const price = plotPrice(owned);
  if (s.plots[plotId].owned) return { ok: false, msg: "Ô đất này đã là của bạn." };
  if (s.coins < price) return { ok: false, msg: `Cần ${price} coin để mua ô đất.` };
  const plots = s.plots.map(p => (p.id === plotId ? { ...p, owned: true } : p));
  setState({ ...s, coins: s.coins - price, plots });
  return { ok: true, msg: "Mua đất thành công!" };
}

export function plant(plotId: number, packId: string): Result {
  const s = getState();
  const plot = s.plots[plotId];
  if (!plot.owned || plot.crop) return { ok: false, msg: "Ô đất này không gieo được." };
  if (!s.seeds[packId]) return { ok: false, msg: "Bạn hết hạt giống loại này." };
  const now = Date.now();
  const crop = { packId, plantedAt: now, readyAt: now + GROW_MS[getPack(packId).tier] };
  setState({
    ...s,
    seeds: { ...s.seeds, [packId]: s.seeds[packId] - 1 },
    plots: s.plots.map(p => (p.id === plotId ? { ...p, crop } : p)),
  });
  return { ok: true };
}

export type HarvestResult = { ok: true; word: Word | null; coins: number } | { ok: false; msg: string };

export function harvest(plotId: number): HarvestResult {
  const s = getState();
  const crop = s.plots[plotId].crop;
  if (!crop || Date.now() < crop.readyAt) return { ok: false, msg: "Cây chưa chín." };

  const pack = getPack(crop.packId);
  const word = pack.words.find(w => !s.words[w.id]) ?? null;
  const coins = HARVEST_COINS[pack.tier] * (word ? 1 : 2);

  setState({
    ...s,
    coins: s.coins + coins,
    harvests: s.harvests + 1,
    words: word ? { ...s.words, [word.id]: newWordState() } : s.words,
    plots: s.plots.map(p => (p.id === plotId ? { ...p, crop: null } : p)),
  });
  return { ok: true, word, coins };
}

export function answer(wordId: string, correct: boolean) {
  const s = getState();
  const w = s.words[wordId];
  if (!w) return;
  setState({
    ...s,
    coins: s.coins + (correct ? REVIEW_COINS : 0),
    words: { ...s.words, [wordId]: review(w, correct) },
  });
}
