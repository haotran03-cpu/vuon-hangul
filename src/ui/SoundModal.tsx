import { useEffect, useState } from "react";
import { isMuted, play, setMuted, setSfxLevel, sfxLevel } from "../logic/sfx";
import { hasNaturalVoice, koreanVoices, setSpeechRate, setVoice, speakKorean, speechRate, voiceName } from "../logic/speak";
import { Modal } from "./common";

const RATES: [number, string][] = [[0.7, "🐢 Chậm"], [0.85, "🙂 Vừa"], [1, "🐇 Thường"]];
const SAMPLE = "안녕하세요. 만나서 반갑습니다.";

// Bảng âm thanh:
// Bước 1: chỉnh độ to HIỆU ỨNG (giọng đọc đã ở mức to nhất trình duyệt cho phép, nên hạ hiệu ứng để giọng nổi bật).
// Bước 2: chọn tốc độ đọc và giọng đọc tiếng Hàn (máy có giọng nào hiện giọng đó).
// Bước 3: bấm "Thử giọng" để nghe; nếu máy chỉ có giọng kém → hiện mẹo cài giọng tốt hơn.
export function SoundModal({ onClose }: { onClose: () => void }) {
  const [muted, setM] = useState(isMuted());
  const [level, setL] = useState(sfxLevel());
  const [rate, setR] = useState(speechRate());
  const [voices, setVoices] = useState(koreanVoices());
  const [voice, setV] = useState(voiceName());

  // Danh sách giọng có thể tải chậm (Chrome) → nghe sự kiện voiceschanged.
  useEffect(() => {
    const upd = () => { setVoices(koreanVoices()); setV(voiceName()); };
    speechSynthesis.addEventListener("voiceschanged", upd);
    return () => speechSynthesis.removeEventListener("voiceschanged", upd);
  }, []);

  return (
    <Modal title="🔊 Âm thanh" onClose={onClose}>
      <div className="sound-row">
        <b>Hiệu ứng (ting, bụp…)</b>
        <div className="sound-ctl">
          <button className="hud-chip btn" onClick={() => { setMuted(!muted); setM(!muted); }}>{muted ? "🔇 Đang tắt" : "🔊 Đang bật"}</button>
          <input type="range" min={0} max={100} value={Math.round(level * 100)} disabled={muted}
            onChange={e => { const v = Number(e.target.value) / 100; setSfxLevel(v); setL(v); }}
            onPointerUp={() => play("coin")} />
          <span className="small">{Math.round(level * 100)}%</span>
        </div>
        <p className="muted small">Mẹo: để hiệu ứng nhỏ (20–40%) thì giọng đọc nghe rõ hơn. Khi máy đang đọc, hiệu ứng tự nhỏ lại.</p>
      </div>

      <div className="sound-row">
        <b>Tốc độ đọc tiếng Hàn</b>
        <div className="sound-ctl">
          {RATES.map(([r, label]) => (
            <button key={r} className={`hud-chip btn ${rate === r ? "on" : ""}`} onClick={() => { setSpeechRate(r); setR(r); speakKorean(SAMPLE, r); }}>{label}</button>
          ))}
        </div>
      </div>

      <div className="sound-row">
        <b>Giọng đọc</b>
        {voices.length ? (
          <select value={voice} onChange={e => { setVoice(e.target.value); setV(e.target.value); speakKorean(SAMPLE); }}>
            {voices.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
          </select>
        ) : <p className="muted small">Máy chưa có giọng tiếng Hàn — xem mẹo bên dưới.</p>}
        <button className="btn-primary full" style={{ marginTop: 8 }} onClick={() => speakKorean(SAMPLE)}>▶ Thử giọng: 안녕하세요</button>
      </div>

      {!hasNaturalVoice() && (
        <div className="feedback bad">
          Giọng hiện tại hơi nhỏ/rè? Thử một trong các cách:
          <span className="note">
            • Mở game bằng <b>Microsoft Edge</b>: có giọng <b>SunHi / InJoon (Natural)</b> rõ và to hơn hẳn.<br />
            • Windows: Settings → Time &amp; language → Speech → <b>Add voices</b> → chọn <b>Korean</b>, rồi tải lại trang.<br />
            • Tăng âm lượng Windows/điện thoại — giọng đọc đã ở mức to nhất trình duyệt cho phép.
          </span>
        </div>
      )}
    </Modal>
  );
}
