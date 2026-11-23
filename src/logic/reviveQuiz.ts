import { ALL_WORDS, getWord, type Word } from "../data/words";
import { randomGrammarQuestion } from "./practice";

// Một câu hỏi hồi sinh đã sẵn sàng hiển thị (đáp án đã xáo trộn).
export type ReviveQ = {
  kind: "grammar" | "vocab";
  parts: [string, string];      // câu chia đôi quanh chỗ trống ___
  opts: string[];
  answer: number;               // vị trí đáp án đúng trong opts
  vi: string;                   // nghĩa tiếng Việt (gợi ý)
  note: string;                 // giải thích sau khi trả lời
  why: string[];                // lý do từng đáp án sai
  speak: string;                // câu hoàn chỉnh để đọc to
};

const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
};
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

function fromGrammar(): ReviveQ {
  const q = randomGrammarQuestion();
  return { kind: "grammar", parts: q.blank!, opts: q.opts, answer: q.answer, vi: q.hint ?? "", note: q.note, why: q.why, speak: q.speak ?? "" };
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
  const others = [...same, ...shuffle(pool.filter(o => o.pos !== w.pos))].slice(0, 3);
  const opts = shuffle([w.ko, ...others.map(o => o.ko)]);
  // Lý do sai: nói rõ từ đã chọn nghĩa là gì, nên không hợp với câu.
  const why = opts.map(o => {
    const ow = others.find(x => x.ko === o);
    return ow ? `${ow.ko} nghĩa là "${ow.vi}" — không hợp với nghĩa câu (cần "${w.vi}").` : "";
  });
  return {
    kind: "vocab", parts: [w.ex.slice(0, i), w.ex.slice(i + w.ko.length)], opts, answer: opts.indexOf(w.ko),
    vi: w.exVi ?? "", note: `${w.ko} = ${w.vi}`, why, speak: w.ex,
  };
}

// 50/50 ngữ pháp – từ vựng (nếu chưa có từ nào dùng được thì ra ngữ pháp).
export function makeReviveQuestion(wordIds: string[]): ReviveQ {
  return (Math.random() < 0.5 && fromVocab(wordIds)) || fromGrammar();
}
