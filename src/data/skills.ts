// Nội dung Lớp 3–6: quy tắc phát âm, chính tả, bài đọc, hội thoại giao tiếp.
// Quy ước câu hỏi: đáp án đúng luôn đứng ĐẦU mảng opts (khi hiển thị sẽ xáo trộn); why[i] = lý do opts[i] sai.

// ================= QUY TẮC PHÁT ÂM (Lớp 3) =================
export type PronRule = { id: string; name: string; short: string; points: string[]; items: { w: string; pron: string; vi: string; wrong: [string, string, string] }[] };

export const PRON_RULES: PronRule[] = [
  {
    id: "p1", name: "Nối âm (연음)", short: "patchim + nguyên âm ㅇ phía sau → patchim chuyển sang đọc cùng âm sau",
    points: [
      "Khi âm tiết trước có patchim và âm tiết sau bắt đầu bằng ㅇ (câm), patchim \"nhảy\" sang đọc ở âm tiết sau.",
      "음악 → [으막], 한국어 → [한구거], 먹어요 → [머거요].",
      "Patchim đôi (ㄺ, ㄶ…) thì phụ âm thứ hai nhảy sang: 읽어요 → [일거요].",
    ],
    items: [
      { w: "음악", pron: "으막", vi: "âm nhạc", wrong: ["음악", "음막", "으낙"] },
      { w: "한국어", pron: "한구거", vi: "tiếng Hàn", wrong: ["한국어", "한구커", "하국어"] },
      { w: "먹어요", pron: "머거요", vi: "ăn", wrong: ["먹어요", "머커요", "멍어요"] },
      { w: "읽어요", pron: "일거요", vi: "đọc", wrong: ["읽어요", "이거요", "익어요"] },
      { w: "옷이", pron: "오시", vi: "quần áo (chủ ngữ)", wrong: ["옫이", "오디", "옷시"] },
      { w: "단어", pron: "다너", vi: "từ vựng", wrong: ["단어", "단너", "다어"] },
    ],
  },
  {
    id: "p2", name: "Căng hóa & mũi hóa (경음화 · 비음화)", short: "patchim ㄱ ㄷ ㅂ làm phụ âm sau căng lên; gặp ㄴ ㅁ thì biến thành âm mũi",
    points: [
      "CĂNG HÓA: sau patchim [ㄱ, ㄷ, ㅂ], phụ âm ㄱ ㄷ ㅂ ㅅ ㅈ đứng sau đọc căng thành ㄲ ㄸ ㅃ ㅆ ㅉ. 학교 → [학꾜], 식당 → [식땅], 학생 → [학쌩].",
      "MŨI HÓA: patchim [ㄱ, ㄷ, ㅂ] gặp ㄴ hoặc ㅁ phía sau thì đọc thành [ㅇ, ㄴ, ㅁ]. 감사합니다 → [감사함니다], 한국말 → [한궁말], 작년 → [장년].",
    ],
    items: [
      { w: "학교", pron: "학꾜", vi: "trường học", wrong: ["학교", "하꾜", "학코"] },
      { w: "식당", pron: "식땅", vi: "nhà ăn", wrong: ["식당", "시땅", "식탕"] },
      { w: "학생", pron: "학쌩", vi: "học sinh", wrong: ["학생", "하쌩", "항생"] },
      { w: "감사합니다", pron: "감사함니다", vi: "cảm ơn", wrong: ["감사합니다", "감사하니다", "감싸합니다"] },
      { w: "입니다", pron: "임니다", vi: "là (trang trọng)", wrong: ["입니다", "이니다", "입미다"] },
      { w: "한국말", pron: "한궁말", vi: "tiếng Hàn (nói)", wrong: ["한국말", "한구말", "항국말"] },
      { w: "작년", pron: "장년", vi: "năm ngoái", wrong: ["작년", "자견", "작련"] },
    ],
  },
  {
    id: "p3", name: "Bật hơi hóa & ㄹ hóa (격음화 · 유음화)", short: "ㅎ gặp ㄱ ㄷ ㅂ ㅈ → ㅋ ㅌ ㅍ ㅊ; ㄴ gặp ㄹ → [ㄹㄹ]",
    points: [
      "BẬT HƠI HÓA: ㄱ, ㄷ, ㅂ, ㅈ đứng cạnh ㅎ (trước hoặc sau) hợp lại thành ㅋ, ㅌ, ㅍ, ㅊ. 축하해요 → [추카해요], 좋다 → [조타], 입학 → [이팍].",
      "ㄹ HÓA: ㄴ đứng cạnh ㄹ thì ㄴ đọc thành ㄹ. 신라 → [실라], 연락 → [열락], 설날 → [설랄].",
    ],
    items: [
      { w: "축하해요", pron: "추카해요", vi: "chúc mừng", wrong: ["축하해요", "추가해요", "축카해요"] },
      { w: "좋다", pron: "조타", vi: "tốt", wrong: ["좋다", "조다", "졷따"] },
      { w: "입학", pron: "이팍", vi: "nhập học", wrong: ["입학", "이박", "임학"] },
      { w: "많다", pron: "만타", vi: "nhiều", wrong: ["많다", "만다", "말타"] },
      { w: "연락", pron: "열락", vi: "liên lạc", wrong: ["연락", "연낙", "열낙"] },
      { w: "설날", pron: "설랄", vi: "Tết", wrong: ["설날", "선날", "서랄"] },
    ],
  },
];

// ================= CHÍNH TẢ (Lớp 3) =================
// Người học hay viết theo cách đọc; ở đây chọn cách VIẾT đúng.
export const SPELLING: { right: string; vi: string; pron: string; wrong: [string, string, string]; note: string }[] = [
  { right: "읽어요", vi: "đọc", pron: "일거요", wrong: ["일거요", "익어요", "일어요"], note: "Gốc 읽다 (patchim đôi ㄺ) + 어요." },
  { right: "먹어요", vi: "ăn", pron: "머거요", wrong: ["머거요", "먹거요", "멱어요"], note: "Gốc 먹다 + 어요; nghe như [머거요] là do nối âm." },
  { right: "음악", vi: "âm nhạc", pron: "으막", wrong: ["으막", "음막", "은악"], note: "음 + 악; nối âm nên đọc [으막]." },
  { right: "학교", vi: "trường học", pron: "학꾜", wrong: ["학꾜", "하교", "학겨"], note: "Viết 교, đọc căng [꾜] do căng hóa." },
  { right: "감사합니다", vi: "cảm ơn", pron: "감사함니다", wrong: ["감사함니다", "감사하니다", "감싸합니다"], note: "Đuôi trang trọng luôn viết -ㅂ니다, đọc [-ㅁ니다]." },
  { right: "좋아요", vi: "tốt, thích", pron: "조아요", wrong: ["조아요", "좋와요", "조하요"], note: "Gốc 좋다 có patchim ㅎ (ㅎ câm khi gặp nguyên âm)." },
  { right: "맛있어요", vi: "ngon", pron: "마시써요", wrong: ["마시써요", "맛이써요", "맛잇어요"], note: "맛 (vị) + 있다 (có) → 맛있다." },
  { right: "없어요", vi: "không có", pron: "업써요", wrong: ["업써요", "없서요", "업어요"], note: "Gốc 없다 (patchim ㅄ) + 어요." },
  { right: "앉으세요", vi: "mời ngồi", pron: "안즈세요", wrong: ["안즈세요", "앉즈세요", "안자세요"], note: "Gốc 앉다 (patchim ㄵ) + 으세요." },
  { right: "닭", vi: "con gà", pron: "닥", wrong: ["닥", "달", "닦"], note: "Patchim đôi ㄺ; đứng một mình đọc [닥]." },
];

// ================= BÀI ĐỌC (Lớp 3 & 6) =================
export type ReadingQ = { q: string; opts: [string, string, string, string]; evidence: string; evidenceVi: string };
export type Reading = { id: string; title: string; text: string; vi: string; qs: ReadingQ[] };

export const READINGS: Reading[] = [
  {
    id: "r1", title: "Giới thiệu bản thân",
    text: "안녕하세요. 저는 하오예요. 베트남 사람이에요. 저는 대학생이에요. 하노이에 살아요. 저는 한국어를 공부해요. 한국어는 어렵지만 재미있어요.",
    vi: "Xin chào. Tôi là Hào. Tôi là người Việt Nam. Tôi là sinh viên đại học. Tôi sống ở Hà Nội. Tôi học tiếng Hàn. Tiếng Hàn khó nhưng thú vị.",
    qs: [
      { q: "Hào là người nước nào?", opts: ["Người Việt Nam", "Người Hàn Quốc", "Người Trung Quốc", "Người Nhật Bản"], evidence: "베트남 사람이에요.", evidenceVi: "là người Việt Nam" },
      { q: "Hào sống ở đâu?", opts: ["Hà Nội", "Seoul", "TP. Hồ Chí Minh", "Busan"], evidence: "하노이에 살아요.", evidenceVi: "sống ở Hà Nội" },
      { q: "Hào làm nghề gì?", opts: ["Sinh viên đại học", "Giáo viên", "Bác sĩ", "Nhân viên công ty"], evidence: "저는 대학생이에요.", evidenceVi: "tôi là sinh viên đại học" },
      { q: "Hào thấy tiếng Hàn thế nào?", opts: ["Khó nhưng thú vị", "Dễ và thú vị", "Khó và chán", "Dễ nhưng chán"], evidence: "한국어는 어렵지만 재미있어요.", evidenceVi: "tiếng Hàn khó (어렵다) nhưng (-지만) thú vị (재미있다)" },
    ],
  },
  {
    id: "r2", title: "Một ngày của tôi",
    text: "저는 아침 7시에 일어나요. 8시에 학교에 가요. 학교에서 친구하고 공부해요. 12시에 식당에서 점심을 먹어요. 오후에 도서관에서 책을 읽어요. 저녁에 집에서 쉬어요.",
    vi: "Tôi dậy lúc 7 giờ sáng. 8 giờ tôi đi học. Ở trường tôi học cùng bạn. 12 giờ tôi ăn trưa ở nhà ăn. Buổi chiều tôi đọc sách ở thư viện. Buổi tối tôi nghỉ ngơi ở nhà.",
    qs: [
      { q: "Mấy giờ người viết đi học?", opts: ["8 giờ", "7 giờ", "12 giờ", "6 giờ"], evidence: "8시에 학교에 가요.", evidenceVi: "8 giờ đi đến trường (7 giờ là giờ thức dậy)" },
      { q: "Người viết ăn trưa ở đâu?", opts: ["Ở nhà ăn", "Ở thư viện", "Ở nhà", "Ở quán cà phê"], evidence: "12시에 식당에서 점심을 먹어요.", evidenceVi: "ăn trưa (점심) ở nhà ăn (식당)" },
      { q: "Buổi chiều người viết làm gì?", opts: ["Đọc sách ở thư viện", "Xem phim", "Ngủ ở nhà", "Gặp bạn ở nhà ăn"], evidence: "오후에 도서관에서 책을 읽어요.", evidenceVi: "buổi chiều (오후) đọc sách ở thư viện" },
      { q: "Người viết học cùng ai?", opts: ["Bạn", "Thầy giáo", "Em", "Một mình"], evidence: "학교에서 친구하고 공부해요.", evidenceVi: "học cùng với (하고) bạn (친구)" },
    ],
  },
  {
    id: "r3", title: "Cuối tuần ở Myeongdong",
    text: "지난 주말에 저는 친구하고 명동에 갔어요. 명동에는 사람이 아주 많았어요. 우리는 옷 가게에서 옷을 샀어요. 옷이 예쁘지만 좀 비쌌어요. 그리고 식당에서 비빔밥을 먹었어요. 비빔밥이 정말 맛있었어요. 다음 주말에는 한강 공원에 갈 거예요.",
    vi: "Cuối tuần trước tôi đi Myeongdong cùng bạn. Ở Myeongdong rất đông người. Chúng tôi mua quần áo ở cửa hàng quần áo. Quần áo đẹp nhưng hơi đắt. Rồi chúng tôi ăn bibimbap ở nhà hàng. Bibimbap thật sự rất ngon. Cuối tuần sau tôi sẽ đi công viên sông Hàn.",
    qs: [
      { q: "Cuối tuần trước người viết đi đâu?", opts: ["Myeongdong", "Công viên sông Hàn", "Thư viện", "Về quê"], evidence: "지난 주말에 저는 친구하고 명동에 갔어요.", evidenceVi: "cuối tuần trước (지난 주말) đã đi (갔어요) Myeongdong; công viên sông Hàn là dự định tuần sau" },
      { q: "Họ đã mua gì?", opts: ["Quần áo", "Giày", "Sách", "Bibimbap"], evidence: "옷 가게에서 옷을 샀어요.", evidenceVi: "mua (샀어요) quần áo (옷); bibimbap là món họ ĂN" },
      { q: "Quần áo thế nào?", opts: ["Đẹp nhưng hơi đắt", "Đẹp và rẻ", "Không đẹp nhưng rẻ", "Không đẹp và đắt"], evidence: "옷이 예쁘지만 좀 비쌌어요.", evidenceVi: "đẹp (예쁘다) nhưng (-지만) hơi (좀) đắt (비싸다)" },
      { q: "Cuối tuần sau người viết sẽ làm gì?", opts: ["Đi công viên sông Hàn", "Lại đi Myeongdong", "Ăn bibimbap", "Ở nhà nghỉ ngơi"], evidence: "다음 주말에는 한강 공원에 갈 거예요.", evidenceVi: "cuối tuần sau (다음 주말) sẽ đi (갈 거예요) công viên sông Hàn" },
    ],
  },
  {
    id: "r4", title: "Lá thư gửi Minsu",
    text: "민수 씨, 잘 지내요? 저는 요즘 서울에서 한국어를 배워요. 서울은 지금 겨울이에요. 날씨가 아주 추워요. 그래서 저는 매일 따뜻한 차를 마셔요. 베트남은 지금 따뜻해요. 다음 달에 방학이 있어요. 그때 베트남에 갈 거예요. 같이 쌀국수를 먹어요! — 하오",
    vi: "Minsu ơi, bạn khỏe không? Dạo này mình học tiếng Hàn ở Seoul. Seoul bây giờ là mùa đông. Trời rất lạnh. Vì vậy ngày nào mình cũng uống trà ấm. Việt Nam bây giờ ấm áp. Tháng sau mình được nghỉ. Lúc đó mình sẽ về Việt Nam. Cùng ăn phở nhé! — Hào",
    qs: [
      { q: "Hào đang học tiếng Hàn ở đâu?", opts: ["Seoul", "Hà Nội", "Busan", "Online ở nhà"], evidence: "저는 요즘 서울에서 한국어를 배워요.", evidenceVi: "học (배워요) tiếng Hàn ở Seoul (서울에서)" },
      { q: "Thời tiết ở Seoul thế nào?", opts: ["Rất lạnh", "Rất nóng", "Ấm áp", "Hay mưa"], evidence: "날씨가 아주 추워요.", evidenceVi: "trời rất (아주) lạnh (춥다 → 추워요); \"ấm áp\" là Việt Nam" },
      { q: "Vì sao Hào uống trà ấm mỗi ngày?", opts: ["Vì trời lạnh", "Vì thích trà", "Vì bị ốm", "Vì Minsu tặng trà"], evidence: "날씨가 아주 추워요. 그래서 …", evidenceVi: "그래서 = vì vậy, nối với câu trước: trời rất lạnh" },
      { q: "Khi nào Hào về Việt Nam?", opts: ["Tháng sau, khi được nghỉ", "Tuần này", "Năm sau", "Ngày mai"], evidence: "다음 달에 방학이 있어요. 그때 베트남에 갈 거예요.", evidenceVi: "tháng sau (다음 달) có kỳ nghỉ (방학), lúc đó (그때) sẽ đi Việt Nam" },
    ],
  },
];

// ================= HỘI THOẠI (Lớp 4 & 5) =================
export type DialogueQ = { prompt: string; promptVi: string; opts: [string, string, string, string]; why: [string, string, string, string] };
export type Dialogue = { id: string; title: string; icon: string; lines: { who: string; ko: string; vi: string }[]; qs: DialogueQ[] };

export const DIALOGUES: Dialogue[] = [
  {
    id: "d1", title: "Chào hỏi lần đầu gặp", icon: "👋",
    lines: [
      { who: "민수", ko: "안녕하세요? 저는 민수예요.", vi: "Xin chào, mình là Minsu." },
      { who: "하오", ko: "안녕하세요? 저는 하오예요. 만나서 반갑습니다.", vi: "Xin chào, mình là Hào. Rất vui được gặp bạn." },
      { who: "민수", ko: "저도 반갑습니다. 하오 씨는 어느 나라 사람이에요?", vi: "Mình cũng rất vui. Hào là người nước nào?" },
      { who: "하오", ko: "베트남 사람이에요.", vi: "Mình là người Việt Nam." },
    ],
    qs: [
      { prompt: "만나서 반갑습니다.", promptVi: "Rất vui được gặp bạn.", opts: ["저도 반갑습니다.", "안녕히 가세요.", "잘 먹겠습니다.", "괜찮아요."],
        why: ["", "안녕히 가세요 là câu chào tạm biệt, không phải đáp lời làm quen.", "잘 먹겠습니다 là câu nói trước khi ăn.", "괜찮아요 = không sao, dùng khi đáp lời xin lỗi."] },
      { prompt: "어느 나라 사람이에요?", promptVi: "Bạn là người nước nào?", opts: ["베트남 사람이에요.", "학생이에요.", "서울에 살아요.", "스무 살이에요."],
        why: ["", "학생이에요 nói về NGHỀ (học sinh), câu hỏi hỏi QUỐC TỊCH.", "서울에 살아요 nói nơi SỐNG, không phải quốc tịch.", "스무 살이에요 nói TUỔI (20 tuổi)."] },
      { prompt: "이름이 뭐예요?", promptVi: "Tên bạn là gì?", opts: ["저는 하오예요.", "네, 맞아요.", "하노이에 살아요.", "한국어를 공부해요."],
        why: ["", "네, 맞아요 = vâng, đúng rồi — không trả lời được câu hỏi \"gì\".", "Câu này nói nơi sống.", "Câu này nói việc đang học."] },
    ],
  },
  {
    id: "d2", title: "Mua sắm ở chợ", icon: "🛒",
    lines: [
      { who: "손님", ko: "이 사과 얼마예요?", vi: "Táo này bao nhiêu tiền?" },
      { who: "주인", ko: "한 개에 천 원이에요.", vi: "1.000 won một quả." },
      { who: "손님", ko: "세 개 주세요.", vi: "Cho tôi 3 quả." },
      { who: "주인", ko: "여기 있어요. 삼천 원이에요.", vi: "Đây ạ. 3.000 won." },
      { who: "손님", ko: "감사합니다.", vi: "Cảm ơn." },
    ],
    qs: [
      { prompt: "이거 얼마예요?", promptVi: "Cái này bao nhiêu tiền?", opts: ["오천 원이에요.", "네, 맞아요.", "저기 있어요.", "사과예요."],
        why: ["", "Câu hỏi hỏi GIÁ, \"vâng đúng rồi\" không trả lời được.", "저기 있어요 chỉ VỊ TRÍ (ở đằng kia).", "사과예요 nói TÊN đồ vật (là quả táo), không nói giá."] },
      { prompt: "사과 세 개 주세요.", promptVi: "Cho tôi 3 quả táo.", opts: ["네, 여기 있어요.", "천만에요.", "처음 뵙겠습니다.", "아니요, 학생이에요."],
        why: ["", "천만에요 dùng để đáp lại lời CẢM ƠN.", "처음 뵙겠습니다 = hân hạnh gặp lần đầu.", "Không liên quan tới việc mua bán."] },
      { prompt: "감사합니다.", promptVi: "Cảm ơn.", opts: ["안녕히 가세요.", "주세요.", "얼마예요?", "잘 먹겠습니다."],
        why: ["", "주세요 = xin cho tôi — người BÁN không nói câu này khi khách cảm ơn.", "Người bán không hỏi giá khách.", "잘 먹겠습니다 nói trước khi ăn."] },
    ],
  },
  {
    id: "d3", title: "Gọi món ở nhà hàng", icon: "🍲",
    lines: [
      { who: "직원", ko: "어서 오세요. 뭐 드릴까요?", vi: "Xin mời vào. Anh/chị dùng gì ạ?" },
      { who: "손님", ko: "비빔밥 하나 주세요.", vi: "Cho tôi một bát bibimbap." },
      { who: "직원", ko: "네. 음료수는요?", vi: "Vâng. Còn đồ uống thì sao ạ?" },
      { who: "손님", ko: "물 주세요.", vi: "Cho tôi nước lọc." },
      { who: "직원", ko: "맛있게 드세요.", vi: "Chúc ngon miệng." },
      { who: "손님", ko: "잘 먹겠습니다.", vi: "Tôi xin phép ăn ạ." },
    ],
    qs: [
      { prompt: "뭐 드릴까요?", promptVi: "Anh/chị dùng gì ạ?", opts: ["비빔밥 하나 주세요.", "잘 먹었습니다.", "화장실이 어디예요?", "안녕히 계세요."],
        why: ["", "잘 먹었습니다 nói SAU khi ăn xong (quá khứ).", "Câu này hỏi đường đi vệ sinh, không phải gọi món.", "안녕히 계세요 là chào khi ra về."] },
      { prompt: "맛있게 드세요.", promptVi: "Chúc ngon miệng.", opts: ["잘 먹겠습니다.", "잘 먹었습니다.", "반갑습니다.", "미안합니다."],
        why: ["", "잘 먹었습니다 (quá khứ) nói khi ĂN XONG; lúc sắp ăn phải là 잘 먹겠습니다.", "반갑습니다 dùng khi gặp mặt.", "미안합니다 = xin lỗi."] },
      { prompt: "음료수는요?", promptVi: "Còn đồ uống thì sao ạ?", opts: ["물 주세요.", "비빔밥이에요.", "괜찮아요, 배고파요.", "네, 식당이에요."],
        why: ["", "Nhân viên hỏi ĐỒ UỐNG, bibimbap là món ăn đã gọi.", "\"Không sao, tôi đói\" không trả lời câu hỏi.", "Không trả lời việc chọn đồ uống."] },
    ],
  },
  {
    id: "d4", title: "Hỏi đường", icon: "🗺️",
    lines: [
      { who: "하오", ko: "실례합니다. 지하철역이 어디에 있어요?", vi: "Xin lỗi. Ga tàu điện ngầm ở đâu ạ?" },
      { who: "행인", ko: "저기 은행 옆에 있어요.", vi: "Ở cạnh ngân hàng đằng kia." },
      { who: "하오", ko: "멀어요?", vi: "Có xa không ạ?" },
      { who: "행인", ko: "아니요, 가까워요. 걸어서 5분 걸려요.", vi: "Không, gần thôi. Đi bộ mất 5 phút." },
      { who: "하오", ko: "감사합니다.", vi: "Cảm ơn ạ." },
      { who: "행인", ko: "천만에요.", vi: "Không có gì." },
    ],
    qs: [
      { prompt: "화장실이 어디에 있어요?", promptVi: "Nhà vệ sinh ở đâu?", opts: ["저기 오른쪽에 있어요.", "다섯 시에 있어요.", "네, 화장실이에요.", "화장실을 좋아해요."],
        why: ["", "다섯 시 là GIỜ, câu hỏi hỏi Ở ĐÂU.", "Chỉ xác nhận \"là nhà vệ sinh\", không chỉ đường.", "\"Tôi thích nhà vệ sinh\" — sai nghĩa."] },
      { prompt: "멀어요?", promptVi: "Có xa không?", opts: ["아니요, 가까워요.", "아니요, 추워요.", "네, 맛있어요.", "네, 커요."],
        why: ["", "추워요 = lạnh, không nói khoảng cách.", "맛있어요 = ngon.", "커요 = to/cao, không nói xa gần."] },
      { prompt: "감사합니다.", promptVi: "Cảm ơn.", opts: ["천만에요.", "미안합니다.", "잘 먹겠습니다.", "처음 뵙겠습니다."],
        why: ["", "미안합니다 = xin lỗi.", "잘 먹겠습니다 nói trước khi ăn.", "처음 뵙겠습니다 nói khi gặp lần đầu."] },
    ],
  },
  {
    id: "d5", title: "Hẹn gặp bạn", icon: "📅",
    lines: [
      { who: "민수", ko: "내일 시간 있어요?", vi: "Mai bạn có thời gian không?" },
      { who: "하오", ko: "네, 있어요. 왜요?", vi: "Có. Sao thế?" },
      { who: "민수", ko: "같이 영화 볼까요?", vi: "Cùng đi xem phim nhé?" },
      { who: "하오", ko: "좋아요. 몇 시에 만날까요?", vi: "Được đó. Mấy giờ mình gặp nhau?" },
      { who: "민수", ko: "오후 세 시에 만나요.", vi: "Gặp lúc 3 giờ chiều nhé." },
      { who: "하오", ko: "네, 내일 봐요.", vi: "Ừ, mai gặp nhé." },
    ],
    qs: [
      { prompt: "같이 영화 볼까요?", promptVi: "Cùng xem phim nhé?", opts: ["좋아요. 같이 봐요.", "영화예요.", "아니요, 학생이에요.", "천만에요."],
        why: ["", "\"Là phim\" — không đồng ý hay từ chối lời rủ.", "Không liên quan tới lời rủ.", "천만에요 đáp lại lời cảm ơn."] },
      { prompt: "몇 시에 만날까요?", promptVi: "Mấy giờ gặp nhau?", opts: ["세 시에 만나요.", "극장에서 만나요.", "친구하고 만나요.", "네, 만나요."],
        why: ["", "극장에서 trả lời Ở ĐÂU (rạp phim), câu hỏi hỏi MẤY GIỜ.", "친구하고 trả lời VỚI AI.", "Chỉ đồng ý, chưa nói giờ."] },
      { prompt: "내일 시간 있어요?", promptVi: "Mai bạn có rảnh không?", opts: ["네, 있어요.", "네, 시계예요.", "어제 있었어요.", "세 시예요."],
        why: ["", "시계 = đồng hồ; \"시간\" ở đây là thời gian rảnh.", "어제 (hôm qua) — câu hỏi về ngày mai.", "Chỉ nói giờ, không trả lời có rảnh không."] },
    ],
  },
];
