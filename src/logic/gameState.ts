import {
  MAX_ZONE, PLOT_COLS, PLOT_ROWS, PLOTS_PER_ZONE, START_COINS, START_PLOTS, START_SEEDS,
  type AnimalType, type ProductType,
} from "./config";
import type { WordState } from "./srs";

export type Crop = { packId: string; plantedAt: number; readyAt: number };
export type Plot = { id: number; owned: boolean; crop: Crop | null };

// readyAt = null → đang đói, cần cho ăn; readyAt > now → đang làm ra sản phẩm; ≤ now → nhặt được.
export type Animal = { id: string; type: AnimalType; readyAt: number | null };

export type QuestKind = "harvest" | "plant" | "review" | "feed" | "collect" | "jump" | "lesson";
export type LessonProgress = { best: number; passed: boolean }; // best = tỉ lệ đúng cao nhất (0–1)
export type Daily = { date: string; counts: Partial<Record<QuestKind, number>>; claimed: string[] };

export type SaveData = {
  version: 1;
  startedAt: number;
  coins: number;
  xp: number;
  seeds: Record<string, number>;      // packId → số túi hạt đang có
  words: Record<string, WordState>;   // wordId → tiến độ Leitner
  plots: Plot[];                      // 12 ô/khu: id 0–11 là Khu 1, 12–23 là Khu 2…
  harvests: number;
  zones: number[];                    // các khu đã mở, vd [1, 2]
  jumpBest: Record<string, number>;   // levelId → số coin cao nhất ở màn nhảy
  jumpCleared: string[];              // các màn đã về đích (mở màn kế tiếp)
  lessons: Record<string, LessonProgress>; // tiến độ ở Trường học: h1…h5, g01…g12, listen-word, listen-sent, order
  animals: Animal[];
  products: Partial<Record<ProductType, number>>;
  daily: Daily;
};

export const zoneOfPlot = (id: number) => Math.floor(id / PLOTS_PER_ZONE) + 1;
export const localIndex = (id: number) => id % PLOTS_PER_ZONE;
// Ô có sẵn khi mở một khu: hàng dưới cùng, sát lối vào ruộng.
export const isStarterPlot = (id: number) => localIndex(id) >= PLOT_ROWS * PLOT_COLS - START_PLOTS;

// Ngày theo giờ máy người chơi, dạng 2026-11-22 (nhiệm vụ đổi lúc 0 giờ).
export const today = (now = Date.now()) => {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export function newGame(now = Date.now()): SaveData {
  return {
    version: 1,
    startedAt: now,
    coins: START_COINS,
    xp: 0,
    seeds: { ...START_SEEDS },
    words: {},
    plots: Array.from({ length: PLOTS_PER_ZONE * MAX_ZONE }, (_, id) => ({
      id,
      owned: zoneOfPlot(id) === 1 && isStarterPlot(id),
      crop: null,
    })),
    harvests: 0,
    zones: [1],
    jumpBest: {},
    jumpCleared: [],
    lessons: {},
    animals: [],
    products: {},
    daily: { date: today(now), counts: {}, claimed: [] },
  };
}

// Save cũ/hỏng hoặc thiếu trường → vá lại thay vì làm hỏng game.
// Save bản trước (12 ô, chưa có khu/vật nuôi/XP) tự được thêm các phần mới.
export function migrate(raw: unknown): SaveData {
  const base = newGame();
  if (!raw || typeof raw !== "object") return base;
  const s = raw as Partial<SaveData>;
  return {
    ...base,
    ...s,
    seeds: { ...(s.seeds ?? base.seeds) },
    words: { ...(s.words ?? {}) },
    plots: base.plots.map(p => s.plots?.[p.id] ?? p),
    zones: s.zones?.length ? [...s.zones] : [1],
    jumpBest: { ...(s.jumpBest ?? {}) },
    jumpCleared: [...(s.jumpCleared ?? [])],
    lessons: { ...(s.lessons ?? {}) },
    animals: [...(s.animals ?? [])],
    products: { ...(s.products ?? {}) },
    xp: s.xp ?? 0,
    daily: s.daily?.date ? s.daily : base.daily,
    version: 1,
  };
}

// Tăng bộ đếm nhiệm vụ ngày (sang ngày mới thì tự đặt lại).
export function bump(s: SaveData, kind: QuestKind, n = 1): Daily {
  const d = s.daily.date === today() ? s.daily : { date: today(), counts: {}, claimed: [] };
  return { ...d, counts: { ...d.counts, [kind]: (d.counts[kind] ?? 0) + n } };
}
