import { today, type QuestKind, type SaveData } from "./gameState";

export type Quest = { id: string; kind: QuestKind; label: string; goal: number; coins: number };

// Kho nhiệm vụ; mỗi ngày chọn ra 3 cái (cùng ngày thì ai cũng như nhau).
const POOL: Quest[] = [
  { id: "harvest3", kind: "harvest", label: "Thu hoạch 3 lần", goal: 3, coins: 30 },
  { id: "plant4", kind: "plant", label: "Gieo 4 túi hạt", goal: 4, coins: 20 },
  { id: "review10", kind: "review", label: "Ôn đúng 10 từ", goal: 10, coins: 40 },
  { id: "feed2", kind: "feed", label: "Cho vật nuôi ăn 2 lần", goal: 2, coins: 30 },
  { id: "collect3", kind: "collect", label: "Thu 3 sản phẩm chăn nuôi", goal: 3, coins: 35 },
  { id: "jump5", kind: "jump", label: "Nhặt đúng 5 chữ ở Đồi Chữ", goal: 5, coins: 40 },
  { id: "lesson1", kind: "lesson", label: "Qua 1 bài ở Trường học", goal: 1, coins: 40 },
  { id: "lesson2", kind: "lesson", label: "Qua 2 bài ở Trường học", goal: 2, coins: 60 },
];

// Băm chuỗi ngày thành số để chọn nhiệm vụ cố định trong ngày.
function hash(str: string) {
  let h = 0;
  for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

export function questsOfDay(date = today()): Quest[] {
  const pool = [...POOL];
  const picked: Quest[] = [];
  let h = hash(date);
  while (picked.length < 3) {
    picked.push(pool.splice(h % pool.length, 1)[0]);
    h = Math.floor(h / 7) + 13;
  }
  return picked;
}

export function questProgress(s: SaveData, q: Quest) {
  const counts = s.daily.date === today() ? s.daily.counts : {};
  const claimed = s.daily.date === today() && s.daily.claimed.includes(q.id);
  const done = Math.min(q.goal, counts[q.kind] ?? 0);
  return { done, claimed, ready: done >= q.goal && !claimed };
}

export const claimableCount = (s: SaveData) => questsOfDay().filter(q => questProgress(s, q).ready).length;
