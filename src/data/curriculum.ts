// LỚP HỌC THEO BỘ GIÁO TRÌNH "TIẾNG HÀN TỔNG HỢP DÀNH CHO NGƯỜI VIỆT NAM" (6 quyển).
// Lớp 1 = Sơ cấp 1, Lớp 2 = Sơ cấp 2, Lớp 3 = Trung cấp 3, Lớp 4 = Trung cấp 4, Lớp 5 = Cao cấp 5, Lớp 6 = Cao cấp 6.
// Mỗi bài trong game bám theo chủ đề + điểm ngữ pháp của bài tương ứng trong sách; nội dung giải thích, ví dụ,
// bài tập do game tự soạn. Các bài kỹ năng có từ trước (bảng chữ, phát âm, đọc, nghe, nói, hội thoại) được gộp vào
// lớp phù hợp: Bảng chữ là "Bài 0" của Lớp 1, còn lại nằm ở phần "Luyện thêm" (không bắt buộc để lên lớp).

import { BOOK1 } from "./books/book1";
import { BOOK2 } from "./books/book2";
import { BOOK3 } from "./books/book3";
import { BOOK4 } from "./books/book4";
import { BOOK5 } from "./books/book5";
import { BOOK6 } from "./books/book6";
import type { BookLesson } from "./books/dsl";
import { HANGUL_LESSONS } from "./hangul";
import { DIALOGUES, PRON_RULES, READINGS } from "./skills";
import { PACKS } from "./words";

export const BOOKS: BookLesson[][] = [BOOK1, BOOK2, BOOK3, BOOK4, BOOK5, BOOK6];
export const bookLesson = (ref: string) => {           // ref "3-7" = quyển 3, bài 7
  const [b, n] = ref.split("-").map(Number);
  return BOOKS[b - 1][n - 1];
};

export type LessonKind =
  | "book" | "book-exam"
  | "hangul" | "vocab" | "pron" | "spelling" | "reading" | "dialogue"
  | "listen-word" | "listen-sent" | "listen-dlg" | "speak-word" | "speak-sent" | "order" | "order-long";

export type Lesson = { id: string; kind: LessonKind; title: string; icon: string; ref?: string; desc?: string };
export type Unit = { title: string; lessons: Lesson[]; optional?: boolean };
export type Grade = { no: number; title: string; level: string; desc: string; icon: string; units: Unit[] };

const LEVEL = ["Sơ cấp 1", "Sơ cấp 2", "Trung cấp 3", "Trung cấp 4", "Cao cấp 5", "Cao cấp 6"];
const ICON = ["🌱", "🌿", "🌳", "🏔️", "🎋", "🎓"];
const DESC = [
  "Bảng chữ Hangul + 15 bài: giới thiệu, trường học, sinh hoạt, mua hàng, gia đình, thời tiết, giao thông…",
  "15 bài: gặp gỡ, hẹn gặp, bệnh viện, thư tín, phim ảnh, du lịch, nơi công cộng, cuộc sống ở Hàn…",
  "15 bài trung cấp: học đường, sức khỏe, ngân hàng, tính cách, chuyển nhà, internet, lễ nghi…",
  "15 bài trung cấp: thời trang, việc nhà, cảm xúc, xin việc, ngày lễ, hôn nhân, môi trường…",
  "15 bài cao cấp: giao lưu, Seoul, báo chí, nhân vật lịch sử, tục ngữ, kinh tế, du học…",
  "15 bài cao cấp: gia đình, khoa học, văn học, di sản, chính trị, y học, việc làm…",
];

const bookLessons = (b: number): Lesson[] =>
  BOOKS[b - 1].map(l => ({
    id: `b${b}-${String(l.no).padStart(2, "0")}`, kind: "book" as const, ref: `${b}-${l.no}`, icon: "📗",
    title: `Bài ${l.no}. ${l.vi}`, desc: `${l.ko} · ${l.grammar.map(g => g.p).join(" · ")}`,
  }));
const exam = (b: number): Lesson =>
  ({ id: `exam-${b}`, kind: "book-exam", ref: String(b), icon: "🏆", title: `Kiểm tra cuối ${LEVEL[b - 1]}`, desc: "15 câu trộn ngữ pháp + từ vựng của cả quyển" });

// Bài kỹ năng có sẵn, gắn vào lớp phù hợp.
const pron = (id: string): Lesson => { const r = PRON_RULES.find(x => x.id === id)!; return { id: r.id, kind: "pron", title: r.name, icon: "🗣️", ref: r.id, desc: r.short }; };
const dlg = (id: string): Lesson => { const d = DIALOGUES.find(x => x.id === id)!; return { id: d.id, kind: "dialogue", title: `Hội thoại: ${d.title}`, icon: d.icon, ref: d.id }; };
const read = (id: string): Lesson => { const r = READINGS.find(x => x.id === id)!; return { id: r.id, kind: "reading", title: `Đọc: ${r.title}`, icon: "📖", ref: r.id }; };
const skill = (id: string, kind: LessonKind, title: string, icon: string, desc: string): Lesson => ({ id, kind, title, icon, desc });

// Từ vựng Khu 2 (tự xuất hiện khi điền vocab_zone2.json).
const zone2Topics = [...new Map(PACKS.filter(p => p.zone === 2).map(p => [p.topicId, p])).values()]
  .map(p => ({ id: `v2-${p.topicId}`, kind: "vocab" as const, title: `Từ vựng: ${p.topicVi}`, icon: "🗂️", ref: `2:${p.topicId}`, desc: p.topicKo }));

const EXTRA: Unit[][] = [
  [{ title: "Luyện thêm (không bắt buộc)", optional: true, lessons: [
    pron("p1"), dlg("d1"), dlg("d2"), dlg("d3"), read("r1"), read("r2"),
    skill("listen-word", "listen-word", "Nghe từ", "👂", "Nghe → chọn chữ Hàn"),
    skill("speak-word", "speak-word", "Nói từ", "🎤", "Đọc to vào micro, máy chấm phát âm"),
  ] }],
  [{ title: "Luyện thêm (không bắt buộc)", optional: true, lessons: [
    pron("p2"), pron("p3"),
    skill("spell", "spelling", "Chính tả", "✏️", "Viết theo gốc từ, không viết theo cách đọc"),
    skill("order", "order", "Ghép câu", "🧩", "Chủ ngữ → Tân ngữ → Động từ"),
    dlg("d4"), dlg("d5"),
    skill("listen-sent", "listen-sent", "Nghe câu", "🗣️", "Nghe cả câu → chọn nghĩa"),
    skill("listen-dlg", "listen-dlg", "Nghe hội thoại", "💬", "Nghe một câu hội thoại → chọn nghĩa"),
    skill("speak-sent", "speak-sent", "Nói câu", "🎙️", "Đọc to cả câu vào micro"),
    ...zone2Topics,
  ] }],
  [{ title: "Luyện thêm (không bắt buộc)", optional: true, lessons: [
    read("r3"), read("r4"),
    skill("order-long", "order-long", "Viết câu dài", "📝", "Ghép câu 4–7 mảnh từ các bài đọc"),
  ] }],
  [], [], [],
];

export const GRADES: Grade[] = BOOKS.map((_, i) => {
  const b = i + 1;
  const units: Unit[] = [];
  if (b === 1) units.push({
    title: "Bài 0 · Bảng chữ Hangul",
    lessons: HANGUL_LESSONS.map(l => ({ id: l.id, kind: "hangul" as const, title: l.title, icon: "🔤", ref: l.id, desc: l.items.map(x => x.ch).slice(0, 6).join(" ") })),
  });
  units.push({ title: `Giáo trình ${LEVEL[i]} · Bài 1–15`, lessons: bookLessons(b) });
  units.push(...EXTRA[i]);
  units.push({ title: "Kiểm tra cuối quyển", lessons: [exam(b)] });
  return { no: b, title: `Lớp ${b}`, level: LEVEL[i], desc: DESC[i], icon: ICON[i], units };
});

export const lessonsOfGrade = (gr: Grade) => gr.units.flatMap(u => u.lessons);
export const requiredLessons = (gr: Grade) => gr.units.filter(u => !u.optional).flatMap(u => u.lessons);
export const ALL_LESSONS = GRADES.flatMap(lessonsOfGrade);

// Lớp mở khi qua HẾT các bài bắt buộc của lớp trước (Lớp 1 luôn mở).
export function gradeOpen(lessons: Record<string, { passed: boolean }>, no: number): boolean {
  if (no <= 1) return true;
  const prev = GRADES.find(gr => gr.no === no - 1)!;
  return requiredLessons(prev).every(l => lessons[l.id]?.passed);
}
