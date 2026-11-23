import { useEffect, useRef, useState } from "react";
import { PhaserGame } from "./game/PhaserGame";
import { EventBus, jumpState, type Focus, type JumpResult } from "./game/EventBus";
import { getPack, PACKS, type Word } from "./data/words";
import { buyPlot, collectProduct, feedAnimal, harvest, plant, rewardJump, unlockZone } from "./logic/actions";
import { ANIMALS, FEED_PASS, FEED_QUESTIONS, levelFromXp } from "./logic/config";
import { dueWordIds, isUnlocked, timeLeft } from "./logic/plotStage";
import { play } from "./logic/sfx";
import { getState, useGame } from "./logic/store";
import { Hud } from "./ui/Hud";
import { Joystick } from "./ui/Joystick";
import { ActionButton } from "./ui/ActionButton";
import { SeedPicker } from "./ui/SeedPicker";
import { ShopModal } from "./ui/ShopModal";
import { HarvestModal } from "./ui/HarvestModal";
import { StorageModal } from "./ui/StorageModal";
import { QuizModal } from "./ui/QuizModal";
import { RanchModal } from "./ui/RanchModal";
import { QuestsModal } from "./ui/QuestsModal";
import { SchoolModal } from "./ui/SchoolModal";
import { DEV_ENABLED, DevPanel } from "./ui/DevPanel";
import { SoundModal } from "./ui/SoundModal";
import { GateModal, JumpHud, JumpPicker, JumpResultModal } from "./ui/JumpUI";
import { fmtTime, Modal } from "./ui/common";

type ModalState =
  | { type: "none" }
  | { type: "seeds"; plotId: number }
  | { type: "shop" }
  | { type: "storage" }
  | { type: "review"; ids: string[] }
  | { type: "feed"; animalId: string; ids: string[] }
  | { type: "harvest"; plotId: number; packId: string; words: Word[]; coins: number; xp: number }
  | { type: "ranch" }
  | { type: "school" }
  | { type: "dev" }
  | { type: "sound" }
  | { type: "quests" }
  | { type: "gate"; zone: number }
  | { type: "jumpPick" }
  | { type: "jumpResult"; result: JumpResult }
  | { type: "levelUp"; level: number }
  | { type: "account" };

type Props = {
  account: string;
  guest: boolean;
  canLogin: boolean;
  warning?: string;
  onLogin: () => void;
  onLogout: () => void;
};

// Chọn từ để hỏi khi cho vật nuôi ăn: ưu tiên từ tới hạn → từ đã học → từ của gói đang mở.
function feedWords(): string[] {
  const s = getState();
  const due = dueWordIds(s);
  const learned = Object.keys(s.words).filter(id => !due.includes(id)).sort(() => Math.random() - 0.5);
  const extra = PACKS.filter(p => isUnlocked(s, p)).flatMap(p => p.words.map(w => w.id)).filter(id => !s.words[id]);
  return [...due, ...learned, ...extra].slice(0, FEED_QUESTIONS);
}

export default function App({ account, guest, canLogin, warning, onLogin, onLogout }: Props) {
  const s = useGame();
  const [focus, setFocus] = useState<Focus>(null);
  const [modal, setModal] = useState<ModalState>({ type: "none" });
  const [mode, setMode] = useState<"farm" | "jump">("farm");
  const [toastMsg, setToastMsg] = useState(warning ?? "");
  const modalRef = useRef(modal);
  modalRef.current = modal;

  const toast = (m: string) => setToastMsg(m);
  const close = () => setModal({ type: "none" });

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(""), 2800);
    return () => clearTimeout(t);
  }, [toastMsg]);

  // Lên cấp → bảng chúc mừng.
  const level = levelFromXp(s.xp);
  const prevLevel = useRef(level);
  useEffect(() => {
    if (level > prevLevel.current && modalRef.current.type === "none") {
      play("unlock");
      setModal({ type: "levelUp", level });
    }
    prevLevel.current = level;
  }, [level]);

  // Phaser báo "đang đứng cạnh gì", "người chơi bấm hành động", "màn nhảy kết thúc".
  useEffect(() => {
    const onAction = (f: NonNullable<Focus>) => { if (modalRef.current.type === "none") act(f); };
    const onJumpEnd = (r: JumpResult) => {
      rewardJump(r.levelId, r.coins, r.correct, r.finished);
      setMode("farm");
      setModal({ type: "jumpResult", result: r });
    };
    EventBus.on("focus", setFocus);
    EventBus.on("action", onAction);
    EventBus.on("jump:end", onJumpEnd);
    return () => {
      EventBus.off("focus", setFocus);
      EventBus.off("action", onAction);
      EventBus.off("jump:end", onJumpEnd);
    };
  }, []);

  function act(f: NonNullable<Focus>) {
    const st = getState();
    switch (f.kind) {
      case "shop": return setModal({ type: "shop" });
      case "storage": return setModal({ type: "storage" });
      case "ranch": return setModal({ type: "ranch" });
      case "school": return setModal({ type: "school" });
      case "jump": return setModal({ type: "jumpPick" });
      case "gate": return setModal({ type: "gate", zone: f.zone });
      case "animal": {
        const a = st.animals.find(x => x.id === f.id);
        if (!a) return;
        if (a.readyAt === null) return setModal({ type: "feed", animalId: a.id, ids: feedWords() });
        if (Date.now() < a.readyAt) return toast(`${ANIMALS[a.type].emoji} đang tiêu hóa, ${fmtTime(a.readyAt - Date.now())} nữa nhé 💤`);
        const r = collectProduct(a.id);
        if (r.ok) { play("coin"); EventBus.emit("fx:float", f, r.msg); }
        return toast(r.msg ?? "");
      }
      case "plot": {
        const plot = st.plots[f.id];
        if (!plot.owned) {
          const r = buyPlot(f.id);
          if (r.ok) play("buy");
          return toast(r.msg ?? "");
        }
        if (!plot.crop) return setModal({ type: "seeds", plotId: f.id });
        const r = harvest(f.id);
        if (r.ok) {
          play("harvest");
          EventBus.emit("fx:harvest", f.id, r.coins);
          setModal({ type: "harvest", plotId: f.id, packId: plot.crop.packId, words: r.words, coins: r.coins, xp: r.xp });
        } else toast(`Cây còn ${timeLeft(plot.crop)} nữa mới chín 🌱`);
      }
    }
  }

  function pickSeed(plotId: number, packId: string) {
    const r = plant(plotId, packId);
    close();
    if (r.ok) { play("plant"); EventBus.emit("fx:float", { kind: "plot", id: plotId }, `🌱 ${getPack(packId).crop.name}`); }
    else toast(r.msg);
  }

  function startJump(levelId: string) {
    close();
    setMode("jump");
    jumpState.started = false;
    try { EventBus.emit("jump:start", levelId); } catch (e) { console.error(e); }
    // Lưới an toàn: sau 1,5 giây mà màn nhảy chưa chạy → quay về nông trại thay vì kẹt.
    setTimeout(() => {
      if (jumpState.started) return;
      setMode("farm");
      toast("Không mở được Đồi Chữ 😥 Bấm Ctrl + Shift + R để tải lại trang rồi thử lại nhé.");
    }, 1500);
  }

  const openReview = () => {
    const ids = dueWordIds(getState());
    if (ids.length) setModal({ type: "review", ids });
  };

  const isNew = s.harvests === 0 && Object.keys(s.words).length === 0;

  return (
    <div className="app">
      <PhaserGame />

      {mode === "jump" ? <JumpHud /> : <>
        <Hud account={account} onStorage={() => setModal({ type: "storage" })} onShop={() => setModal({ type: "shop" })}
          onQuests={() => setModal({ type: "quests" })} onAccount={() => setModal({ type: "account" })}
          onDev={DEV_ENABLED ? () => setModal({ type: "dev" }) : undefined} onSound={() => setModal({ type: "sound" })} />
        {isNew && modal.type === "none" && (
          <div className="tip">👋 Đi bằng <b>phím mũi tên / WASD</b>, joystick, hoặc chạm vào ô đất. Đến cạnh ô đất rồi bấm <b>nút vàng</b> (hoặc Space) để gieo hạt. Mỗi lần thu hoạch mở <b>3 từ mới</b>!</div>
        )}
        <Joystick />
        {modal.type === "none" && <ActionButton focus={focus} onAct={act} />}
      </>}

      {modal.type === "seeds" && (
        <SeedPicker onClose={close} onPick={id => pickSeed(modal.plotId, id)} onShop={() => setModal({ type: "shop" })} />
      )}
      {modal.type === "shop" && <ShopModal onClose={close} toast={toast} />}
      {modal.type === "ranch" && <RanchModal onClose={close} toast={toast} />}
      {modal.type === "school" && <SchoolModal onClose={close} />}
      {modal.type === "dev" && <DevPanel onClose={close} toast={toast} />}
      {modal.type === "sound" && <SoundModal onClose={close} />}
      {modal.type === "quests" && <QuestsModal onClose={close} toast={toast} />}
      {modal.type === "storage" && <StorageModal onClose={close} onReview={openReview} />}
      {modal.type === "review" && <QuizModal wordIds={modal.ids} onClose={close} />}
      {modal.type === "feed" && (() => {
        const a = s.animals.find(x => x.id === modal.animalId);
        const info = a ? ANIMALS[a.type] : null;
        return (
          <QuizModal wordIds={modal.ids} feed passMark={FEED_PASS} limit={FEED_QUESTIONS}
            title={`Cho ${info?.emoji ?? ""} ${info?.name ?? ""} ăn`}
            onClose={correct => {
              close();
              const r = feedAnimal(modal.animalId, correct);
              if (r.ok) { play("harvest"); EventBus.emit("fx:float", { kind: "animal", id: modal.animalId }, "😋 No rồi!"); }
              toast(r.msg ?? "");
            }} />
        );
      })()}
      {modal.type === "harvest" && (
        <HarvestModal words={modal.words} coins={modal.coins} xp={modal.xp} packId={modal.packId} onClose={close}
          onStorage={() => setModal({ type: "storage" })}
          onReplant={() => setModal({ type: "seeds", plotId: modal.plotId })} />
      )}
      {modal.type === "gate" && (
        <GateModal zone={modal.zone} onClose={close} onUnlock={() => {
          const r = unlockZone(modal.zone);
          close();
          if (r.ok) play("unlock");
          toast(r.msg ?? "");
        }} />
      )}
      {modal.type === "jumpPick" && <JumpPicker onClose={close} onPlay={startJump} />}
      {modal.type === "jumpResult" && (
        <JumpResultModal result={modal.result} onClose={close} onAgain={() => startJump(modal.result.levelId)} onPlay={startJump} />
      )}
      {modal.type === "levelUp" && (
        <Modal title="🎉 Lên cấp!" onClose={close} footer={<button className="btn-primary full" onClick={close}>Tuyệt!</button>}>
          <div className="harvest">
            <div className="harvest-icon pop">⭐</div>
            <p className="meaning">Bạn đã lên Cấp {modal.level}!</p>
            <p className="muted center">Tiếp tục thu hoạch, ôn từ và chăm vật nuôi để lên cấp nhanh hơn.</p>
          </div>
        </Modal>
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
