// Phát âm tiếng Hàn bằng Web Speech API có sẵn trong trình duyệt.
// Ưu tiên giọng tự nhiên nhất mà máy có:
//   Edge/Windows: "Microsoft SunHi/InJoon Online (Natural)", Chrome: "Google 한국의", iPhone: "Yuna".

let koVoice: SpeechSynthesisVoice | null = null;

function score(v: SpeechSynthesisVoice) {
  const n = v.name.toLowerCase();
  if (n.includes("natural") || n.includes("online")) return 3;
  if (n.includes("google")) return 2;
  if (n.includes("yuna") || n.includes("sunhi") || n.includes("heami")) return 1;
  return 0;
}

function pickVoice() {
  const ko = speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().replace("_", "-").startsWith("ko"));
  koVoice = ko.sort((a, b) => score(b) - score(a))[0] ?? null;
}

if (typeof speechSynthesis !== "undefined") {
  pickVoice();
  speechSynthesis.addEventListener("voiceschanged", pickVoice);
}

export function speakKorean(text: string, rate = 0.85) {
  if (typeof speechSynthesis === "undefined") return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ko-KR";
  if (koVoice) utter.voice = koVoice;
  utter.rate = rate;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}

export const hasKoreanVoice = () => koVoice !== null;
export const voiceName = () => koVoice?.name ?? "";
