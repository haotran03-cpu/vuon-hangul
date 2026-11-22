import { claimQuest } from "../logic/actions";
import { levelFromXp, XP, xpForLevel } from "../logic/config";
import { questProgress, questsOfDay } from "../logic/quests";
import { play } from "../logic/sfx";
import { useGame } from "../logic/store";
import { Modal } from "./common";

export function QuestsModal({ onClose, toast }: { onClose: () => void; toast: (m: string) => void }) {
  const s = useGame();
  const lv = levelFromXp(s.xp);
  const from = xpForLevel(lv), to = xpForLevel(lv + 1);

  return (
    <Modal title="📜 Nhiệm vụ hôm nay" onClose={onClose}>
      <div className="level-card">
        <b>Cấp {lv}</b>
        <div className="xp-bar big"><span style={{ width: `${((s.xp - from) / (to - from)) * 100}%` }} /></div>
        <small className="muted">{s.xp - from}/{to - from} XP để lên cấp {lv + 1}</small>
      </div>
      <div className="shop-list">
        {questsOfDay().map(q => {
          const { done, claimed, ready } = questProgress(s, q);
          return (
            <div key={q.id} className={`shop-row ${claimed ? "locked" : ""}`}>
              <span className="seed-emoji">{claimed ? "✅" : ready ? "🎁" : "📌"}</span>
              <div className="shop-info">
                <b>{q.label}</b>
                <div className="xp-bar"><span style={{ width: `${(done / q.goal) * 100}%` }} /></div>
                <span className="muted">{done}/{q.goal} · thưởng {q.coins} 🪙 + {XP.quest} XP</span>
              </div>
              <button className="btn-buy" disabled={!ready}
                onClick={() => { const r = claimQuest(q.id); if (r.ok) play("unlock"); toast(r.msg ?? ""); }}>
                {claimed ? "Đã nhận" : "Nhận"}
              </button>
            </div>
          );
        })}
      </div>
      <p className="muted center small">Nhiệm vụ đổi mới lúc 0 giờ mỗi ngày.</p>
    </Modal>
  );
}
