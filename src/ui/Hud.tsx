import { DAY, levelFromXp, xpForLevel } from "../logic/config";
import { dueWordIds } from "../logic/plotStage";
import { claimableCount } from "../logic/quests";
import { isMuted } from "../logic/sfx";
import { useGame } from "../logic/store";
import { useNow } from "./common";

type Props = {
  account: string;            // "Khách" hoặc email
  onStorage: () => void;
  onShop: () => void;
  onQuests: () => void;
  onAccount: () => void;
  onDev?: () => void;
  onSound: () => void;         // chỉ có khi bật công cụ test
};

export function Hud({ account, onStorage, onShop, onQuests, onAccount, onDev, onSound }: Props) {
  const s = useGame();
  const now = useNow(15_000);
  const muted = isMuted(); // vẽ lại khi state game đổi hoặc đóng bảng âm thanh
  const day = Math.floor((now - s.startedAt) / DAY) + 1;
  const clock = new Date(now).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  const due = dueWordIds(s, now).length;
  const seeds = Object.values(s.seeds).reduce((a, b) => a + b, 0);
  const quests = claimableCount(s);
  const lv = levelFromXp(s.xp);
  const from = xpForLevel(lv), to = xpForLevel(lv + 1);

  return (
    <div className="hud">
      <div className="hud-left">
        <div className="hud-chip level" title={`${s.xp - from}/${to - from} XP`}>
          ⭐ Cấp {lv}
          <span className="xp-bar"><span style={{ width: `${((s.xp - from) / (to - from)) * 100}%` }} /></span>
        </div>
        <div className="hud-chip">☀️ Ngày {day} · {clock}</div>
      </div>
      <div className="hud-right">
        <div className="hud-chip coin" title="Coin">🪙 {s.coins}</div>
        <button className="hud-chip btn" onClick={onShop} title="Túi hạt giống">🌱 {seeds}</button>
        <button className="hud-chip btn" onClick={onStorage}>
          📚 Kho Từ {due > 0 && <span className="badge">{due}</span>}
        </button>
        <button className="hud-chip btn" onClick={onQuests}>
          📜 {quests > 0 && <span className="badge">{quests}</span>}
        </button>
        <button className="hud-chip btn" onClick={onSound} title="Âm thanh & giọng đọc">
          {muted ? "🔇" : "🔊"}
        </button>
        {onDev && <button className="hud-chip btn dev" onClick={onDev} title="Công cụ test">🛠</button>}
        <button className="hud-chip btn account" onClick={onAccount} title={account}>
          👤 {account.length > 12 ? account.slice(0, 10) + "…" : account}
        </button>
      </div>
    </div>
  );
}
