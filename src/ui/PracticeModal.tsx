import { useEffect, useRef, useState } from "react";
import { explainOrder, LESSON_PASS, type ChoiceQ, type OrderQ, type PQ, type SpeakQ } from "../logic/practice";
import { play } from "../logic/sfx";
import { speakKorean } from "../logic/speak";
import { Modal, SpeakButton } from "./common";

type Reward = { coins: number; xp: number; pass: boolean; firstPass: boolean };

// Màn luyện tập chung của Trường học.
// Bước 1: hiện từng câu (trắc nghiệm hoặc ghép câu).
// Bước 2: người chơi trả lời → hiện ĐÚNG/SAI + lý do sai + giải thích chung, đọc câu đúng.
// Bước 3: hết câu → gọi onFinish để tính thưởng, hiện bảng kết quả.
export function PracticeModal({ title, questions, onFinish, onClose }: {
  title: string; questions: PQ[]; onFinish: (correct: number, total: number) => Reward; onClose: () => void;
}) {
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);       // câu hiện tại đã trả lời chưa
  const [result, setResult] = useState<Reward | null>(null);
  const correct = useRef(0);
  const q = questions[i];

  const next = () => {
    if (i + 1 < questions.length) { setI(i + 1); setDone(false); return; }
    setResult(onFinish(correct.current, questions.length));
    play("unlock");
  };
  const mark = (ok: boolean) => {
    if (ok) correct.current++;
    play(ok ? "correct" : "wrong");
    setDone(true);
  };

  if (result) {
    const n = correct.current, total = questions.length;
    return (
      <Modal title={`Kết quả · ${title}`} onClose={onClose} footer={<button className="btn-primary full" onClick={onClose}>Xong</button>}>
        <div className="harvest">
          <div className="harvest-icon pop">{result.pass ? "🎓" : "📚"}</div>
          <p className="meaning">Đúng {n}/{total} câu ({Math.round((n / total) * 100)}%)</p>
          <span className="tag yellow">+{result.coins} 🪙 · +{result.xp} XP</span>
          {result.firstPass && <span className="tag green">🏅 Qua bài lần đầu: thưởng thêm!</span>}
          <p className="muted center">
            {result.pass ? "Giỏi lắm! Bài này đã được đánh dấu hoàn thành." : `Cần đúng ít nhất ${Math.round(LESSON_PASS * 100)}% để qua bài. Đọc lại phần giải thích rồi thử lần nữa nhé!`}
          </p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={`${title} · ${i + 1}/${questions.length}`} onClose={onClose}
      footer={done ? <button className="btn-primary full" onClick={next}>{i + 1 < questions.length ? "Tiếp →" : "Xem kết quả"}</button> : undefined}>
      <div className="progress"><span style={{ width: `${(i / questions.length) * 100}%` }} /></div>
      {q.type === "choice" ? <Choice key={i} q={q} done={done} onAnswer={mark} />
        : q.type === "order" ? <Order key={i} q={q} done={done} onAnswer={mark} />
        : <Speak key={i} q={q} done={done} onAnswer={mark} />}
    </Modal>
  );
}

// ---------- Trắc nghiệm ----------
function Choice({ q, done, onAnswer }: { q: ChoiceQ; done: boolean; onAnswer: (ok: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => { if (q.listen) speakKorean(q.listen); }, [q]);

  const choose = (k: number) => {
    if (done || picked !== null) return;
    setPicked(k);
    onAnswer(k === q.answer);
    if (q.speak) setTimeout(() => speakKorean(q.speak!), 250);
  };
  // Phím 1–4 để chọn nhanh trên máy tính.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { const n = Number(e.key); if (n >= 1 && n <= q.opts.length) choose(n - 1); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      {q.passage && <Passage p={q.passage} />}
      <div className="quiz-prompt">
        <span className="tag">{q.tag}</span>
        {q.listen && <button className="listen-btn" onClick={() => speakKorean(q.listen!)}>🔊 Nghe lại</button>}
        {q.big && <div className="ko big">{q.big}</div>}
        {q.blank && (
          <div className="ko blank-q">
            {q.blank[0]}<span className={`blank ${picked !== null ? "filled" : ""}`}>{picked !== null ? q.opts[q.answer] : "＿＿"}</span>{q.blank[1]}
          </div>
        )}
        {q.hint && <p className="muted">🇻🇳 {q.hint}</p>}
        <p className="muted">{q.ask}</p>
      </div>
      <div className="options">
        {q.opts.map((o, k) => (
          <button key={k} onClick={() => choose(k)}
            className={`${q.optKo ? "ko" : ""} ${picked === null ? "" : k === q.answer ? "right" : k === picked ? "wrong" : ""}`}>
            <span className="opt-num">{k + 1}</span>{o}
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className={`feedback ${picked === q.answer ? "ok" : "bad"}`}>
          {picked === q.answer ? "✅ Chính xác!" : <>❌ Chưa đúng: {q.why[picked]}<br />✔ Đáp án đúng: <b className="ko">{q.opts[q.answer]}</b></>}
          <span className="note">💡 {q.note} {q.speak && <SpeakButton text={q.speak} small />}</span>
        </div>
      )}
    </>
  );
}

// ---------- Ghép câu: chạm các mảnh theo đúng thứ tự ----------
function Order({ q, done, onAnswer }: { q: OrderQ; done: boolean; onAnswer: (ok: boolean) => void }) {
  const [used, setUsed] = useState<number[]>([]);       // chỉ số mảnh đã chọn, theo thứ tự
  const [ok, setOk] = useState<boolean | null>(null);
  const built = used.map(k => q.tokens[k]);

  const add = (k: number) => { if (!done && !used.includes(k)) setUsed([...used, k]); };
  const remove = (pos: number) => { if (!done) setUsed(used.filter((_, p) => p !== pos)); };
  const check = () => {
    const right = built.join(" ") === q.answer.join(" ");
    setOk(right);
    onAnswer(right);
    speakKorean(q.speak);
  };

  return (
    <>
      <div className="quiz-prompt">
        <span className="tag">{q.tag}</span>
        <div className="meaning">{q.vi}</div>
        <p className="muted">Chạm các mảnh theo đúng thứ tự để ghép thành câu tiếng Hàn</p>
      </div>
      <div className={`order-line ${ok === null ? "" : ok ? "right" : "wrong"}`}>
        {built.length === 0 && <span className="muted small">Câu của bạn sẽ hiện ở đây…</span>}
        {built.map((t, p) => <button key={p} className="chip ko" onClick={() => remove(p)}>{t}</button>)}
      </div>
      <div className="order-bank">
        {q.tokens.map((t, k) => (
          <button key={k} className={`chip ko ${used.includes(k) ? "used" : ""}`} disabled={used.includes(k) || done} onClick={() => add(k)}>{t}</button>
        ))}
      </div>
      {!done && (
        <div className="order-actions">
          <button className="btn-secondary" onClick={() => setUsed([])} disabled={!used.length}>Xoá</button>
          <button className="btn-primary" onClick={check} disabled={used.length !== q.tokens.length}>Kiểm tra</button>
        </div>
      )}
      {ok !== null && (
        <div className={`feedback ${ok ? "ok" : "bad"}`}>
          {ok ? "✅ Chính xác!" : <>❌ Chưa đúng: {explainOrder(q, built)}<br />✔ Câu đúng: <b className="ko">{q.answer.join(" ")}</b></>}
          <span className="note">💡 {q.note} <SpeakButton text={q.speak} small /></span>
        </div>
      )}
    </>
  );
}

// ---------- Bài đọc đi kèm câu hỏi đọc hiểu ----------
function Passage({ p }: { p: { title: string; ko: string; vi: string } }) {
  const [showVi, setShowVi] = useState(false);
  return (
    <div className="passage">
      <div className="passage-head"><b>📖 {p.title}</b> <SpeakButton text={p.ko} small />
        <button className="link-btn" onClick={() => setShowVi(!showVi)}>{showVi ? "Ẩn bản dịch" : "Xem bản dịch"}</button>
      </div>
      <p className="ko">{p.ko}</p>
      {showVi && <p className="muted small">{p.vi}</p>}
    </div>
  );
}

// ---------- Luyện nói qua micro ----------
// Bước 1: nghe mẫu. Bước 2: bấm 🎤 nói → trình duyệt nhận dạng tiếng Hàn (Chrome/Edge).
// Bước 3: so khớp với câu mẫu (bỏ dấu cách, dấu câu) theo độ giống ký tự; ≥ 75% là đạt.
// Bước 4: chưa đạt thì chỉ ra âm tiết lệch, cho thử tối đa 3 lần. Trình duyệt không hỗ trợ → tự chấm.
type SRType = { lang: string; interimResults: boolean; maxAlternatives: number; start(): void; stop(): void;
  onresult: ((e: { results: { [i: number]: { [j: number]: { transcript: string }; length: number } } }) => void) | null;
  onerror: ((e: { error: string }) => void) | null; onend: (() => void) | null };
const SR = (window as unknown as { SpeechRecognition?: new () => SRType; webkitSpeechRecognition?: new () => SRType }).SpeechRecognition
  ?? (window as unknown as { webkitSpeechRecognition?: new () => SRType }).webkitSpeechRecognition;

const norm = (t: string) => t.replace(/[\s.,?!~"'“”]/g, "");
function similarity(a: string, b: string) {
  const x = norm(a), y = norm(b);
  if (!x.length || !y.length) return 0;
  const d: number[][] = Array.from({ length: x.length + 1 }, (_, i) => [i, ...Array(y.length).fill(0)]);
  for (let j = 1; j <= y.length; j++) d[0][j] = j;
  for (let i = 1; i <= x.length; i++)
    for (let j = 1; j <= y.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
  return 1 - d[x.length][y.length] / Math.max(x.length, y.length);
}
// Âm tiết của câu mẫu không xuất hiện trong câu máy nghe được.
const missing = (target: string, heard: string) => [...norm(target)].filter(ch => !norm(heard).includes(ch));

function Speak({ q, done, onAnswer }: { q: SpeakQ; done: boolean; onAnswer: (ok: boolean) => void }) {
  const [state, setState] = useState<"idle" | "listening">("idle");
  const [heard, setHeard] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [tries, setTries] = useState(0);
  const [result, setResult] = useState<boolean | null>(null);
  const [err, setErr] = useState("");
  const recRef = useRef<SRType | null>(null);

  useEffect(() => { speakKorean(q.target); return () => recRef.current?.stop(); }, [q]);

  const finish = (ok: boolean) => { setResult(ok); onAnswer(ok); };
  const listen = () => {
    if (!SR || done) return;
    const rec = new SR();
    recRef.current = rec;
    rec.lang = "ko-KR"; rec.interimResults = false; rec.maxAlternatives = 3;
    rec.onresult = e => {
      const alts = Array.from({ length: e.results[0].length }, (_, k) => e.results[0][k].transcript);
      const best = alts.map(t => ({ t, s: similarity(q.target, t) })).sort((a, b) => b.s - a.s)[0];
      setHeard(best.t); setScore(best.s);
      const n = tries + 1; setTries(n);
      if (best.s >= 0.75) { play("correct"); finish(true); }
      else if (n >= 3) finish(false);
      else play("wrong");
    };
    rec.onerror = e => setErr(e.error === "not-allowed" ? "Bạn chưa cho phép dùng micro. Bấm biểu tượng 🔒 trên thanh địa chỉ → cho phép Micro." :
      e.error === "no-speech" ? "Không nghe thấy gì — nói to và gần micro hơn nhé." : `Lỗi micro: ${e.error}`);
    rec.onend = () => setState("idle");
    setErr(""); setState("listening");
    rec.start();
  };

  return (
    <>
      <div className="quiz-prompt">
        <span className="tag">{q.tag}</span>
        <div className="ko big">{q.target}</div>
        {(q.rom || q.pron) && <p className="muted">{q.pron ? `Đọc là [${q.pron}] · ` : ""}{q.rom}</p>}
        <div className="meaning">{q.vi}</div>
        <button className="listen-btn" onClick={() => speakKorean(q.target)}>🔊 Nghe mẫu</button>
      </div>
      {SR ? (
        result === null && (
          <div className="center">
            <button className={`mic-btn ${state === "listening" ? "on" : ""}`} onClick={listen} disabled={state === "listening"}>
              {state === "listening" ? "🎙️ Đang nghe… nói đi!" : tries ? `🎤 Thử lại (${tries}/3)` : "🎤 Bấm rồi đọc to"}
            </button>
            {heard !== null && result === null && (
              <div className="feedback bad">Máy nghe được: <b className="ko">"{heard}"</b> ({Math.round(score * 100)}% giống).
                <span className="note">Âm chưa rõ: <b className="ko">{missing(q.target, heard).join(" ") || "—"}</b>. Nghe mẫu rồi đọc chậm, rõ từng âm tiết.</span>
              </div>
            )}
            {err && <p className="muted small">{err}</p>}
            <button className="link-btn" onClick={() => finish(false)}>Bỏ qua câu này</button>
          </div>
        )
      ) : result === null && (
        <div className="feedback bad">Trình duyệt này chưa hỗ trợ nhận dạng giọng nói (hãy dùng Chrome hoặc Edge). Nghe mẫu, tự đọc to, rồi tự chấm:
          <div className="order-actions" style={{ marginTop: 8 }}>
            <button className="btn-secondary" onClick={() => finish(false)}>✗ Chưa giống</button>
            <button className="btn-primary" onClick={() => finish(true)}>✓ Mình đọc giống rồi</button>
          </div>
        </div>
      )}
      {result !== null && (
        <div className={`feedback ${result ? "ok" : "bad"}`}>
          {result ? `✅ Phát âm tốt!${heard ? ` Máy nghe được "${heard}".` : ""}`
            : <>❌ Chưa đạt{heard ? <>: máy nghe thành <b className="ko">"{heard}"</b>, lệch ở <b className="ko">{missing(q.target, heard).join(" ") || "ngữ điệu"}</b></> : ""}.</>}
          <span className="note">💡 {q.pron ? `Từ này đọc là [${q.pron}], không đọc y như chữ viết. ` : ""}Nghe mẫu nhiều lần và bắt chước ngữ điệu. <SpeakButton text={q.target} small /></span>
        </div>
      )}
    </>
  );
}
