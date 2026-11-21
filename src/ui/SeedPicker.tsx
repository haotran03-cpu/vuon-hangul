import { GROW_MS } from "../logic/config";
import { getPack } from "../data/words";
import { useGame } from "../logic/store";
import { CROP_EMOJI, Modal } from "./common";

export function SeedPicker({ onPick, onClose, onShop }: {
  onPick: (packId: string) => void; onClose: () => void; onShop: () => void;
}) {
  const s = useGame();
  const owned = Object.entries(s.seeds).filter(([, n]) => n > 0);

  return (
    <Modal title="Chọn hạt để gieo" onClose={onClose}>
      {owned.length === 0 ? (
        <div className="empty">
          <p>Túi hạt trống rồi.</p>
          <button className="btn-primary" onClick={onShop}>🌱 Mở Shop Hạt</button>
        </div>
      ) : (
        <div className="seed-grid">
          {owned.map(([packId, n]) => {
            const p = getPack(packId);
            return (
              <button key={packId} className="seed-card" onClick={() => onPick(packId)}>
                <span className="seed-emoji">{CROP_EMOJI[p.tier]}</span>
                <b>{p.topicVi}</b>
                <span className="muted">{p.tierName} · {GROW_MS[p.tier] / 60_000} phút</span>
                <span className="tag">×{n}</span>
              </button>
            );
          })}
        </div>
      )}
    </Modal>
  );
}
