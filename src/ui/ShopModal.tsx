import { useState } from "react";
import { getPack, PACKS, ZONES } from "../data/words";
import { buySeed, sellProduct } from "../logic/actions";
import { PRODUCTS, SEED_PRICE, ZONE_PRICE, type ProductType } from "../logic/config";
import { isUnlocked, learnedCount, zoneOpen } from "../logic/plotStage";
import { play } from "../logic/sfx";
import { useGame } from "../logic/store";
import { Modal } from "./common";

export function ShopModal({ onClose, toast }: { onClose: () => void; toast: (m: string) => void }) {
  const s = useGame();
  const [tab, setTab] = useState<"seeds" | "sell">("seeds");
  const productCount = Object.values(s.products).reduce((a, b) => a + (b ?? 0), 0);

  return (
    <Modal title="🌱 Shop Hạt" onClose={onClose} wide>
      <div className="filters">
        <button className={`chip ${tab === "seeds" ? "active" : ""}`} onClick={() => setTab("seeds")}>🌰 Mua hạt giống</button>
        <button className={`chip ${tab === "sell" ? "active" : ""}`} onClick={() => setTab("sell")}>
          🧺 Bán nông sản {productCount > 0 && <span className="badge">{productCount}</span>}
        </button>
      </div>

      {tab === "seeds" ? (
        <>
          <p className="muted center small">Mỗi lần thu hoạch mở <b>3 từ mới</b> của gói. Học hết gói để mở gói tiếp theo.</p>
          {ZONES.map(z => {
            const packs = PACKS.filter(p => p.zone === z.id);
            const open = zoneOpen(s, z.id);
            return (
              <div key={z.id} className="shop-zone">
                <h4>Khu {z.id} · {z.name}</h4>
                {!open && <p className="muted small">🔒 Mở cổng Khu {z.id} ở phía nam nông trại ({ZONE_PRICE[z.id]} 🪙).</p>}
                {open && packs.length === 0 && <p className="muted small">📝 Từ vựng khu này đang được soạn, sắp có!</p>}
                <div className="shop-list">
                  {open && packs.map(p => {
                    const unlocked = isUnlocked(s, p);
                    const learned = learnedCount(s, p);
                    const done = learned === p.words.length;
                    const price = SEED_PRICE[p.tier];
                    const req = p.unlock ? getPack(p.unlock) : null;
                    return (
                      <div key={p.id} className={`shop-row ${unlocked ? "" : "locked"}`}>
                        <span className="seed-emoji">{unlocked ? p.crop.emoji : "🔒"}</span>
                        <div className="shop-info">
                          <b>{p.crop.name} · {p.topicVi} <span className="ko">{p.topicKo}</span> <span className="stars">{p.stars}</span></b>
                          <span className="muted">
                            {unlocked
                              ? `Đã học ${learned}/${p.words.length} · đang có ${s.seeds[p.id] ?? 0} túi`
                              : `Mở khi học xong gói ${req?.crop.name} · ${req?.topicVi}`}
                          </span>
                        </div>
                        <button className="btn-buy" disabled={!unlocked || done || s.coins < price}
                          onClick={() => { const r = buySeed(p.id); if (r.ok) play("buy"); toast(r.msg ?? ""); }}>
                          {done ? "Đủ ✓" : `🪙 ${price}`}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </>
      ) : (
        <div className="shop-list">
          {(Object.keys(PRODUCTS) as ProductType[]).map(p => {
            const info = PRODUCTS[p];
            const have = s.products[p] ?? 0;
            const sell = (all: boolean) => { const r = sellProduct(p, all); if (r.ok) play("coin"); toast(r.msg ?? ""); };
            return (
              <div key={p} className="shop-row">
                <span className="seed-emoji">{info.emoji}</span>
                <div className="shop-info">
                  <b>{info.name}</b>
                  <span className="muted">Đang có {have} · giá {info.sell} 🪙/cái</span>
                </div>
                <button className="btn-buy" disabled={!have} onClick={() => sell(false)}>Bán 1</button>
                <button className="btn-buy" disabled={!have} onClick={() => sell(true)}>Bán hết</button>
              </div>
            );
          })}
          <p className="muted center small">Nuôi gà 🐔, cừu 🐑, bò 🐄 ở Chuồng trại để có trứng, len, sữa.</p>
        </div>
      )}
    </Modal>
  );
}
