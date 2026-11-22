import { useEffect, useState } from "react";
import { getPack, type Word } from "../data/words";
import { speakKorean } from "../logic/speak";
import { Modal, WordCard } from "./common";

// Popup thu hoạch: lật lần lượt từng từ mới (tối đa 3), giống mở hộp quà.
export function HarvestModal({ words, coins, xp, packId, onClose, onStorage, onReplant }: {
  words: Word[]; coins: number; xp: number; packId: string;
  onClose: () => void; onStorage: () => void; onReplant: () => void;
}) {
  const pack = getPack(packId);
  const [i, setI] = useState(0);
  const word = words[i];
  useEffect(() => { if (word) speakKorean(word.ko); }, [word]);

  const last = i >= words.length - 1;
  return (
    <Modal title={words.length ? `+${words.length} từ mới` : "Thu hoạch"} onClose={onClose}
      footer={last ? <>
        <button className="btn-secondary" onClick={onStorage}>📚 Kho Từ</button>
        <button className="btn-primary" onClick={onReplant}>Trồng tiếp 🌱</button>
      </> : <button className="btn-primary full" onClick={() => setI(i + 1)}>Từ tiếp theo ({i + 2}/{words.length}) →</button>}>
      <div className="harvest">
        <div className="harvest-icon pop">{pack.crop.emoji}</div>
        <b>{pack.crop.name} · {pack.topicVi} <span className="stars">{pack.stars}</span></b>
        <span className="tag yellow">+{coins} 🪙 · +{xp} XP</span>
        {words.length > 1 && (
          <div className="dots">{words.map((_, k) => <span key={k} className={k === i ? "on" : ""} />)}</div>
        )}
        {word
          ? <WordCard key={word.id} word={word} big />
          : <p>Gói <b>{pack.topicVi}</b> đã thu đủ từ, bạn được nhân đôi coin!</p>}
      </div>
    </Modal>
  );
}
