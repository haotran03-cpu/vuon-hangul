import { G, L } from "./dsl";

// QUYỂN 1 — SƠ CẤP 1 (15 bài). Bài 1–6 dùng từ vựng có sẵn của Khu 1 (T1…T6).
export const BOOK1 = [
  L(1, 1, "소개", "Giới thiệu", "T1", [
    G("N입니다 / N입니까?", "là N (trang trọng)", "Đuôi câu trang trọng dùng khi giới thiệu, phát biểu. Câu hỏi dùng 입니까?, không phân biệt patchim.",
      ["저는 학생입니다.=Tôi là học sinh.", "이분은 선생님입니까?=Vị này là giáo viên phải không?"],
      "저는 베트남 사람___.|입니다|입니까~là đuôi câu HỎI, câu này là câu kể|예요~vừa sai patchim (사람 có patchim phải là 이에요) vừa không phải dạng trang trọng|있습니다~= có/ở, không phải \"là\"|(Trang trọng) Tôi là người Việt Nam."),
    G("N은/는", "tiểu từ chủ đề (thì, là)", "Đánh dấu chủ đề câu. Có patchim + 은, không có patchim + 는.",
      ["제 이름은 하오입니다.=Tên tôi là Hào.", "저는 대학생입니다.=Tôi là sinh viên."],
      "선생님___ 한국 사람입니다.|은|는~dùng sau danh từ không có patchim; 선생님 có patchim ㅁ|을~là tiểu từ tân ngữ|에~chỉ nơi chốn, thời gian|Thầy giáo là người Hàn Quốc."),
  ], ["g01", "g02"]),

  L(1, 2, "학교", "Trường học", "T2", [
    G("이 / 그 / 저", "này / đó / kia", "이 = gần người nói, 그 = gần người nghe (hoặc đã nhắc tới), 저 = xa cả hai. 이것 = cái này, 그것 = cái đó, 저것 = cái kia.",
      ["이것은 책이에요.=Cái này là sách.", "저 사람은 누구예요?=Người kia là ai?"],
      "(chỉ cái bút ở tay mình) ___은 볼펜이에요.|이것|저것~chỉ vật ở XA cả hai người|그것~chỉ vật gần người NGHE|거기~nghĩa là \"ở đó\" (nơi chốn), không phải đồ vật|Cái này (trên tay tôi) là bút bi."),
    G("N이/가 있어요 / 없어요", "có / không có; ở", "N이/가 있어요 = có N. Kết hợp vị trí: N에 있어요 = ở N.",
      ["교실에 칠판이 있어요.=Trong lớp có bảng.", "도서관이 어디에 있어요?=Thư viện ở đâu?"],
      "가방 안에 책___ 있어요.|이|가~dùng sau từ không có patchim; 책 có patchim ㄱ|을~있다 không đi với tân ngữ 을/를|에서~chỉ nơi hành động, không dùng làm chủ ngữ|Trong cặp có sách."),
    G("N이/가 아니에요", "không phải là N", "Phủ định của 이에요/예요: có patchim + 이 아니에요, không có patchim + 가 아니에요.",
      ["저는 선생님이 아니에요.=Tôi không phải là giáo viên.", "이것은 사과가 아니에요.=Cái này không phải quả táo."],
      "저는 의사___ 아니에요.|가|이~dùng sau patchim; 의사 kết thúc nguyên âm|는~아니에요 cần 이/가 đứng trước danh từ|를~아니에요 không đi với tân ngữ|Tôi không phải là bác sĩ."),
  ], ["g03"]),

  L(1, 3, "일상생활", "Sinh hoạt hằng ngày", "T3", [
    G("V/A-아요/어요", "đuôi câu lịch sự thân mật", "ㅏ/ㅗ → 아요; còn lại → 어요; 하다 → 해요.",
      ["저는 밥을 먹어요.=Tôi ăn cơm.", "친구를 만나요.=Tôi gặp bạn."],
      "저는 매일 운동___.|해요|하요~하다 luôn thành 해요|했어요~là quá khứ, câu nói thói quen mỗi ngày|하세요~là lời mời/kính ngữ|Ngày nào tôi cũng tập thể dục."),
    G("N을/를", "tiểu từ tân ngữ", "Thứ chịu tác động của động từ. Có patchim + 을, không có patchim + 를.",
      ["커피를 마셔요.=Tôi uống cà phê.", "책을 읽어요.=Tôi đọc sách."],
      "저는 우유___ 마셔요.|를|을~dùng sau patchim; 우유 kết thúc nguyên âm|가~sữa là thứ được uống, không phải chủ ngữ|에~chỉ nơi chốn|Tôi uống sữa."),
    G("N에서", "ở, tại (nơi diễn ra hành động)", "Dùng với động từ hành động: học, ăn, làm… ở đâu.",
      ["학교에서 공부해요.=Tôi học ở trường.", "식당에서 점심을 먹어요.=Tôi ăn trưa ở nhà ăn."],
      "집___ 텔레비전을 봐요.|에서|에~에 dùng với đi/đến/có ở; \"xem TV\" là hành động nên dùng 에서|을~câu đã có tân ngữ 텔레비전을|가~nhà không phải chủ ngữ|Tôi xem TV ở nhà."),
  ], ["g04", "g06"]),

  L(1, 4, "날짜와 요일", "Ngày và thứ", "T4", [
    G("Số Hán-Hàn 일, 이, 삼…", "đếm ngày, tháng, năm, tiền, số điện thoại", "일 이 삼 사 오 육 칠 팔 구 십, 백 (100), 천 (1.000), 만 (10.000). Tháng 6 = 유월, tháng 10 = 시월 (đặc biệt).",
      ["오늘은 5월 15일이에요.=Hôm nay là ngày 15 tháng 5.", "제 생일은 시월 이십일이에요.=Sinh nhật tôi là ngày 20 tháng 10."],
      "(tháng 6) 제 생일은 ___ 십일이에요.|유월|육월~tháng 6 đọc và viết đặc biệt là 유월|여섯 월~ngày tháng dùng số Hán-Hàn, không dùng số thuần Hàn|오월~là tháng 5|Sinh nhật tôi là ngày 10 tháng 6."),
    G("N에 (thời gian)", "vào, lúc", "Gắn sau từ chỉ thời gian: 월요일에, 3시에, 주말에. Không dùng với 오늘, 내일, 어제.",
      ["토요일에 친구를 만나요.=Thứ Bảy tôi gặp bạn.", "아침 8시에 수업이 있어요.=Lúc 8 giờ sáng có giờ học."],
      "금요일___ 영화를 봐요.|에|에서~chỉ nơi chốn, không dùng với thời gian|을~thứ Sáu không phải tân ngữ|는 에~thừa tiểu từ|Thứ Sáu tôi xem phim."),
    G("N와/과 · N하고", "và, với", "Nối hai danh từ. Không patchim + 와, có patchim + 과; 하고 dùng khi nói chuyện.",
      ["빵과 우유를 사요.=Tôi mua bánh mì và sữa.", "친구하고 같이 가요.=Tôi đi cùng bạn."],
      "책___ 공책이 있어요.|과|와~dùng sau từ KHÔNG có patchim; 책 có patchim|이랑 과~thừa, chỉ cần một tiểu từ nối|를~tiểu từ tân ngữ, không nối danh từ|Có sách và vở."),
  ]),

  L(1, 5, "하루 일과", "Công việc trong ngày", "T5", [
    G("Số thuần Hàn + 시", "nói giờ", "Giờ dùng số thuần Hàn: 한 시, 두 시, 세 시, 네 시… (하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네). Phút dùng số Hán-Hàn: 삼십 분.",
      ["지금 세 시 삼십 분이에요.=Bây giờ là 3 giờ 30 phút.", "열 시에 자요.=Tôi ngủ lúc 10 giờ."],
      "(4 giờ) 지금 ___ 시예요.|네|사~giờ phải dùng số thuần Hàn (네), không dùng số Hán-Hàn|넷~đứng trước 시 phải rút gọn thành 네|넷째~là \"thứ tư\" (số thứ tự)|Bây giờ là 4 giờ."),
    G("V-고", "và, rồi (nối hai hành động)", "Gắn vào gốc động từ: 먹다 → 먹고. Thì của câu đặt ở động từ cuối.",
      ["세수를 하고 아침을 먹어요.=Tôi rửa mặt rồi ăn sáng.", "숙제를 하고 잤어요.=Tôi làm bài tập rồi đi ngủ."],
      "일어나___ 샤워를 해요.|고|면~-(으)면 = nếu, không phải trình tự hành động|지만~= nhưng, hai việc không trái ngược|를~tiểu từ tân ngữ, không nối động từ|Tôi thức dậy rồi tắm."),
  ], ["g05"]),

  L(1, 6, "주말", "Cuối tuần", "T6", [
    G("V/A-았/었어요", "quá khứ", "ㅏ/ㅗ → 았어요; còn lại → 었어요; 하다 → 했어요.",
      ["주말에 등산을 했어요.=Cuối tuần tôi đã đi leo núi.", "어제 친구를 만났어요.=Hôm qua tôi đã gặp bạn."],
      "지난 주말에 집에서 ___.|쉬었어요|쉬어요~là hiện tại, câu nói \"cuối tuần trước\"|쉴 거예요~là tương lai|쉬았어요~nguyên âm gốc ㅟ không phải ㅏ/ㅗ nên dùng 었|Cuối tuần trước tôi nghỉ ở nhà."),
    G("안 + V/A", "không (phủ định ngắn)", "Đặt 안 trước động/tính từ. Với N하다: N 안 하다 (공부 안 해요).",
      ["오늘은 학교에 안 가요.=Hôm nay tôi không đi học.", "저는 운동을 안 해요.=Tôi không tập thể dục."],
      "저는 커피를 ___.|안 마셔요|마셔 안요~안 phải đứng TRƯỚC động từ|안 마시어요요~chia sai, thừa 요|없어요 마셔~sai trật tự, 없다 không dùng để phủ định động từ|Tôi không uống cà phê."),
  ], ["g07", "g09"]),

  L(1, 7, "물건 사기", "Mua hàng",
    "얼마예요:bao nhiêu tiền|개:cái (đơn vị)|병:chai|잔:cốc, ly|권:quyển|켤레:đôi (giày, tất)|비싸다:đắt|싸다:rẻ|주세요:xin cho tôi|가게:cửa hàng|손님:khách|원:won (tiền Hàn)", [
    G("Số thuần Hàn + đơn vị", "đếm đồ vật", "Danh từ + số thuần Hàn + đơn vị: 사과 세 개, 커피 두 잔, 책 한 권. 하나/둘/셋/넷 → 한/두/세/네 khi đứng trước đơn vị.",
      ["사과 세 개 주세요.=Cho tôi 3 quả táo.", "콜라 두 병 있어요?=Có 2 chai cola không?"],
      "(2 cốc) 커피 ___ 잔 주세요.|두|둘~đứng trước đơn vị phải rút gọn thành 두|이~đếm đồ vật bằng đơn vị dùng số thuần Hàn|두 개~đã có đơn vị 잔 (cốc), không thêm 개|Cho tôi 2 cốc cà phê."),
    G("V-고 싶다", "muốn (làm gì)", "Gắn vào gốc động từ: 사다 → 사고 싶어요. Nói về người khác (ngôi 3) dùng -고 싶어하다.",
      ["새 신발을 사고 싶어요.=Tôi muốn mua giày mới.", "뭐 먹고 싶어요?=Bạn muốn ăn gì?"],
      "주말에 영화를 ___.|보고 싶어요|봤어요~là quá khứ (đã xem), không nói mong muốn|보세요~là lời đề nghị \"hãy xem\"|보지 않아요~là phủ định (không xem)|Cuối tuần tôi MUỐN xem phim."),
    G("N은/는 (đối chiếu)", "còn… thì", "Dùng 은/는 để so sánh, đối chiếu hai đối tượng: 사과는 싸요. 배는 비싸요.",
      ["이 가방은 싸요. 저 가방은 비싸요.=Cặp này rẻ. Cặp kia đắt.", "커피는 마셔요. 술은 안 마셔요.=Cà phê thì tôi uống. Rượu thì không."],
      "고기는 좋아해요. 생선___ 안 좋아해요.|은|이~이/가 không mang nghĩa đối chiếu \"còn… thì\"|를~tân ngữ thường, không nhấn sự đối lập|는~dùng sau từ không patchim; 생선 có patchim ㄴ|Thịt thì tôi thích. Còn cá thì không thích."),
  ]),

  L(1, 8, "음식", "Thức ăn",
    "김치:kim chi|불고기:thịt nướng bulgogi|비빔밥:cơm trộn|냉면:mì lạnh|맵다:cay|짜다:mặn|달다:ngọt|맛있다:ngon|맛없다:không ngon|메뉴:thực đơn|주문하다:gọi món|숟가락:thìa", [
    G("V-(으)세요", "hãy…, xin mời… (đề nghị lịch sự)", "Không patchim + 세요, có patchim + 으세요. 먹다/마시다 → 드세요 (kính ngữ).",
      ["여기에 앉으세요.=Mời ngồi đây.", "천천히 드세요.=Mời ăn từ từ."],
      "(mời khách) 이쪽으로 ___.|오세요|와요~là câu kể \"đến\", không phải lời mời|오셨어요~là quá khứ kính ngữ|올 거예요~là tương lai|Xin mời đi lối này."),
    G("V-겠어요", "sẽ (ý định), chắc là (phỏng đoán)", "Ngôi 1: ý định ngay lúc nói (저는 비빔밥을 먹겠어요). Với tính từ/ngôi 3: phỏng đoán (맛있겠어요).",
      ["저는 불고기를 먹겠어요.=Tôi sẽ ăn bulgogi.", "와, 맛있겠어요!=Ồ, trông ngon quá!"],
      "(nhìn món ăn) 와, 정말 ___!|맛있겠어요|맛있었어요~là quá khứ, mình chưa ăn|맛있으세요~kính ngữ không dùng cho đồ ăn|맛있고 싶어요~-고 싶다 không gắn với tính từ|Ồ, trông ngon thật!"),
    G("V/A-지 않다", "không (phủ định dài)", "Gắn vào gốc: 맵지 않아요 = không cay. Nghĩa giống 안 + V/A.",
      ["이 김치는 맵지 않아요.=Kim chi này không cay.", "저는 고기를 먹지 않아요.=Tôi không ăn thịt."],
      "이 냉면은 ___.|짜지 않아요|안 짜지요~-지요 là hỏi xác nhận, không phải phủ định|짜 않아요~phải có -지 trước 않다|짜지 없어요~phủ định dùng 않다, không dùng 없다|Mì lạnh này không mặn."),
  ]),

  L(1, 9, "집", "Nhà cửa",
    "방:phòng|거실:phòng khách|부엌:bếp|화장실:nhà vệ sinh|침대:giường|창문:cửa sổ|위:trên|아래:dưới|옆:bên cạnh|앞:trước|뒤:sau|넓다:rộng|좁다:hẹp", [
    G("N 위/아래/옆/앞/뒤에", "ở trên/dưới/cạnh/trước/sau N", "Danh từ + từ vị trí + 에 있어요: 책상 위에 = trên bàn.",
      ["책상 위에 컴퓨터가 있어요.=Trên bàn có máy tính.", "집 앞에 공원이 있어요.=Trước nhà có công viên."],
      "고양이가 침대 ___ 있어요.|아래에|아래에서~에서 chỉ nơi hành động; \"ở\" (있다) dùng 에|아래를~vị trí không phải tân ngữ|아래가~vị trí phải đi với 에 (침대 아래에)|Con mèo ở dưới giường."),
    G("V-(으)ㄹ까요?", "… nhé? (rủ rê, hỏi ý)", "Không patchim/ㄹ + ㄹ까요, có patchim + 을까요. Trả lời: 좋아요, -아/어요.",
      ["같이 청소할까요?=Cùng dọn dẹp nhé?", "창문을 열까요?=Tôi mở cửa sổ nhé?"],
      "주말에 같이 집에서 영화를 ___?|볼까요|봤어요~hỏi về quá khứ, không phải rủ|보세요~là lời đề nghị một chiều|보고 싶어요~nói mong muốn của mình|Cuối tuần cùng xem phim ở nhà nhé?"),
  ]),

  L(1, 10, "가족", "Gia đình",
    "할아버지:ông|할머니:bà|아버지:bố|어머니:mẹ|형:anh (em trai gọi)|오빠:anh (em gái gọi)|누나:chị (em trai gọi)|언니:chị (em gái gọi)|동생:em|부모님:bố mẹ|계시다:ở (kính ngữ của 있다)|드시다:ăn (kính ngữ)", [
    G("V/A-(으)시-", "kính ngữ (tôn trọng chủ ngữ)", "Dùng khi chủ ngữ là người lớn tuổi/bề trên: 가다 → 가세요, 읽다 → 읽으세요. Quá khứ: -(으)셨어요.",
      ["할아버지께서 신문을 읽으세요.=Ông đang đọc báo.", "어머니는 회사에 다니세요.=Mẹ tôi đi làm ở công ty."],
      "아버지께서 지금 ___.|주무세요|자요~dùng với người ngang hàng; nói về bố phải dùng kính ngữ đặc biệt 주무시다|자세요~자다 có kính ngữ riêng là 주무시다|잤어요~vừa không kính ngữ vừa là quá khứ|Bây giờ bố tôi đang ngủ."),
    G("N께서 / 께서는", "tiểu từ chủ ngữ kính ngữ", "께서 thay cho 이/가, 께서는 thay cho 은/는 khi chủ ngữ là người bề trên.",
      ["할머니께서는 집에 계세요.=Bà tôi ở nhà.", "선생님께서 말씀하세요.=Thầy giáo đang nói."],
      "할머니___ 김치를 만드세요.|께서|가~đúng ngữ pháp nhưng thiếu tôn trọng; đã có -(으)세요 thì nên dùng 께서|를~bà là người làm, không phải tân ngữ|에게~= cho/đối với, không phải chủ ngữ|Bà tôi làm kim chi."),
  ]),

  L(1, 11, "날씨", "Thời tiết",
    "봄:mùa xuân|여름:mùa hè|가을:mùa thu|겨울:mùa đông|날씨:thời tiết|덥다:nóng|춥다:lạnh|따뜻하다:ấm|시원하다:mát|비가 오다:trời mưa|눈이 오다:tuyết rơi|바람이 불다:gió thổi", [
    G("V/A-지만", "nhưng", "Nối hai vế trái ngược. Gắn vào gốc: 춥지만, 비싸지만.",
      ["겨울은 춥지만 눈이 예뻐요.=Mùa đông lạnh nhưng tuyết đẹp.", "날씨가 덥지만 바람이 시원해요.=Trời nóng nhưng gió mát."],
      "오늘은 날씨가 ___ 바람이 많이 불어요.|좋지만|좋고~-고 = và; câu có ý trái ngược (tốt nhưng gió to)|좋아서~-아서 = vì nên, không hợp nghĩa|좋으면~-(으)면 = nếu|Hôm nay trời đẹp nhưng gió thổi mạnh."),
    G("Bất quy tắc ㅂ", "ㅂ → 우 (+ 어요 = 워요)", "덥다 → 더워요, 춥다 → 추워요, 맵다 → 매워요. Ngoại lệ (quy tắc): 좁다 → 좁아요, 입다 → 입어요.",
      ["여름은 너무 더워요.=Mùa hè nóng quá.", "오늘은 추웠어요.=Hôm nay trời đã lạnh."],
      "오늘은 정말 ___.|추워요|춥어요~춥다 là bất quy tắc ㅂ, ㅂ biến thành 워|추와요~ㅂ → 우 rồi + 어요 = 워요, không phải 와요|춥요~phải chia -어요|Hôm nay thật lạnh."),
    G("V/A-(으)ㄹ 거예요 (phỏng đoán)", "chắc là sẽ", "Ngoài nghĩa dự định, còn dùng để đoán: 내일은 비가 올 거예요.",
      ["내일은 비가 올 거예요.=Mai chắc trời sẽ mưa.", "주말에는 따뜻할 거예요.=Cuối tuần chắc sẽ ấm."],
      "하늘이 어두워요. 곧 비가 ___.|올 거예요|왔어요~là quá khứ, trời chưa mưa|와요~câu đang đoán điều sắp xảy ra|오세요~lời mời/kính ngữ|Trời tối rồi. Sắp mưa đấy."),
  ], ["g10", "g11", "g08"]),

  L(1, 12, "전화", "Điện thoại",
    "전화번호:số điện thoại|전화하다:gọi điện|전화를 받다:nghe máy|문자:tin nhắn|여보세요:alô|잠깐만요:chờ chút|바꿔 주다:chuyển máy|통화 중:đang bận máy|나중에:sau này, lát nữa|휴대폰:điện thoại di động", [
    G("V-(으)려고 하다", "định (làm gì)", "Nói dự định: 전화하려고 해요. Có patchim + 으려고 하다.",
      ["저녁에 친구에게 전화하려고 해요.=Tối nay tôi định gọi cho bạn.", "새 휴대폰을 사려고 해요.=Tôi định mua điện thoại mới."],
      "내일 엄마한테 문자를 ___.|보내려고 해요|보냈어요~là quá khứ, đã gửi rồi|보내려고 했어요요~thừa đuôi|보내세요~lời đề nghị người khác làm|Mai tôi định nhắn tin cho mẹ."),
    G("못 + V", "không thể", "Không làm được vì lý do khách quan (khác 안 = không muốn). Với N하다: N 못 하다.",
      ["바빠서 전화를 못 받았어요.=Vì bận nên tôi không nghe máy được.", "저는 수영을 못 해요.=Tôi không biết bơi."],
      "(máy hết pin) 그래서 전화를 ___ 했어요.|못|안~안 = không MUỐN làm; câu này là KHÔNG THỂ vì hết pin|없~없 không đứng trước động từ để phủ định|아니~아니 không phủ định động từ|Vì vậy tôi không gọi điện được."),
  ]),

  L(1, 13, "생일", "Sinh nhật",
    "생일:sinh nhật|선물:quà|파티:bữa tiệc|케이크:bánh kem|축하하다:chúc mừng|초대하다:mời|받다:nhận|꽃:hoa|미역국:canh rong biển|카드:thiệp|촛불:nến|나이:tuổi", [
    G("V/A-아/어서 (lý do)", "vì… nên", "Vế trước là lý do. Không dùng với câu mệnh lệnh/rủ rê, và không chia quá khứ ở vế trước.",
      ["생일이어서 케이크를 샀어요.=Vì là sinh nhật nên tôi mua bánh kem.", "선물을 받아서 기뻐요.=Nhận được quà nên tôi vui."],
      "친구가 생일 파티에 ___ 너무 좋았어요.|와서|왔어서~vế trước của -아/어서 không chia quá khứ|오고~-고 chỉ liệt kê, không nêu lý do|오지만~= nhưng, không hợp nghĩa|Vì bạn đến dự tiệc sinh nhật nên tôi rất vui."),
    G("N에게 / 한테 · N께", "cho, đến (ai)", "Chỉ người nhận: 친구에게 선물을 줘요. 한테 dùng khi nói, 께 là kính ngữ (드리다 đi cùng).",
      ["동생에게 꽃을 줬어요.=Tôi đã tặng hoa cho em.", "할머니께 카드를 드렸어요.=Tôi đã tặng thiệp cho bà."],
      "어머니___ 선물을 드렸어요.|께|에~에 dùng cho nơi chốn/vật, người thì dùng 에게/께|에서~chỉ nơi hành động|를~câu đã có tân ngữ 선물을|Tôi đã tặng quà cho mẹ."),
  ]),

  L(1, 14, "취미", "Sở thích",
    "취미:sở thích|운동:thể thao|수영:bơi|등산:leo núi|노래:bài hát|그림:tranh|사진을 찍다:chụp ảnh|요리:nấu ăn|좋아하다:thích|잘하다:giỏi|기타를 치다:chơi guitar|게임:trò chơi", [
    G("V-(으)ㄹ 수 있다 / 없다", "có thể / không thể", "Nói khả năng: 수영할 수 있어요. Có patchim + 을 수 있다.",
      ["저는 한국 노래를 부를 수 있어요.=Tôi có thể hát bài hát Hàn.", "오늘은 운동할 수 없어요.=Hôm nay tôi không thể tập thể dục."],
      "저는 피아노를 ___ 수 있어요.|칠|치는~-는 là định ngữ hiện tại, cấu trúc khả năng dùng -(으)ㄹ|쳐서~-아/어서 là liên từ \"vì/rồi\"|치고~-고 là \"và\"|Tôi có thể chơi piano."),
    G("V-는 것", "việc… (biến động từ thành danh từ)", "취미는 V-는 것이에요 = sở thích là việc V.",
      ["제 취미는 사진을 찍는 것이에요.=Sở thích của tôi là chụp ảnh.", "요리하는 것을 좋아해요.=Tôi thích nấu ăn."],
      "제 취미는 영화를 ___ 것이에요.|보는|본~-(으)ㄴ là định ngữ QUÁ KHỨ; sở thích dùng hiện tại -는|볼~-(으)ㄹ là định ngữ tương lai|보고~-고 là liên từ|Sở thích của tôi là xem phim."),
  ]),

  L(1, 15, "교통", "Giao thông",
    "버스:xe buýt|지하철:tàu điện ngầm|택시:taxi|기차:tàu hỏa|비행기:máy bay|자전거:xe đạp|타다:đi (phương tiện)|내리다:xuống xe|갈아타다:đổi tuyến|걸리다:mất (thời gian)|정류장:bến xe|역:ga", [
    G("N에서 N까지", "từ… đến…", "Chỉ khoảng cách nơi chốn (에서~까지) hoặc thời gian (부터~까지).",
      ["집에서 학교까지 30분 걸려요.=Từ nhà đến trường mất 30 phút.", "서울에서 부산까지 기차로 가요.=Từ Seoul đến Busan tôi đi tàu."],
      "하노이___ 호찌민까지 비행기로 2시간 걸려요.|에서|부터~부터 thường dùng cho THỜI GIAN; nơi chốn dùng 에서|에~에 là nơi đến, không phải điểm xuất phát|까지~까지 là điểm đến, đã có ở sau|Từ Hà Nội đến TP.HCM đi máy bay mất 2 tiếng."),
    G("N(으)로 (phương tiện)", "bằng (phương tiện)", "Không patchim/ㄹ + 로, có patchim + 으로: 버스로, 지하철로, 자전거로.",
      ["학교에 지하철로 가요.=Tôi đến trường bằng tàu điện.", "자전거로 공원에 가요.=Tôi đi xe đạp ra công viên."],
      "저는 회사에 버스___ 가요.|로|으로~으로 dùng sau patchim (trừ ㄹ); 버스 kết thúc nguyên âm|를~phương tiện không phải tân ngữ của 가다|에서~chỉ nơi xuất phát|Tôi đi làm bằng xe buýt."),
    G("V-(으)러 가다/오다", "đi/đến để (làm gì)", "Chỉ mục đích di chuyển: 밥을 먹으러 가요. Chỉ đi với 가다, 오다, 다니다.",
      ["책을 빌리러 도서관에 가요.=Tôi đến thư viện để mượn sách.", "친구를 만나러 왔어요.=Tôi đến để gặp bạn."],
      "옷을 ___ 백화점에 가요.|사러|사고~-고 = và, không nêu mục đích|사서~-아서 = rồi/vì|사려고 해요~đây là đuôi câu \"định\", không nối với 가요 như vậy|Tôi đến trung tâm thương mại để mua quần áo."),
  ]),
];
