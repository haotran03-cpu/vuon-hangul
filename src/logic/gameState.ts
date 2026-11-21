import { PLOT_COLS, PLOT_ROWS, START_COINS, START_PLOTS, START_SEEDS } from "./config";
import type { WordState } from "./srs";

export type Crop = { packId: string; plantedAt: number; readyAt: number };
export type Plot = { id: number; owned: boolean; crop: Crop | null };

export type SaveData = {
  version: 1;
  startedAt: number;
  coins: number;
  seeds: Record<string, number>;      // packId → số túi hạt đang có
  words: Record<string, WordState>;   // wordId → tiến độ Leitner
  plots: Plot[];
  harvests: number;                   // tổng số lần thu hoạch (thống kê)
};

export function newGame(now = Date.now()): SaveData {
  return {
    version: 1,
    startedAt: now,
    coins: START_COINS,
    seeds: { ...START_SEEDS },
    words: {},
    // Ô có sẵn là hàng dưới cùng, sát lối vào ruộng.
    plots: Array.from({ length: PLOT_ROWS * PLOT_COLS }, (_, id) => ({
      id,
      owned: id >= PLOT_ROWS * PLOT_COLS - START_PLOTS,
      crop: null,
    })),
    harvests: 0,
  };
}

// Save cũ/hỏng hoặc thiếu trường → vá lại thay vì làm hỏng game.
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
    version: 1,
  };
}
