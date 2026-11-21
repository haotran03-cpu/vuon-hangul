import { useEffect, useMemo, useRef, useState } from "react";
import { ALL_WORDS, getWord, type Word } from "../data/words";
import { answer } from "../logic/actions";
import { REVIEW_COINS } from "../logic/config";
import { speakKorean } from "../logic/speak";
import { Modal, SpeakButton } from "./common";

type Kind = "ko2vi" | "vi2ko" | "listen";
type Question = { word: Word; kind: Kind; options: string[]; answer: string };

const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

// Tạo 1 câu hỏi: 3 đáp án nhiễu ưu tiên cùng từ loại để khó đoán mò.
function makeQuestion(word: Word, kind: Kind): Question {
  const field = kind === "ko2vi" ? "vi" : "ko";
  const answerText = word[field];
  const same = ALL_WORDS.filter(w => w.id !== word.id && w.pos === word.pos);
  const pool = shuffle(same.length >= 3 ? same : ALL_WORDS.filter(w => w.id !== word.id));
  const wrong: string[] = [];
  for (const w of pool) {
    if (w[field] !== answerText && !wrong.includes(w[field])) wrong.push(w[field]);
    if (wrong.length === 3) break;
  }
  return { word, kind, options: shuffle([...wrong, answerText]), answer: answerText };
}

export function QuizModal({ wordIds, onClose }: { wordIds: string[]; onClose: () => void }) {
  // Chốt danh sách câu hỏi một lần khi mở (tối đa 10 câu/lượt).
  const questions = useMemo(() => {
    const kinds: Kind[] = ["ko2vi", "listen", "vi2ko"];
    return shuffle(wordIds).slice(0, 10).map((id, i) => makeQuestion(getWord(id), kinds[i % 3]));
  }, [wordIds]);

  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const correctRef = useRef(0);
  const q = questions[i];

  // Câu nghe và câu Hàn→Việt tự đọc từ khi hiện ra.
  useEffect(() => { if (q && q.kind !== "vi2ko") speakKorean(q.word.ko); }, [q]);

  if (!q) {
    const n = correctRef.current;
    return (
      <Modal title="Kết quả ôn tập" onClose={onClose} footer={<button className="btn-primary full" onClick={onClose}>Xong</button>}>
        <div className="harvest">
          <div className="harvest-icon">{n === questions.length ? "🏆" : "🌿"}</div>
          <p className="meaning">Đúng {n}/{questions.length} câu</p>
          <span className="tag yellow">+{n * REVIEW_COINS} 🪙</span>
          <p className="muted center">Từ trả lời đúng lên hộp tiếp theo; từ sai quay về hộp 1 và sẽ hỏi lại sau 10 phút.</p>
        </div>
      </Modal>
    );
  }

  function choose(opt: string) {
    if (picked) return;
    const ok = opt === q.answer;
    setPicked(opt);
    if (ok) correctRef.current++;
    answer(q.word.id, ok);
    if (q.kind === "vi2ko") speakKorean(q.word.ko);
  }

  const prompt =
    q.kind === "ko2vi" ? <><div className="ko big">{q.word.ko} <SpeakButton text={q.word.ko} /></div><p className="muted">Nghĩa của từ này là gì?</p></>
    : q.kind === "listen" ? <><button className="listen-btn" onClick={() => speakKorean(q.word.ko)}>🔊 Nghe lại</button><p className="muted">Bạn nghe thấy từ nào?</p></>
    : <><div className="meaning">{q.word.vi}</div><p className="muted">Chọn từ tiếng Hàn đúng</p></>;

  return (
    <Modal title={`Ôn tập ${i + 1}/${questions.length}`} onClose={onClose}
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
        <div className="example">
          <div><b className="ko">{q.word.ko}</b> [{q.word.rom}] = {q.word.vi}</div>
          <div><span className="ko">{q.word.ex}</span> <SpeakButton text={q.word.ex} small /></div>
          <div className="muted">{q.word.exVi}</div>
        </div>
      )}
    </Modal>
  );
}
