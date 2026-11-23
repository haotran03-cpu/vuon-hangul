import { useEffect, useMemo, useRef, useState } from "react";
import { ALL_WORDS, getWord, type Word } from "../data/words";
import { answer } from "../logic/actions";
import { REVIEW_COINS } from "../logic/config";
import { play } from "../logic/sfx";
import { speakKorean } from "../logic/speak";
import { Modal, NaverLink, SpeakButton } from "./common";

type Kind = "ko2vi" | "vi2ko" | "listen";
type Question = { word: Word; kind: Kind; options: string[]; answer: string; from: Record<string, Word> }; // from: đáp án → từ gốc của nó

const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

// Tạo 1 câu hỏi: 3 đáp án nhiễu ưu tiên cùng từ loại để khó đoán mò.
function makeQuestion(word: Word, kind: Kind): Question {
  const field = kind === "ko2vi" ? "vi" : "ko";
  const answerText = word[field];
  const same = ALL_WORDS.filter(w => w.id !== word.id && w.pos === word.pos);
  const pool = shuffle(same.length >= 3 ? same : ALL_WORDS.filter(w => w.id !== word.id));
  const wrong: string[] = [];
  const from: Record<string, Word> = { [answerText]: word };
  for (const w of pool) {
    if (w[field] !== answerText && !wrong.includes(w[field])) { wrong.push(w[field]); from[w[field]] = w; }
    if (wrong.length === 3) break;
  }
  return { word, kind, options: shuffle([...wrong, answerText]), answer: answerText, from };
}

// Giải thích vì sao đáp án đã chọn sai: đáp án đó thực ra là của từ nào / nghĩa gì.
function whyWrong(q: Question, picked: string) {
  const w = q.from[picked];
  if (!w) return "";
  if (q.kind === "ko2vi") return `"${picked}" là nghĩa của từ ${w.ko} (${w.rom}), không phải ${q.word.ko}.`;
  if (q.kind === "listen") return `Bạn chọn ${w.ko} (đọc ${w.rom}, nghĩa "${w.vi}") — còn từ vừa nghe đọc là ${q.word.rom}.`;
  return `${w.ko} (${w.rom}) nghĩa là "${w.vi}", không phải "${q.word.vi}".`;
}

type Props = {
  wordIds: string[];
  onClose: (correct: number, total: number) => void;
  title?: string;               // vd "Cho 🐔 Gà ăn"
  limit?: number;               // số câu tối đa (mặc định 10)
  feed?: boolean;               // chế độ cho vật nuôi ăn (đổi lời kết)
  passMark?: number;            // số câu đúng cần đạt (chế độ cho ăn)
};

export function QuizModal({ wordIds, onClose, title = "Ôn tập", limit = 10, feed, passMark = 0 }: Props) {
  // Chốt danh sách câu hỏi một lần khi mở.
  const questions = useMemo(() => {
    const kinds: Kind[] = ["ko2vi", "listen", "vi2ko"];
    return shuffle(wordIds).slice(0, limit).map((id, i) => makeQuestion(getWord(id), kinds[i % 3]));
  }, [wordIds, limit]);

  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const correctRef = useRef(0);
  const q = questions[i];
  const finish = () => onClose(correctRef.current, questions.length);

  // Câu nghe và câu Hàn→Việt tự đọc từ khi hiện ra.
  useEffect(() => { if (q && q.kind !== "vi2ko") speakKorean(q.word.ko); }, [q]);

  if (!q) {
    const n = correctRef.current;
    const passed = !feed || n >= passMark;
    return (
      <Modal title={feed ? title : "Kết quả ôn tập"} onClose={finish}
        footer={<button className="btn-primary full" onClick={finish}>{feed ? (passed ? "Cho ăn 🍽️" : "Đành vậy…") : "Xong"}</button>}>
        <div className="harvest">
          <div className="harvest-icon pop">{feed ? (passed ? "😋" : "🥺") : n === questions.length ? "🏆" : "🌿"}</div>
          <p className="meaning">Đúng {n}/{questions.length} câu</p>
          {!feed && <span className="tag yellow">+{n * REVIEW_COINS} 🪙</span>}
          <p className="muted center">
            {feed
              ? passed ? "Bé ăn no căng bụng rồi, chờ một lát để nhặt sản phẩm nhé!" : `Cần đúng ít nhất ${passMark} câu, bé vẫn còn đói. Thử lại nha!`
              : "Từ trả lời đúng lên hộp tiếp theo; từ sai quay về hộp 1 và sẽ hỏi lại sau 10 phút."}
          </p>
        </div>
      </Modal>
    );
  }

  function choose(opt: string) {
    if (picked) return;
    const ok = opt === q.answer;
    setPicked(opt);
    play(ok ? "correct" : "wrong");
    if (ok) correctRef.current++;
    answer(q.word.id, ok);                // chỉ tính Leitner nếu từ đã có trong Kho
    if (q.kind === "vi2ko") speakKorean(q.word.ko);
  }

  const prompt =
    q.kind === "ko2vi" ? <><div className="ko big">{q.word.ko} <SpeakButton text={q.word.ko} /></div><p className="muted">Nghĩa của từ này là gì?</p></>
    : q.kind === "listen" ? <><button className="listen-btn" onClick={() => speakKorean(q.word.ko)}>🔊 Nghe lại</button><p className="muted">Bạn nghe thấy từ nào?</p></>
    : <><div className="meaning">{q.word.vi}</div><p className="muted">Chọn từ tiếng Hàn đúng</p></>;

  return (
    <Modal title={`${title} ${i + 1}/${questions.length}`} onClose={finish}
      footer={picked ? <button className="btn-primary full" onClick={() => { setI(i + 1); setPicked(null); }}>Tiếp →</button> : undefined}>
      <div className="progress"><span style={{ width: `${(i / questions.length) * 100}%` }} /></div>
      <div className="quiz-prompt">{prompt}</div>
      <div className="options">
        {q.options.map(o => (
          <button key={o} onClick={() => choose(o)}
            className={`${q.kind === "ko2vi" ? "" : "ko"} ${picked ? (o === q.answer ? "right" : o === picked ? "wrong" : "") : ""}`}>
            {o}
          </button>
        ))}
      </div>
      {picked && (
        <div className={`feedback ${picked === q.answer ? "ok" : "bad"}`}>
          {picked === q.answer ? "✅ Chính xác!" : <>❌ Chưa đúng. {whyWrong(q, picked)}</>}
        </div>
      )}
      {picked && (
        <div className="example">
          <div>
            <b className="ko">{q.word.ko}</b> {q.word.pron && <span className="ko pron">[{q.word.pron}]</span>} {q.word.rom} = {q.word.vi}
            {" "}<NaverLink ko={q.word.ko} />
          </div>
          {q.word.ex && <div><span className="ko">{q.word.ex}</span> <SpeakButton text={q.word.ex} small /></div>}
          {q.word.exVi && <div className="muted">{q.word.exVi}</div>}
        </div>
      )}
    </Modal>
  );
}
