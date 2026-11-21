import type { Focus } from "../game/EventBus";
import { plotPrice } from "../logic/config";
import { growStage, timeLeft } from "../logic/plotStage";
import { useGame } from "../logic/store";
import { useNow } from "./common";

// Nút tròn vàng góc phải: đổi chữ theo vật đang đứng cạnh.
export function ActionButton({ focus, onAct }: { focus: Focus; onAct: (f: NonNullable<Focus>) => void }) {
  const s = useGame();
  const now = useNow(1000);
  if (!focus) return null;

  let icon = "✋", label = "", disabled = false;
  if (focus.kind === "shop") { icon = "🌱"; label = "Shop Hạt"; }
  else if (focus.kind === "storage") { icon = "📚"; label = "Kho Từ"; }
  else {
    const plot = s.plots[focus.id];
    if (!plot.owned) { icon = "🪙"; label = `Mua ${plotPrice(s.plots.filter(p => p.owned).length)}`; }
    else if (!plot.crop) { icon = "🌰"; label = "Gieo"; }
    else if (growStage(plot.crop, now) === "ready") { icon = "🧺"; label = "Thu hoạch"; }
    else { icon = "⏳"; label = timeLeft(plot.crop, now); disabled = true; }
  }

  return (
    <button className="action-btn" disabled={disabled} onClick={() => onAct(focus)}>
      <span className="action-icon">{icon}</span>
      <span className="action-label">{label}</span>
    </button>
  );
}
