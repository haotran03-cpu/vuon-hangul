import { G, L } from "./dsl";

// QUYỂN 4 — TRUNG CẤP 4 (15 bài). Chủ đề theo mục lục; ngữ pháp trung cấp tiêu biểu của quyển.
export const BOOK4 = [
  L(4, 1, "유행", "Thời trang, xu hướng",
    "유행하다:thịnh hành|유행을 따르다:chạy theo mốt|유행에 뒤처지다:lỗi mốt|개성:cá tính|세련되다:sành điệu|어울리다:hợp|화려하다:sặc sỡ|단순하다:đơn giản|염색하다:nhuộm tóc|브랜드:thương hiệu", [
    G("V-나 보다 · A-(으)ㄴ가 보다", "hình như, chắc là (đoán từ dấu hiệu)", "Đoán dựa vào điều đã thấy: 사람들이 줄을 서 있어요. 인기가 많은가 봐요.",
      ["요즘 이 바지가 유행하나 봐요.=Hình như dạo này quần này đang thịnh hành.", "저 가게 옷이 싼가 봐요. 사람이 많아요.=Chắc quần áo cửa hàng kia rẻ. Đông người quá."],
      "(thấy nhiều người mặc màu đỏ) 올해는 빨간색이 ___.|유행인가 봐요|유행할게요~-(으)ㄹ게요 là lời hứa của ngôi 1|유행하세요~kính ngữ không dùng cho xu hướng|유행이었거든요~là giải thích lý do mình biết rõ, không phải đoán|Hình như năm nay màu đỏ đang là mốt."),
    G("N에 따라(서)", "tùy theo, theo", "Thay đổi phụ thuộc vào N: 사람에 따라 좋아하는 스타일이 달라요.",
      ["나이에 따라 유행하는 옷이 달라요.=Tùy độ tuổi mà kiểu áo thịnh hành khác nhau.", "계절에 따라 색깔을 바꿔요.=Thay màu theo mùa."],
      "사람___ 따라 어울리는 머리 모양이 달라요.|에|을~cấu trúc cố định là N에 따라|과~N과 같이 = giống như|으로~N(으)로 = bằng|Tùy từng người mà kiểu tóc hợp sẽ khác."),
  ]),

  L(4, 2, "집안일", "Công việc nhà",
    "청소하다:dọn dẹp|빨래하다:giặt đồ|설거지하다:rửa bát|정리하다:sắp xếp|분리수거:phân loại rác|다림질하다:là (ủi) quần áo|걸레질하다:lau nhà|분담하다:phân chia|맡기다:giao cho|돕다:giúp", [
    G("V-게 하다", "bắt, cho, để (ai làm gì)", "Sai khiến gián tiếp: 아이에게 방을 청소하게 했어요.",
      ["엄마가 동생에게 설거지를 하게 했어요.=Mẹ bắt em rửa bát.", "아이들이 직접 정리하게 해요.=Để bọn trẻ tự sắp xếp."],
      "아버지가 저에게 분리수거를 ___ 하셨어요.|하게|해서~-아서 không đi với 하다 theo nghĩa sai khiến|하면~= nếu, không mang nghĩa sai khiến|하려고~= định|Bố bắt tôi đi phân loại rác."),
    G("Động từ sai khiến -이/히/리/기/우/추-", "làm cho (gây khiến)", "먹다 → 먹이다 (cho ăn), 입다 → 입히다 (mặc cho), 울다 → 울리다 (làm khóc), 씻다 → 씻기다 (tắm cho), 깨다 → 깨우다 (đánh thức).",
      ["아이에게 밥을 먹였어요.=Tôi cho bé ăn cơm.", "아침에 동생을 깨웠어요.=Buổi sáng tôi đánh thức em."],
      "엄마가 아기에게 옷을 ___.|입혔어요|입었어요~입다 = TỰ mặc; mẹ mặc CHO bé phải dùng sai khiến 입히다|입이었어요~sai dạng|입게요~sai đuôi|Mẹ mặc áo cho em bé."),
  ]),

  L(4, 3, "감정", "Tình cảm, cảm xúc",
    "기쁘다:vui|슬프다:buồn|화가 나다:tức giận|속상하다:buồn bực|부럽다:ghen tị|외롭다:cô đơn|섭섭하다:tủi thân|설레다:hồi hộp, rung động|그립다:nhớ nhung|감동하다:cảm động", [
    G("V/A-잖아요", "… mà (nhắc điều người nghe cũng biết)", "Nhấn mạnh điều hiển nhiên/đã biết: 내일 시험이잖아요.",
      ["왜 그렇게 슬퍼해요? 오늘 기분 좋은 날이잖아요.=Sao buồn thế? Hôm nay là ngày vui mà.", "제가 말했잖아요.=Tôi đã nói rồi mà."],
      "(bạn quên) 내일 제 생일___!|이잖아요|이거든요~-거든요 nói lý do người nghe CHƯA biết; ở đây bạn đã biết nhưng quên|일까요~là câu hỏi phỏng đoán|이라서~câu bị bỏ lửng|Mai là sinh nhật tớ mà!"),
    G("V-던 + N", "… (đã từng, hồi trước hay)", "Hồi tưởng việc diễn ra lặp lại/dang dở trong quá khứ: 자주 가던 카페 = quán cà phê ngày trước hay đến.",
      ["어릴 때 살던 집이 그리워요.=Nhớ ngôi nhà hồi nhỏ từng ở.", "제가 마시던 커피 어디 있어요?=Cốc cà phê tôi đang uống dở đâu rồi?"],
      "학생 때 자주 ___ 식당이 없어졌어요.|가던|가는~-는 là hiện tại; \"hồi học sinh hay đến\" là hồi tưởng|갈~-(으)ㄹ là tương lai|가고~-고 là liên từ|Quán ăn hồi đi học tôi hay đến đã biến mất."),
  ]),

  L(4, 4, "생활 정보", "Thông tin đời sống",
    "정보:thông tin|소식:tin tức|광고지:tờ quảng cáo|할인 행사:chương trình giảm giá|무료:miễn phí|신청하다:đăng ký|마감:hạn chót|안내문:thông báo|이용하다:sử dụng|혜택:ưu đãi", [
    G("V/A-다고요?", "… cơ à? / Nói là… à? (hỏi lại, ngạc nhiên)", "Hỏi lại điều vừa nghe vì ngạc nhiên hoặc nghe chưa rõ: 무료라고요?",
      ["뭐라고요? 오늘이 마감이라고요?=Gì cơ? Hôm nay là hạn chót á?", "이 수업이 무료라고요?=Lớp học này miễn phí á?"],
      "A: 그 행사는 벌써 끝났어요. B: 벌써 ___?|끝났다고요|끝났거든요~nói lý do, không phải hỏi lại|끝났잖아요~nhắc điều người nghe đã biết|끝날까요~phỏng đoán tương lai|Đã kết thúc rồi á?"),
    G("V/A-대요 · N(이)래요", "nghe nói (rút gọn -다고 해요)", "Truyền đạt thông tin nghe được: 내일 비가 온대요, 저 가게가 맛있대요.",
      ["이번 주말에 할인 행사를 한대요.=Nghe nói cuối tuần này có giảm giá.", "신청은 금요일까지래요.=Nghe nói hạn đăng ký đến thứ Sáu."],
      "뉴스에서 내일 비가 ___.|온대요|오대요~động từ dùng -ㄴ/는대요 (온대요)|오래요~-(으)래요 là thuật lại MỆNH LỆNH (bảo đến)|오재요~thuật lại lời rủ|Bản tin nói mai trời mưa."),
  ]),

  L(4, 5, "취직", "Xin việc",
    "취직하다:xin được việc|이력서:sơ yếu lý lịch|자기소개서:bản giới thiệu bản thân|면접:phỏng vấn|지원하다:ứng tuyển|합격하다:đỗ|경력:kinh nghiệm|채용:tuyển dụng|연봉:lương năm|회사원:nhân viên công ty", [
    G("V-자마자", "ngay sau khi", "Việc sau xảy ra ngay lập tức: 졸업하자마자 취직했어요.",
      ["졸업하자마자 회사에 들어갔어요.=Vừa tốt nghiệp tôi đã vào công ty.", "합격 소식을 듣자마자 부모님께 전화했어요.=Vừa nghe tin đỗ tôi gọi ngay cho bố mẹ."],
      "면접이 ___ 친구에게 연락했어요.|끝나자마자|끝나도록~= để kết thúc / đến mức, không phải \"ngay sau khi\"|끝나면서~= vừa… vừa|끝나도~= dù kết thúc|Phỏng vấn vừa xong tôi liền liên lạc với bạn."),
    G("V-아/어 놓다 · 두다", "làm sẵn, để sẵn", "Làm trước và giữ nguyên kết quả: 이력서를 미리 써 놓았어요.",
      ["면접 전에 질문을 정리해 놓았어요.=Trước phỏng vấn tôi đã sắp xếp sẵn câu hỏi.", "정장을 미리 사 두었어요.=Tôi đã mua sẵn com-lê."],
      "내일 면접이라서 옷을 미리 ___ 놓았어요.|다려|다리고~-고 놓다 sai cấu trúc|다리는~-는 không đi với 놓다|다릴~-(으)ㄹ không đi với 놓다|Mai phỏng vấn nên tôi đã là sẵn quần áo."),
  ]),

  L(4, 6, "고장", "Hư hỏng",
    "고장 나다:hỏng|수리하다:sửa chữa|서비스 센터:trung tâm bảo hành|무상 수리:sửa miễn phí|보증 기간:thời hạn bảo hành|작동하다:hoạt động|화면:màn hình|깨지다:vỡ|켜지다:bật lên|꺼지다:tắt", [
    G("Bị động -이/히/리/기-", "bị, được (bị động)", "보다 → 보이다, 닫다 → 닫히다, 열다 → 열리다, 끊다 → 끊기다.",
      ["갑자기 문이 안 열려요.=Đột nhiên cửa không mở được.", "통화 중에 전화가 끊겼어요.=Đang nói chuyện thì điện thoại bị ngắt."],
      "바람 때문에 창문이 ___.|닫혔어요|닫았어요~닫다 là chủ động (ai đó đóng); cửa tự BỊ đóng phải dùng 닫히다|닫게 했어요~là sai khiến|닫아 줬어요~= đóng giúp|Vì gió nên cửa sổ bị đóng lại."),
    G("V-아/어지다 (bị động)", "được, bị (trở nên)", "Bị động với động từ không có dạng -이/히/리/기: 만들다 → 만들어지다, 고치다 → 고쳐지다.",
      ["컴퓨터가 갑자기 꺼졌어요.=Máy tính bỗng tắt.", "이 제품은 한국에서 만들어졌어요.=Sản phẩm này được sản xuất ở Hàn."],
      "수리한 후에 냉장고가 잘 ___.|고쳐졌어요|고쳤어요~chủ động (ai đó sửa); câu nói cái tủ lạnh ĐƯỢC sửa|고치게 됐어요~= rốt cuộc (tôi) phải sửa|고칠게요~lời hứa|Sau khi sửa, tủ lạnh đã được sửa tốt."),
  ]),

  L(4, 7, "명절", "Ngày lễ Tết",
    "설날:Tết âm lịch|추석:Tết Trung thu|차례를 지내다:cúng tổ tiên|세배하다:lạy chào năm mới|세뱃돈:tiền mừng tuổi|송편:bánh songpyeon|떡국:canh bánh gạo|고향:quê hương|친척:họ hàng|한복:hanbok", [
    G("V-곤 하다", "thường hay (thói quen trong quá khứ hoặc lặp lại)", "어릴 때 설날마다 떡국을 먹곤 했어요.",
      ["어릴 때 추석에 송편을 만들곤 했어요.=Hồi nhỏ Trung thu tôi hay làm bánh songpyeon.", "명절에는 친척들이 모이곤 해요.=Ngày lễ họ hàng thường tụ họp."],
      "어렸을 때 할머니 댁에서 세배를 ___ 했어요.|하곤|하고~-고 하다 không mang nghĩa \"thường hay\"|해서~-아서 không đi với 하다|할까~-(으)ㄹ까 하다 = định|Hồi nhỏ tôi thường lạy chào năm mới ở nhà bà."),
    G("N 때마다", "mỗi khi", "명절 때마다 고향에 가요.",
      ["설날 때마다 한복을 입어요.=Mỗi dịp Tết tôi mặc hanbok.", "추석 때마다 길이 막혀요.=Mỗi dịp Trung thu đường lại tắc."],
      "명절 ___ 고향에 내려가요.|때마다|때만~= chỉ vào lúc đó, không có nghĩa \"mỗi\"|마다 때~sai trật tự|때까지~= cho đến lúc|Mỗi dịp lễ tôi đều về quê."),
  ]),

  L(4, 8, "여가 생활", "Hoạt động giải trí",
    "여가:thời gian rảnh|즐기다:tận hưởng|동호회:hội nhóm sở thích|공연:buổi biểu diễn|전시회:triển lãm|낚시:câu cá|여유:thong thả|활동적:năng động|휴식:nghỉ ngơi|추천하다:giới thiệu", [
    G("V-(으)ㄹ 만하다", "đáng để", "Đáng làm, có giá trị: 이 공연은 볼 만해요.",
      ["그 전시회는 가 볼 만해요.=Triển lãm đó đáng để đi xem.", "이 책은 읽을 만해요.=Cuốn sách này đáng đọc."],
      "그 영화는 한 번 ___ 만해요.|볼|보는~cấu trúc là -(으)ㄹ 만하다|봐서~-아서 không đi với 만|본~-(으)ㄴ không đi với 만하다|Phim đó đáng xem một lần."),
    G("V-다(가) 보니(까)", "làm… mãi thì nhận ra", "Sau khi làm lặp lại, phát hiện/có kết quả: 매일 운동하다 보니까 건강해졌어요.",
      ["주말마다 등산하다 보니 산을 좋아하게 됐어요.=Cuối tuần nào cũng leo núi nên dần thích núi.", "기타를 치다 보니 실력이 늘었어요.=Chơi guitar mãi thì trình độ tiến bộ."],
      "동호회 활동을 계속 ___ 친구가 많아졌어요.|하다 보니까|하니까~chỉ là \"vì\", mất nghĩa \"làm mãi rồi nhận ra\"|하자마자~= ngay sau khi|하려면~= nếu định|Cứ tham gia hội nhóm mãi thì có nhiều bạn hơn."),
  ]),

  L(4, 9, "직장", "Nơi làm việc",
    "직장:nơi làm việc|상사:cấp trên|부하 직원:cấp dưới|회의:cuộc họp|출근하다:đi làm|퇴근하다:tan làm|야근하다:làm thêm giờ|출장:công tác|승진하다:thăng chức|보고서:báo cáo", [
    G("V-(으)래요", "(ai đó) bảo là (rút gọn -(으)라고 해요)", "Truyền đạt mệnh lệnh: 부장님이 보고서를 내일까지 내래요.",
      ["팀장님이 회의실로 오래요.=Trưởng nhóm bảo đến phòng họp.", "사장님이 일찍 퇴근하래요.=Giám đốc bảo tan làm sớm."],
      "부장님이 이 서류를 빨리 ___.|보내래요|보낸대요~là thuật lại câu KỂ (nói là sẽ gửi)|보내재요~thuật lại lời rủ|보내냬요~thuật lại câu hỏi|Trưởng phòng bảo gửi tài liệu này nhanh."),
    G("V-재요", "(ai đó) rủ là (rút gọn -자고 해요)", "Truyền đạt lời rủ: 동료가 같이 점심 먹재요.",
      ["동료가 퇴근 후에 한잔하재요.=Đồng nghiệp rủ sau giờ làm đi uống một chút.", "팀원들이 주말에 등산 가재요.=Mọi người trong nhóm rủ cuối tuần đi leo núi."],
      "선배가 오늘 같이 야근___.|하재요|하래요~thuật lại MỆNH LỆNH; \"같이\" cho thấy là lời rủ|한대요~thuật lại câu kể|하냬요~thuật lại câu hỏi|Tiền bối rủ hôm nay cùng làm thêm giờ."),
  ]),

  L(4, 10, "절약", "Tiết kiệm",
    "절약하다:tiết kiệm|아끼다:dè sẻn|낭비하다:lãng phí|저축하다:để dành tiền|가계부:sổ chi tiêu|용돈:tiền tiêu vặt|중고:đồ cũ|할인 쿠폰:phiếu giảm giá|에너지:năng lượng|공과금:tiền điện nước", [
    G("V/A-(으)ㄹ수록", "càng… càng", "Thường đi với -(으)면: 아끼면 아낄수록 돈이 모여요.",
      ["물건은 많을수록 정리가 힘들어요.=Đồ càng nhiều thì càng khó sắp xếp.", "절약하면 할수록 저축이 늘어요.=Càng tiết kiệm thì tiền để dành càng tăng."],
      "가계부를 ___ 돈을 덜 쓰게 돼요.|쓸수록|쓰면서~= vừa… vừa|써서~= vì/rồi|쓰는데~= mà|Càng ghi sổ chi tiêu thì càng tiêu ít tiền."),
    G("V-아/어 봤자", "dù có… thì cũng (vô ích)", "Làm gì cũng không có tác dụng: 지금 후회해 봤자 소용없어요.",
      ["지금 아껴 봤자 큰 도움이 안 돼요.=Giờ có tiết kiệm thì cũng chẳng giúp nhiều.", "말해 봤자 안 들어요.=Có nói thì cũng không nghe."],
      "이미 돈을 다 썼어요. 지금 ___ 소용없어요.|후회해 봤자|후회하면서~= vừa hối hận vừa|후회해서~= vì hối hận|후회하자마자~= ngay sau khi hối hận|Đã tiêu hết tiền rồi. Giờ có hối hận cũng vô ích."),
  ]),

  L(4, 11, "결혼", "Hôn nhân",
    "결혼하다:kết hôn|결혼식:lễ cưới|신랑:chú rể|신부:cô dâu|청첩장:thiệp cưới|축의금:tiền mừng cưới|신혼여행:tuần trăng mật|부부:vợ chồng|연애하다:yêu đương|프러포즈:cầu hôn", [
    G("V/A-다면", "nếu (giả định khó xảy ra)", "Giả định mạnh hơn -(으)면: 다시 태어난다면…",
      ["결혼한다면 바닷가에서 결혼식을 하고 싶어요.=Nếu kết hôn, tôi muốn làm lễ cưới ở bờ biển.", "돈이 많다면 세계 여행을 할 거예요.=Nếu có nhiều tiền tôi sẽ đi du lịch thế giới."],
      "다시 태어___ 또 당신과 결혼할 거예요.|난다면|나서~= vì/rồi|나도~= dù|나거든~-거든 = nếu (thường + mệnh lệnh), không hợp giả định|Nếu được sinh ra lần nữa, anh vẫn sẽ cưới em."),
    G("V/A-(으)ㄹ 텐데", "chắc là… vậy mà/nên", "Phỏng đoán làm bối cảnh: 바쁠 텐데 와 줘서 고마워요.",
      ["바쁘실 텐데 결혼식에 와 주셔서 감사합니다.=Chắc anh chị bận, vậy mà vẫn đến dự lễ cưới, xin cảm ơn.", "신혼여행 가면 좋을 텐데요.=Đi tuần trăng mật chắc sẽ vui lắm."],
      "먼 길 오시느라 ___ 좀 쉬세요.|피곤하실 텐데|피곤하시니까요~thừa 요 giữa câu|피곤하셔서요~thừa 요|피곤하실까~câu hỏi, không nối câu|Đi đường xa chắc là mệt, hãy nghỉ một chút."),
  ]),

  L(4, 12, "사건과 사고", "Sự cố và tai nạn",
    "사고:tai nạn|사건:vụ việc|교통사고:tai nạn giao thông|부딪치다:va chạm|다치다:bị thương|도둑:trộm|신고하다:trình báo|경찰:cảnh sát|목격자:nhân chứng|조심하다:cẩn thận", [
    G("V-다가", "đang… thì (chuyển sang việc khác)", "Hành động bị gián đoạn: 길을 걷다가 넘어졌어요.",
      ["운전하다가 졸아서 사고가 날 뻔했어요.=Đang lái xe thì buồn ngủ nên suýt gây tai nạn.", "길을 건너다가 친구를 만났어요.=Đang qua đường thì gặp bạn."],
      "휴대폰을 ___ 계단에서 넘어졌어요.|보다가|보고~-고 = xong rồi; ý câu là ĐANG xem thì ngã|봐서~= vì|보려고~= để|Đang xem điện thoại thì ngã ở cầu thang."),
    G("V-도록", "để (cho), sao cho", "Mục đích/mức độ: 사고가 나지 않도록 조심하세요.",
      ["사고가 나지 않도록 천천히 운전하세요.=Hãy lái chậm để không xảy ra tai nạn.", "모두 들을 수 있도록 크게 말해 주세요.=Hãy nói to để mọi người đều nghe được."],
      "다치지 ___ 안전모를 쓰세요.|않도록|않으면~= nếu không|않아서~= vì không|않고~= mà không|Hãy đội mũ bảo hiểm để không bị thương."),
  ]),

  L(4, 13, "교육제도", "Chế độ giáo dục",
    "교육:giáo dục|초등학교:tiểu học|중학교:trung học cơ sở|고등학교:trung học phổ thông|대학교:đại học|입학하다:nhập học|졸업하다:tốt nghiệp|학원:trung tâm học thêm|수능:kỳ thi đại học Hàn|의무 교육:giáo dục bắt buộc", [
    G("V/A-(으)며", "và, đồng thời (văn viết)", "Văn viết của -고 / -(으)면서: 한국은 교육열이 높으며 학원이 많다.",
      ["그 학교는 역사가 깊으며 유명하다.=Trường đó có lịch sử lâu đời và nổi tiếng.", "학생들은 공부하며 아르바이트도 한다.=Sinh viên vừa học vừa làm thêm."],
      "(văn viết) 한국의 초등학교는 6년이___ 중학교는 3년이다.|며|면~-(으)면 = nếu|라서~= vì|지만~= nhưng; hai vế là liệt kê, không đối lập|Tiểu học Hàn là 6 năm, còn THCS là 3 năm."),
    G("N에 대해(서) · N에 대한", "về (vấn đề)", "Chủ đề được nói/nghĩ tới: 교육 제도에 대해 이야기해요.",
      ["한국의 교육 제도에 대해 발표했어요.=Tôi thuyết trình về chế độ giáo dục Hàn.", "입시에 대한 스트레스가 커요.=Áp lực về thi cử rất lớn."],
      "베트남의 대학 입시___ 대해 알고 싶어요.|에|를~cấu trúc cố định là N에 대해|와~sai cấu trúc|로~sai cấu trúc|Tôi muốn biết về kỳ thi đại học ở Việt Nam."),
  ]),

  L(4, 14, "생활과 환경", "Đời sống và môi trường",
    "환경:môi trường|오염:ô nhiễm|재활용:tái chế|일회용품:đồ dùng một lần|미세먼지:bụi mịn|에너지를 절약하다:tiết kiệm năng lượng|지구 온난화:trái đất nóng lên|보호하다:bảo vệ|줄이다:giảm|자연:tự nhiên", [
    G("V-자", "vừa… thì (ngay lúc đó)", "Việc trước vừa xảy ra thì việc sau xảy ra: 비가 그치자 하늘이 맑아졌다.",
      ["창문을 열자 시원한 바람이 들어왔어요.=Vừa mở cửa sổ thì gió mát ùa vào.", "봄이 되자 꽃이 피었어요.=Vừa sang xuân thì hoa nở."],
      "비가 ___ 미세먼지가 줄었어요.|오자|오면서~= vừa… vừa (đồng thời), không phải \"vừa… thì\"|오도록~= để|오다가~= đang thì|Vừa có mưa thì bụi mịn đã giảm."),
    G("V/A-(으)ㄴ/는 반면(에)", "trong khi, ngược lại", "Đối lập hai mặt: 편리한 반면에 환경을 오염시켜요.",
      ["일회용품은 편리한 반면에 환경에 나빠요.=Đồ dùng một lần tiện lợi nhưng ngược lại có hại cho môi trường.", "도시는 편리한 반면 공기가 안 좋아요.=Thành phố tiện lợi nhưng không khí không tốt."],
      "자동차는 빠른 ___ 공기를 오염시켜요.|반면에|덕분에~= nhờ (nghĩa tích cực), không phải đối lập|대로~= theo như|만큼~= bằng|Ô tô thì nhanh, nhưng ngược lại làm ô nhiễm không khí."),
  ]),

  L(4, 15, "옛날이야기", "Truyện cổ tích",
    "옛날:ngày xưa|이야기:câu chuyện|호랑이:con hổ|토끼:con thỏ|욕심:lòng tham|착하다:hiền lành|벌을 받다:bị phạt|복을 받다:được phúc|교훈:bài học|전래 동화:truyện dân gian", [
    G("V/A-았/었었-", "đã từng (giờ không còn)", "Nhấn mạnh việc trong quá khứ đã kết thúc, khác với hiện tại.",
      ["옛날에 이 마을에 호랑이가 살았었어요.=Ngày xưa ở làng này đã từng có hổ sống.", "어릴 때는 동화를 좋아했었어요.=Hồi nhỏ tôi từng thích truyện cổ tích."],
      "(bây giờ không còn) 예전에는 여기에 큰 나무가 ___.|있었었어요|있어요~hiện tại, trái với \"ngày trước\"|있을 거예요~tương lai|있겠어요~phỏng đoán|Ngày trước ở đây đã từng có một cái cây lớn."),
    G("V-았/었다가", "đã… rồi lại (đổi trạng thái)", "Làm việc thứ nhất xong rồi chuyển sang việc ngược lại/khác: 문을 열었다가 닫았어요.",
      ["호랑이가 마을에 왔다가 돌아갔어요.=Con hổ đến làng rồi lại quay về.", "옷을 샀다가 바꿨어요.=Tôi mua áo rồi lại đổi."],
      "토끼가 집에 ___ 다시 나갔어요.|들어왔다가|들어오다가~-다가 (không -았/었) = đang vào thì; câu ý là vào XONG rồi lại ra|들어와서~= vào rồi (ở lại)|들어오면~= nếu|Con thỏ vào nhà rồi lại đi ra."),
  ]),
];
