import { useEffect, useState, type ReactNode } from "react";
import { speakKorean } from "../logic/speak";
import { DAY } from "../logic/config";

export const CROP_EMOJI: Record<1 | 2 | 3, string> = { 1: "🥕", 2: "🍓", 3: "🌽" };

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

export function Modal({ title, onClose, children, footer, wide }: {
  title: string; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean;
}) {
  useEffect(() => {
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
