// Hiệu ứng âm thanh tự tổng hợp bằng Web Audio API: không cần file mp3, không lo bản quyền.
// Mỗi âm là vài nốt nhạc ngắn (tần số Hz, độ dài giây, dạng sóng).

type Note = [freq: number, dur: number, type?: OscillatorType];

const SOUNDS: Record<string, Note[]> = {
  click:   [[660, 0.05, "square"]],
  plant:   [[392, 0.07, "triangle"], [523, 0.09, "triangle"]],
  harvest: [[523, 0.08, "triangle"], [659, 0.08, "triangle"], [784, 0.08, "triangle"], [1047, 0.16, "triangle"]],
  coin:    [[988, 0.05, "square"], [1319, 0.12, "square"]],
  correct: [[659, 0.08, "sine"], [880, 0.14, "sine"]],
  wrong:   [[220, 0.12, "sawtooth"], [165, 0.18, "sawtooth"]],
  jump:    [[330, 0.04, "square"], [494, 0.06, "square"]],
  bump:    [[196, 0.06, "square"], [262, 0.06, "square"]],
  buy:     [[784, 0.06, "triangle"], [988, 0.1, "triangle"]],
  unlock:  [[523, 0.1, "triangle"], [659, 0.1, "triangle"], [784, 0.1, "triangle"], [1047, 0.1, "triangle"], [1319, 0.25, "triangle"]],
  fall:    [[440, 0.08, "sine"], [330, 0.08, "sine"], [220, 0.2, "sine"]],
};

export type SoundName = keyof typeof SOUNDS;

const MUTE_KEY = "vuon-hangul-muted";
let ctx: AudioContext | null = null;
let muted = localStorage.getItem(MUTE_KEY) === "1";

export const isMuted = () => muted;
export function setMuted(m: boolean) {
  muted = m;
  localStorage.setItem(MUTE_KEY, m ? "1" : "0");
}

// Độ to hiệu ứng (0–1), mặc định 40%: nhỏ hơn trước để giọng đọc tiếng Hàn nổi bật hơn.
const LEVEL_KEY = "vuon-hangul-sfx-level";
let level = Number(localStorage.getItem(LEVEL_KEY) ?? "0.4");
export const sfxLevel = () => level;
export function setSfxLevel(v: number) {
  level = Math.max(0, Math.min(1, v));
  localStorage.setItem(LEVEL_KEY, String(level));
}

export function play(name: SoundName, volume = 0.12) {
  if (muted || level === 0) return;
  // Đang đọc tiếng Hàn → hạ hiệu ứng xuống 1/4 để không át giọng đọc.
  const speaking = typeof speechSynthesis !== "undefined" && speechSynthesis.speaking;
  volume = volume * level * 2.5 * (speaking ? 0.25 : 1);
  try {
    // Trình duyệt chỉ cho phát âm thanh sau khi người dùng đã bấm/chạm vào trang.
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    let t = ctx.currentTime;
    for (const [freq, dur, type = "sine"] of SOUNDS[name]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(volume, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur); // tắt dần cho êm tai
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur);
      t += dur * 0.9;
    }
  } catch { /* trình duyệt không hỗ trợ âm thanh → bỏ qua */ }
}
