// NGỮ PHÁP sơ cấp (TOPIK I / Tiếng Hàn tổng hợp Sơ cấp 1): 12 bài, mỗi bài có giải thích + ví dụ + câu luyện tập.
// Câu luyện tập: q có "___" là chỗ trống; opts[0] LUÔN là đáp án đúng (khi hiển thị sẽ xáo trộn);
// why[i] = lý do đáp án opts[i] SAI (why[0] để trống); note = giải thích chung sau khi trả lời.

export type GrammarQ = {
  lesson: string;
  q: string;
  opts: [string, string, string, string];
  why: [string, string, string, string];
  vi: string;
  note: string;
};

export type GrammarLesson = {
  id: string;
  title: string;      // tên ngắn
  pattern: string;    // mẫu ngữ pháp
  points: string[];   // các ý giải thích
  examples: { ko: string; vi: string }[];
};

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: "g01", title: "Là (danh từ)", pattern: "N + 이에요 / 예요",
    points: [
      "Dùng để nói \"A là B\" một cách lịch sự, thân thiện.",
      "Danh từ có patchim (phụ âm cuối) + 이에요: 학생 → 학생이에요.",
      "Danh từ kết thúc bằng nguyên âm + 예요: 의사 → 의사예요.",
      "Câu hỏi giữ nguyên đuôi, chỉ lên giọng: 학생이에요?",
    ],
    examples: [
      { ko: "저는 학생이에요.", vi: "Tôi là học sinh." },
      { ko: "제 친구는 의사예요.", vi: "Bạn tôi là bác sĩ." },
      { ko: "이것은 사과예요.", vi: "Cái này là quả táo." },
    ],
  },
  {
    id: "g02", title: "Chủ đề & \"cũng\"", pattern: "N + 은 / 는 · N + 도",
    points: [
      "은/는 đánh dấu chủ đề của câu — điều mình đang nói tới (hay dịch là \"thì, là\").",
      "Có patchim + 은 (이름은), không có patchim + 는 (저는).",
      "도 = \"cũng\", đứng thay cho 은/는 hoặc 이/가: 저도 학생이에요.",
    ],
    examples: [
      { ko: "저는 하오예요.", vi: "Tôi là Hào." },
      { ko: "이것은 책이에요.", vi: "Cái này là sách." },
      { ko: "저도 베트남 사람이에요.", vi: "Tôi cũng là người Việt Nam." },
    ],
  },
  {
    id: "g03", title: "Chủ ngữ & có/không có", pattern: "N + 이 / 가 · 있어요 / 없어요",
    points: [
      "이/가 đánh dấu chủ ngữ — ai/cái gì làm hoặc ở trạng thái đó.",
      "Có patchim + 이 (이름이), không có patchim + 가 (시계가).",
      "N이/가 있어요 = có N / N ở đâu đó; N이/가 없어요 = không có N.",
      "Lưu ý: 저 + 가 → 제가 (không nói 저가).",
    ],
    examples: [
      { ko: "이름이 뭐예요?", vi: "Tên bạn là gì?" },
      { ko: "책상 위에 가방이 있어요.", vi: "Trên bàn có cái cặp." },
      { ko: "저는 동생이 없어요.", vi: "Tôi không có em." },
    ],
  },
  {
    id: "g04", title: "Tân ngữ", pattern: "N + 을 / 를",
    points: [
      "을/를 đánh dấu tân ngữ — thứ bị tác động bởi động từ (ăn CÁI GÌ, xem CÁI GÌ).",
      "Có patchim + 을 (빵을), không có patchim + 를 (사과를).",
      "Trật tự câu tiếng Hàn: Chủ ngữ – Tân ngữ – Động từ (động từ luôn ở cuối).",
    ],
    examples: [
      { ko: "저는 빵을 먹어요.", vi: "Tôi ăn bánh mì." },
      { ko: "친구가 영화를 봐요.", vi: "Bạn tôi xem phim." },
      { ko: "한국어를 공부해요.", vi: "Tôi học tiếng Hàn." },
    ],
  },
  {
    id: "g05", title: "Ở, đến, lúc", pattern: "N + 에 · N + 에서",
    points: [
      "에 + 가다/오다: nơi ĐẾN (학교에 가요 = đi đến trường).",
      "에 + 있다/없다: nơi TỒN TẠI (집에 있어요 = ở nhà).",
      "에 sau thời gian: LÚC/VÀO (7시에 = lúc 7 giờ).",
      "에서: nơi DIỄN RA hành động (도서관에서 공부해요 = học Ở thư viện).",
    ],
    examples: [
      { ko: "저는 학교에 가요.", vi: "Tôi đi đến trường." },
      { ko: "도서관에서 책을 읽어요.", vi: "Tôi đọc sách ở thư viện." },
      { ko: "아침 7시에 일어나요.", vi: "Tôi dậy lúc 7 giờ sáng." },
    ],
  },
  {
    id: "g06", title: "Đuôi câu lịch sự", pattern: "V/A + 아요 / 어요 / 해요",
    points: [
      "Bỏ 다 ở động từ gốc, xem nguyên âm cuối của gốc:",
      "Nguyên âm ㅏ hoặc ㅗ → + 아요: 가다 → 가요, 보다 → 봐요 (ㅗ+ㅏ = ㅘ).",
      "Nguyên âm khác → + 어요: 먹다 → 먹어요, 마시다 → 마셔요 (ㅣ+ㅓ = ㅕ).",
      "하다 → 해요: 공부하다 → 공부해요.",
      "Gốc kết thúc ㅏ thì không thêm 아 nữa: 만나다 → 만나요.",
    ],
    examples: [
      { ko: "친구를 만나요.", vi: "Tôi gặp bạn." },
      { ko: "물을 마셔요.", vi: "Tôi uống nước." },
      { ko: "지금 뭐 해요?", vi: "Bây giờ bạn làm gì?" },
    ],
  },
  {
    id: "g07", title: "Quá khứ", pattern: "V/A + 았어요 / 었어요 / 했어요",
    points: [
      "Cách chọn giống đuôi -아요/어요: ㅏ, ㅗ → 았어요; còn lại → 었어요; 하다 → 했어요.",
      "가다 → 갔어요, 보다 → 봤어요, 먹다 → 먹었어요, 공부하다 → 공부했어요.",
      "Đi với 어제 (hôm qua), 지난 주말 (cuối tuần trước)… thì phải dùng quá khứ.",
    ],
    examples: [
      { ko: "어제 친구를 만났어요.", vi: "Hôm qua tôi đã gặp bạn." },
      { ko: "어제 밥을 먹었어요.", vi: "Hôm qua tôi đã ăn cơm." },
      { ko: "지난 주말에 뭐 했어요?", vi: "Cuối tuần trước bạn đã làm gì?" },
    ],
  },
  {
    id: "g08", title: "Tương lai, dự định", pattern: "V + (으)ㄹ 거예요",
    points: [
      "Nói việc SẼ làm (dự định).",
      "Gốc không có patchim (hoặc patchim ㄹ) + ㄹ 거예요: 보다 → 볼 거예요, 만나다 → 만날 거예요.",
      "Gốc có patchim + 을 거예요: 먹다 → 먹을 거예요.",
    ],
    examples: [
      { ko: "내일 영화를 볼 거예요.", vi: "Ngày mai tôi sẽ xem phim." },
      { ko: "주말에 친구를 만날 거예요.", vi: "Cuối tuần tôi sẽ gặp bạn." },
      { ko: "저녁에 김치를 먹을 거예요.", vi: "Tối nay tôi sẽ ăn kim chi." },
    ],
  },
  {
    id: "g09", title: "Phủ định", pattern: "안 + V/A",
    points: [
      "Đặt 안 ngay TRƯỚC động/tính từ để nói \"không\": 안 먹어요, 안 가요.",
      "Với động từ dạng N + 하다, 안 đứng giữa: 공부 안 해요.",
      "Không dùng 않 / 아니 / 없 đứng một mình theo cách này.",
    ],
    examples: [
      { ko: "저는 고기를 안 먹어요.", vi: "Tôi không ăn thịt." },
      { ko: "오늘은 학교에 안 가요.", vi: "Hôm nay tôi không đi học." },
      { ko: "커피를 안 마셔요.", vi: "Tôi không uống cà phê." },
    ],
  },
  {
    id: "g10", title: "Và / nhưng", pattern: "V/A + 고 · V/A + 지만",
    points: [
      "-고 = \"và / rồi\": nối hai hành động hoặc hai tính chất. 밥을 먹고 학교에 가요.",
      "-지만 = \"nhưng\": nối hai vế trái ngược. 어렵지만 재미있어요.",
      "Gắn thẳng vào gốc (bỏ 다), không cần quan tâm patchim.",
    ],
    examples: [
      { ko: "밥을 먹고 학교에 가요.", vi: "Tôi ăn cơm rồi đi học." },
      { ko: "한국어는 어렵지만 재미있어요.", vi: "Tiếng Hàn khó nhưng thú vị." },
      { ko: "이 가방은 예쁘지만 비싸요.", vi: "Cái cặp này đẹp nhưng đắt." },
    ],
  },
  {
    id: "g11", title: "Bất quy tắc ㅂ và 으", pattern: "ㅂ → 워요 · 으 → 아/어요",
    points: [
      "Tính từ gốc kết thúc patchim ㅂ: bỏ ㅂ, thêm 워요. 덥다 → 더워요, 맵다 → 매워요, 가깝다 → 가까워요.",
      "Gốc kết thúc nguyên âm ㅡ: bỏ ㅡ rồi thêm 어요 (hoặc 아요 nếu âm trước là ㅏ/ㅗ). 크다 → 커요, 바쁘다 → 바빠요.",
      "Không nói 덥어요, 크어요 — đây là lỗi rất hay gặp.",
    ],
    examples: [
      { ko: "날씨가 더워요.", vi: "Trời nóng." },
      { ko: "김치가 매워요.", vi: "Kim chi cay." },
      { ko: "동생은 키가 커요.", vi: "Em tôi cao." },
    ],
  },
  {
    id: "g12", title: "Câu giao tiếp hằng ngày", pattern: "얼마 · 어디 · 제 · 하고 · chào hỏi",
    points: [
      "얼마예요? = bao nhiêu tiền? · 어디에 있어요? = ở đâu?",
      "제 = 저의 = của tôi (lịch sự). 제 책 = sách của tôi.",
      "N + 하고 = với / và (văn nói): 친구하고 공부해요.",
      "Chào khi chia tay: người ĐI nói với người ở lại 안녕히 계세요; người Ở LẠI nói 안녕히 가세요.",
      "Gặp lần đầu: 만나서 반갑습니다 = rất vui được gặp.",
    ],
    examples: [
      { ko: "이 가방은 얼마예요?", vi: "Cái cặp này bao nhiêu tiền?" },
      { ko: "화장실이 어디에 있어요?", vi: "Nhà vệ sinh ở đâu?" },
      { ko: "친구하고 같이 공부해요.", vi: "Tôi học cùng với bạn." },
    ],
  },
];

const P = (c: string) => `${c} dùng sau danh từ CÓ patchim (phụ âm cuối).`;
const V = (c: string) => `${c} dùng sau danh từ KHÔNG có patchim (kết thúc nguyên âm).`;

export const GRAMMAR: GrammarQ[] = [
  // ---- g01: 이에요 / 예요 ----
  { lesson: "g01", q: "저는 베트남 사람___.", opts: ["이에요", "예요", "있어요", "해요"], vi: "Tôi là người Việt Nam.",
    why: ["", "사람 có patchim ㅁ nên phải dùng 이에요, không dùng 예요.", "있어요 = có/ở, không phải \"là\".", "해요 = làm, không phải \"là\"."],
    note: "Danh từ có patchim (사람) + 이에요." },
  { lesson: "g01", q: "제 친구는 의사___.", opts: ["예요", "이에요", "을요", "가요"], vi: "Bạn tôi là bác sĩ.",
    why: ["", "의사 kết thúc nguyên âm nên dùng 예요; 이에요 chỉ sau patchim.", "Không có đuôi \"을요\" để nói \"là\".", "가요 = đi, không phải \"là\"."],
    note: "Danh từ kết thúc nguyên âm (의사) + 예요." },
  { lesson: "g01", q: "오늘은 월요일___.", opts: ["이에요", "예요", "이야요", "에요"], vi: "Hôm nay là thứ Hai.",
    why: ["", "월요일 có patchim ㄹ nên dùng 이에요.", "Không có dạng \"이야요\" — 이야 là văn nói thân mật, không thêm 요.", "에요 chỉ đi sau một số đại từ (아니에요…), sau danh từ có patchim phải là 이에요."],
    note: "월요일 có patchim ㄹ → 이에요." },
  { lesson: "g01", q: "이것은 사과___.", opts: ["예요", "이에요", "가요", "을요"], vi: "Cái này là quả táo.",
    why: ["", "사과 kết thúc nguyên âm ㅘ nên dùng 예요.", "가요 = đi.", "Không có đuôi \"을요\"."],
    note: "사과 không có patchim → 예요." },

  // ---- g02: 은/는, 도 ----
  { lesson: "g02", q: "저___ 학생이에요.", opts: ["는", "을", "에서", "에"], vi: "Tôi là học sinh.",
    why: ["", "을 là tiểu từ tân ngữ; 저 ở đây là chủ đề của câu.", "에서 = ở (nơi hành động), không gắn sau 저.", "에 chỉ nơi chốn/thời gian."],
    note: "은/는 đánh dấu chủ đề. 저 kết thúc nguyên âm → 는." },
  { lesson: "g02", q: "저___ 학생이에요.", opts: ["도", "를", "에", "에서"], vi: "Tôi CŨNG là học sinh.",
    why: ["", "를 đánh dấu tân ngữ, không mang nghĩa \"cũng\".", "에 chỉ nơi chốn/thời gian.", "에서 chỉ nơi diễn ra hành động."],
    note: "도 = cũng, thay cho 은/는/이/가." },
  { lesson: "g02", q: "제 이름___ 하오예요.", opts: ["은", "는", "을", "에"], vi: "Tên tôi là Hào.",
    why: ["", V("는") + " 이름 có patchim ㅁ nên phải là 은.", "을 đánh dấu tân ngữ; câu \"A là B\" không có tân ngữ.", "에 chỉ nơi chốn/thời gian."],
    note: P("은") + " 이름 → 이름은." },
  { lesson: "g02", q: "이것___ 책이에요.", opts: ["은", "는", "를", "에서"], vi: "Cái này là sách.",
    why: ["", "이것 có patchim ㅅ nên dùng 은, không dùng 는.", "를 đánh dấu tân ngữ.", "에서 = ở (nơi hành động)."],
    note: "이것 (có patchim) + 은." },

  // ---- g03: 이/가, 있어요/없어요 ----
  { lesson: "g03", q: "이름___ 뭐예요?", opts: ["이", "가", "을", "에"], vi: "Tên (bạn) là gì?",
    why: ["", V("가") + " 이름 có patchim nên phải là 이.", "을 là tân ngữ; 이름 ở đây là chủ ngữ.", "에 chỉ nơi chốn/thời gian."],
    note: "이/가 đánh dấu chủ ngữ. 이름 có patchim ㅁ → 이." },
  { lesson: "g03", q: "책상 위에 가방이 ___.", opts: ["있어요", "없어요", "이에요", "해요"], vi: "Trên bàn CÓ cái cặp.",
    why: ["", "없어요 = KHÔNG có — ngược nghĩa với câu.", "이에요 = là; \"cái cặp là\" không hợp nghĩa.", "해요 = làm."],
    note: "N이/가 있어요 = có / ở." },
  { lesson: "g03", q: "저는 동생___ 없어요.", opts: ["이", "가", "을", "에서"], vi: "Tôi không có em.",
    why: ["", "동생 có patchim ㅇ nên dùng 이.", "없어요 đi với chủ ngữ 이/가, không đi với tân ngữ 을/를.", "에서 chỉ nơi diễn ra hành động."],
    note: "N이/가 없어요 = không có N." },
  { lesson: "g03", q: "시계___ 있어요?", opts: ["가", "이", "를", "에"], vi: "Bạn có đồng hồ không?",
    why: ["", "시계 kết thúc nguyên âm nên dùng 가.", "있어요 đi với 이/가, không đi với 을/를.", "\"시계에 있어요\" = ở trong đồng hồ — sai nghĩa."],
    note: "시계 (không patchim) + 가 + 있어요." },

  // ---- g04: 을/를 ----
  { lesson: "g04", q: "저는 사과___ 먹어요.", opts: ["를", "을", "가", "에서"], vi: "Tôi ăn táo.",
    why: ["", P("을") + " 사과 kết thúc nguyên âm nên là 를.", "가 là chủ ngữ; quả táo là thứ BỊ ăn (tân ngữ).", "에서 = ở (nơi chốn)."],
    note: "을/를 đánh dấu tân ngữ. 사과 → 를." },
  { lesson: "g04", q: "저는 빵___ 먹어요.", opts: ["을", "를", "이", "에"], vi: "Tôi ăn bánh mì.",
    why: ["", V("를") + " 빵 có patchim ㅇ nên là 을.", "이 là chủ ngữ; bánh mì là tân ngữ.", "에 chỉ nơi chốn/thời gian."],
    note: "빵 có patchim → 을." },
  { lesson: "g04", q: "텔레비전___ 봐요.", opts: ["을", "를", "가", "에"], vi: "Tôi xem ti vi.",
    why: ["", "텔레비전 có patchim ㄴ nên phải là 을.", "가 là chủ ngữ; ti vi là thứ được xem.", "에 chỉ nơi chốn/thời gian."],
    note: "텔레비전 (patchim ㄴ) + 을." },
  { lesson: "g04", q: "한국어___ 공부해요.", opts: ["를", "을", "이", "에서"], vi: "Tôi học tiếng Hàn.",
    why: ["", "한국어 kết thúc nguyên âm ㅓ nên dùng 를.", "이 là chủ ngữ; tiếng Hàn là thứ được học.", "에서 chỉ nơi học, không phải môn học."],
    note: "Môn học là tân ngữ: 한국어를 공부해요." },

  // ---- g05: 에 / 에서 ----
  { lesson: "g05", q: "저는 학교___ 가요.", opts: ["에", "의", "이", "을"], vi: "Tôi đi đến trường.",
    why: ["", "의 = của.", "이 là chủ ngữ; trường là nơi đến.", "학교 không có patchim; vả lại nơi đến dùng 에."],
    note: "에 + 가다/오다: nơi đến." },
  { lesson: "g05", q: "도서관___ 책을 읽어요.", opts: ["에서", "에", "를", "가"], vi: "Tôi đọc sách ở thư viện.",
    why: ["", "에 chỉ nơi đến/tồn tại; \"đọc sách\" là hành động nên nơi chốn phải dùng 에서.", "Câu đã có tân ngữ 책을; thư viện là nơi chốn.", "가 là chủ ngữ, thư viện không tự đọc sách."],
    note: "에서: nơi diễn ra hành động." },
  { lesson: "g05", q: "식당___ 밥을 먹어요.", opts: ["에서", "에", "을", "이"], vi: "Tôi ăn cơm ở nhà ăn.",
    why: ["", "\"Ăn\" là hành động → nơi chốn dùng 에서, không phải 에.", "Tân ngữ đã là 밥을.", "이 là chủ ngữ."],
    note: "Hành động xảy ra tại địa điểm → 에서." },
  { lesson: "g05", q: "아침 7시___ 일어나요.", opts: ["에", "에서", "를", "가"], vi: "Tôi thức dậy lúc 7 giờ sáng.",
    why: ["", "에서 dùng cho nơi chốn, không dùng cho giờ giấc.", "Giờ không phải tân ngữ.", "Giờ không phải chủ ngữ."],
    note: "Thời gian + 에 = lúc, vào." },
  { lesson: "g05", q: "저는 지금 집___ 있어요.", opts: ["에", "에서", "을", "가"], vi: "Bây giờ tôi đang ở nhà.",
    why: ["", "있다 (ở/tồn tại) đi với 에, không đi với 에서.", "있다 không có tân ngữ.", "Câu đã có chủ ngữ 저는."],
    note: "N에 있어요 = ở N." },

  // ---- g06: 아요/어요 ----
  { lesson: "g06", q: "지금 뭐 ___?", opts: ["해요", "하요", "했요", "하어요"], vi: "Bây giờ bạn làm gì?",
    why: ["", "하다 là bất quy tắc: luôn thành 해요, không phải 하요.", "Quá khứ là 했어요; \"했요\" thiếu 어.", "하다 + 어요 phải rút gọn thành 해요."],
    note: "하다 → 해요." },
  { lesson: "g06", q: "저는 한국어를 ___.", opts: ["공부해요", "공부하요", "공부해서요", "공부했요"], vi: "Tôi học tiếng Hàn.",
    why: ["", "N하다 → N해요, không phải 하요.", "-아서/어서 là đuôi nối câu, không kết thúc câu thế này.", "Quá khứ đúng là 공부했어요."],
    note: "공부하다 → 공부해요." },
  { lesson: "g06", q: "물을 ___.", opts: ["마셔요", "마서요", "마시요", "맛어요"], vi: "Tôi uống nước.",
    why: ["", "Rút gọn ㅣ+ㅓ = ㅕ nên là 셔, không phải 서.", "Gốc kết thúc ㅣ phải thêm 어요 rồi rút gọn: 마셔요.", "Gốc là 마시-, không có patchim ㅅ."],
    note: "마시다: 마시 + 어요 → 마셔요." },
  { lesson: "g06", q: "친구를 ___.", opts: ["만나요", "만나어요", "만너요", "만나아요"], vi: "Tôi gặp bạn.",
    why: ["", "Âm cuối gốc là ㅏ → dùng 아요, không dùng 어요.", "Gốc là 만나-, không đổi thành 만너.", "ㅏ + 아 phải gộp lại: 만나요."],
    note: "만나다: gốc kết thúc ㅏ → 만나요." },
  { lesson: "g06", q: "책을 ___.", opts: ["읽어요", "읽아요", "읽요", "일거요"], vi: "Tôi đọc sách.",
    why: ["", "Nguyên âm gốc là ㅣ (không phải ㅏ/ㅗ) → 어요.", "Gốc có patchim phải thêm 어요, không gắn thẳng 요.", "Viết theo cách đọc chứ không phải chính tả; chữ đúng là 읽어요."],
    note: "읽다 → 읽어요 (đọc là [일거요])." },

  // ---- g07: quá khứ ----
  { lesson: "g07", q: "어제 친구를 ___.", opts: ["만났어요", "만나요", "만날 거예요", "만나세요"], vi: "Hôm qua tôi đã gặp bạn.",
    why: ["", "만나요 là hiện tại, nhưng câu có 어제 (hôm qua).", "만날 거예요 là tương lai — mâu thuẫn với 어제.", "만나세요 là lời mời/kính ngữ, không phải quá khứ."],
    note: "어제 → thì quá khứ 았/었어요." },
  { lesson: "g07", q: "지난 주말에 뭐 ___?", opts: ["했어요", "할 거예요", "하세요", "해요"], vi: "Cuối tuần trước bạn đã làm gì?",
    why: ["", "할 거예요 là tương lai, mà 지난 = đã qua.", "하세요 là kính ngữ hiện tại/lời mời.", "해요 là hiện tại."],
    note: "지난 주말 (cuối tuần trước) → 했어요." },
  { lesson: "g07", q: "어제 밥을 ___.", opts: ["먹었어요", "먹았어요", "먹어요", "먹을 거예요"], vi: "Hôm qua tôi đã ăn cơm.",
    why: ["", "Nguyên âm gốc ㅓ → 었어요, không phải 았어요.", "Hiện tại — câu có 어제.", "Tương lai — câu có 어제."],
    note: "먹다 → 먹었어요." },
  { lesson: "g07", q: "어제 영화를 ___.", opts: ["봤어요", "봐요", "볼 거예요", "보았요"], vi: "Hôm qua tôi đã xem phim.",
    why: ["", "Hiện tại — câu có 어제.", "Tương lai — câu có 어제.", "Thiếu 어: dạng đầy đủ là 보았어요, rút gọn 봤어요."],
    note: "보다 → 봤어요 (ㅗ+았 = ㅘㅆ)." },

  // ---- g08: tương lai ----
  { lesson: "g08", q: "내일 영화를 ___.", opts: ["볼 거예요", "봤어요", "봤습니다", "보셨어요"], vi: "Ngày mai tôi sẽ xem phim.",
    why: ["", "Quá khứ — nhưng câu nói về 내일 (ngày mai).", "Cũng là quá khứ (dạng trang trọng).", "Quá khứ kính ngữ."],
    note: "Dự định tương lai: V + (으)ㄹ 거예요." },
  { lesson: "g08", q: "주말에 친구를 ___.", opts: ["만날 거예요", "만났어요", "만나를 거예요", "만난 거예요"], vi: "Cuối tuần tôi SẼ gặp bạn.",
    why: ["", "Quá khứ — trái nghĩa với \"sẽ\".", "Gốc không patchim chỉ thêm ㄹ vào âm cuối: 만날, không phải 만나를.", "만난 là định ngữ quá khứ; \"sẽ\" phải là 만날."],
    note: "만나다 (không patchim) → 만날 거예요." },
  { lesson: "g08", q: "저녁에 김치를 ___.", opts: ["먹을 거예요", "먹ㄹ 거예요", "먹었어요", "먹어 거예요"], vi: "Tối nay tôi sẽ ăn kim chi.",
    why: ["", "Gốc có patchim ㄱ thì thêm 을, không ghép ㄹ trực tiếp.", "Quá khứ — câu nói về dự định.", "Phải là -을 거예요, không phải -어 거예요."],
    note: "먹다 (có patchim) → 먹을 거예요." },

  // ---- g09: phủ định ----
  { lesson: "g09", q: "저는 고기를 ___ 먹어요.", opts: ["안", "않", "아니", "없"], vi: "Tôi không ăn thịt.",
    why: ["", "않 chỉ dùng trong cấu trúc -지 않다 (먹지 않아요).", "아니 dùng trong 아니에요 (không phải là).", "없 là gốc của 없다 (không có), không đứng trước động từ."],
    note: "Phủ định ngắn: 안 + động từ." },
  { lesson: "g09", q: "오늘은 학교에 ___ 가요.", opts: ["안", "않", "없", "아니"], vi: "Hôm nay tôi không đi học.",
    why: ["", "않 cần đi với -지: 가지 않아요.", "없 không dùng để phủ định động từ.", "아니 dùng cho danh từ: 학생이 아니에요."],
    note: "안 가요 = không đi." },
  { lesson: "g09", q: "저는 커피를 ___.", opts: ["안 마셔요", "마셔 안요", "안 마시요", "마셔요 안"], vi: "Tôi không uống cà phê.",
    why: ["", "안 phải đứng TRƯỚC động từ.", "안 đúng chỗ nhưng chia sai: 마시다 → 마셔요.", "안 phải đứng trước, không đứng cuối câu."],
    note: "안 + 마셔요." },

  // ---- g10: -고 / -지만 ----
  { lesson: "g10", q: "한국어는 ___ 재미있어요.", opts: ["어렵지만", "어려워지만", "어렵지만요", "어려운지만"], vi: "Tiếng Hàn khó NHƯNG thú vị.",
    why: ["", "-지만 gắn thẳng vào gốc 어렵-, không chia 워 trước.", "요 không chen vào giữa câu.", "어려운 là định ngữ, không nối với 지만."],
    note: "V/A + 지만 = nhưng." },
  { lesson: "g10", q: "저는 밥을 먹___ 학교에 가요.", opts: ["고", "지만", "은", "를"], vi: "Tôi ăn cơm RỒI đi học.",
    why: ["", "-지만 = nhưng; hai việc không trái ngược nhau.", "은 là tiểu từ chủ đề, không nối động từ.", "를 là tiểu từ tân ngữ."],
    note: "V + 고: nối hai hành động (và, rồi)." },
  { lesson: "g10", q: "이 가방은 ___ 비싸요.", opts: ["예쁘지만", "예뻐지만", "예쁘지만요", "예쁜지만"], vi: "Cái cặp này đẹp NHƯNG đắt.",
    why: ["", "-지만 gắn vào gốc 예쁘-, không chia 예뻐 trước.", "요 không chen vào giữa câu.", "예쁜 là định ngữ, không nối với 지만."],
    note: "예쁘다 → 예쁘지만." },
  { lesson: "g10", q: "저는 키가 크___ 동생은 키가 작아요.", opts: ["지만", "을", "를", "에"], vi: "Tôi cao NHƯNG em tôi thấp.",
    why: ["", "을 là tiểu từ tân ngữ, không gắn vào tính từ.", "를 là tiểu từ tân ngữ.", "에 chỉ nơi chốn/thời gian."],
    note: "크다 → 크지만: hai vế trái ngược." },

  // ---- g11: bất quy tắc ----
  { lesson: "g11", q: "날씨가 ___.", opts: ["더워요", "덥어요", "더웠요", "덥요"], vi: "Trời nóng.",
    why: ["", "덥다 là bất quy tắc ㅂ: ㅂ biến thành 워 → 더워요.", "Thiếu 어 của quá khứ (더웠어요) và câu cũng không nói quá khứ.", "Gốc có patchim phải thêm 어요."],
    note: "Bất quy tắc ㅂ: 덥다 → 더워요." },
  { lesson: "g11", q: "김치가 ___.", opts: ["매워요", "맵어요", "매웠요", "맵아요"], vi: "Kim chi cay.",
    why: ["", "맵다 bất quy tắc ㅂ → 매워요.", "Không có dạng này; quá khứ là 매웠어요.", "Vừa sai bất quy tắc ㅂ, vừa sai 아/어."],
    note: "맵다 → 매워요." },
  { lesson: "g11", q: "우리 집은 학교에서 ___.", opts: ["가까워요", "가깝어요", "가깝요", "가까어요"], vi: "Nhà tôi gần trường.",
    why: ["", "가깝다 bất quy tắc ㅂ: ㅂ → 워.", "Gốc có patchim phải thêm 어요, và ㅂ phải biến thành 워.", "ㅂ biến thành 워, không phải chỉ thêm 어."],
    note: "가깝다 → 가까워요." },
  { lesson: "g11", q: "동생은 키가 ___.", opts: ["커요", "크어요", "컸요", "크요"], vi: "Em tôi cao.",
    why: ["", "Bất quy tắc 으: bỏ ㅡ rồi thêm 어요 → 커요.", "Thiếu 어 và lại là quá khứ (컸어요).", "Phải chia 아/어요, không gắn thẳng 요."],
    note: "크다 → 커요." },

  // ---- g12: giao tiếp ----
  { lesson: "g12", q: "이 가방은 ___?", opts: ["얼마예요", "누구예요", "어디예요", "언제예요"], vi: "Cái cặp này bao nhiêu tiền?",
    why: ["", "누구 = ai.", "어디 = ở đâu.", "언제 = khi nào."],
    note: "얼마 = bao nhiêu (tiền)." },
  { lesson: "g12", q: "화장실이 ___?", opts: ["어디에 있어요", "언제 있어요", "누가 있어요", "뭐 있어요"], vi: "Nhà vệ sinh ở đâu?",
    why: ["", "언제 = khi nào.", "누가 = ai (chủ ngữ).", "뭐 = cái gì."],
    note: "어디에 있어요? = ở đâu?" },
  { lesson: "g12", q: "선생님, 안녕히 ___.", opts: ["계세요", "가세요", "있어요", "하세요"], vi: "Em chào thầy ạ (em về, thầy ở lại).",
    why: ["", "가세요 là câu NGƯỜI Ở LẠI nói với người đi về; ở đây mình là người đi.", "Phải dùng kính ngữ 계세요 với thầy cô.", "\"안녕히 하세요\" không phải câu chào."],
    note: "Người đi nói 안녕히 계세요; người ở lại nói 안녕히 가세요." },
  { lesson: "g12", q: "만나서 ___.", opts: ["반갑습니다", "미안합니다", "안녕히 가세요", "잘 먹겠습니다"], vi: "Rất vui được gặp bạn.",
    why: ["", "미안합니다 = xin lỗi.", "안녕히 가세요 = chào tạm biệt (người đi).", "잘 먹겠습니다 = câu nói trước khi ăn."],
    note: "만나서 반갑습니다 — câu chào khi gặp lần đầu." },
  { lesson: "g12", q: "이것은 ___ 책이에요.", opts: ["제", "저", "나", "저는"], vi: "Đây là sách CỦA TÔI.",
    why: ["", "저 = tôi; \"của tôi\" phải là 제 (= 저의).", "나 (tôi, thân mật) — \"của tôi\" thân mật là 내.", "저는 = tôi thì… (chủ đề), không phải sở hữu."],
    note: "제 = 저의 (của tôi, lịch sự)." },
  { lesson: "g12", q: "친구___ 같이 공부해요.", opts: ["하고", "를", "이", "에서"], vi: "Tôi học CÙNG VỚI bạn.",
    why: ["", "를 biến bạn thành thứ bị học — sai nghĩa.", "이 làm bạn thành chủ ngữ, nhưng nghĩa là \"cùng với bạn\".", "에서 chỉ nơi chốn."],
    note: "N + 하고 (같이) = cùng với N." },
];

export const grammarOf = (lessonId: string) => GRAMMAR.filter(g => g.lesson === lessonId);
