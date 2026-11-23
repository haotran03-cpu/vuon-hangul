import type { Focus } from "../game/EventBus";
import { ANIMALS, PRODUCTS, ZONE_PRICE } from "../logic/config";
import { growStage, plotPriceFor, timeLeft } from "../logic/plotStage";
import { useGame } from "../logic/store";
import { fmtTime, useNow } from "./common";

// Nút tròn vàng góc phải: đổi chữ theo vật đang đứng cạnh.
export function ActionButton({ focus, onAct }: { focus: Focus; onAct: (f: NonNullable<Focus>) => void }) {
  const s = useGame();
  const now = useNow(1000);
  if (!focus) return null;

  let icon = "✋", label = "", disabled = false;
  switch (focus.kind) {
    case "shop": icon = "🌱"; label = "Shop Hạt"; break;
    case "storage": icon = "📚"; label = "Kho Từ"; break;
    case "jump": icon = "⛰️"; label = "Đồi Chữ"; break;
    case "ranch": icon = "🐔"; label = "Mua vật nuôi"; break;
    case "school": icon = "🏫"; label = "Vào học"; break;
    case "gate": icon = "🔓"; label = `Mở ${ZONE_PRICE[focus.zone]}`; break;
    case "animal": {
      const a = s.animals.find(x => x.id === focus.id);
      if (!a) return null;
      if (a.readyAt === null) { icon = "🌾"; label = "Cho ăn"; }
      else if (now >= a.readyAt) { icon = PRODUCTS[ANIMALS[a.type].product].emoji; label = "Nhặt"; }
      else { icon = "💤"; label = fmtTime(a.readyAt - now); disabled = true; }
      break;
    }
    case "plot": {
      const plot = s.plots[focus.id];
      if (!plot.owned) { icon = "🪙"; label = `Mua ${plotPriceFor(s, focus.id)}`; }
      else if (!plot.crop) { icon = "🌰"; label = "Gieo"; }
      else if (growStage(plot.crop, now) === "ready") { icon = "🧺"; label = "Thu hoạch"; }
      else { icon = "⏳"; label = timeLeft(plot.crop, now); disabled = true; }
    }
  }

  return (
    <button className="action-btn" disabled={disabled} onClick={() => onAct(focus)}>
      <span className="action-icon">{icon}</span>
      <span className="action-label">{label}</span>
    </button>
  );
}
