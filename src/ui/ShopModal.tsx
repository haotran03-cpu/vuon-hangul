import { getPack, PACKS } from "../data/words";
import { buySeed } from "../logic/actions";
import { SEED_PRICE } from "../logic/config";
import { isUnlocked, learnedCount } from "../logic/plotStage";
import { useGame } from "../logic/store";
import { CROP_EMOJI, Modal } from "./common";

export function ShopModal({ onClose, toast }: { onClose: () => void; toast: (m: string) => void }) {
  const s = useGame();

  return (
    <Modal title="🌱 Shop Hạt" onClose={onClose} wide>
      <p className="muted center">Mỗi túi hạt khi thu hoạch sẽ mở <b>1 từ mới</b> trong gói. Học hết gói để mở gói tiếp theo.</p>
      <div className="shop-list">
        {PACKS.map(p => {
          const unlocked = isUnlocked(s, p);
          const learned = learnedCount(s, p);
          const done = learned === p.words.length;
          const price = SEED_PRICE[p.tier];
          return (
            <div key={p.id} className={`shop-row ${unlocked ? "" : "locked"}`}>
              <span className="seed-emoji">{unlocked ? CROP_EMOJI[p.tier] : "🔒"}</span>
              <div className="shop-info">
                <b>{p.topicVi} <span className="ko">{p.topicKo}</span> · {p.tierName}</b>
                <span className="muted">
                  {unlocked
                    ? `Đã học ${learned}/${p.words.length} · đang có ${s.seeds[p.id] ?? 0} túi`
                    : `Mở khi học xong: ${getPack(p.unlock!).topicVi} – ${getPack(p.unlock!).tierName}`}
                </span>
              </div>
              <button className="btn-buy" disabled={!unlocked || done || s.coins < price}
                onClick={() => { const r = buySeed(p.id); toast(r.msg ?? ""); }}>
                {done ? "Đủ ✓" : `🪙 ${price}`}
              </button>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
