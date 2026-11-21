// Phát âm tiếng Hàn bằng Web Speech API có sẵn trong trình duyệt.

let koVoice: SpeechSynthesisVoice | null = null;

function pickVoice() {
  koVoice = speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith("ko")) ?? null;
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
