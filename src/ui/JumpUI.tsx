import { useEffect, useRef, useState } from "react";
import { EventBus, jumpPad, type JumpResult } from "../game/EventBus";
import { LEVELS } from "../game/levels";
import { JUMP_HEARTS, JUMP_MAX_REVIVES, REVIVE_SECONDS, ZONE_PRICE } from "../logic/config";
import { makeReviveQuestion, type ReviveQ } from "../logic/reviveQuiz";
import { play } from "../logic/sfx";
import { speakKorean } from "../logic/speak";
import { zoneOpen } from "../logic/plotStage";
import { useGame } from "../logic/store";
import { Modal } from "./common";

// Bảng chọn màn ở Đồi Chữ: mỗi khu mở thêm một màn khó hơn.
export function JumpPicker({ onPlay, onClose }: { onPlay: (levelId: string) => void; onClose: () => void }) {
  const s = useGame();
  return (
    <Modal title="⛰️ Đồi Chữ" onClose={onClose}>
      <p className="muted center small">
        Chạy, nhảy, nhặt coin. <b>Đội khối ?</b> từ bên dưới → hiện nghĩa tiếng Việt → nhặt <b>đúng chữ Hàn</b> để được 10 🪙.
        Nhặt sai hoặc rơi xuống hố mất 1 ❤️. Chơi lại bao nhiêu lần cũng được!
      </p>
      <div className="shop-list">
        {LEVELS.map(l => {
          const open = zoneOpen(s, l.zone);
          return (
            <div key={l.id} className={`shop-row ${open ? "" : "locked"}`}>
              <span className="seed-emoji">{open ? (l.zone === 1 ? "🌄" : "☁️") : "🔒"}</span>
              <div className="shop-info">
                <b>Màn {l.zone} · {l.name}</b>
                <span className="muted">
                  {open
                    ? `${l.blocks.length} câu hỏi · kỷ lục ${s.jumpBest[l.id] ?? 0} 🪙`
                    : `Mở Khu ${l.zone} (${ZONE_PRICE[l.zone]} 🪙 ở cổng phía nam) để chơi`}
                </span>
              </div>
              <button className="btn-buy" disabled={!open} onClick={() => onPlay(l.id)}>▶ Chơi</button>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}

type Hud = { hearts: number; coins: number; correct: number; asked: number; levelName: string };

// Lớp phủ trong lúc chơi: tim, coin, số câu đúng, nút thoát + nút cảm ứng ◀ ▶ ⤒.
export function JumpHud() {
  const [hud, setHud] = useState<Hud>({ hearts: JUMP_HEARTS, coins: 0, correct: 0, asked: 0, levelName: "" });
  useEffect(() => {
    EventBus.on("jump:hud", setHud);
    return () => { EventBus.off("jump:hud", setHud); };
  }, []);

  const hold = (key: "left" | "right" | "jump") => ({
    onPointerDown: (e: React.PointerEvent) => { e.currentTarget.setPointerCapture(e.pointerId); jumpPad[key] = true; },
    onPointerUp: () => { jumpPad[key] = false; },
    onPointerCancel: () => { jumpPad[key] = false; },
    onPointerLeave: () => { if (key !== "jump") jumpPad[key] = false; },
  });

  return (
    <>
      <div className="hud jump-hud">
        <div className="hud-chip">{"❤️".repeat(Math.max(0, hud.hearts))}{"🤍".repeat(Math.max(0, JUMP_HEARTS - hud.hearts))}</div>
        <div className="hud-chip">⛰️ {hud.levelName}</div>
        <div className="hud-right">
          <div className="hud-chip coin">🪙 {hud.coins}</div>
          <div className="hud-chip">✅ {hud.correct}/{hud.asked}</div>
          <button className="hud-chip btn" onClick={() => EventBus.emit("jump:quit")}>✕ Thoát</button>
        </div>
      </div>
      <ReviveQuiz />
      <div className="pad pad-left">
        <button className="pad-btn" {...hold("left")} aria-label="Sang trái">◀</button>
        <button className="pad-btn" {...hold("right")} aria-label="Sang phải">▶</button>
      </div>
      <div className="pad pad-right">
        <button className="pad-btn jump" {...hold("jump")} aria-label="Nhảy">⤒</button>
      </div>
    </>
  );
}

export function JumpResultModal({ result, onClose, onAgain }: { result: JumpResult; onClose: () => void; onAgain: () => void }) {
  const level = LEVELS.find(l => l.id === result.levelId);
  return (
    <Modal title={result.finished ? "🏁 Về đích!" : "Kết thúc màn"} onClose={onClose}
      footer={<>
        <button className="btn-secondary" onClick={onClose}>Về nông trại</button>
        <button className="btn-primary" onClick={onAgain}>Chơi lại ↻</button>
      </>}>
      <div className="harvest">
        <div className="harvest-icon pop">{result.finished ? "🏆" : result.coins > 0 ? "🍊" : "😵"}</div>
        <b>{level?.name}</b>
        <p className="meaning">+{result.coins} 🪙</p>
        <span className="tag yellow">Nhặt đúng {result.correct}/{result.asked} chữ</span>
        {!result.finished && <p className="muted center small">Chưa về đích nhưng coin nhặt được vẫn là của bạn!</p>}
      </div>
    </Modal>
  );
}

export function GateModal({ zone, onClose, onUnlock }: { zone: number; onClose: () => void; onUnlock: () => void }) {
  const s = useGame();
  const price = ZONE_PRICE[zone];
  return (
    <Modal title={`🚪 Cổng Khu ${zone}`} onClose={onClose}
      footer={<button className="btn-primary full" disabled={s.coins < price} onClick={onUnlock}>
        {s.coins < price ? `Cần ${price} 🪙 (bạn có ${s.coins})` : `Mở cổng · ${price} 🪙`}
      </button>}>
      <div className="harvest">
        <div className="harvest-icon">🔒</div>
        <p className="center">Mở <b>Khu {zone}</b> để có thêm <b>ruộng mới</b> (tặng 4 ô đất), gói từ vựng mới và <b>màn nhảy mới</b> ở Đồi Chữ.</p>
        <p className="muted center small">Mẹo kiếm coin: ôn từ ở Kho Từ, bán trứng/sữa, chơi Đồi Chữ, làm nhiệm vụ ngày.</p>
      </div>
    </Modal>
  );
}

// Màn "Trả lời đúng để hồi sinh": hiện khi mất trái tim cuối cùng trong Đồi Chữ.
// Bước 1: nhận sự kiện jump:revive từ Phaser → tạo câu hỏi.
// Bước 2: đếm ngược REVIVE_SECONDS; chọn bằng chuột/chạm hoặc phím 1–4.
// Bước 3: hiện đúng/sai + giải thích ~1.8 giây rồi báo lại cho Phaser qua jump:revived.
function ReviveQuiz() {
  const [state, setState] = useState<{ q: ReviveQ; deathNo: number } | null>(null);
  const [chosen, setChosen] = useState<number | null>(null); // -1 = hết giờ
  const [left, setLeft] = useState(REVIVE_SECONDS);
  const done = useRef(false);

  useEffect(() => {
    const onRevive = ({ deathNo, wordIds }: { deathNo: number; wordIds: string[] }) => {
      done.current = false;
      setChosen(null);
      setLeft(REVIVE_SECONDS);
      const q = makeReviveQuestion(wordIds);
      if ((window as unknown as { __bus?: unknown }).__bus) (window as unknown as { __revive: ReviveQ }).__revive = q; // chỉ khi ?test
      setState({ q, deathNo });
    };
    EventBus.on("jump:revive", onRevive);
    return () => { EventBus.off("jump:revive", onRevive); };
  }, []);

  const answer = (i: number) => {
    if (!state || done.current) return;
    done.current = true;
    setChosen(i);
    const ok = i === state.q.answer;
    play(ok ? "correct" : "wrong");
    if (ok) speakKorean(state.q.speak);
    setTimeout(() => { setState(null); EventBus.emit("jump:revived", ok); }, ok ? 1800 : 2600);
  };

  // Đồng hồ đếm ngược (dừng khi đã chọn).
  useEffect(() => {
    if (!state || chosen !== null) return;
    if (left <= 0) { answer(-1); return; }
    const t = setTimeout(() => setLeft(l => l - 1), 1000);
    return () => clearTimeout(t);
  });

  // Phím 1–4.
  useEffect(() => {
    if (!state) return;
    const onKey = (e: KeyboardEvent) => { const n = Number(e.key); if (n >= 1 && n <= state.q.opts.length) answer(n - 1); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!state) return null;
  const { q, deathNo } = state;
  const blank = chosen === null ? "＿＿＿" : q.opts[q.answer];
  return (
    <div className="revive-backdrop">
      <div className="revive">
        <h2 className="revive-title">Màn chơi gửi lời chào.</h2>
        <div className="revive-sub">Lần chết thứ {deathNo}/{JUMP_MAX_REVIVES} · Trả lời đúng để hồi sinh</div>
        <div className="revive-tags">
          <span className={`tag ${q.kind}`}>{q.kind === "grammar" ? "NGỮ PHÁP" : "TỪ VỰNG"}</span>
          <span className="tag">TOPIK I</span>
        </div>
        <div className="revive-timer"><div style={{ width: `${(left / REVIVE_SECONDS) * 100}%` }} /><span>{left} giây</span></div>
        <div className="revive-q">{q.parts[0]}<span className={`blank ${chosen !== null ? "filled" : ""}`}>{blank}</span>{q.parts[1]}</div>
        {q.vi && <div className="revive-vi">🇻🇳 {q.vi}</div>}
        <div className="revive-opts">
          {q.opts.map((o, i) => {
            const cls = chosen === null ? "" : i === q.answer ? "right" : i === chosen ? "wrong" : "dim";
            return (
              <button key={i} className={`revive-opt ${cls}`} onClick={() => answer(i)} disabled={chosen !== null}>
                <span className="num">{i + 1}</span>{o}
              </button>
            );
          })}
        </div>
        {chosen !== null && (
          <div className={`revive-note ${chosen === q.answer ? "ok" : "bad"}`}>
            {chosen === q.answer ? "💖 Chính xác! Hồi sinh…" : chosen === -1 ? "⏰ Hết giờ!" : "💔 Chưa đúng!"} {q.note}
          </div>
        )}
      </div>
    </div>
  );
}
