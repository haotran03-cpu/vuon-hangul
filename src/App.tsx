import { useEffect, useRef, useState } from "react";
import { PhaserGame } from "./game/PhaserGame";
import { EventBus, type Focus } from "./game/EventBus";
import { buyPlot, harvest, plant } from "./logic/actions";
import { dueWordIds, timeLeft } from "./logic/plotStage";
import { getState, useGame } from "./logic/store";
import type { Word } from "./data/words";
import { Hud } from "./ui/Hud";
import { Joystick } from "./ui/Joystick";
import { ActionButton } from "./ui/ActionButton";
import { SeedPicker } from "./ui/SeedPicker";
import { ShopModal } from "./ui/ShopModal";
import { HarvestModal } from "./ui/HarvestModal";
import { StorageModal } from "./ui/StorageModal";
import { QuizModal } from "./ui/QuizModal";
import { Modal } from "./ui/common";

type ModalState =
  | { type: "none" }
  | { type: "seeds"; plotId: number }
  | { type: "shop" }
  | { type: "storage" }
  | { type: "review"; ids: string[] }
  | { type: "harvest"; plotId: number; packId: string; word: Word | null; coins: number }
  | { type: "account" };

type Props = {
  account: string;
  guest: boolean;
  canLogin: boolean;
  warning?: string;
  onLogin: () => void;
  onLogout: () => void;
};

export default function App({ account, guest, canLogin, warning, onLogin, onLogout }: Props) {
  const s = useGame();
  const [focus, setFocus] = useState<Focus>(null);
  const [modal, setModal] = useState<ModalState>({ type: "none" });
  const [toastMsg, setToastMsg] = useState(warning ?? "");
  const modalRef = useRef(modal);
  modalRef.current = modal;

  const toast = (m: string) => setToastMsg(m);
  const close = () => setModal({ type: "none" });

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(""), 2600);
    return () => clearTimeout(t);
  }, [toastMsg]);

  // Phaser báo "đang đứng cạnh gì" và "người chơi bấm hành động".
  useEffect(() => {
    const onAction = (f: NonNullable<Focus>) => { if (modalRef.current.type === "none") act(f); };
    EventBus.on("focus", setFocus);
    EventBus.on("action", onAction);
    return () => { EventBus.off("focus", setFocus); EventBus.off("action", onAction); };
  }, []);

  function act(f: NonNullable<Focus>) {
    if (f.kind === "shop") return setModal({ type: "shop" });
    if (f.kind === "storage") return setModal({ type: "storage" });
    const plot = getState().plots[f.id];
    if (!plot.owned) return toast(buyPlot(f.id).msg ?? "");
    if (!plot.crop) return setModal({ type: "seeds", plotId: f.id });
    const r = harvest(f.id);
    if (r.ok) setModal({ type: "harvest", plotId: f.id, packId: plot.crop.packId, word: r.word, coins: r.coins });
    else toast(`Cây còn ${timeLeft(plot.crop)} nữa mới chín 🌱`);
  }

  function pickSeed(plotId: number, packId: string) {
    const r = plant(plotId, packId);
    close();
    if (!r.ok) toast(r.msg);
  }

  const openReview = () => {
    const ids = dueWordIds(getState());
    if (ids.length) setModal({ type: "review", ids });
  };

  const isNew = s.harvests === 0 && Object.keys(s.words).length === 0;

  return (
    <div className="app">
      <PhaserGame />
      <Hud account={account} onStorage={() => setModal({ type: "storage" })}
        onShop={() => setModal({ type: "shop" })} onAccount={() => setModal({ type: "account" })} />

      {isNew && modal.type === "none" && (
        <div className="tip">👋 Đi bằng <b>phím mũi tên / WASD</b> hoặc joystick, hay chạm vào ô đất. Đến cạnh ô đất rồi bấm <b>nút vàng</b> (hoặc Space) để gieo hạt.</div>
      )}

      <Joystick />
      {modal.type === "none" && <ActionButton focus={focus} onAct={act} />}

      {modal.type === "seeds" && (
        <SeedPicker onClose={close} onPick={id => pickSeed(modal.plotId, id)} onShop={() => setModal({ type: "shop" })} />
      )}
      {modal.type === "shop" && <ShopModal onClose={close} toast={toast} />}
      {modal.type === "storage" && <StorageModal onClose={close} onReview={openReview} />}
      {modal.type === "review" && <QuizModal wordIds={modal.ids} onClose={close} />}
      {modal.type === "harvest" && (
        <HarvestModal word={modal.word} coins={modal.coins} packId={modal.packId} onClose={close}
          onStorage={() => setModal({ type: "storage" })}
          onReplant={() => setModal({ type: "seeds", plotId: modal.plotId })} />
      )}
      {modal.type === "account" && (
        <Modal title="Tài khoản" onClose={close}>
          <div className="harvest">
            <div className="harvest-icon">👤</div>
            <b>{account}</b>
            {guest ? (
              <>
                <p className="muted center">Bạn đang chơi chế độ <b>khách</b>: tiến độ chỉ lưu trên trình duyệt này.</p>
                {canLogin
                  ? <button className="btn-primary" onClick={onLogin}>Đăng nhập để lưu lên mạng</button>
                  : <p className="muted center small">Chưa cấu hình Supabase (file <code>.env.local</code>), xem README.md để bật đăng nhập.</p>}
              </>
            ) : (
              <>
                <p className="muted center">Tiến độ được lưu tự động lên máy chủ, đăng nhập máy khác vẫn còn nguyên.</p>
                <button className="btn-secondary" onClick={onLogout}>Đăng xuất</button>
              </>
            )}
          </div>
        </Modal>
      )}

      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );
}
