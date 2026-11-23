// Cách viết gọn nội dung các quyển sách (để 90 bài không quá dài).
//
//  W("학생:học sinh|선생님:giáo viên")            → danh sách từ vựng
//  G(mẫu, nghĩa, cách dùng, ["câu Hàn=nghĩa Việt", …], "câu ___|đáp án đúng|sai1~lý do|sai2~lý do|sai3~lý do|nghĩa câu")
//  L(số bài, tên Hàn, tên Việt, từ vựng hoặc mã chủ đề "T1", [ngữ pháp…], [mã bài ngữ pháp cũ dùng thêm])
//
// Nội dung giải thích, ví dụ, bài tập đều tự soạn (không chép từ sách) và bám theo chủ đề + điểm ngữ pháp của từng bài.

export type BWord = { ko: string; vi: string };
export type BQuiz = { q: string; a: string; wrong: { t: string; why: string }[]; vi: string };
export type BGrammar = { p: string; m: string; rule: string; ex: { ko: string; vi: string }[]; quiz: BQuiz };
export type BookLesson = {
  book: number; no: number; ko: string; vi: string;
  words?: BWord[]; topic?: string;    // topic = lấy từ vựng sẵn có của Khu 1 (T1…T6)
  grammar: BGrammar[];
  extra?: string[];                   // bài ngữ pháp cũ (g01…) dùng thêm câu hỏi
};

export const W = (s: string): BWord[] =>
  s.split("|").map(x => { const i = x.indexOf(":"); return { ko: x.slice(0, i).trim(), vi: x.slice(i + 1).trim() }; });

export function G(p: string, m: string, rule: string, ex: string[], quiz: string): BGrammar {
  const [q, a, w1, w2, w3, vi] = quiz.split("|");
  const wrong = [w1, w2, w3].map(w => { const [t, why] = w.split("~"); return { t: t.trim(), why: why.trim() }; });
  return {
    p, m, rule,
    ex: ex.map(e => { const [ko, vi2] = e.split("="); return { ko: ko.trim(), vi: vi2.trim() }; }),
    quiz: { q: q.trim(), a: a.trim(), wrong, vi: vi.trim() },
  };
}

export const L = (book: number, no: number, ko: string, vi: string, words: string, grammar: BGrammar[], extra?: string[]): BookLesson =>
  /^T\d$/.test(words) ? { book, no, ko, vi, topic: words, grammar, extra } : { book, no, ko, vi, words: W(words), grammar, extra };
