import { useState } from "react";
import { bookLesson, GRADES, gradeOpen, requiredLessons, type Grade, type Lesson } from "../data/curriculum";
import { HANGUL_LESSONS } from "../data/hangul";
import { DIALOGUES, PRON_RULES, READINGS } from "../data/skills";
import { finishLesson } from "../logic/actions";
import {
  bookExamQuestions, bookQuestions, dialogueQuestions, hangulQuestions, lessonWords, listenDialogueQuestions,
  listenSentenceQuestions, listenWordQuestions, orderLongQuestions, orderQuestions, pronQuestions, readingQuestions,
  speakSentenceQuestions, speakWordQuestions, spellingQuestions, studyWords, topicWords, vocabQuestions, type PQ,
} from "../logic/practice";
import { speakKorean } from "../logic/speak";
import { getState, useGame } from "../logic/store";
import { Modal, SpeakButton } from "./common";
import { PracticeModal } from "./PracticeModal";

// Tạo bộ câu hỏi cho một bài theo loại bài.
function questionsFor(l: Lesson): PQ[] {
  const words = studyWords(getState());
  switch (l.kind) {
    case "book": return bookQuestions(l.ref!);
    case "book-exam": return bookExamQuestions(Number(l.ref));
    case "hangul": return hangulQuestions(l.ref!);
    case "vocab": { const [z, t] = l.ref!.split(":"); return vocabQuestions(Number(z), t); }
    case "pron": return pronQuestions(l.ref!);
    case "spelling": return spellingQuestions();
    case "reading": return readingQuestions(l.ref!);
    case "dialogue": return dialogueQuestions(l.ref!);
    case "listen-word": return listenWordQuestions(words);
    case "listen-sent": return listenSentenceQuestions(words);
    case "listen-dlg": return listenDialogueQuestions();
    case "speak-word": return speakWordQuestions(words);
    case "speak-sent": return speakSentenceQuestions();
    case "order": return orderQuestions(words);
    case "order-long": return orderLongQuestions();
  }
}

// Câu giới thiệu ngắn cho các bài không có phần bài giảng riêng.
const INTRO: Partial<Record<Lesson["kind"], string>> = {
  spelling: "Tiếng Hàn VIẾT theo gốc từ nhưng ĐỌC theo quy tắc phát âm, nên người mới hay viết sai theo cách nghe. Bài này: nghe từ rồi chọn cách viết đúng.",
  order: "Xếp các mảnh thành câu đúng trật tự tiếng Hàn: Chủ ngữ → (nơi chốn / tân ngữ) → Động từ. Động từ luôn đứng cuối.",
  "order-long": "Ghép lại các câu dài (4–7 mảnh) lấy từ những bài đọc. Chú ý trạng từ thời gian thường đứng đầu câu.",
  "listen-word": "Máy đọc một từ, bạn chọn chữ Hàn đúng. Dùng từ bạn đã thu hoạch (chưa đủ thì lấy từ các gói đang mở).",
  "listen-sent": "Máy đọc cả câu ví dụ, bạn chọn nghĩa tiếng Việt đúng.",
  "listen-dlg": "Máy đọc một câu trích từ các đoạn hội thoại, bạn chọn nghĩa đúng.",
  "speak-word": "Nghe mẫu rồi bấm 🎤 đọc to vào micro. Máy nhận dạng giọng bạn và chấm độ giống (cần Chrome hoặc Edge, cho phép micro).",
  "speak-sent": "Đọc to cả câu ngắn vào micro. Đọc chậm, rõ từng âm tiết, bắt chước ngữ điệu của mẫu.",
  "book-exam": "15 câu trộn ngữ pháp và từ vựng của cả quyển. Đúng từ 80% để hoàn thành lớp và lên lớp tiếp theo!",
};

type View = { kind: "grades" } | { kind: "grade"; no: number } | { kind: "lesson"; lesson: Lesson; no: number };

// 🏫 Trường học: chọn LỚP (= quyển sách) → chọn BÀI → đọc bài giảng → LUYỆN TẬP (sai có giải thích).
export function SchoolModal({ onClose }: { onClose: () => void }) {
  const s = useGame();
  const [view, setView] = useState<View>({ kind: "grades" });
  const [practice, setPractice] = useState<{ lesson: Lesson; qs: PQ[] } | null>(null);
  const passed = (id: string) => !!s.lessons[id]?.passed;
  const best = (id: string) => s.lessons[id]?.best;

  const start = (lesson: Lesson) => { const qs = questionsFor(lesson); if (qs.length) setPractice({ lesson, qs }); };

  if (practice) {
    return <PracticeModal title={practice.lesson.title} questions={practice.qs}
      onFinish={(c, t) => finishLesson(practice.lesson.id, c, t)} onClose={() => setPractice(null)} />;
  }

  // ===== Danh sách 6 lớp =====
  if (view.kind === "grades") {
    return (
      <Modal title="🏫 Trường học" onClose={onClose} wide>
        <p className="muted small center">6 lớp theo bộ giáo trình <b>Tiếng Hàn Tổng Hợp dành cho người Việt Nam</b> (Sơ cấp 1 → Cao cấp 6). Mỗi bài bám theo chủ đề và ngữ pháp của bài trong sách; giải thích, ví dụ, bài tập do game tự soạn. Qua hết bài bắt buộc của một lớp (đúng ≥ 80%) để lên lớp tiếp theo.</p>
        <div className="grade-list">
          {GRADES.map(gr => {
            const all = requiredLessons(gr), done = all.filter(l => passed(l.id)).length;
            const open = gradeOpen(s.lessons, gr.no);
            return (
              <button key={gr.no} className={`grade-card ${open ? "" : "locked"} ${done === all.length ? "complete" : ""}`}
                onClick={() => open && setView({ kind: "grade", no: gr.no })} disabled={!open}>
                <span className="grade-icon">{open ? gr.icon : "🔒"}</span>
                <div className="grade-info">
                  <b>{gr.title} · {gr.level}</b>
                  <span className="muted small">{open ? gr.desc : `Qua hết bài bắt buộc của Lớp ${gr.no - 1} để mở.`}</span>
                  <div className="xp-bar"><span style={{ width: `${(done / all.length) * 100}%` }} /></div>
                </div>
                <span className="grade-count">{done === all.length ? "🏅" : `${done}/${all.length}`}</span>
              </button>
            );
          })}
        </div>
      </Modal>
    );
  }

  const grade = GRADES.find(gr => gr.no === view.no) as Grade;
  const back = () => setView({ kind: "grade", no: grade.no });

  // ===== Các bài trong một lớp =====
  if (view.kind === "grade") {
    return (
      <Modal title={`${grade.icon} ${grade.title} · ${grade.level}`} onClose={onClose} wide
        footer={<button className="btn-secondary full" onClick={() => setView({ kind: "grades" })}>← Các lớp</button>}>
        <p className="center muted small">{grade.desc}</p>
        {grade.units.map(u => (
          <div key={u.title} className="unit">
            <h4 className={`unit-title ${u.optional ? "optional" : ""}`}>{u.title}</h4>
            <div className="shop-list">
              {u.lessons.map(l => (
                <div key={l.id} className="shop-row lesson-row">
                  <span className="seed-emoji">{l.icon}</span>
                  <div className="shop-info">
                    <b>{l.title}</b>
                    {l.desc && <span className="ko small muted">{l.desc}</span>}
                    {passed(l.id) ? <span className="done">✔ Đã qua · {Math.round(best(l.id)! * 100)}%</span>
                      : best(l.id) !== undefined ? <span className="muted small">Cao nhất {Math.round(best(l.id)! * 100)}%</span> : null}
                  </div>
                  <button className="btn-buy" onClick={() => setView({ kind: "lesson", lesson: l, no: grade.no })}>{passed(l.id) ? "Ôn" : "Học"}</button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Modal>
    );
  }

  // ===== Trang bài học =====
  const l = view.lesson;
  return (
    <Modal title={`${l.icon} ${l.title}`} onClose={onClose} wide
      footer={<>
        <button className="btn-secondary" onClick={back}>← {grade.title}</button>
        <button className="btn-primary" onClick={() => start(l)}>{l.kind.startsWith("speak") ? "Bắt đầu nói 🎤" : "Luyện tập ▶"}</button>
      </>}>
      <LessonBody lesson={l} />
    </Modal>
  );
}

// Nội dung bài giảng theo từng loại bài.
function LessonBody({ lesson: l }: { lesson: Lesson }) {
  switch (l.kind) {
    case "book": {
      const b = bookLesson(l.ref!);
      const words = lessonWords(b);
      return <>
        <div className="center"><span className="pattern ko">{b.ko}</span> <span className="muted">· {b.vi}</span></div>
        <h4 className="unit-title">📝 Ngữ pháp</h4>
        {b.grammar.map(g => (
          <div key={g.p} className="grammar-card">
            <div><b className="ko">{g.p}</b> — <span>{g.m}</span></div>
            <p className="small">{g.rule}</p>
            <div className="ex-list">{g.ex.map(e => <div key={e.ko}><span className="ko"><b>{e.ko}</b></span> <SpeakButton text={e.ko} small /><div className="muted">{e.vi}</div></div>)}</div>
          </div>
        ))}
        <h4 className="unit-title">🗂️ Từ vựng ({words.length})</h4>
        <div className="word-table">
          {words.map(w => (
            <div key={w.ko} className="word-line"><span className="ko"><b>{w.ko}</b></span><span className="grow">{w.vi}</span><SpeakButton text={w.ko} small /></div>
          ))}
        </div>
        <p className="muted small center">Luyện tập: câu ngữ pháp của bài + câu từ vựng. Chọn sai sẽ được giải thích vì sao sai.</p>
      </>;
    }
    case "hangul": {
      const h = HANGUL_LESSONS.find(x => x.id === l.ref)!;
      return <>
        <ul className="lesson-points">{h.intro.map((t, i) => <li key={i}>{t}</li>)}</ul>
        <p className="muted small center">Chạm vào từng chữ để nghe phát âm.</p>
        <div className="hangul-grid">
          {h.items.map(it => (
            <button key={it.ch} className="hangul-card" onClick={() => speakKorean(it.say)}>
              <div className="ch ko">{it.ch}</div><div className="rom">{it.rom}</div>
              <div className="vi">≈ {it.vi}</div><div className="ex"><span className="ko">{it.ex.ko}</span> · {it.ex.vi}</div>
            </button>
          ))}
        </div>
      </>;
    }
    case "vocab": {
      const [z, t] = l.ref!.split(":");
      const words = topicWords(Number(z), t);
      return <>
        <p className="muted small center">{words.length} từ — chạm 🔊 để nghe. Học xong bấm Luyện tập.</p>
        <div className="word-table">
          {words.map(w => (
            <div key={w.id} className="word-line">
              <span className="ko"><b>{w.ko}</b></span>{w.pron && <span className="pron ko">[{w.pron}]</span>}
              <span className="muted small">{w.rom}</span><span className="grow">{w.vi}</span><SpeakButton text={w.ko} small />
            </div>
          ))}
        </div>
      </>;
    }
    case "pron": {
      const r = PRON_RULES.find(x => x.id === l.ref)!;
      return <>
        <ul className="lesson-points">{r.points.map((t, i) => <li key={i}>{t}</li>)}</ul>
        <b>Ví dụ</b>
        <div className="ex-list">{r.items.map(it => <div key={it.w}><span className="ko"><b>{it.w}</b> → [{it.pron}]</span> <SpeakButton text={it.w} small /> <span className="muted">· {it.vi}</span></div>)}</div>
      </>;
    }
    case "reading": {
      const r = READINGS.find(x => x.id === l.ref)!;
      return <ReadingBody title={r.title} ko={r.text} vi={r.vi} n={r.qs.length} />;
    }
    case "dialogue": {
      const d = DIALOGUES.find(x => x.id === l.ref)!;
      const playAll = () => d.lines.forEach((ln, i) => setTimeout(() => speakKorean(ln.ko), i * 2600));
      return <>
        <div className="center"><button className="listen-btn" onClick={playAll}>🔊 Nghe cả đoạn hội thoại</button></div>
        <div className="dialogue">
          {d.lines.map((ln, i) => (
            <div key={i} className={`bubble-line ${i % 2 ? "right" : ""}`}>
              <span className="who">{ln.who}</span>
              <div><span className="ko"><b>{ln.ko}</b></span> <SpeakButton text={ln.ko} small /><div className="muted small">{ln.vi}</div></div>
            </div>
          ))}
        </div>
        <p className="muted small center">Bài tập: chọn câu đáp lại phù hợp. Chọn sai sẽ được giải thích vì sao không hợp.</p>
      </>;
    }
    default:
      return <p className="lesson-intro">{INTRO[l.kind]}</p>;
  }
}

function ReadingBody({ title, ko, vi, n }: { title: string; ko: string; vi: string; n: number }) {
  const [showVi, setShowVi] = useState(false);
  return <>
    <div className="passage big-passage">
      <div className="passage-head"><b>📖 {title}</b> <SpeakButton text={ko} small />
        <button className="link-btn" onClick={() => setShowVi(!showVi)}>{showVi ? "Ẩn bản dịch" : "Xem bản dịch"}</button></div>
      <p className="ko">{ko}</p>
      {showVi && <p className="muted">{vi}</p>}
    </div>
    <p className="muted small center">Đọc kỹ rồi làm {n} câu hỏi đọc hiểu (bài đọc vẫn hiện trong lúc làm).</p>
  </>;
}
