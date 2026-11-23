// BẢNG CHỮ HANGUL: 5 bài từ nguyên âm cơ bản → patchim.
// ch = chữ cần học; say = âm tiết để máy đọc (chữ cái đứng một mình máy đọc không rõ);
// rom = phiên âm Latin chuẩn (Revised Romanization); vi = đọc gần giống tiếng Việt; ex = từ ví dụ.

export type HangulItem = { ch: string; say: string; rom: string; vi: string; ex: { ko: string; vi: string } };
export type HangulLesson = { id: string; title: string; intro: string[]; items: HangulItem[] };

export const HANGUL_LESSONS: HangulLesson[] = [
  {
    id: "h1", title: "Nguyên âm cơ bản",
    intro: [
      "Hangul có nguyên âm dọc (ㅏ ㅓ ㅣ…) và nguyên âm ngang (ㅗ ㅜ ㅡ). Nguyên âm không đứng một mình: luôn ghép với phụ âm câm ㅇ ở trước — 아, 어, 오…",
      "Mẹo nhớ: vạch ngắn quay ra NGOÀI (ㅏ) đọc \"a\", quay vào TRONG (ㅓ) đọc \"ơ\"; vạch ngắn hướng LÊN (ㅗ) đọc \"ô\", hướng XUỐNG (ㅜ) đọc \"u\".",
    ],
    items: [
      { ch: "ㅏ", say: "아", rom: "a", vi: "a", ex: { ko: "아이", vi: "đứa trẻ" } },
      { ch: "ㅓ", say: "어", rom: "eo", vi: "ơ", ex: { ko: "어머니", vi: "mẹ" } },
      { ch: "ㅗ", say: "오", rom: "o", vi: "ô", ex: { ko: "오이", vi: "dưa chuột" } },
      { ch: "ㅜ", say: "우", rom: "u", vi: "u", ex: { ko: "우유", vi: "sữa" } },
      { ch: "ㅡ", say: "으", rom: "eu", vi: "ư", ex: { ko: "으악", vi: "á (tiếng kêu)" } },
      { ch: "ㅣ", say: "이", rom: "i", vi: "i", ex: { ko: "이", vi: "răng / số 2" } },
      { ch: "ㅐ", say: "애", rom: "ae", vi: "e", ex: { ko: "애기", vi: "em bé" } },
      { ch: "ㅔ", say: "에", rom: "e", vi: "ê", ex: { ko: "에어컨", vi: "điều hòa" } },
    ],
  },
  {
    id: "h2", title: "Phụ âm cơ bản",
    intro: [
      "Phụ âm đứng bên trái hoặc phía trên nguyên âm: ㄱ + ㅏ = 가, ㄴ + ㅗ = 노.",
      "ㅇ đứng đầu âm tiết thì câm (아 = a); đứng cuối âm tiết thì đọc \"ng\" (강 = kang).",
      "ㄱ ㄷ ㅂ ㅈ đầu từ đọc nhẹ gần k, t, p, ch; giữa hai nguyên âm thì nghe như g, đ, b, j.",
    ],
    items: [
      { ch: "ㄱ", say: "가", rom: "g/k", vi: "c / g", ex: { ko: "가방", vi: "cặp sách" } },
      { ch: "ㄴ", say: "나", rom: "n", vi: "n", ex: { ko: "나무", vi: "cái cây" } },
      { ch: "ㄷ", say: "다", rom: "d/t", vi: "t / đ", ex: { ko: "다리", vi: "cái chân / cây cầu" } },
      { ch: "ㄹ", say: "라", rom: "r/l", vi: "r nhẹ / l", ex: { ko: "라면", vi: "mì gói" } },
      { ch: "ㅁ", say: "마", rom: "m", vi: "m", ex: { ko: "머리", vi: "đầu, tóc" } },
      { ch: "ㅂ", say: "바", rom: "b/p", vi: "p / b", ex: { ko: "바다", vi: "biển" } },
      { ch: "ㅅ", say: "사", rom: "s", vi: "x", ex: { ko: "사과", vi: "quả táo" } },
      { ch: "ㅇ", say: "아", rom: "– / ng", vi: "câm / ng", ex: { ko: "우유", vi: "sữa" } },
      { ch: "ㅈ", say: "자", rom: "j", vi: "ch nhẹ", ex: { ko: "자리", vi: "chỗ ngồi" } },
      { ch: "ㅎ", say: "하", rom: "h", vi: "h", ex: { ko: "하나", vi: "một" } },
    ],
  },
  {
    id: "h3", title: "Phụ âm bật hơi & căng",
    intro: [
      "Phụ âm BẬT HƠI (thêm một nét): ㅋ ㅌ ㅍ ㅊ — đọc mạnh, có luồng hơi bật ra (như kh, th, ph).",
      "Phụ âm CĂNG (viết đôi): ㄲ ㄸ ㅃ ㅆ ㅉ — đọc căng cổ họng, không bật hơi (như c, đ, b, x đọc mạnh).",
      "Thử để tay trước miệng: 카 có hơi phả ra, 까 thì gần như không.",
    ],
    items: [
      { ch: "ㅋ", say: "카", rom: "k", vi: "kh", ex: { ko: "코", vi: "cái mũi" } },
      { ch: "ㅌ", say: "타", rom: "t", vi: "th", ex: { ko: "토마토", vi: "cà chua" } },
      { ch: "ㅍ", say: "파", rom: "p", vi: "p bật hơi", ex: { ko: "포도", vi: "quả nho" } },
      { ch: "ㅊ", say: "차", rom: "ch", vi: "ch bật hơi", ex: { ko: "차", vi: "trà / xe hơi" } },
      { ch: "ㄲ", say: "까", rom: "kk", vi: "c căng", ex: { ko: "꼬리", vi: "cái đuôi" } },
      { ch: "ㄸ", say: "따", rom: "tt", vi: "đ căng", ex: { ko: "딸기", vi: "dâu tây" } },
      { ch: "ㅃ", say: "빠", rom: "pp", vi: "b căng", ex: { ko: "빵", vi: "bánh mì" } },
      { ch: "ㅆ", say: "싸", rom: "ss", vi: "x căng", ex: { ko: "싸요", vi: "rẻ" } },
      { ch: "ㅉ", say: "짜", rom: "jj", vi: "ch căng", ex: { ko: "짜요", vi: "mặn" } },
    ],
  },
  {
    id: "h4", title: "Nguyên âm ghép",
    intro: [
      "Thêm một vạch vào nguyên âm cơ bản → thêm âm \"y\" ở trước: ㅏ → ㅑ (ya), ㅓ → ㅕ (yeo), ㅗ → ㅛ (yo), ㅜ → ㅠ (yu).",
      "Ghép ㅗ/ㅜ với nguyên âm khác → âm \"w\": ㅗ + ㅏ = ㅘ (wa), ㅜ + ㅓ = ㅝ (wo).",
      "ㅢ đọc nhanh \"ưi\"; đứng giữa từ thường đọc \"i\", làm tiểu từ sở hữu 의 thường đọc \"ê\".",
    ],
    items: [
      { ch: "ㅑ", say: "야", rom: "ya", vi: "ia (gia)", ex: { ko: "야구", vi: "bóng chày" } },
      { ch: "ㅕ", say: "여", rom: "yeo", vi: "iơ", ex: { ko: "여자", vi: "con gái" } },
      { ch: "ㅛ", say: "요", rom: "yo", vi: "iô", ex: { ko: "요리", vi: "nấu ăn" } },
      { ch: "ㅠ", say: "유", rom: "yu", vi: "iu", ex: { ko: "우유", vi: "sữa" } },
      { ch: "ㅖ", say: "예", rom: "ye", vi: "iê", ex: { ko: "시계", vi: "đồng hồ" } },
      { ch: "ㅘ", say: "와", rom: "wa", vi: "oa", ex: { ko: "사과", vi: "quả táo" } },
      { ch: "ㅝ", say: "워", rom: "wo", vi: "uơ", ex: { ko: "더워요", vi: "nóng" } },
      { ch: "ㅚ", say: "외", rom: "oe", vi: "uê", ex: { ko: "회사", vi: "công ty" } },
      { ch: "ㅟ", say: "위", rom: "wi", vi: "uy", ex: { ko: "위", vi: "bên trên" } },
      { ch: "ㅢ", say: "의", rom: "ui", vi: "ưi", ex: { ko: "의사", vi: "bác sĩ" } },
    ],
  },
  {
    id: "h5", title: "Ghép âm tiết & patchim",
    intro: [
      "Một âm tiết = phụ âm đầu + nguyên âm (+ phụ âm cuối gọi là PATCHIM, viết ở dưới): ㅂ + ㅏ + ㅂ = 밥.",
      "Patchim chỉ có 7 cách đọc: ㄱ(ㅋ ㄲ) → k · ㄴ → n · ㄷ(ㅅ ㅆ ㅈ ㅊ ㅌ ㅎ) → t · ㄹ → l · ㅁ → m · ㅂ(ㅍ) → p · ㅇ → ng.",
      "Patchim + nguyên âm phía sau → patchim chuyển sang đọc với âm sau (nối âm): 음악 đọc [으막].",
    ],
    items: [
      { ch: "밥", say: "밥", rom: "bap", vi: "páp (cơm)", ex: { ko: "밥", vi: "cơm" } },
      { ch: "옷", say: "옷", rom: "ot", vi: "ốt (ㅅ cuối → t)", ex: { ko: "옷", vi: "quần áo" } },
      { ch: "부엌", say: "부엌", rom: "bueok", vi: "pu-ớc (ㅋ cuối → k)", ex: { ko: "부엌", vi: "nhà bếp" } },
      { ch: "산", say: "산", rom: "san", vi: "xan", ex: { ko: "산", vi: "núi" } },
      { ch: "물", say: "물", rom: "mul", vi: "mul", ex: { ko: "물", vi: "nước" } },
      { ch: "밤", say: "밤", rom: "bam", vi: "pam", ex: { ko: "밤", vi: "ban đêm" } },
      { ch: "앞", say: "앞", rom: "ap", vi: "áp (ㅍ cuối → p)", ex: { ko: "앞", vi: "phía trước" } },
      { ch: "강", say: "강", rom: "gang", vi: "cang", ex: { ko: "강", vi: "con sông" } },
      { ch: "낮", say: "낮", rom: "nat", vi: "nát (ㅈ cuối → t)", ex: { ko: "낮", vi: "ban ngày" } },
    ],
  },
];
