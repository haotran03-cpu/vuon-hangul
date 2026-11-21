import { BOX_DAYS, DAY, MAX_BOX, WRONG_RETRY_MS } from "./config";

// Trạng thái học của một từ theo hệ Leitner 7 hộp.
export type WordState = {
  box: number;        // 1..7
  due: number;        // thời điểm tới hạn ôn (ms)
  learnedAt: number;  // lúc thu hoạch ra từ này
  correct: number;
  wrong: number;
};

export type WordStatus = "due" | "learning" | "mastered";

export function newWordState(now = Date.now()): WordState {
  return { box: 1, due: now, learnedAt: now, correct: 0, wrong: 0 };
}

export function review(s: WordState, ok: boolean, now = Date.now()): WordState {
  if (!ok) {
    return { ...s, box: 1, due: now + WRONG_RETRY_MS, wrong: s.wrong + 1 };
  }
  const box = Math.min(MAX_BOX, s.box + 1);
  return { ...s, box, due: now + BOX_DAYS[box] * DAY, correct: s.correct + 1 };
}

export function statusOf(s: WordState, now = Date.now()): WordStatus {
  if (s.due <= now) return "due";
  if (s.box >= 6) return "mastered";
  return "learning";
}

export const STATUS_VI: Record<WordStatus, string> = {
  due: "Tới hạn",
  learning: "Đang nhớ",
  mastered: "Thành thạo",
};
