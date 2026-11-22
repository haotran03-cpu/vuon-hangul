import { useEffect, useState, type ReactNode } from "react";
import { naverUrl, POS_VI, type Word } from "../data/words";
import { DAY } from "../logic/config";
import { play } from "../logic/sfx";
import { speakKorean } from "../logic/speak";

// Đồng hồ cho component cần đếm giờ (vẽ lại mỗi `ms`).
export function useNow(ms = 1000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

export function SpeakButton({ text, small }: { text: string; small?: boolean }) {
  return (
    <button className={`speak ${small ? "small" : ""}`} aria-label="Nghe phát âm"
      onClick={e => { e.stopPropagation(); speakKorean(text); }}>
      🔊
    </button>
  );
}

// Mở từ trên Từ điển Naver Hàn–Việt (nghĩa chuẩn, giọng người Hàn đọc) ở tab mới.
export function NaverLink({ ko }: { ko: string }) {
  return (
    <a className="naver" href={naverUrl(ko)} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}>
      📖 Naver
    </a>
  );
}

// Thẻ từ đầy đủ: chữ Hàn, cách đọc chuẩn [ ], phiên âm, loại từ, nghĩa, câu ví dụ.
export function WordCard({ word, big }: { word: Word; big?: boolean }) {
  return (
    <div className={`word-full ${big ? "big" : ""}`}>
      <div className="word-head">
        <span className={`ko ${big ? "big" : "mid"}`}>{word.ko}</span>
        <SpeakButton text={word.ko} small={!big} />
        <NaverLink ko={word.ko} />
      </div>
      <div className="muted">
        {word.pron && <b className="ko pron">[{word.pron}] </b>}
        <span>{word.rom}</span> · {POS_VI[word.pos] ?? word.pos}
      </div>
      <div className="meaning">{word.vi}</div>
      {word.ex && (
        <div className="example">
          <div><span className="ko">{word.ex}</span> <SpeakButton text={word.ex} small /></div>
          <div className="muted">{word.exVi}</div>
        </div>
      )}
    </div>
  );
}

export function Modal({ title, onClose, children, footer, wide }: {
  title: string; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean;
}) {
  useEffect(() => {
    play("click", 0.05);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="backdrop" onPointerDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`panel ${wide ? "wide" : ""}`} role="dialog" aria-label={title}>
        <div className="panel-title">{title}</div>
        <button className="panel-close" onClick={onClose} aria-label="Đóng">✕</button>
        <div className="panel-body">{children}</div>
        {footer && <div className="panel-footer">{footer}</div>}
      </div>
    </div>
  );
}

export function relativeDue(due: number, now: number) {
  const ms = due - now;
  if (ms <= 0) return "ôn ngay để lên hộp";
  if (ms < 3_600_000) return `ôn lại sau ${Math.ceil(ms / 60_000)} phút`;
  if (ms < DAY) return `ôn lại sau ${Math.ceil(ms / 3_600_000)} giờ`;
  return `ôn lại sau ${Math.round(ms / DAY)} ngày`;
}

export function fmtTime(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
