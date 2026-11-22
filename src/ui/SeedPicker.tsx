import { GROW_MS } from "../logic/config";
import { getPack } from "../data/words";
import { learnedCount } from "../logic/plotStage";
import { useGame } from "../logic/store";
import { Modal } from "./common";

export function SeedPicker({ onPick, onClose, onShop }: {
  onPick: (packId: string) => void; onClose: () => void; onShop: () => void;
}) {
  const s = useGame();
  const owned = Object.entries(s.seeds).filter(([id, n]) => n > 0 && getPack(id));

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
                <span className="seed-emoji">{p.crop.emoji}</span>
                <b>{p.crop.name}</b>
                <span className="muted small">{p.topicVi} <span className="stars">{p.stars}</span></span>
                <span className="muted small">⏱ {GROW_MS[p.tier] / 1000}s · đã học {learnedCount(s, p)}/{p.words.length}</span>
                <span className="tag">×{n}</span>
              </button>
            );
          })}
        </div>
      )}
    </Modal>
  );
}
