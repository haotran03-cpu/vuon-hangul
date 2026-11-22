import { useMemo, useState } from "react";
import { getPack, getWord } from "../data/words";
import { MAX_BOX } from "../logic/config";
import { STATUS_VI, statusOf, type WordStatus } from "../logic/srs";
import { useGame } from "../logic/store";
import { Modal, NaverLink, relativeDue, SpeakButton, useNow } from "./common";

type Filter = "all" | WordStatus;
const FILTERS: [Filter, string][] = [["all", "Tất cả"], ["due", "Tới hạn"], ["learning", "Đang nhớ"], ["mastered", "Thành thạo"]];

export function StorageModal({ onClose, onReview }: { onClose: () => void; onReview: () => void }) {
  const s = useGame();
  const now = useNow(30_000);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  // Danh sách từ đã học, mới học xếp trên cùng.
  const items = useMemo(() =>
    Object.entries(s.words)
      .filter(([id]) => getWord(id))           // bỏ qua từ đã bị xóa khỏi file từ vựng
      .map(([id, st]) => ({ word: getWord(id), st, status: statusOf(st, now) }))
      .sort((a, b) => b.st.learnedAt - a.st.learnedAt),
  [s.words, now]);

  const counts = { all: items.length, due: 0, learning: 0, mastered: 0 } as Record<Filter, number>;
  items.forEach(i => counts[i.status]++);

  const query = q.trim().toLowerCase();
  const shown = items.filter(i =>
    (filter === "all" || i.status === filter) &&
    (!query || i.word.ko.includes(query) || i.word.rom.includes(query) || i.word.vi.toLowerCase().includes(query)));

  return (
    <Modal title={`📚 Kho Từ · ${items.length} từ`} onClose={onClose} wide
      footer={<button className="btn-primary full" disabled={counts.due === 0} onClick={onReview}>
        {counts.due ? `Ôn ${counts.due} từ tới hạn` : "Chưa có từ tới hạn 🎉"}
      </button>}>
      <input className="search" placeholder="Tìm từ (vd: 학교, hakgyo, trường)" value={q} onChange={e => setQ(e.target.value)} />
      <div className="filters">
        {FILTERS.map(([f, label]) => (
          <button key={f} className={`chip ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
            {label} {counts[f]}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="empty"><b>Kho còn trống</b><p className="muted">Gieo hạt và thu hoạch để mở từ mới.</p></div>
      ) : (
        <div className="word-list">
          {shown.map(({ word, st, status }) => (
            <div key={word.id} className="word-card">
              <div className="word-row">
                <span className="ko mid">{word.ko}</span>
                {word.pron && <span className="ko pron">[{word.pron}]</span>}
                <span className="muted">{word.rom}</span>
                <span className="tag green">{getPack(word.packId).crop.emoji} {getPack(word.packId).stars}</span>
                <span className={`tag status-${status}`}>{STATUS_VI[status]}</span>
                <SpeakButton text={word.ko} small />
                <NaverLink ko={word.ko} />
              </div>
              <div className="box-bar" title={`Hộp ${st.box}/${MAX_BOX}`}>
                {Array.from({ length: MAX_BOX }, (_, i) => <span key={i} className={i < st.box ? "on" : ""} />)}
                <small>Hộp {st.box}/{MAX_BOX}</small>
              </div>
              <div><b>{word.vi}</b> <span className="muted">· {relativeDue(st.due, now)}</span></div>
              <div className="muted small"><span className="ko">{word.ex}</span> — {word.exVi}</div>
            </div>
          ))}
          {shown.length === 0 && <p className="muted center">Không có từ nào khớp.</p>}
        </div>
      )}
    </Modal>
  );
}
