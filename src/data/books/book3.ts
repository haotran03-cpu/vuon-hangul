import { G, L } from "./dsl";

// QUYỂN 3 — TRUNG CẤP 3 (15 bài). Chủ đề theo mục lục; ngữ pháp là các điểm trung cấp tiêu biểu của quyển,
// xếp vào bài có chủ đề phù hợp.
export const BOOK3 = [
  L(3, 1, "학교생활", "Đời sống học đường",
    "동아리:câu lạc bộ|장학금:học bổng|학기:học kỳ|수강 신청:đăng ký môn|과제:bài tập lớn|발표:thuyết trình|시험을 보다:thi|성적:thành tích|교류:giao lưu|봉사활동:hoạt động tình nguyện", [
    G("N밖에 + phủ định", "chỉ (ngoài… ra không còn)", "Luôn đi với từ phủ định (없다, 안, 못, 모르다): 한 명밖에 없어요 = chỉ có một người.",
      ["시험까지 일주일밖에 안 남았어요.=Chỉ còn một tuần nữa là thi.", "우리 동아리에는 외국인이 저밖에 없어요.=Câu lạc bộ chỉ có mình tôi là người nước ngoài."],
      "과제를 반___ 못 했어요.|밖에|만~만 dùng được với câu khẳng định; ở đây có 못 nên cần 밖에 để nhấn \"chỉ được có\"|도~= cũng|까지~= đến tận|Bài tập tôi chỉ làm được có một nửa."),
    G("V/A-게 되다", "được, bị, trở nên (do hoàn cảnh)", "Sự thay đổi không do mình chủ động quyết định: 장학금을 받게 됐어요.",
      ["이번 학기에 장학금을 받게 됐어요.=Học kỳ này tôi được nhận học bổng.", "동아리에서 친구를 사귀게 되었어요.=Nhờ câu lạc bộ mà tôi kết bạn được."],
      "교환 학생으로 한국에서 공부___ 되었어요.|하게|해서~-아서 không đi với 되다 theo nghĩa này|하기로~-기로 하다 là tự quyết định; ở đây là được chọn|하려고~= định|Tôi được sang Hàn học theo diện trao đổi."),
  ]),

  L(3, 2, "대인 관계", "Quan hệ đối nhân xử thế",
    "사귀다:kết bạn, hẹn hò|오해하다:hiểu lầm|사과하다:xin lỗi|화해하다:làm hòa|배려하다:quan tâm|고맙다:biết ơn|사이가 좋다:quan hệ tốt|다투다:cãi nhau|신뢰:tin cậy|부탁하다:nhờ vả", [
    G("N(이)라고 하다", "gọi là, tên là", "Giới thiệu tên/cách gọi: 저는 하오라고 해요 = tôi tên là Hào.",
      ["처음 뵙겠습니다. 저는 하오라고 합니다.=Hân hạnh, tôi tên là Hào.", "이 음식을 한국어로 떡이라고 해요.=Món này tiếng Hàn gọi là tteok."],
      "베트남어로 '고맙습니다'를 'cảm ơn'___ 해요.|이라고|라고~sau từ có patchim (ㄴ) phải dùng 이라고|을~sai cấu trúc|처럼~= giống như|Tiếng Việt gọi 고맙습니다 là \"cảm ơn\"."),
    G("V/A-(으)ㄴ/는 덕분에 · N 덕분에", "nhờ (có)", "Nguyên nhân tốt dẫn đến kết quả tốt: 선배 덕분에 = nhờ tiền bối.",
      ["친구가 도와준 덕분에 일을 빨리 끝냈어요.=Nhờ bạn giúp mà tôi xong việc nhanh.", "선생님 덕분에 한국어 실력이 늘었어요.=Nhờ thầy mà tiếng Hàn tiến bộ."],
      "선배가 조언해 준 ___ 오해를 풀었어요.|덕분에|때문에~때문에 thường dùng cho nguyên nhân xấu/trung tính; được giúp đỡ nên dùng 덕분에 thể hiện biết ơn|탓에~탓에 là \"tại, do lỗi\" — nghĩa tiêu cực|대신에~= thay vì|Nhờ tiền bối khuyên mà tôi giải tỏa được hiểu lầm."),
  ]),

  L(3, 3, "건강", "Sức khỏe",
    "건강하다:khỏe mạnh|규칙적:đều đặn|스트레스:căng thẳng|살이 찌다:tăng cân|살을 빼다:giảm cân|피곤하다:mệt|증상:triệu chứng|예방:phòng ngừa|습관:thói quen|영양:dinh dưỡng", [
    G("V-는 게 좋다", "nên (làm gì) thì tốt", "Khuyên: 일찍 자는 게 좋겠어요 = nên ngủ sớm.",
      ["피곤하면 푹 쉬는 게 좋아요.=Mệt thì nên nghỉ ngơi cho kỹ.", "아침을 꼭 먹는 게 좋겠어요.=Nên ăn sáng đầy đủ."],
      "감기가 심하면 병원에 ___ 게 좋겠어요.|가는|간~-(으)ㄴ là quá khứ; lời khuyên dùng -는 게 좋다|갈~-(으)ㄹ 게 có nghĩa khác (hứa)|가서~-아서 không đi với 게|Nếu cảm nặng thì nên đi bệnh viện."),
    G("A-아/어 보이다", "trông có vẻ", "Nhận xét qua vẻ ngoài: 피곤해 보여요 = trông mệt.",
      ["요즘 건강해 보여요.=Dạo này trông khỏe đấy.", "얼굴이 아파 보여요.=Sắc mặt trông có vẻ ốm."],
      "(nhìn mặt bạn) 오늘 많이 ___. 괜찮아요?|피곤해 보여요|피곤해요~nói về cảm giác của CHÍNH MÌNH, không nói về người khác qua vẻ ngoài|피곤하겠어요요~thừa đuôi|피곤하세요서~sai đuôi|Hôm nay trông bạn mệt lắm. Có sao không?"),
  ]),

  L(3, 4, "쇼핑", "Mua sắm",
    "온라인 쇼핑:mua sắm trực tuyến|배송:giao hàng|품절:hết hàng|세일:giảm giá|영수증:hóa đơn|반품:trả hàng|가격:giá|품질:chất lượng|유명하다:nổi tiếng|비교하다:so sánh", [
    G("N 대신(에) · V-는 대신(에)", "thay vì, thay cho", "Thay thế: 커피 대신 차를 마셔요 = uống trà thay cà phê.",
      ["백화점 대신 온라인으로 샀어요.=Tôi mua online thay vì ở trung tâm thương mại.", "가격이 싼 대신 품질이 좋지 않아요.=Giá rẻ nhưng bù lại chất lượng không tốt."],
      "현금 ___ 카드로 계산할게요.|대신|때문에~= vì, không phải thay thế|처럼~= giống như|보다~= hơn|Tôi sẽ trả bằng thẻ thay cho tiền mặt."),
    G("V-(으)ㄹ 생각이다", "định, có ý định", "Nói kế hoạch dự tính: 노트북을 살 생각이에요.",
      ["세일 기간에 코트를 살 생각이에요.=Tôi định mua áo khoác vào đợt giảm giá.", "이 옷은 반품할 생각이에요.=Áo này tôi định trả lại."],
      "다음 달에 새 휴대폰을 ___ 생각이에요.|살|산~-(으)ㄴ là quá khứ, kế hoạch dùng -(으)ㄹ|사는~-는 là hiện tại|사고~-고 không đi với 생각|Tháng sau tôi định mua điện thoại mới."),
  ]),

  L(3, 5, "요리", "Nấu ăn",
    "재료:nguyên liệu|썰다:thái|볶다:xào|끓이다:đun sôi|굽다:nướng|넣다:cho vào|섞다:trộn|양념:gia vị|간을 보다:nếm|조리법:cách nấu", [
    G("V-고 나서", "sau khi (làm xong)", "Làm xong việc trước rồi mới làm việc sau: 손을 씻고 나서 요리해요.",
      ["재료를 다 썰고 나서 볶으세요.=Thái hết nguyên liệu xong rồi hãy xào.", "물이 끓고 나서 라면을 넣어요.=Nước sôi xong thì cho mì vào."],
      "고기를 다 ___ 나서 채소를 넣으세요.|굽고|구워서~-아/어서 không đi với 나서|굽는~-는 không đi với 나서|구운~-(으)ㄴ không đi với 나서|Nướng thịt xong rồi hãy cho rau vào."),
    G("V-(으)면 되다", "chỉ cần… là được", "Hướng dẫn cách làm đơn giản: 소금을 넣으면 돼요.",
      ["간장을 조금만 넣으면 돼요.=Chỉ cần cho một chút xì dầu là được.", "5분만 끓이면 돼요.=Chỉ cần đun 5 phút là được."],
      "싱거우면 소금을 조금 더 ___ 돼요.|넣으면|넣어서~-아서 không đi với 되다 theo nghĩa này|넣지~-지 되다 sai|넣고~-고 되다 sai|Nếu nhạt thì chỉ cần cho thêm chút muối là được."),
  ]),

  L(3, 6, "은행", "Ngân hàng",
    "통장:sổ tài khoản|계좌:tài khoản|입금하다:nạp tiền|출금하다:rút tiền|송금하다:chuyển tiền|이체:chuyển khoản|비밀번호:mật khẩu|창구:quầy giao dịch|수수료:phí|환율:tỷ giá", [
    G("V-는 길에 · V-는 길이다", "trên đường (đi/đến)", "Chỉ đi với động từ di chuyển (가다, 오다, 출근하다…): 학교에 가는 길에 은행에 들렀어요.",
      ["퇴근하는 길에 은행에 들렀어요.=Trên đường tan làm tôi ghé ngân hàng.", "지금 돈을 찾으러 가는 길이에요.=Tôi đang trên đường đi rút tiền."],
      "집에 ___ 길에 돈을 찾았어요.|오는|온~-(으)ㄴ là quá khứ; \"trên đường\" dùng -는 길에|올~-(으)ㄹ không đi với 길에|와서~-아서 không đi với 길|Trên đường về nhà tôi đã rút tiền."),
    G("V-나요? · A-(으)ㄴ가요?", "… vậy ạ? (hỏi nhẹ nhàng, lịch sự)", "Câu hỏi mềm mại hơn -아/어요?: 수수료가 있나요?",
      ["해외 송금도 되나요?=Có chuyển tiền ra nước ngoài được không ạ?", "환율이 많이 비싼가요?=Tỷ giá có đắt lắm không ạ?"],
      "통장을 만들 때 여권이 ___?|필요한가요|필요하나요요~thừa đuôi|필요하는가요~tính từ dùng -(으)ㄴ가요, không dùng -는가요|필요해서요~là câu trả lời lý do|Khi mở sổ có cần hộ chiếu không ạ?"),
  ]),

  L(3, 7, "성격", "Tính cách",
    "성격:tính cách|활발하다:hoạt bát|조용하다:trầm, ít nói|꼼꼼하다:tỉ mỉ|게으르다:lười|부지런하다:chăm chỉ|솔직하다:thẳng thắn|내성적:hướng nội|외향적:hướng ngoại|급하다:nóng vội", [
    G("N에 비해(서)", "so với", "So sánh mức độ: 동생에 비해서 형이 조용해요.",
      ["저는 형에 비해 활발한 편이에요.=So với anh, tôi thuộc kiểu hoạt bát.", "작년에 비해서 성격이 많이 바뀌었어요.=So với năm ngoái, tính cách thay đổi nhiều."],
      "언니___ 비해서 저는 성격이 급해요.|에|를~cấu trúc cố định là N에 비해서|와~N와 비슷하다 thì được, nhưng 비하다 đi với 에|보다~보다 đã nghĩa \"hơn\", không đi kèm 비해서|So với chị, tôi tính nóng vội hơn."),
    G("N처럼 · N같이", "giống như", "So sánh giống: 아버지처럼 꼼꼼해요.",
      ["동생은 어머니처럼 부지런해요.=Em tôi chăm chỉ giống mẹ.", "아이처럼 솔직하게 말했어요.=Tôi nói thẳng thắn như một đứa trẻ."],
      "제 친구는 가수___ 노래를 잘해요.|처럼|보다~= hơn; câu ý là giống ca sĩ|만~= chỉ|에 비해~= so với (khác nghĩa \"giống như\")|Bạn tôi hát hay như ca sĩ."),
  ]),

  L(3, 8, "실수", "Sai sót",
    "실수하다:mắc lỗi|잃어버리다:làm mất|잊어버리다:quên mất|떨어뜨리다:đánh rơi|깨뜨리다:làm vỡ|늦잠:ngủ quên|지각하다:đi muộn|당황하다:bối rối|후회하다:hối hận|조심하다:cẩn thận", [
    G("V-는 바람에", "vì (chuyện bất ngờ) nên (kết quả xấu)", "Nguyên nhân bất ngờ dẫn đến kết quả không mong muốn. Vế sau thường quá khứ.",
      ["늦잠을 자는 바람에 지각했어요.=Vì ngủ quên nên tôi đi muộn.", "휴대폰을 떨어뜨리는 바람에 화면이 깨졌어요.=Vì đánh rơi điện thoại nên vỡ màn hình."],
      "길이 갑자기 ___ 바람에 약속에 늦었어요.|막히는|막힌~cấu trúc cố định là -는 바람에|막혀서는~sai cấu trúc|막히기~-기 không đi với 바람에|Vì đường bỗng tắc nên tôi trễ hẹn."),
    G("V-(으)ㄹ 뻔하다", "suýt nữa thì", "Việc gần xảy ra nhưng không xảy ra. Thường ở quá khứ: -(으)ㄹ 뻔했어요.",
      ["계단에서 넘어질 뻔했어요.=Tôi suýt ngã ở cầu thang.", "지갑을 잃어버릴 뻔했어요.=Suýt nữa thì làm mất ví."],
      "버스를 놓칠 ___ 했어요.|뻔|척~-(으)ㄴ/는 척하다 = giả vờ|줄~-(으)ㄹ 줄 알다 = biết cách|수~-(으)ㄹ 수 있다 = có thể; \"수 했어요\" sai|Suýt nữa thì lỡ xe buýt."),
  ]),

  L(3, 9, "이사", "Chuyển nhà",
    "이사하다:chuyển nhà|짐:đồ đạc|포장하다:đóng gói|이삿짐센터:dịch vụ chuyển nhà|집들이:tiệc tân gia|월세:thuê theo tháng|전세:thuê đặt cọc lớn|부동산:môi giới nhà đất|이웃:hàng xóm|교통이 편리하다:giao thông thuận tiện", [
    G("V-ㄴ/는다고 하다 · A-다고 하다", "nói rằng (gián tiếp câu kể)", "Động từ: -ㄴ다고/-는다고 (간다고, 먹는다고); tính từ: -다고 (좋다고); danh từ: -(이)라고.",
      ["친구가 다음 주에 이사한다고 했어요.=Bạn nói tuần sau sẽ chuyển nhà.", "새 집이 넓다고 해요.=Nghe nói nhà mới rộng."],
      "민수 씨가 집들이를 ___ 했어요.|한다고|하다고~với ĐỘNG TỪ phải dùng -ㄴ다고 (한다고); -다고 chỉ cho tính từ|해라고~-라고 dùng cho mệnh lệnh (-(으)라고) hoặc danh từ|하냐고~là gián tiếp câu HỎI|Minsu nói là sẽ làm tiệc tân gia."),
    G("V/A-(느)냐고 하다", "hỏi rằng (gián tiếp câu hỏi)", "Thuật lại câu hỏi: 어디에 사냐고 물었어요. (Văn nói hiện đại thường dùng -냐고 cho mọi gốc.)",
      ["이웃이 언제 이사 왔냐고 물어봤어요.=Hàng xóm hỏi tôi chuyển đến khi nào.", "집이 좁냐고 했어요.=Họ hỏi nhà có chật không."],
      "부동산 아저씨가 예산이 ___ 물어봤어요.|얼마냐고|얼마라고~-라고 là thuật lại câu KỂ/danh từ, đây là câu hỏi|얼마다고~sai, danh từ không dùng -다고|얼마자고~-자고 là thuật lại lời RỦ|Chú môi giới hỏi ngân sách là bao nhiêu."),
  ]),

  L(3, 10, "여행", "Du lịch",
    "배낭여행:du lịch ba lô|일정:lịch trình|숙소:chỗ ở|명소:danh lam|안내하다:hướng dẫn|추천하다:giới thiệu, đề xuất|여행사:công ty du lịch|단체 여행:du lịch theo đoàn|비자:visa|출발하다:khởi hành", [
    G("V-(으)라고 하다", "bảo là, dặn là (gián tiếp mệnh lệnh)", "Thuật lại yêu cầu: 가이드가 여기서 기다리라고 했어요. Rút gọn -(으)래요.",
      ["가이드가 여권을 꼭 챙기라고 했어요.=Hướng dẫn viên dặn nhất định phải mang hộ chiếu.", "엄마가 조심하라고 했어요.=Mẹ dặn phải cẩn thận."],
      "직원이 9시까지 로비에 ___ 했어요.|모이라고|모인다고~là thuật lại câu kể; ở đây là lời dặn/yêu cầu|모이자고~-자고 là thuật lại lời rủ|모이냐고~là thuật lại câu hỏi|Nhân viên dặn tập trung ở sảnh trước 9 giờ."),
    G("V-자고 하다", "rủ là (gián tiếp câu rủ)", "Thuật lại lời rủ/đề nghị cùng làm: 친구가 같이 여행 가자고 했어요. Rút gọn -재요.",
      ["친구가 제주도에 같이 가자고 했어요.=Bạn rủ cùng đi Jeju.", "동생이 사진을 찍자고 해요.=Em rủ chụp ảnh."],
      "언니가 방학에 같이 배낭여행을 ___ 했어요.|하자고|하라고~là thuật lại MỆNH LỆNH; \"같이\" cho thấy là lời rủ|한다고~thuật lại câu kể|하냐고~thuật lại câu hỏi|Chị rủ kỳ nghỉ cùng đi du lịch ba lô."),
  ]),

  L(3, 11, "고민", "Lo lắng, trăn trở",
    "고민하다:trăn trở|걱정하다:lo lắng|상담하다:tư vấn|조언:lời khuyên|진로:con đường tương lai|스트레스를 받다:bị căng thẳng|해결하다:giải quyết|용기:dũng khí|포기하다:từ bỏ|극복하다:vượt qua", [
    G("Đuôi thân mật 반말 -아/어", "nói trống không với bạn thân/người nhỏ hơn", "Bỏ 요: 먹어요 → 먹어, 학생이에요 → 학생이야, 가자 (rủ), 먹어 (mệnh lệnh).",
      ["요즘 무슨 고민 있어?=Dạo này có chuyện gì lo à?", "너무 걱정하지 마. 잘될 거야.=Đừng lo quá. Sẽ ổn thôi."],
      "(nói với bạn thân) 나도 너랑 같은 학생___.|이야|이에요~là đuôi lịch sự, không phải 반말|야~sau từ có patchim phải dùng 이야|입니다~đuôi trang trọng|Tớ cũng là học sinh như cậu."),
    G("V/A-(으)ㄹ까 봐(서)", "sợ rằng, e là", "Lo một việc có thể xảy ra nên làm/không làm gì: 늦을까 봐 택시를 탔어요.",
      ["시험에 떨어질까 봐 걱정이에요.=Tôi lo sợ thi trượt.", "친구가 화낼까 봐 말을 못 했어요.=Sợ bạn giận nên tôi không nói được."],
      "부모님이 ___ 봐 고민을 말하지 않았어요.|걱정하실까|걱정하시면~= nếu, không đi với 봐|걱정하셔서~= vì|걱정하실게~-(으)ㄹ게 là lời hứa|Sợ bố mẹ lo nên tôi không kể chuyện trăn trở."),
  ]),

  L(3, 12, "인터넷", "Internet",
    "검색하다:tìm kiếm|다운로드:tải về|댓글:bình luận|게시판:diễn đàn|회원 가입:đăng ký thành viên|로그인:đăng nhập|개인 정보:thông tin cá nhân|올리다:đăng lên|공유하다:chia sẻ|악성 댓글:bình luận ác ý", [
    G("V-(으)ㄴ/는 대로 · N대로", "theo như, đúng như", "Làm theo đúng cách/điều đã có: 설명서대로 하세요, 들은 대로 말했어요.",
      ["설명대로 회원 가입을 했어요.=Tôi đăng ký thành viên theo đúng hướng dẫn.", "본 대로 말해 주세요.=Hãy nói đúng như những gì đã thấy."],
      "화면에 나온 ___ 따라 하세요.|대로|만큼~= bằng, ngang mức (lượng), không phải \"theo như\"|처럼 대로~thừa|때문에~= vì|Hãy làm theo đúng như hiện trên màn hình."),
    G("V-(으)ㄹ 수밖에 없다", "không còn cách nào khác ngoài", "Bắt buộc phải như vậy vì không có lựa chọn khác.",
      ["비밀번호를 잊어서 새로 만들 수밖에 없었어요.=Quên mật khẩu nên đành tạo mới.", "인터넷이 안 돼서 기다릴 수밖에 없어요.=Mạng hỏng nên chỉ còn cách chờ."],
      "와이파이가 없어서 데이터를 ___ 수밖에 없었어요.|쓸|쓰는~cấu trúc cố định là -(으)ㄹ 수밖에 없다|써서~-아서 không đi với 수|쓴~-(으)ㄴ không đi với 수밖에|Không có wifi nên đành phải dùng dữ liệu di động."),
  ]),

  L(3, 13, "희망", "Hy vọng",
    "꿈:giấc mơ|희망:hy vọng|소원:điều ước|이루다:đạt được|바라다:mong|목표:mục tiêu|미래:tương lai|성공하다:thành công|도전하다:thử thách|행복하다:hạnh phúc", [
    G("V/A-았/었으면 좋겠다", "giá mà, ước gì", "Ước muốn mạnh hơn -(으)면 좋겠다: 꿈이 이루어졌으면 좋겠어요.",
      ["올해에는 꼭 취직했으면 좋겠어요.=Ước gì năm nay nhất định xin được việc.", "가족이 모두 건강했으면 좋겠어요.=Mong cả nhà đều khỏe mạnh."],
      "내년에는 한국에 유학을 ___ 좋겠어요.|갔으면|가서~-아서 không đi với 좋겠다 theo nghĩa ước|가고~-고 không đi với 좋겠다|갈게~-(으)ㄹ게 là lời hứa|Ước gì sang năm được đi du học Hàn."),
    G("V-기를 바라다", "mong rằng, chúc", "Chúc/mong người khác: 행복하시기를 바랍니다.",
      ["새해에는 꿈을 이루시기를 바랍니다.=Chúc năm mới đạt được ước mơ.", "시험에 합격하기를 바라요.=Mong bạn thi đỗ."],
      "모든 일이 잘 되시___ 바랍니다.|기를|도록~-도록 nghĩa \"để\"; mẫu chúc cố định là -기를 바라다|면~-(으)면 không đi với 바라다; mẫu chúc là -기를 바라다|게~-게 바라다 sai|Chúc mọi việc đều suôn sẻ."),
  ]),

  L(3, 14, "영화와 드라마", "Phim điện ảnh và truyền hình",
    "주인공:nhân vật chính|줄거리:cốt truyện|장면:cảnh|결말:kết thúc|촬영하다:quay phim|출연하다:tham gia diễn|시청률:tỷ suất người xem|인기를 끌다:được yêu thích|감동을 받다:cảm động|자막:phụ đề", [
    G("V/A-거든요", "vì… mà (giải thích lý do người nghe chưa biết)", "Nói lý do một cách tự nhiên trong hội thoại: 어제 드라마를 봤거든요.",
      ["졸려요. 어제 밤새 드라마를 봤거든요.=Buồn ngủ quá. Tối qua tôi xem phim cả đêm mà.", "이 배우를 좋아해요. 연기를 정말 잘하거든요.=Tôi thích diễn viên này. Vì diễn rất hay mà."],
      "그 영화를 또 보고 싶어요. 결말이 정말 ___.|감동적이었거든요|감동적이었지만~= nhưng, câu bị bỏ lửng|감동적이라서요서~sai đuôi|감동적일까요~là câu hỏi phỏng đoán|Muốn xem lại phim đó. Vì đoạn kết thật cảm động mà."),
    G("V/A-(으)ㄴ/는 척하다", "giả vờ", "Động từ hiện tại -는 척, quá khứ -(으)ㄴ 척, tính từ -(으)ㄴ 척.",
      ["주인공이 아픈 척했어요.=Nhân vật chính giả vờ ốm.", "그 영화를 안 봤지만 본 척했어요.=Chưa xem phim đó nhưng tôi giả vờ đã xem."],
      "슬픈 장면이었지만 저는 안 우는 ___ 했어요.|척|뻔~-(으)ㄹ 뻔하다 = suýt|줄~-는 줄 알다 = tưởng là|수~-(으)ㄹ 수 있다 = có thể|Là cảnh buồn nhưng tôi giả vờ không khóc."),
  ]),

  L(3, 15, "예절과 규칙", "Lễ nghi và quy tắc",
    "예절:lễ nghi|규칙:quy tắc|지키다:tuân thủ|어기다:vi phạm|존댓말:kính ngữ|어른:người lớn|공손하다:lễ phép|두 손으로:bằng hai tay|벌금:tiền phạt|금지되다:bị cấm", [
    G("V-아/어서는 안 되다", "tuyệt đối không được", "Cấm mạnh hơn -(으)면 안 되다, thường dùng cho quy tắc, phép tắc.",
      ["어른 앞에서 담배를 피워서는 안 돼요.=Tuyệt đối không được hút thuốc trước mặt người lớn.", "규칙을 어겨서는 안 됩니다.=Không được vi phạm quy tắc."],
      "식사할 때 어른보다 먼저 ___ 안 돼요.|먹어서는|먹어도~-아/어도 되다 là CHO PHÉP|먹으니까는~sai cấu trúc|먹지는~-지는 않다 là phủ định, không đi với 안 되다|Khi ăn không được ăn trước người lớn."),
    G("V-(으)ㄹ 필요가 없다", "không cần (phải)", "Không bắt buộc: 신발을 벗을 필요가 없어요.",
      ["친구에게는 존댓말을 쓸 필요가 없어요.=Với bạn thì không cần dùng kính ngữ.", "예약할 필요가 없어요.=Không cần đặt trước."],
      "여기에서는 신발을 ___ 필요가 없어요.|벗을|벗는~cấu trúc là -(으)ㄹ 필요가 있다/없다|벗어서~-아서 không đi với 필요|벗고~-고 không đi với 필요|Ở đây không cần cởi giày."),
  ]),
];
