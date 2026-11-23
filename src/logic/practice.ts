// Bộ tạo câu hỏi luyện tập cho Trường học (và dùng lại ở chỗ khác).
// Mọi câu trắc nghiệm đều mang theo why[i] = lý do đáp án i sai, để giao diện giải thích khi người chơi chọn sai.

import { GRAMMAR, grammarOf, GRAMMAR_LESSONS, type GrammarQ } from "../data/grammar";
import { DIALOGUES, PRON_RULES, READINGS, SPELLING } from "../data/skills";
import { BOOKS, bookLesson } from "../data/curriculum";
import type { BGrammar, BookLesson, BWord } from "../data/books/dsl";
import { HANGUL_LESSONS, type HangulItem } from "../data/hangul";
import { ALL_WORDS, getWord, PACKS, type Word } from "../data/words";
import { isUnlocked } from "./plotStage";
import type { SaveData } from "./gameState";

export type ChoiceQ = {
  type: "choice";
  tag: string;                    // nhãn nhỏ: "BẢNG CHỮ", "NGỮ PHÁP", "NGHE"…
  ask: string;                    // câu dẫn: "Chữ này đọc là gì?"
  big?: string;                   // chữ to ở giữa (chữ Hàn / nghĩa Việt)
  blank?: [string, string];       // câu có chỗ trống ___
  hint?: string;                  // gợi ý nghĩa tiếng Việt
  listen?: string;                // câu/từ máy sẽ đọc (câu hỏi nghe)
  opts: string[];
  optKo: boolean;                 // đáp án là chữ Hàn (dùng font Hàn)
  answer: number;
  why: string[];                  // lý do từng đáp án sai ('' ở đáp án đúng)
  note: string;                   // giải thích chung sau khi trả lời
  speak?: string;                 // đọc to sau khi trả lời
  passage?: { title: string; ko: string; vi: string }; // bài đọc đi kèm (câu hỏi đọc hiểu)
};
export type OrderQ = {
  type: "order";
  tag: string;
  vi: string;                     // nghĩa câu cần ghép
  tokens: string[];               // các mảnh đã xáo trộn
  answer: string[];               // thứ tự đúng
  note: string;
  speak: string;
};
// Luyện nói: đọc to vào micro, máy nhận dạng giọng nói rồi so với câu mẫu.
export type SpeakQ = { type: "speak"; tag: string; target: string; vi: string; rom?: string; pron?: string };
export type PQ = ChoiceQ | OrderQ | SpeakQ;

export const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
};
const pickN = <T,>(a: T[], n: number) => shuffle(a).slice(0, n);

// Gom đáp án đúng + nhiễu, xáo trộn, giữ why đi kèm đúng vị trí.
function pack(items: { text: string; why: string }[]) {
  const s = shuffle(items.map((it, i) => ({ ...it, ok: i === 0 })));
  return { opts: s.map(x => x.text), why: s.map(x => (x.ok ? "" : x.why)), answer: s.findIndex(x => x.ok) };
}

// ---------------- BẢNG CHỮ ----------------
export function hangulQuestions(lessonId: string, n = 8): PQ[] {
  const lesson = HANGUL_LESSONS.find(l => l.id === lessonId)!;
  // Nhiễu: ưu tiên chữ cùng bài, thiếu thì lấy bài khác.
  const pool = (it: HangulItem) => {
    const same = lesson.items.filter(o => o.ch !== it.ch && o.rom !== it.rom);
    return same.length >= 3 ? same : [...same, ...HANGUL_LESSONS.flatMap(l => l.items).filter(o => o.ch !== it.ch && !same.includes(o))];
  };
  return pickN(lesson.items, n).map((it, i) => {
    const others = pickN(pool(it), 3);
    const note = `${it.ch} đọc là "${it.rom}" (gần giống "${it.vi}" trong tiếng Việt). Ví dụ: ${it.ex.ko} = ${it.ex.vi}.`;
    if (i % 2 === 0) {
      const p = pack([{ text: it.rom, why: "" }, ...others.map(o => ({ text: o.rom, why: `"${o.rom}" là cách đọc của ${o.ch}, không phải ${it.ch}.` }))]);
      return { type: "choice", tag: "BẢNG CHỮ", ask: "Chữ này đọc là gì?", big: it.ch, optKo: false, note, speak: it.say, ...p };
    }
    const p = pack([{ text: it.ch, why: "" }, ...others.map(o => ({ text: o.ch, why: `${o.ch} đọc là "${o.rom}" (≈ ${o.vi}), khác âm bạn vừa nghe "${it.rom}".` }))]);
    return { type: "choice", tag: "NGHE CHỮ", ask: "Nghe và chọn chữ đúng", listen: it.say, optKo: true, note, speak: it.say, ...p };
  });
}

// ---------------- NGỮ PHÁP ----------------
function fromGrammar(g: GrammarQ): ChoiceQ {
  const [a, b] = g.q.split("___") as [string, string];
  const p = pack(g.opts.map((t, i) => ({ text: t, why: g.why[i] })));
  return { type: "choice", tag: "NGỮ PHÁP", ask: "Chọn từ điền vào chỗ trống", blank: [a, b], hint: g.vi, optKo: true, note: g.note, speak: a + g.opts[0] + b, ...p };
}
export const grammarQuestions = (lessonId: string): PQ[] => shuffle(grammarOf(lessonId)).map(fromGrammar);
// Một câu ngữ pháp ngẫu nhiên (dùng cho màn hồi sinh).
export const randomGrammarQuestion = () => fromGrammar(GRAMMAR[Math.floor(Math.random() * GRAMMAR.length)]);

// ---------------- TỪ VỰNG (dùng chung) ----------------
// Từ để luyện: ưu tiên từ đã học, thiếu thì lấy thêm từ các gói đang mở.
export function studyWords(s: SaveData, min = 8): Word[] {
  const learned = Object.keys(s.words).map(getWord).filter((w): w is Word => !!w);
  if (learned.length >= min) return learned;
  const open = PACKS.filter(p => isUnlocked(s, p)).flatMap(p => p.words);
  const extra = open.filter(w => !learned.includes(w));
  return [...learned, ...extra].slice(0, Math.max(min, learned.length));
}

const wordLabel = (w: Word) => `${w.ko}${w.pron ? ` [${w.pron}]` : ""} (${w.rom}) = "${w.vi}"`;

// Nhiễu cùng từ loại để khó đoán mò.
function distractors(w: Word, n = 3, field: "ko" | "vi" = "ko") {
  const same = shuffle(ALL_WORDS.filter(o => o.id !== w.id && o.pos === w.pos && o[field] !== w[field]));
  const rest = shuffle(ALL_WORDS.filter(o => o.id !== w.id && o.pos !== w.pos && o[field] !== w[field]));
  const out: Word[] = [];
  for (const o of [...same, ...rest]) { if (!out.some(x => x[field] === o[field])) out.push(o); if (out.length === n) break; }
  return out;
}

// ---------------- LUYỆN NGHE ----------------
export function listenWordQuestions(words: Word[], n = 10): PQ[] {
  return pickN(words, n).map(w => {
    const others = distractors(w);
    const p = pack([{ text: w.ko, why: "" }, ...others.map(o => ({ text: o.ko, why: `Bạn chọn ${wordLabel(o)}. Từ vừa nghe là ${w.ko} (${w.rom}).` }))]);
    return { type: "choice", tag: "NGHE TỪ", ask: "Bạn nghe thấy từ nào?", listen: w.ko, optKo: true, note: wordLabel(w), speak: w.ko, ...p };
  });
}

export function listenSentenceQuestions(words: Word[], n = 8): PQ[] {
  const withEx = words.filter(w => w.ex && w.exVi);
  const allEx = ALL_WORDS.filter(w => w.ex && w.exVi);
  return pickN(withEx, n).map(w => {
    const others = pickN(allEx.filter(o => o.exVi !== w.exVi), 3);
    const p = pack([{ text: w.exVi!, why: "" }, ...others.map(o => ({ text: o.exVi!, why: `Đây là nghĩa của câu "${o.ex}". Câu bạn vừa nghe là "${w.ex}" — chú ý từ ${w.ko} (${w.vi}).` }))]);
    return { type: "choice", tag: "NGHE CÂU", ask: "Câu vừa nghe có nghĩa là gì?", listen: w.ex, optKo: false, note: `${w.ex} = ${w.exVi}`, speak: w.ex, ...p };
  });
}

// ---------------- GHÉP CÂU ----------------
// Lấy câu ví dụ (từ vựng + ngữ pháp), cắt theo khoảng trắng thành mảnh, xáo trộn.
export function orderQuestions(words: Word[], n = 8): PQ[] {
  const fromWords = words.filter(w => w.ex && w.exVi).map(w => ({ ko: w.ex!, vi: w.exVi! }));
  const fromGrammar = GRAMMAR_LESSONS.flatMap(l => l.examples);
  const all = [...fromWords, ...fromGrammar].filter(s => {
    const k = s.ko.split(" ").length;
    return k >= 3 && k <= 6;
  });
  const uniq = all.filter((s, i) => all.findIndex(o => o.ko === s.ko) === i);
  return pickN(uniq, n).map(s => {
    const answer = s.ko.split(" ");
    let tokens = shuffle(answer);
    for (let k = 0; k < 5 && tokens.join(" ") === s.ko; k++) tokens = shuffle(answer); // tránh xáo ra đúng luôn
    return { type: "order", tag: "GHÉP CÂU", vi: s.vi, tokens, answer, speak: s.ko,
      note: "Tiếng Hàn xếp theo: Chủ ngữ (은/는, 이/가) → Tân ngữ (을/를) / nơi chốn (에, 에서) → Động từ. Động từ hoặc đuôi câu (-요, -다) luôn đứng CUỐI câu." };
  });
}

// Giải thích vì sao thứ tự ghép bị sai (so từng mảnh với đáp án).
export function explainOrder(q: OrderQ, got: string[]): string {
  const last = q.answer[q.answer.length - 1];
  if (got[got.length - 1] !== last) return `Câu tiếng Hàn phải kết thúc bằng động từ/đuôi câu "${last}", bạn lại để "${got[got.length - 1]}" ở cuối.`;
  const i = got.findIndex((t, k) => t !== q.answer[k]);
  const t = q.answer[i];
  const bare = t.replace(/[.?!,]+$/, ""); // bỏ dấu câu trước khi nhận diện tiểu từ
  const role = /(은|는)$/.test(bare) ? "chủ đề (은/는) nên đứng đầu câu"
    : /(이|가)$/.test(bare) ? "chủ ngữ (이/가) nên đứng trước tân ngữ và động từ"
    : /(을|를)$/.test(bare) ? "tân ngữ (을/를) đứng ngay trước động từ"
    : /(에서|에)$/.test(bare) ? "chỉ nơi chốn/thời gian (에/에서), đứng trước tân ngữ và động từ"
    : "đứng ở vị trí này";
  return `Mảnh thứ ${i + 1} phải là "${t}" — ${role}.`;
}

// ---------------- TỪ VỰNG THEO CHỦ ĐỀ (Lớp 2, Lớp 5) ----------------
export const topicWords = (zone: number, topicId: string) => PACKS.filter(p => p.zone === zone && p.topicId === topicId).flatMap(p => p.words);

export function vocabQuestions(zone: number, topicId: string, n = 10): PQ[] {
  const words = topicWords(zone, topicId);
  return pickN(words, n).map((w, i): PQ => {
    if (i % 3 === 0) {               // nghe → chọn nghĩa
      const others = distractors(w, 3, "vi");
      const p = pack([{ text: w.vi, why: "" }, ...others.map(o => ({ text: o.vi, why: `"${o.vi}" là nghĩa của ${o.ko} (${o.rom}). Từ vừa nghe là ${w.ko} (${w.rom}).` }))]);
      return { type: "choice", tag: "NGHE TỪ", ask: "Từ vừa nghe có nghĩa là gì?", listen: w.ko, optKo: false, note: wordLabel(w), speak: w.ko, ...p };
    }
    if (i % 3 === 1) {               // Hàn → Việt
      const others = distractors(w, 3, "vi");
      const p = pack([{ text: w.vi, why: "" }, ...others.map(o => ({ text: o.vi, why: `"${o.vi}" là nghĩa của ${o.ko}, không phải ${w.ko}.` }))]);
      return { type: "choice", tag: "TỪ VỰNG", ask: "Từ này nghĩa là gì?", big: w.ko, optKo: false, note: wordLabel(w), speak: w.ko, ...p };
    }
    const others = distractors(w, 3, "ko");   // Việt → Hàn
    const p = pack([{ text: w.ko, why: "" }, ...others.map(o => ({ text: o.ko, why: `${o.ko} (${o.rom}) nghĩa là "${o.vi}", không phải "${w.vi}".` }))]);
    return { type: "choice", tag: "TỪ VỰNG", ask: "Chọn từ tiếng Hàn đúng nghĩa", big: w.vi, optKo: true, note: wordLabel(w), speak: w.ko, ...p };
  });
}

// ---------------- QUY TẮC PHÁT ÂM (Lớp 3) ----------------
export function pronQuestions(ruleId: string): PQ[] {
  const r = PRON_RULES.find(x => x.id === ruleId)!;
  return shuffle(r.items).map(it => {
    const p = pack([{ text: `[${it.pron}]`, why: "" }, ...it.wrong.map(o => ({
      text: `[${o}]`,
      why: o === it.w ? `Đọc y như chữ viết là chưa áp dụng quy tắc ${r.name}: ${r.short}.` : `Không đúng quy tắc ${r.name}: ${r.short}.`,
    }))]);
    return { type: "choice", tag: "PHÁT ÂM", ask: `"${it.vi}" — từ này đọc là gì?`, big: it.w, optKo: true, note: `${it.w} đọc là [${it.pron}] (${r.name}).`, speak: it.w, ...p };
  });
}

// ---------------- CHÍNH TẢ (Lớp 3) ----------------
export function spellingQuestions(): PQ[] {
  return shuffle(SPELLING).map(it => {
    const p = pack([{ text: it.right, why: "" }, ...it.wrong.map(o => ({
      text: o,
      why: o === it.pron ? `${o} là cách ĐỌC [${it.pron}], không phải cách VIẾT. ${it.note}` : `Sai chính tả. ${it.note}`,
    }))]);
    return { type: "choice", tag: "CHÍNH TẢ", ask: `Chọn cách VIẾT đúng của từ "${it.vi}" (nghe đọc [${it.pron}])`, listen: it.right, optKo: true, note: `${it.right} — ${it.note}`, speak: it.right, ...p };
  });
}

// ---------------- ĐỌC HIỂU (Lớp 3, Lớp 6) ----------------
export function readingQuestions(id: string): PQ[] {
  const r = READINGS.find(x => x.id === id)!;
  return r.qs.map(q => {
    const why = `Bài đọc viết: "${q.evidence}" → ${q.evidenceVi}.`;
    const p = pack(q.opts.map((t, i) => ({ text: t, why: i === 0 ? "" : why })));
    return { type: "choice", tag: "ĐỌC HIỂU", ask: q.q, optKo: false, note: `Căn cứ: ${q.evidence}`, speak: q.evidence,
      passage: { title: r.title, ko: r.text, vi: r.vi }, ...p };
  });
}

// ---------------- HỘI THOẠI (Lớp 4, Lớp 5) ----------------
export function dialogueQuestions(id: string): PQ[] {
  const d = DIALOGUES.find(x => x.id === id)!;
  return d.qs.map(q => {
    const p = pack(q.opts.map((t, i) => ({ text: t, why: q.why[i] })));
    return { type: "choice", tag: "GIAO TIẾP", ask: "Bạn sẽ đáp lại thế nào?", big: q.prompt, hint: q.promptVi, listen: q.prompt, optKo: true,
      note: `Câu đáp hợp lý: ${q.opts[0]}`, speak: q.opts[0], ...p };
  });
}

// Nghe một câu trong các hội thoại → chọn nghĩa đúng.
export function listenDialogueQuestions(n = 8): PQ[] {
  const lines = DIALOGUES.flatMap(d => d.lines);
  return pickN(lines, n).map(l => {
    const others = pickN(lines.filter(o => o.vi !== l.vi), 3);
    const p = pack([{ text: l.vi, why: "" }, ...others.map(o => ({ text: o.vi, why: `Đó là nghĩa của câu "${o.ko}". Câu vừa nghe là "${l.ko}".` }))]);
    return { type: "choice", tag: "NGHE HỘI THOẠI", ask: "Câu vừa nghe có nghĩa là gì?", listen: l.ko, optKo: false, note: `${l.ko} = ${l.vi}`, speak: l.ko, ...p };
  });
}

// ---------------- NÓI (Lớp 4) ----------------
export function speakWordQuestions(words: Word[], n = 8): PQ[] {
  return pickN(words, n).map(w => ({ type: "speak", tag: "NÓI TỪ", target: w.ko, vi: w.vi, rom: w.rom, pron: w.pron }));
}
export function speakSentenceQuestions(n = 6): PQ[] {
  const pool = [...GRAMMAR_LESSONS.flatMap(l => l.examples), ...DIALOGUES.flatMap(d => d.lines)]
    .filter(s => s.ko.length <= 16);
  const uniq = pool.filter((s, i) => pool.findIndex(o => o.ko === s.ko) === i);
  return pickN(uniq, n).map(s => ({ type: "speak", tag: "NÓI CÂU", target: s.ko, vi: s.vi }));
}

// ---------------- VIẾT CÂU DÀI (Lớp 6) ----------------
export function orderLongQuestions(n = 6): PQ[] {
  const sents: { ko: string; vi: string }[] = [];
  for (const r of READINGS) {
    const ko = r.text.split(/(?<=[.?!])\s+/), vi = r.vi.split(/(?<=[.?!])\s+/);
    if (ko.length === vi.length) ko.forEach((k, i) => sents.push({ ko: k, vi: vi[i] }));
  }
  const pool = sents.filter(s => { const k = s.ko.split(" ").length; return k >= 4 && k <= 7 && !s.ko.includes("—"); });
  return pickN(pool, n).map(s => {
    const answer = s.ko.split(" ");
    let tokens = shuffle(answer);
    for (let k = 0; k < 5 && tokens.join(" ") === s.ko; k++) tokens = shuffle(answer);
    return { type: "order", tag: "VIẾT CÂU", vi: s.vi, tokens, answer, speak: s.ko,
      note: "Trạng từ thời gian (지난 주말에, 다음 달에…) thường đứng đầu câu; động từ luôn ở cuối." };
  });
}

// ---------------- BÀI THEO GIÁO TRÌNH (6 quyển) ----------------
// Từ vựng của bài: bài 1–6 quyển 1 dùng từ có sẵn của Khu 1, các bài khác dùng danh sách riêng.
export const lessonWords = (l: BookLesson): BWord[] =>
  l.topic ? topicWords(1, l.topic).map(w => ({ ko: w.ko, vi: w.vi })) : l.words ?? [];

// Câu ngữ pháp của sách → câu trắc nghiệm có lý do sai riêng cho từng đáp án.
function fromBookGrammar(g: BGrammar): ChoiceQ {
  const [a, b] = g.quiz.q.split("___") as [string, string];
  const p = pack([{ text: g.quiz.a, why: "" }, ...g.quiz.wrong.map(w => ({ text: w.t, why: `"${w.t}" ${w.why}.` }))]);
  return { type: "choice", tag: "NGỮ PHÁP", ask: "Chọn từ điền vào chỗ trống", blank: [a, b], hint: g.quiz.vi, optKo: true,
    note: `${g.p}: ${g.m}. ${g.rule}`, speak: (a + g.quiz.a + b).replace(/^\(.*?\)\s*/, ""), ...p };
}

// Từ vựng của bài → câu Hàn→Việt / Việt→Hàn, nhiễu lấy từ cùng bài (thiếu thì lấy cả quyển).
function bookVocabQuestions(words: BWord[], pool: BWord[], n: number): ChoiceQ[] {
  return pickN(words, n).map((w, i) => {
    const others = pickN([...words, ...pool].filter((o, k, arr) => o.ko !== w.ko && o.vi !== w.vi && arr.findIndex(x => x.ko === o.ko) === k), 3);
    if (i % 2 === 0) {
      const p = pack([{ text: w.vi, why: "" }, ...others.map(o => ({ text: o.vi, why: `"${o.vi}" là nghĩa của ${o.ko}, không phải ${w.ko}.` }))]);
      return { type: "choice", tag: "TỪ VỰNG", ask: "Từ này nghĩa là gì?", big: w.ko, optKo: false, note: `${w.ko} = ${w.vi}`, speak: w.ko, ...p };
    }
    const p = pack([{ text: w.ko, why: "" }, ...others.map(o => ({ text: o.ko, why: `${o.ko} nghĩa là "${o.vi}", không phải "${w.vi}".` }))]);
    return { type: "choice", tag: "TỪ VỰNG", ask: "Chọn từ tiếng Hàn đúng nghĩa", big: w.vi, optKo: true, note: `${w.ko} = ${w.vi}`, speak: w.ko, ...p };
  });
}

// Một bài: mọi câu ngữ pháp của bài + tối đa 2 câu từ mỗi bài ngữ pháp cũ liên quan + 5 câu từ vựng.
export function bookQuestions(ref: string): PQ[] {
  const l = bookLesson(ref);
  const bookPool = BOOKS[l.book - 1].flatMap(lessonWords);
  const grammar = l.grammar.map(fromBookGrammar);
  const extra = (l.extra ?? []).flatMap(id => pickN(grammarOf(id).map(fromGrammar), 2));
  const vocab = bookVocabQuestions(lessonWords(l), bookPool, 5);
  return shuffle([...grammar, ...extra, ...vocab]);
}

// Kiểm tra cuối quyển: 10 câu ngữ pháp + 5 câu từ vựng rải khắp 15 bài.
export function bookExamQuestions(book: number): PQ[] {
  const ls = BOOKS[book - 1];
  const grammar = pickN(ls.flatMap(l => l.grammar), 10).map(fromBookGrammar);
  const pool = ls.flatMap(lessonWords);
  const vocab = bookVocabQuestions(pool, pool, 5);
  return shuffle([...grammar, ...vocab]).map(q => ({ ...q, tag: `KIỂM TRA · ${q.tag}` }));
}

export const LESSON_PASS = 0.8; // đúng ≥ 80% là qua bài
