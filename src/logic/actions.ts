import { LESSON_PASS } from "./practice";
import { getPack, type Word } from "../data/words";
import {
  ANIMALS, FEED_PASS, GROW_MS, HARVEST_COINS, HARVEST_WORDS, LESSON_CORRECT_COINS, LESSON_FIRST_PASS_COINS, PEN_CAPACITY, PRODUCTS, REVIEW_COINS,
  SEED_PRICE, XP, ZONE_PRICE, type AnimalType, type ProductType,
} from "./config";
import { bump, isStarterPlot, today, zoneOfPlot } from "./gameState";
import { getState, setState } from "./store";
import { isUnlocked, plotPriceFor, zoneOpen } from "./plotStage";
import { questProgress, questsOfDay } from "./quests";
import { newWordState, review } from "./srs";

// Mỗi action: đọc state hiện tại → kiểm tra điều kiện → tạo state mới → setState.
// Trả về { ok, msg } để UI hiện thông báo.
type Result = { ok: true; msg?: string } | { ok: false; msg: string };

const XP_WORD: Record<1 | 2 | 3, number> = { 1: 10, 2: 15, 3: 20 };

// ---------- Trồng trọt ----------

export function buySeed(packId: string): Result {
  const s = getState();
  const pack = getPack(packId);
  const price = SEED_PRICE[pack.tier];
  if (!isUnlocked(s, pack)) return { ok: false, msg: "Gói này chưa mở khóa." };
  if (s.coins < price) return { ok: false, msg: `Cần ${price} coin, bạn đang có ${s.coins}.` };
  setState({ ...s, coins: s.coins - price, seeds: { ...s.seeds, [packId]: (s.seeds[packId] ?? 0) + 1 } });
  return { ok: true, msg: `Đã mua 1 túi hạt ${pack.crop.name} ${pack.crop.emoji}` };
}

export function buyPlot(plotId: number): Result {
  const s = getState();
  const price = plotPriceFor(s, plotId);
  if (s.plots[plotId].owned) return { ok: false, msg: "Ô đất này đã là của bạn." };
  if (!zoneOpen(s, zoneOfPlot(plotId))) return { ok: false, msg: "Khu này chưa mở, hãy mở cổng khu trước." };
  if (s.coins < price) return { ok: false, msg: `Cần ${price} coin để mua ô đất.` };
  setState({ ...s, coins: s.coins - price, plots: s.plots.map(p => (p.id === plotId ? { ...p, owned: true } : p)) });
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
    daily: bump(s, "plant"),
  });
  return { ok: true };
}

// Thu hoạch: mở tối đa HARVEST_WORDS (3) từ chưa học của gói.
// Gói đã học hết → không có từ mới nhưng được gấp đôi coin.
export type HarvestResult = { ok: true; words: Word[]; coins: number; xp: number } | { ok: false; msg: string };

export function harvest(plotId: number): HarvestResult {
  const s = getState();
  const crop = s.plots[plotId].crop;
  if (!crop || Date.now() < crop.readyAt) return { ok: false, msg: "Cây chưa chín." };

  const pack = getPack(crop.packId);
  const fresh = pack.words.filter(w => !s.words[w.id]).slice(0, HARVEST_WORDS);
  const coins = HARVEST_COINS[pack.tier] * (fresh.length ? 1 : 2);
  const xp = fresh.length * XP_WORD[pack.tier] + 5;
  const now = Date.now();
  const words = { ...s.words };
  fresh.forEach(w => { words[w.id] = newWordState(now); });

  setState({
    ...s,
    coins: s.coins + coins,
    xp: s.xp + xp,
    harvests: s.harvests + 1,
    words,
    plots: s.plots.map(p => (p.id === plotId ? { ...p, crop: null } : p)),
    daily: bump(s, "harvest"),
  });
  return { ok: true, words: fresh, coins, xp };
}

// ---------- Ôn tập (dùng chung cho Kho Từ, cho ăn, Đồi Chữ) ----------

export function answer(wordId: string, correct: boolean) {
  const s = getState();
  const w = s.words[wordId];
  if (!w) return;
  setState({
    ...s,
    coins: s.coins + (correct ? REVIEW_COINS : 0),
    xp: s.xp + (correct ? XP.review : 0),
    words: { ...s.words, [wordId]: review(w, correct) },
    daily: correct ? bump(s, "review") : s.daily,
  });
}

// ---------- Chăn nuôi ----------

export function buyAnimal(type: AnimalType): Result {
  const s = getState();
  const a = ANIMALS[type];
  if (s.animals.length >= PEN_CAPACITY) return { ok: false, msg: `Chuồng đã đủ ${PEN_CAPACITY} con rồi.` };
  if (s.coins < a.price) return { ok: false, msg: `Cần ${a.price} coin để mua ${a.name}.` };
  const animal = { id: `${type}-${Date.now()}`, type, readyAt: null };
  setState({ ...s, coins: s.coins - a.price, animals: [...s.animals, animal] });
  return { ok: true, msg: `${a.emoji} ${a.name} đã về chuồng! Cho bé ăn để có ${PRODUCTS[a.product].name.toLowerCase()}.` };
}

// Gọi sau khi người chơi làm xong quiz cho ăn (correct/total câu đúng).
export function feedAnimal(animalId: string, correct: number): Result {
  const s = getState();
  const animal = s.animals.find(a => a.id === animalId);
  if (!animal) return { ok: false, msg: "Không tìm thấy con vật." };
  const info = ANIMALS[animal.type];
  if (correct < FEED_PASS) return { ok: false, msg: `${info.emoji} ${info.name} vẫn còn đói, trả lời đúng ${FEED_PASS} câu nhé!` };
  setState({
    ...s,
    animals: s.animals.map(a => (a.id === animalId ? { ...a, readyAt: Date.now() + info.produceMs } : a)),
    daily: bump(s, "feed"),
  });
  return { ok: true, msg: `${info.emoji} ${info.name} ăn no rồi! Chờ một lát để nhặt ${PRODUCTS[info.product].emoji}.` };
}

export function collectProduct(animalId: string): Result {
  const s = getState();
  const animal = s.animals.find(a => a.id === animalId);
  if (!animal?.readyAt || Date.now() < animal.readyAt) return { ok: false, msg: "Chưa có sản phẩm." };
  const p = ANIMALS[animal.type].product as ProductType;
  setState({
    ...s,
    xp: s.xp + XP.product,
    products: { ...s.products, [p]: (s.products[p] ?? 0) + 1 },
    animals: s.animals.map(a => (a.id === animalId ? { ...a, readyAt: null } : a)), // đói lại, chờ cho ăn tiếp
    daily: bump(s, "collect"),
  });
  return { ok: true, msg: `+1 ${PRODUCTS[p].emoji} ${PRODUCTS[p].name}` };
}

export function sellProduct(p: ProductType, all = false): Result {
  const s = getState();
  const have = s.products[p] ?? 0;
  if (!have) return { ok: false, msg: "Không còn để bán." };
  const n = all ? have : 1;
  const coins = n * PRODUCTS[p].sell;
  setState({ ...s, coins: s.coins + coins, products: { ...s.products, [p]: have - n } });
  return { ok: true, msg: `Bán ${n} ${PRODUCTS[p].emoji} được ${coins} 🪙` };
}

// ---------- Khu vực & Đồi Chữ ----------

// Mở khu mới ở cổng: trừ coin, tặng sẵn 4 ô đất hàng dưới của ruộng khu đó.
export function unlockZone(zone: number): Result {
  const s = getState();
  const price = ZONE_PRICE[zone];
  if (price === undefined) return { ok: false, msg: "Khu này chưa có." };
  if (zoneOpen(s, zone)) return { ok: false, msg: `Khu ${zone} đã mở rồi.` };
  if (!zoneOpen(s, zone - 1)) return { ok: false, msg: `Hãy mở Khu ${zone - 1} trước.` };
  if (s.coins < price) return { ok: false, msg: `Cần ${price} coin để mở Khu ${zone} (bạn có ${s.coins}).` };
  setState({
    ...s,
    coins: s.coins - price,
    zones: [...s.zones, zone].sort((a, b) => a - b),
    plots: s.plots.map(p => (zoneOfPlot(p.id) === zone && isStarterPlot(p.id) ? { ...p, owned: true } : p)),
  });
  return { ok: true, msg: `🎉 Đã mở Khu ${zone}! Được tặng 4 ô đất và một màn mới ở Đồi Chữ.` };
}

// Nhận thưởng sau màn nhảy + lưu kỷ lục.
export function rewardJump(levelId: string, coins: number, correct: number, finished: boolean) {
  const s = getState();
  setState({
    ...s,
    jumpCleared: finished && !s.jumpCleared.includes(levelId) ? [...s.jumpCleared, levelId] : s.jumpCleared,
    coins: s.coins + coins,
    xp: s.xp + correct * XP.jumpCorrect,
    jumpBest: { ...s.jumpBest, [levelId]: Math.max(s.jumpBest[levelId] ?? 0, coins) },
    daily: correct ? bump(s, "jump", correct) : s.daily,
  });
}

// ---------- Nhiệm vụ ngày ----------

export function claimQuest(questId: string): Result {
  const s = getState();
  const quest = questsOfDay().find(q => q.id === questId);
  if (!quest) return { ok: false, msg: "Nhiệm vụ không tồn tại." };
  if (!questProgress(s, quest).ready) return { ok: false, msg: "Chưa hoàn thành nhiệm vụ." };
  const d = s.daily.date === today() ? s.daily : { date: today(), counts: {}, claimed: [] };
  setState({ ...s, coins: s.coins + quest.coins, xp: s.xp + XP.quest, daily: { ...d, claimed: [...d.claimed, questId] } });
  return { ok: true, msg: `Nhận ${quest.coins} 🪙 + ${XP.quest} XP từ "${quest.label}"!` };
}

// ---------- Trường học ----------
// Bước 1: tính tỉ lệ đúng; bước 2: cộng coin cho từng câu đúng;
// bước 3: lần đầu đạt ≥ 80% thì thưởng thêm và đánh dấu "đã qua bài"; bước 4: tính vào nhiệm vụ ngày.
export function finishLesson(lessonId: string, correct: number, total: number) {
  const s = getState();
  const ratio = total ? correct / total : 0;
  const prev = s.lessons[lessonId];
  const pass = ratio >= LESSON_PASS;
  const firstPass = pass && !prev?.passed;
  const coins = correct * LESSON_CORRECT_COINS + (firstPass ? LESSON_FIRST_PASS_COINS : 0);
  const xp = correct * XP.practice + (firstPass ? XP.lessonPass : 0);
  setState({
    ...s,
    coins: s.coins + coins,
    xp: s.xp + xp,
    lessons: { ...s.lessons, [lessonId]: { best: Math.max(prev?.best ?? 0, ratio), passed: !!prev?.passed || pass } },
    daily: pass ? bump(s, "lesson") : s.daily,
  });
  return { coins, xp, pass, firstPass, ratio };
}
