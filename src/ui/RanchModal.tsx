import { buyAnimal } from "../logic/actions";
import { ANIMALS, FEED_PASS, FEED_QUESTIONS, PEN_CAPACITY, PRODUCTS, type AnimalType } from "../logic/config";
import { play } from "../logic/sfx";
import { useGame } from "../logic/store";
import { fmtTime, Modal, useNow } from "./common";

// Chủ Chuồng Trại: mua vật nuôi + xem tình trạng cả chuồng.
export function RanchModal({ onClose, toast }: { onClose: () => void; toast: (m: string) => void }) {
  const s = useGame();
  const now = useNow(1000);

  return (
    <Modal title="🐔 Chủ Chuồng Trại" onClose={onClose} wide>
      <p className="muted center small">
        Cho vật nuôi ăn bằng cách trả lời {FEED_QUESTIONS} câu ôn từ (đúng từ {FEED_PASS} câu là no).
        Ăn no xong, chờ một lúc rồi nhặt sản phẩm mang ra Shop bán.
      </p>
      <h4>Mua vật nuôi · chuồng {s.animals.length}/{PEN_CAPACITY}</h4>
      <div className="shop-list">
        {(Object.keys(ANIMALS) as AnimalType[]).map(t => {
          const a = ANIMALS[t];
          const p = PRODUCTS[a.product];
          return (
            <div key={t} className="shop-row">
              <span className="seed-emoji">{a.emoji}</span>
              <div className="shop-info">
                <b>{a.name}</b>
                <span className="muted">Cho {p.emoji} {p.name} (bán {p.sell} 🪙) sau mỗi {a.produceMs / 60_000} phút ăn no</span>
              </div>
              <button className="btn-buy" disabled={s.coins < a.price || s.animals.length >= PEN_CAPACITY}
                onClick={() => { const r = buyAnimal(t); if (r.ok) play("buy"); toast(r.msg ?? ""); }}>
                🪙 {a.price}
              </button>
            </div>
          );
        })}
      </div>

      {s.animals.length > 0 && (
        <>
          <h4>Trong chuồng</h4>
          <div className="animal-grid">
            {s.animals.map(an => {
              const a = ANIMALS[an.type];
              const status = an.readyAt === null ? "🌾 Đang đói" : now >= an.readyAt ? `${PRODUCTS[a.product].emoji} Có sản phẩm!` : `💤 ${fmtTime(an.readyAt - now)}`;
              return <div key={an.id} className="animal-chip"><span>{a.emoji}</span><small>{status}</small></div>;
            })}
          </div>
          <p className="muted center small">Đi vào chuồng, đứng cạnh con vật rồi bấm nút vàng để cho ăn hoặc nhặt sản phẩm.</p>
        </>
      )}
    </Modal>
  );
}
