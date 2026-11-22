import { GRAMMAR } from "../data/grammar";
import { ALL_WORDS, getWord, type Word } from "../data/words";

// Một câu hỏi hồi sinh đã sẵn sàng hiển thị (đáp án đã xáo trộn).
export type ReviveQ = {
  kind: "grammar" | "vocab";
  parts: [string, string];      // câu chia đôi quanh chỗ trống ___
  opts: string[];
  answer: number;               // vị trí đáp án đúng trong opts
  vi: string;                   // nghĩa tiếng Việt (gợi ý)
  note: string;                 // giải thích sau khi trả lời
  speak: string;                // câu hoàn chỉnh để đọc to
};

const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
};
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

function fromGrammar(): ReviveQ {
  const g = pick(GRAMMAR);
  const opts = shuffle(g.opts);
  const [a, b] = g.q.split("___") as [string, string];
  return { kind: "grammar", parts: [a, b], opts, answer: opts.indexOf(g.opts[0]), vi: g.vi, note: g.note, speak: a + g.opts[0] + b };
}

// TỪ VỰNG: lấy câu ví dụ của một từ đã học, khoét đúng từ đó ra làm chỗ trống.
function fromVocab(wordIds: string[]): ReviveQ | null {
  const usable = wordIds.map(getWord).filter((w): w is Word => !!w && !!w.ex && w.ex.includes(w.ko));
  if (!usable.length) return null;
  const w = pick(usable);
  const i = w.ex.indexOf(w.ko);
  // Đáp án nhiễu: ưu tiên cùng từ loại, không trùng chữ, không nằm sẵn trong câu.
  const pool = ALL_WORDS.filter(o => o.ko !== w.ko && !w.ex.includes(o.ko));
  const same = shuffle(pool.filter(o => o.pos === w.pos));
  const others = [...same, ...shuffle(pool.filter(o => o.pos !== w.pos))].slice(0, 3).map(o => o.ko);
  const opts = shuffle([w.ko, ...others]);
  return {
    kind: "vocab", parts: [w.ex.slice(0, i), w.ex.slice(i + w.ko.length)], opts, answer: opts.indexOf(w.ko),
    vi: w.exVi ?? "", note: `${w.ko} = ${w.vi}`, speak: w.ex,
  };
}

// 50/50 ngữ pháp – từ vựng (nếu chưa có từ nào dùng được thì ra ngữ pháp).
export function makeReviveQuestion(wordIds: string[]): ReviveQ {
  return (Math.random() < 0.5 && fromVocab(wordIds)) || fromGrammar();
}
