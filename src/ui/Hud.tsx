import { DAY } from "../logic/config";
import { dueWordIds } from "../logic/plotStage";
import { useGame } from "../logic/store";
import { useNow } from "./common";

type Props = {
  account: string;            // "Khách" hoặc email
  onStorage: () => void;
  onShop: () => void;
  onAccount: () => void;
};

export function Hud({ account, onStorage, onShop, onAccount }: Props) {
  const s = useGame();
  const now = useNow(15_000);
  const day = Math.floor((now - s.startedAt) / DAY) + 1;
  const clock = new Date(now).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  const due = dueWordIds(s, now).length;
  const seeds = Object.values(s.seeds).reduce((a, b) => a + b, 0);

  return (
    <div className="hud">
      <div className="hud-chip">☀️ Ngày {day} · {clock}</div>
      <div className="hud-right">
        <div className="hud-chip coin" title="Coin">🪙 {s.coins}</div>
        <button className="hud-chip btn" onClick={onShop} title="Túi hạt giống">🌱 {seeds}</button>
        <button className="hud-chip btn" onClick={onStorage}>
          📚 Kho Từ {due > 0 && <span className="badge">{due}</span>}
        </button>
        <button className="hud-chip btn account" onClick={onAccount} title={account}>
          👤 {account.length > 12 ? account.slice(0, 10) + "…" : account}
        </button>
      </div>
    </div>
  );
}
