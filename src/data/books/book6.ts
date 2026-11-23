import { G, L } from "./dsl";

// QUYỂN 6 — CAO CẤP 6 (15 bài). Chủ đề theo mục lục; ngữ pháp cao cấp tiêu biểu của quyển.
export const BOOK6 = [
  L(6, 1, "가족제도", "Chế độ gia đình",
    "핵가족:gia đình hạt nhân|대가족:đại gia đình|맞벌이:vợ chồng cùng đi làm|저출산:tỷ lệ sinh thấp|고령화:già hóa|부양하다:phụng dưỡng|가부장제:chế độ gia trưởng|양육:nuôi dạy|가치관:giá trị quan|세대 차이:khoảng cách thế hệ", [
    G("V/A-(으)ㄴ 나머지", "… quá đến nỗi (kết quả, thường xấu)", "Mức độ quá mức dẫn tới kết quả: 너무 긴장한 나머지 실수를 했다.",
      ["일에 몰두한 나머지 가족과 보낼 시간이 없었다.=Mải mê công việc đến mức không có thời gian cho gia đình.", "너무 기쁜 나머지 눈물을 흘렸다.=Vui quá đến mức rơi nước mắt."],
      "아이 교육에 너무 신경을 ___ 나머지 부모가 지쳤다.|쓴|쓰는~mẫu cố định là -(으)ㄴ 나머지|쓸~-(으)ㄹ không đi với 나머지|써서~-아서 không đi với 나머지|Quá chú tâm vào việc học của con đến mức bố mẹ kiệt sức."),
    G("V/A-(으)ㄴ/는 데 반해", "trái lại, ngược lại với", "So sánh đối lập (văn viết): 과거에는 대가족이 많았던 데 반해 지금은 핵가족이 많다.",
      ["예전에는 대가족이 일반적이었던 데 반해 요즘은 1인 가구가 늘고 있다.=Ngày trước đại gia đình là phổ biến, trái lại nay hộ một người đang tăng.", "도시는 출산율이 낮은 데 반해 농촌은 고령화가 심하다.=Thành phố tỷ lệ sinh thấp, còn nông thôn thì già hóa nghiêm trọng."],
      "남편은 집안일을 잘하는 ___ 아내는 요리를 못한다.|데 반해|덕분에~= nhờ (quan hệ nhân quả tích cực), không phải đối lập|바람에~= vì (sự cố bất ngờ)|대로~= theo như|Người chồng giỏi việc nhà, trái lại người vợ nấu ăn kém."),
  ]),

  L(6, 2, "과학과 미래", "Khoa học và tương lai",
    "인공지능:trí tuệ nhân tạo|로봇:robot|자율주행:tự lái|우주:vũ trụ|기술 혁신:đổi mới công nghệ|윤리:đạo đức|대체하다:thay thế|예측하다:dự đoán|첨단:tiên tiến|발명품:phát minh", [
    G("V-고자", "nhằm, để (văn viết, trang trọng)", "Mục đích, ý định trang trọng: 문제를 해결하고자 연구를 시작했다.",
      ["환경 문제를 해결하고자 새로운 기술을 개발했다.=Đã phát triển công nghệ mới nhằm giải quyết vấn đề môi trường.", "질문을 드리고자 연락드렸습니다.=Tôi liên lạc nhằm đặt câu hỏi."],
      "인공지능의 위험성을 ___ 이 보고서를 작성하였다.|알리고자|알릴수록~= càng thông báo càng|알리더니~= đã thông báo rồi thì|알린 채~= trong tình trạng đã thông báo|Báo cáo này được viết nhằm cảnh báo nguy cơ của AI."),
    G("V/A-(으)ㄹ지도 모르다", "có thể, không chừng", "Khả năng không chắc chắn: 미래에는 로봇이 선생님이 될지도 몰라요.",
      ["20년 후에는 자동차가 하늘을 날지도 몰라요.=20 năm nữa không chừng ô tô bay trên trời.", "그 기술은 실패할지도 모른다.=Công nghệ đó có thể thất bại."],
      "곧 인공지능이 사람의 일을 ___ 몰라요.|대신할지도|대신하는지도~-는지 모르다 = không biết có đang… không (nghĩa khác)|대신해서도~sai cấu trúc|대신하면서도~= dù thay thế nhưng|Không chừng AI sắp thay con người làm việc."),
  ]),

  L(6, 3, "한국어와 사회", "Tiếng Hàn và xã hội",
    "표준어:ngôn ngữ chuẩn|방언:phương ngữ|신조어:từ mới|줄임말:từ viết tắt|외래어:từ ngoại lai|존댓말:kính ngữ|반말:lối nói thân mật|언어 습관:thói quen ngôn ngữ|세대:thế hệ|의사소통:giao tiếp", [
    G("V/A-더라도", "dù… đi nữa (giả định)", "Nhượng bộ mạnh, dù tình huống xảy ra thì kết quả không đổi: 힘들더라도 포기하지 마세요.",
      ["바쁘더라도 부모님께는 존댓말을 써야 해요.=Dù bận đến đâu cũng phải dùng kính ngữ với bố mẹ.", "신조어를 모르더라도 대화는 할 수 있어요.=Dù không biết từ mới vẫn trò chuyện được."],
      "아무리 친한 사이___ 예의는 지켜야 한다.|이더라도|이라서~= vì là (nghĩa nguyên nhân)|이니까~= vì là|이자마자~-자마자 không gắn với danh từ|Dù là quan hệ thân thiết đến đâu cũng phải giữ phép lịch sự."),
    G("V-는 데 있어서", "trong việc, về mặt (văn viết)", "Chỉ lĩnh vực/phương diện đang bàn: 외국어를 배우는 데 있어서 가장 중요한 것은…",
      ["언어를 배우는 데 있어서 문화 이해는 필수적이다.=Trong việc học ngôn ngữ, hiểu văn hóa là thiết yếu.", "의사소통하는 데 있어서 존댓말이 중요하다.=Trong giao tiếp, kính ngữ rất quan trọng."],
      "외국어를 ___ 데 있어서 꾸준함이 가장 중요하다.|배우는|배운~-(으)ㄴ 데 있어서 không tự nhiên; mẫu chuẩn là -는 데 있어서|배울~-(으)ㄹ không đi với 데 있어서|배워서~-아서 không đi với 데|Trong việc học ngoại ngữ, sự bền bỉ là quan trọng nhất."),
  ]),

  L(6, 4, "한국문학", "Văn học Hàn Quốc",
    "문학:văn học|시:thơ|소설:tiểu thuyết|작가:tác giả|작품:tác phẩm|주제:chủ đề|등장인물:nhân vật|배경:bối cảnh|비평:phê bình|번역되다:được dịch", [
    G("V/A-기는커녕", "đừng nói là… (ngay cả… cũng không)", "Phủ định cái được mong đợi, và thực tế còn tệ hơn: 칭찬은커녕 비판만 받았다.",
      ["그 소설은 인기를 얻기는커녕 아무도 읽지 않았다.=Cuốn tiểu thuyết đó đừng nói là nổi tiếng, chẳng ai đọc cả.", "시를 쓰기는커녕 읽어 본 적도 없다.=Đừng nói viết thơ, đọc thơ cũng chưa từng."],
      "책을 다 ___ 첫 장도 못 읽었어요.|읽기는커녕|읽기 위해서~= để đọc|읽기 때문에~= vì đọc|읽기만 하면~= hễ đọc là|Đừng nói là đọc hết sách, trang đầu tôi còn chưa đọc nổi."),
    G("V-(으)ㄹ 따름이다", "chỉ… mà thôi (khiêm tốn, trang trọng)", "Chỉ có điều đó: 감사할 따름입니다.",
      ["이런 상을 받게 되어 감사할 따름입니다.=Được nhận giải này tôi chỉ biết cảm ơn.", "저는 제 생각을 썼을 따름입니다.=Tôi chỉ viết suy nghĩ của mình mà thôi."],
      "(phát biểu nhận giải) 그저 독자 여러분께 ___ 따름입니다.|감사할|감사하는~mẫu cố định là -(으)ㄹ 따름이다|감사해서~-아서 không đi với 따름|감사한~-(으)ㄴ không đi với 따름이다|Tôi chỉ biết gửi lời cảm ơn đến quý độc giả."),
  ]),

  L(6, 5, "한국의 문화유산", "Di sản văn hóa Hàn Quốc",
    "문화유산:di sản văn hóa|유네스코:UNESCO|등재되다:được ghi danh|보존하다:bảo tồn|복원하다:phục dựng|궁궐:cung điện|사찰:chùa|전통:truyền thống|가치:giá trị|후세:đời sau", [
    G("V/A-(으)ㄴ/는 만큼", "vì… nên (tương xứng), càng… thì càng", "Kết quả tương xứng với nguyên nhân: 소중한 유산인 만큼 잘 보존해야 한다.",
      ["오래된 문화재인 만큼 조심해서 다뤄야 한다.=Vì là di sản lâu đời nên phải xử lý cẩn thận.", "노력한 만큼 결과가 나온다.=Nỗ lực bao nhiêu thì kết quả bấy nhiêu."],
      "세계적으로 인정받은 유산___ 만큼 보존이 중요하다.|인|일~-(으)ㄹ 만큼 = đến mức (nghĩa mức độ, khác)|이라서~-라서 không đi với 만큼|이고~-고 không đi với 만큼|Vì là di sản được thế giới công nhận nên việc bảo tồn rất quan trọng."),
    G("N에 걸쳐(서)", "trải dài suốt, qua", "Phạm vi thời gian/không gian: 500년에 걸쳐 건설되었다.",
      ["이 궁궐은 수백 년에 걸쳐 여러 번 복원되었다.=Cung điện này đã được phục dựng nhiều lần trong suốt mấy trăm năm.", "축제가 일주일에 걸쳐 열렸다.=Lễ hội diễn ra suốt một tuần."],
      "그 성곽은 10년___ 걸쳐 복원되었다.|에|을~cấu trúc cố định là N에 걸쳐|으로~sai cấu trúc|부터~sai cấu trúc|Thành lũy đó đã được phục dựng suốt 10 năm."),
  ]),

  L(6, 6, "국제사회", "Xã hội quốc tế",
    "국제기구:tổ chức quốc tế|외교:ngoại giao|협력하다:hợp tác|분쟁:tranh chấp|평화:hòa bình|난민:người tị nạn|원조:viện trợ|세계화:toàn cầu hóa|조약:hiệp ước|협상:đàm phán", [
    G("V-(으)ㄹ 바에(야)", "thà… còn hơn", "Nếu phải làm điều không thích thì thà chọn cách khác: 그렇게 할 바에야 안 하는 게 낫다.",
      ["싸울 바에야 협상하는 게 낫다.=Thà đàm phán còn hơn là đánh nhau.", "대충 할 바에는 처음부터 하지 마세요.=Nếu làm qua loa thì thà đừng làm từ đầu."],
      "억지로 ___ 바에야 차라리 그만두겠어요.|할|하는~mẫu cố định là -(으)ㄹ 바에야|해서~-아서 không đi với 바|한~-(으)ㄴ không đi với 바에야|Phải làm một cách miễn cưỡng thì thà tôi bỏ còn hơn."),
    G("V-는 가운데", "trong lúc, giữa lúc (văn viết)", "Bối cảnh đang diễn ra: 세계화가 진행되는 가운데 협력이 중요해졌다.",
      ["분쟁이 계속되는 가운데 평화 회담이 열렸다.=Giữa lúc xung đột tiếp diễn, hội đàm hòa bình đã được tổ chức.", "많은 사람이 지켜보는 가운데 조약이 체결되었다.=Hiệp ước được ký kết trong sự theo dõi của nhiều người."],
      "세계 경제가 ___ 가운데 국제 협력이 더욱 필요하다.|어려워지는|어려워진 채~-(으)ㄴ 채 = trong tình trạng đã (giữ nguyên), khác nghĩa|어려워져서~-아서 không đi với 가운데|어려워질수록~= càng khó khăn càng|Trong lúc kinh tế thế giới đang khó khăn, hợp tác quốc tế càng cần thiết."),
  ]),

  L(6, 7, "현대사회와 스포츠", "Xã hội hiện đại và thể thao",
    "올림픽:Olympic|월드컵:World Cup|국가대표:tuyển quốc gia|생활 체육:thể thao quần chúng|e스포츠:thể thao điện tử|응원하다:cổ vũ|경기:trận đấu|우승하다:vô địch|기록:kỷ lục|도핑:doping", [
    G("N(으)로 말미암아", "do, bởi (nguyên nhân, văn viết)", "Nguyên nhân (thường kết quả lớn/xấu) trong văn viết trang trọng.",
      ["부상으로 말미암아 경기에 나가지 못했다.=Do chấn thương nên không thể ra sân.", "도핑 사건으로 말미암아 메달을 빼앗겼다.=Do vụ doping nên bị tước huy chương."],
      "폭우___ 말미암아 경기가 취소되었다.|로|를~cấu trúc cố định là N(으)로 말미암아|에서~sai cấu trúc|와~sai cấu trúc|Do mưa lớn nên trận đấu bị hủy."),
    G("V/A-(으)ㄹ뿐더러", "không những… mà còn", "Bổ sung thông tin (= -(으)ㄹ 뿐만 아니라), trang trọng hơn.",
      ["운동은 건강에 좋을뿐더러 스트레스도 풀어 준다.=Thể thao không chỉ tốt cho sức khỏe mà còn giải tỏa căng thẳng.", "그 선수는 실력이 뛰어날뿐더러 인성도 좋다.=Cầu thủ đó không chỉ giỏi mà nhân cách cũng tốt."],
      "e스포츠는 재미있___ 새로운 직업도 만들어 냈다.|을뿐더러|어서뿐더러~sai cấu trúc|는 뿐더러~với tính từ dùng -(으)ㄹ뿐더러|으면서뿐더러~sai cấu trúc|E-sports không chỉ thú vị mà còn tạo ra nghề nghiệp mới."),
  ]),

  L(6, 8, "정치제도", "Chế độ chính trị",
    "민주주의:dân chủ|선거:bầu cử|투표하다:bỏ phiếu|국회:quốc hội|대통령:tổng thống|정당:chính đảng|법률:luật pháp|권리:quyền lợi|의무:nghĩa vụ|삼권분립:tam quyền phân lập", [
    G("V-는 한편", "mặt khác, đồng thời", "Nêu hai mặt/hai việc song song: 정부는 경제를 살리는 한편 복지를 확대했다.",
      ["정부는 일자리를 늘리는 한편 세금을 줄였다.=Chính phủ tăng việc làm, đồng thời giảm thuế.", "그는 정치인으로 활동하는 한편 책도 썼다.=Ông vừa hoạt động chính trị, mặt khác cũng viết sách."],
      "국회는 법을 ___ 한편 정부를 감시한다.|만드는|만든 채~= trong tình trạng đã làm|만들어서~-아서 không đi với 한편|만들수록~= càng làm càng|Quốc hội làm luật, đồng thời giám sát chính phủ."),
    G("N에 의해(서)", "bởi (tác nhân của câu bị động, văn viết)", "Chỉ chủ thể thực hiện trong câu bị động: 대통령은 국민에 의해 선출된다.",
      ["대통령은 국민에 의해 직접 선출된다.=Tổng thống được nhân dân bầu trực tiếp.", "이 법은 국회에 의해 통과되었다.=Luật này đã được quốc hội thông qua."],
      "국회의원은 국민___ 의해 뽑힌다.|에|을~cấu trúc cố định là N에 의해|에게서~= từ (ai), không dùng cho tác nhân bị động văn viết|으로~sai cấu trúc|Đại biểu quốc hội do người dân bầu ra."),
  ]),

  L(6, 9, "생활과 경제", "Đời sống và kinh tế",
    "소득:thu nhập|지출:chi tiêu|물가 상승:lạm phát|대출:khoản vay|이자:lãi suất|재테크:quản lý tài chính|소비 습관:thói quen tiêu dùng|신용카드:thẻ tín dụng|빚:nợ|노후 대비:chuẩn bị tuổi già", [
    G("V-(으)나 마나", "có… hay không cũng thế (vô ích)", "Làm hay không thì kết quả như nhau: 보나 마나 또 늦을 거예요.",
      ["이 가격이면 비교해 보나 마나 여기가 제일 싸요.=Giá này thì so sánh hay không cũng vậy, ở đây rẻ nhất.", "말하나 마나예요. 안 들을 거예요.=Nói cũng như không. Sẽ không nghe đâu."],
      "그 사람은 돈을 빌려줘도 ___ 마나 갚지 않을 거예요.|보나|보고~-고 마나 sai cấu trúc|봐서~-아서 không đi với 마나|볼수록~= càng xem càng|Người đó dù có cho vay thì khỏi xem cũng biết sẽ không trả."),
    G("V-기 십상이다", "dễ bị, rất dễ (kết quả xấu)", "Rất có khả năng xảy ra điều không tốt: 계획 없이 쓰면 빚지기 십상이다.",
      ["신용카드를 함부로 쓰면 빚지기 십상이다.=Dùng thẻ tín dụng bừa bãi thì rất dễ mắc nợ.", "급하게 투자하면 손해 보기 십상이에요.=Đầu tư vội vàng thì dễ thua lỗ."],
      "가계부를 안 쓰면 돈을 ___ 십상이에요.|낭비하기|낭비해서~-아서 không đi với 십상|낭비하는~-는 không đi với 십상이다|낭비할~-(으)ㄹ không đi với 십상이다|Không ghi sổ chi tiêu thì rất dễ lãng phí tiền."),
  ]),

  L(6, 10, "한국의 역사", "Lịch sử Hàn Quốc",
    "고조선:Cổ Triều Tiên|삼국 시대:thời Tam Quốc|고려:Cao Ly|조선:Triều Tiên (Joseon)|왕조:vương triều|독립:độc lập|전쟁:chiến tranh|분단:chia cắt|유적:di tích|건국하다:lập quốc", [
    G("V/A-(으)ㄹ 듯하다 · -(으)ㄴ/는 듯하다", "dường như, có vẻ như (văn viết)", "Phỏng đoán nhẹ nhàng, trang trọng hơn -(으)ㄹ 것 같다.",
      ["이 유적은 천 년 전에 만들어진 듯하다.=Di tích này dường như được làm từ nghìn năm trước.", "비가 올 듯하다.=Có vẻ trời sắp mưa."],
      "기록으로 보아 그 왕은 백성을 아낀 ___.|듯하다|척하다~= giả vờ|뻔하다~= suýt|만하다~= đáng|Qua ghi chép, có vẻ vị vua đó rất thương dân."),
    G("V-던 차에 · V-던 참에", "đúng lúc đang (định)…", "Đúng lúc đang định làm thì có cơ hội/việc xảy ra.",
      ["역사 공부를 하려던 차에 좋은 책을 선물 받았다.=Đúng lúc đang định học lịch sử thì được tặng cuốn sách hay.", "연락하려던 참에 전화가 왔어요.=Đúng lúc định liên lạc thì có điện thoại."],
      "박물관에 가 보려___ 차에 무료 관람 소식을 들었다.|던|는~mẫu cố định là -(으)려던 차에|ㄴ~sai dạng|ㄹ~sai dạng|Đúng lúc đang định đi bảo tàng thì nghe tin vào cửa miễn phí."),
  ]),

  L(6, 11, "현대의 의학", "Y học hiện đại",
    "의학:y học|치료법:phương pháp điều trị|백신:vắc-xin|유전자:gen|장기 이식:cấy ghép nội tạng|수명:tuổi thọ|난치병:bệnh nan y|임상 시험:thử nghiệm lâm sàng|부작용:tác dụng phụ|예방 접종:tiêm phòng", [
    G("V-기 나름이다", "tùy thuộc vào (cách làm)", "Kết quả phụ thuộc vào việc làm thế nào: 건강은 관리하기 나름이다.",
      ["병의 회복은 환자가 노력하기 나름이에요.=Việc khỏi bệnh tùy vào nỗ lực của bệnh nhân.", "행복은 생각하기 나름이다.=Hạnh phúc tùy vào cách nghĩ."],
      "같은 약이라도 효과는 어떻게 ___ 나름이에요.|복용하기|복용해서~-아서 không đi với 나름|복용하는~-는 không đi với 나름이다|복용할~-(으)ㄹ không đi với 나름이다|Cùng một loại thuốc nhưng hiệu quả tùy vào cách dùng."),
    G("V/A-(으)ㄹ 리가 없다", "không lý nào, không thể nào", "Phủ định mạnh khả năng: 그럴 리가 없어요.",
      ["검사 결과가 틀릴 리가 없어요.=Không lý nào kết quả xét nghiệm sai.", "그 의사가 실수했을 리가 없다.=Không thể nào bác sĩ đó đã sai sót."],
      "임상 시험을 마친 약인데 부작용이 그렇게 ___ 리가 없어요.|심할|심한~mẫu cố định là -(으)ㄹ 리가 없다|심해서~-아서 không đi với 리|심하는~tính từ không dùng -는|Thuốc đã qua thử nghiệm lâm sàng thì không lý nào tác dụng phụ nặng đến thế."),
  ]),

  L(6, 12, "인간과 자연", "Con người và tự nhiên",
    "생태계:hệ sinh thái|멸종:tuyệt chủng|기후 변화:biến đổi khí hậu|자연재해:thiên tai|홍수:lũ lụt|가뭄:hạn hán|산림:rừng|공존하다:cùng tồn tại|파괴하다:phá hủy|지속 가능하다:bền vững", [
    G("V/A-길래", "vì (thấy…) nên (văn nói)", "Lý do người nói nhận thấy, vế sau là hành động của người nói: 날씨가 좋길래 산에 갔어요.",
      ["날씨가 좋길래 숲으로 산책을 갔어요.=Thấy trời đẹp nên tôi đi dạo trong rừng.", "꽃이 예쁘길래 사진을 찍었어요.=Thấy hoa đẹp nên tôi chụp ảnh."],
      "강물이 너무 ___ 사진을 찍어서 신고했어요.|더럽길래|더러울수록~= càng bẩn càng|더럽더라도~= dù bẩn|더럽고자~-고자 = nhằm (mục đích)|Thấy nước sông bẩn quá nên tôi chụp ảnh rồi trình báo."),
    G("V/A-(으)ㄴ/는 탓에", "tại, do (lỗi, nguyên nhân xấu)", "Nguyên nhân dẫn tới kết quả không tốt, hàm ý trách móc: 나무를 마구 베는 탓에 홍수가 났다.",
      ["산림을 파괴한 탓에 많은 동물이 사라졌다.=Do phá rừng mà nhiều loài động vật biến mất.", "비가 오지 않은 탓에 가뭄이 심하다.=Tại không mưa nên hạn hán nặng."],
      "사람들이 쓰레기를 함부로 ___ 탓에 바다가 오염되었다.|버린|버릴~-(으)ㄹ 탓 sai; nguyên nhân đã xảy ra dùng -(으)ㄴ 탓에|버려서~-아서 không đi với 탓|버리고자~= nhằm vứt|Tại con người vứt rác bừa bãi mà biển bị ô nhiễm."),
  ]),

  L(6, 13, "정보와 통신", "Thông tin và truyền thông",
    "정보화:tin học hóa|통신:viễn thông|스마트폰:điện thoại thông minh|빅데이터:dữ liệu lớn|개인 정보 유출:rò rỉ thông tin cá nhân|해킹:tấn công mạng|사생활:đời tư|플랫폼:nền tảng|디지털 격차:khoảng cách số|보안:bảo mật", [
    G("V-는 바(이다)", "điều mà, như đã (văn viết, trang trọng)", "Dùng trong văn bản trang trọng để chỉ nội dung: 앞에서 살펴본 바와 같이…",
      ["앞에서 살펴본 바와 같이 개인 정보 보호가 중요하다.=Như đã xem xét ở trên, bảo vệ thông tin cá nhân rất quan trọng.", "조사한 바에 따르면 청소년의 90%가 스마트폰을 쓴다.=Theo những gì đã điều tra, 90% thanh thiếu niên dùng smartphone."],
      "(văn viết) 위에서 ___ 바와 같이 디지털 격차가 커지고 있다.|언급한|언급할~-(으)ㄹ 바 không dùng cho điều đã nói ở trên|언급해서~-아서 không đi với 바|언급하고~-고 không đi với 바|Như đã đề cập ở trên, khoảng cách số đang ngày càng lớn."),
    G("N에 불과하다", "chỉ là, không hơn", "Nhấn mạnh mức độ thấp, nhỏ: 그것은 시작에 불과하다.",
      ["우리가 아는 정보는 일부에 불과하다.=Thông tin chúng ta biết chỉ là một phần.", "해킹 피해는 빙산의 일각에 불과하다.=Thiệt hại do hack chỉ là phần nổi của tảng băng."],
      "인터넷 사용률이 10년 전에는 30%___ 불과했다.|에|를~cấu trúc cố định là N에 불과하다|로~sai cấu trúc|만~sai cấu trúc|Tỷ lệ dùng internet 10 năm trước chỉ là 30%."),
  ]),

  L(6, 14, "현대사회의 문제", "Vấn đề của xã hội hiện đại",
    "빈부 격차:khoảng cách giàu nghèo|실업:thất nghiệp|고독사:chết cô độc|청년 문제:vấn đề thanh niên|주거 문제:vấn đề nhà ở|차별:phân biệt|갈등:mâu thuẫn|해결책:giải pháp|정책:chính sách|사회 안전망:lưới an sinh xã hội", [
    G("V-(으)ㄹ 우려가 있다", "có nguy cơ, e rằng", "Khả năng xảy ra điều xấu (văn viết): 갈등이 커질 우려가 있다.",
      ["이 정책은 빈부 격차를 키울 우려가 있다.=Chính sách này có nguy cơ làm tăng khoảng cách giàu nghèo.", "개인 정보가 유출될 우려가 있다.=Có nguy cơ thông tin cá nhân bị rò rỉ."],
      "대책이 없으면 청년 실업이 더 ___ 우려가 있다.|심해질|심해지는~mẫu cố định là -(으)ㄹ 우려가 있다|심해져서~-아서 không đi với 우려|심해진~-(으)ㄴ không đi với 우려가 있다|Nếu không có biện pháp, e rằng thất nghiệp thanh niên sẽ trầm trọng hơn."),
    G("V-는 실정이다", "thực tế là, tình hình là (văn viết)", "Mô tả thực trạng (thường tiêu cực): 대책이 부족한 실정이다.",
      ["많은 청년이 집을 구하지 못하는 실정이다.=Thực tế là nhiều thanh niên không tìm được nhà.", "지원이 턱없이 부족한 실정이다.=Thực trạng là hỗ trợ còn thiếu trầm trọng."],
      "노인을 돌볼 사람이 ___ 실정이다.|부족한|부족할~-(으)ㄹ 실정 sai; thực trạng hiện tại dùng -(으)ㄴ/는|부족해서~-아서 không đi với 실정|부족하고자~= nhằm thiếu (vô nghĩa)|Thực trạng là thiếu người chăm sóc người già."),
  ]),

  L(6, 15, "취업과 직장 생활", "Việc làm và đời sống công sở",
    "취업난:khó khăn tìm việc|구직자:người tìm việc|스펙:hồ sơ năng lực|인턴:thực tập|정규직:nhân viên chính thức|비정규직:nhân viên hợp đồng|이직하다:chuyển việc|워라밸:cân bằng công việc–cuộc sống|조직 문화:văn hóa tổ chức|역량:năng lực", [
    G("V-아/어야지(요)", "phải… chứ (quyết tâm / khuyên)", "Tự nhủ quyết tâm hoặc nhắc người khác nên làm: 내일부터는 일찍 출근해야지.",
      ["이번에는 꼭 합격해야지.=Lần này nhất định phải đỗ chứ.", "면접 전에 회사 정보를 알아봐야지요.=Trước khi phỏng vấn phải tìm hiểu thông tin công ty chứ."],
      "(tự nhủ) 이번 인턴은 정말 열심히 ___.|해야지|했어야지~là trách việc ĐÃ không làm trong quá khứ|하려나~= liệu có làm không|할 리가 없지~= không lý nào làm|(Tự nhủ) Đợt thực tập này phải thật chăm chỉ chứ."),
    G("V-(으)ㄴ/는 이상", "một khi đã…", "Đã ở tình huống đó thì đương nhiên phải…: 입사한 이상 최선을 다해야 한다.",
      ["회사에 들어간 이상 규칙을 따라야 한다.=Một khi đã vào công ty thì phải theo quy định.", "약속한 이상 지켜야 해요.=Một khi đã hứa thì phải giữ."],
      "정규직이 ___ 이상 책임감을 가져야 합니다.|된|될~sự việc đã xảy ra dùng -(으)ㄴ 이상|되어서~-아서 không đi với 이상|되고~-고 không đi với 이상|Một khi đã thành nhân viên chính thức thì phải có trách nhiệm."),
  ]),
];
