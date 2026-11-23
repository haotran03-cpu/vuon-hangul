import { useState } from "react";
import { ALL_WORDS, PACKS } from "../data/words";
import { LEVELS } from "../game/levels";
import { ALL_LESSONS } from "../data/curriculum";
import { levelFromXp, MAX_ZONE, xpForLevel } from "../logic/config";
import { newGame, type SaveData } from "../logic/gameState";
import { newWordState } from "../logic/srs";
import { getState, setState } from "../logic/store";
import { Modal } from "./common";

// 🛠 Bảng công cụ test (cheat) — CHỈ hiện khi:
//   • chạy `npm run dev` (import.meta.env.DEV = true), hoặc
//   • địa chỉ web có thêm ?cheat (vd https://vuon-hangul.netlify.app/?cheat)
// Người chơi bình thường không thấy nút này. Mọi thay đổi chỉ tác động lên save của chính tài khoản đang chơi.
export const DEV_ENABLED = import.meta.env.DEV || new URLSearchParams(location.search).has("cheat");

// Hàm tiện: lấy state hiện tại → sửa → lưu (tự đồng bộ lên mạng nếu đã đăng nhập).
const edit = (fn: (s: SaveData) => Partial<SaveData>) => {
  const s = getState();
  setState({ ...s, ...fn(s) });
};

export function DevPanel({ onClose, toast }: { onClose: () => void; toast: (m: string) => void }) {
  const [confirmReset, setConfirmReset] = useState(false);
  const run = (label: string, fn: () => void) => () => { fn(); toast(`🛠 ${label}`); };

  const actions: [string, string, () => void][] = [
    ["💰", "+10.000 coin", () => edit(s => ({ coins: s.coins + 10000 }))],
    ["🌱", "+20 túi mỗi loại hạt", () => edit(s => ({
      seeds: Object.fromEntries(PACKS.map(p => [p.id, (s.seeds[p.id] ?? 0) + 20])),
    }))],
    ["📚", "Học sẵn mọi từ (mở hết gói hạt)", () => edit(s => {
      // Mỗi từ được đặt ở hộp 1, tới hạn ôn ngay → Kho Từ có đủ từ để test ôn tập.
      const now = Date.now();
      const words = { ...s.words };
      for (const w of ALL_WORDS) if (!words[w.id]) words[w.id] = newWordState(now);
      return { words };
    })],
    ["🗺️", "Mở mọi khu + mọi ô đất", () => edit(s => ({
      zones: Array.from({ length: MAX_ZONE }, (_, i) => i + 1),
      plots: s.plots.map(p => ({ ...p, owned: true })),
    }))],
    ["⏩", "Cây chín ngay", () => edit(s => ({
      plots: s.plots.map(p => (p.crop ? { ...p, crop: { ...p.crop, plantedAt: 0, readyAt: 0 } } : p)),
    }))],
    ["🐔", "Vật nuôi có sản phẩm ngay", () => edit(s => ({
      animals: s.animals.map(a => ({ ...a, readyAt: 0 })),
    }))],
    ["🥚", "+10 trứng, len, sữa", () => edit(s => ({
      products: { egg: (s.products.egg ?? 0) + 10, wool: (s.products.wool ?? 0) + 10, milk: (s.products.milk ?? 0) + 10 },
    }))],
    ["🏫", "Qua hết bài Trường học (mở 6 lớp)", () => edit(s => ({
      lessons: { ...s.lessons, ...Object.fromEntries(ALL_LESSONS.map(l => [l.id, { best: 1, passed: true }])) },
    }))],
    ["⛰️", "Mở mọi màn Đồi Chữ", () => edit(() => ({ jumpCleared: LEVELS.map(l => l.id) }))],
    ["⭐", "Lên 5 cấp", () => edit(s => ({ xp: xpForLevel(levelFromXp(s.xp) + 5) }))], // đặt XP đúng mốc của cấp hiện tại + 5
    ["📜", "Làm mới nhiệm vụ hôm nay", () => edit(s => ({ daily: { ...s.daily, counts: {}, claimed: [] } }))],
    ["🔁", "Đưa mọi từ về hạn ôn ngay", () => edit(s => ({
      words: Object.fromEntries(Object.entries(s.words).map(([id, w]) => [id, { ...w, due: 0 }])),
    }))],
  ];

  return (
    <Modal title="🛠 Công cụ test" onClose={onClose}>
      <p className="muted small center">Chỉ hiện khi chạy <b>npm run dev</b> hoặc web có <b>?cheat</b>. Dùng để thử nhanh tính năng.</p>
      <div className="dev-grid">
        {actions.map(([icon, label, fn]) => (
          <button key={label} className="dev-btn" onClick={run(label, fn)}><span>{icon}</span>{label}</button>
        ))}
      </div>
      <div className="center" style={{ marginTop: 12 }}>
        {!confirmReset
          ? <button className="btn-secondary" onClick={() => setConfirmReset(true)}>🗑️ Xoá save, chơi lại từ đầu</button>
          : <button className="btn-danger" onClick={() => { setState(newGame()); setConfirmReset(false); toast("🛠 Đã xoá save"); }}>
              Chắc chắn xoá? Bấm lần nữa
            </button>}
      </div>
    </Modal>
  );
}
