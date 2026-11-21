import { useEffect } from "react";
import { getPack, POS_VI, type Word } from "../data/words";
import { speakKorean } from "../logic/speak";
import { CROP_EMOJI, Modal, SpeakButton } from "./common";

export function HarvestModal({ word, coins, packId, onClose, onStorage, onReplant }: {
  word: Word | null; coins: number; packId: string;
  onClose: () => void; onStorage: () => void; onReplant: () => void;
}) {
  const pack = getPack(packId);
  useEffect(() => { if (word) speakKorean(word.ko); }, [word]);

  return (
    <Modal title={word ? "+1 Từ mới" : "Thu hoạch"} onClose={onClose}
      footer={<>
        <button className="btn-secondary" onClick={onStorage}>📚 Kho Từ</button>
        <button className="btn-primary" onClick={onReplant}>Trồng tiếp</button>
      </>}>
      <div className="harvest">
        <div className="harvest-icon">{CROP_EMOJI[pack.tier]}</div>
        <span className="tag yellow">Thu hoạch · +{coins} 🪙</span>
        {word ? (
          <>
            <div className="word-head">
              <span className="ko big">{word.ko}</span>
              <SpeakButton text={word.ko} />
            </div>
            <div className="muted">[{word.rom}]</div>
            <div className="tags">
              <span className="tag green">{pack.tierName}</span>
              <span className="tag">{POS_VI[word.pos] ?? word.pos}</span>
            </div>
            <div className="meaning">{word.vi}</div>
            <div className="example">
              <div><span className="ko">{word.ex}</span> <SpeakButton text={word.ex} small /></div>
              <div className="muted">{word.exVi}</div>
            </div>
          </>
        ) : (
          <p>Gói <b>{pack.topicVi}</b> đã thu đủ từ, bạn được nhân đôi coin!</p>
        )}
      </div>
    </Modal>
  );
}
