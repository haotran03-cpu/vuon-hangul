// Phát âm tiếng Hàn bằng Web Speech API có sẵn trong trình duyệt.
// Ưu tiên giọng tự nhiên nhất mà máy có:
//   Edge/Windows: "Microsoft SunHi/InJoon Online (Natural)", Chrome: "Google 한국의", iPhone: "Yuna".

let koVoice: SpeechSynthesisVoice | null = null;
const VOICE_KEY = "vuon-hangul-voice", RATE_KEY = "vuon-hangul-rate";
let rate = Number(localStorage.getItem(RATE_KEY) ?? "0.85");

function score(v: SpeechSynthesisVoice) {
  const n = v.name.toLowerCase();
  if (n.includes("natural") || n.includes("online")) return 3;
  if (n.includes("google")) return 2;
  if (n.includes("yuna") || n.includes("sunhi") || n.includes("heami")) return 1;
  return 0;
}

export const koreanVoices = () =>
  typeof speechSynthesis === "undefined" ? [] :
  speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().replace("_", "-").startsWith("ko")).sort((a, b) => score(b) - score(a));

// Chọn giọng: giọng người chơi đã chọn (nếu máy còn) → không thì giọng tự nhiên nhất.
function pickVoice() {
  const ko = koreanVoices();
  const saved = localStorage.getItem(VOICE_KEY);
  koVoice = ko.find(v => v.name === saved) ?? ko[0] ?? null;
}
export function setVoice(name: string) {
  localStorage.setItem(VOICE_KEY, name);
  pickVoice();
}
export const speechRate = () => rate;
export function setSpeechRate(r: number) {
  rate = r;
  localStorage.setItem(RATE_KEY, String(r));
}
export const hasNaturalVoice = () => !!koVoice && score(koVoice) >= 2;

if (typeof speechSynthesis !== "undefined") {
  pickVoice();
  speechSynthesis.addEventListener("voiceschanged", pickVoice);
}

export function speakKorean(text: string, r = rate) {
  if (typeof speechSynthesis === "undefined") return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ko-KR";
  if (koVoice) utter.voice = koVoice;
  utter.rate = r;
  utter.volume = 1;   // to nhất mà Web Speech API cho phép (không thể vượt quá 1)
  utter.pitch = 1;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}

export const hasKoreanVoice = () => koVoice !== null;
export const voiceName = () => koVoice?.name ?? "";
