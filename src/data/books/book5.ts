import { G, L } from "./dsl";

// QUYỂN 5 — CAO CẤP 5 (15 bài). Chủ đề theo mục lục; ngữ pháp cao cấp tiêu biểu của quyển.
export const BOOK5 = [
  L(5, 1, "만남과 교류", "Gặp gỡ và giao lưu",
    "인맥:mối quan hệ|교류하다:giao lưu|첫인상:ấn tượng đầu|어색하다:ngượng ngùng|친분:tình thân|모임:buổi họp mặt|명함:danh thiếp|소통하다:giao tiếp|공감하다:đồng cảm|거리감:khoảng cách", [
    G("V-(으)ㄹ걸 (그랬다)", "lẽ ra nên… (tiếc nuối)", "Hối tiếc vì đã không làm: 미리 연락할걸 그랬어요. Phủ định: -지 말걸.",
      ["모임에 일찍 갈걸 그랬어요.=Lẽ ra tôi nên đến buổi họp mặt sớm.", "그런 말을 하지 말걸.=Lẽ ra đừng nói câu đó."],
      "그 사람에게 명함을 ___ 그랬어요.|받을걸|받을게~-(으)ㄹ게 là lời hứa|받았을까~câu hỏi phỏng đoán|받으려고~= để|Lẽ ra tôi nên nhận danh thiếp của người đó."),
    G("V-다(가) 보면", "cứ… thì sẽ (kết quả)", "Nếu tiếp tục làm thì sẽ dẫn tới kết quả: 자주 만나다 보면 친해질 거예요.",
      ["자주 이야기하다 보면 어색함이 없어질 거예요.=Cứ nói chuyện thường xuyên thì sẽ hết ngượng.", "살다 보면 좋은 날도 있어요.=Sống mãi rồi cũng có ngày tốt đẹp."],
      "꾸준히 ___ 친구가 많이 생길 거예요.|교류하다 보면|교류했다가~= đã giao lưu rồi lại thôi|교류하느라고~= vì mải giao lưu (thường kết quả xấu)|교류하자마자~= ngay sau khi|Cứ giao lưu đều đặn thì sẽ có nhiều bạn."),
  ]),

  L(5, 2, "서울", "Seoul",
    "수도:thủ đô|고궁:cung điện cổ|한강:sông Hàn|명소:danh thắng|도심:trung tâm thành phố|교외:ngoại ô|야경:cảnh đêm|발달하다:phát triển|인구가 밀집되다:dân cư đông đúc|전통과 현대:truyền thống và hiện đại", [
    G("V-(으)ㄴ 채(로)", "trong tình trạng (giữ nguyên)", "Giữ nguyên trạng thái của hành động trước khi làm việc sau: 신발을 신은 채로 들어가면 안 돼요.",
      ["창문을 연 채로 잠이 들었어요.=Tôi ngủ thiếp đi trong lúc cửa sổ vẫn mở.", "한복을 입은 채 고궁을 구경했어요.=Tôi tham quan cung điện trong bộ hanbok."],
      "피곤해서 불을 ___ 채로 잤어요.|켠|켜는~cấu trúc là -(으)ㄴ 채로|켜서~-아서 không đi với 채|켤~-(으)ㄹ không đi với 채로|Mệt quá nên tôi ngủ trong khi vẫn bật đèn."),
    G("V/A-(으)ㄹ 정도로", "đến mức", "Mức độ: 눈을 뜰 수 없을 정도로 바람이 불었어요.",
      ["서울의 야경은 감탄할 정도로 아름다워요.=Cảnh đêm Seoul đẹp đến mức phải trầm trồ.", "지하철이 숨을 쉴 수 없을 정도로 복잡해요.=Tàu điện đông đến mức không thở nổi."],
      "주말의 명동은 걸을 수 없___ 사람이 많아요.|을 정도로|는 정도로~với 없다 + mức độ dùng -(으)ㄹ 정도로|어서 정도로~sai cấu trúc|으면 정도로~sai cấu trúc|Myeongdong cuối tuần đông đến mức không đi nổi."),
  ]),

  L(5, 3, "현대인의 건강", "Sức khỏe người hiện đại",
    "만성 피로:mệt mỏi mãn tính|운동 부족:thiếu vận động|비만:béo phì|수면 부족:thiếu ngủ|면역력:sức đề kháng|건강 검진:khám sức khỏe|과로하다:làm việc quá sức|식습관:thói quen ăn uống|스트레칭:giãn cơ|회복하다:hồi phục", [
    G("V-고 말다", "rốt cuộc đã (kết quả ngoài ý muốn)", "Kết quả không mong muốn xảy ra: 결국 병이 나고 말았어요.",
      ["무리하다가 결국 쓰러지고 말았어요.=Cố quá sức rồi cuối cùng đã ngã quỵ.", "다이어트를 하다가 또 야식을 먹고 말았어요.=Đang ăn kiêng rồi lại lỡ ăn đêm."],
      "매일 야근하다가 결국 병이 ___.|나고 말았어요|나고 싶었어요~-고 싶다 = muốn, trái nghĩa|날 뻔했어요~= suýt bị (nhưng KHÔNG bị), câu có \"결국\"|나도 돼요~= bị cũng được|Ngày nào cũng làm đêm, rốt cuộc đã đổ bệnh."),
    G("V/A-아/어서 그런지", "có lẽ vì … nên", "Đoán nguyên nhân không chắc chắn: 잠을 못 자서 그런지 머리가 아파요.",
      ["운동을 시작해서 그런지 요즘 덜 피곤해요.=Có lẽ vì bắt đầu tập thể dục nên dạo này đỡ mệt.", "날씨가 추워서 그런지 감기 환자가 많아요.=Có lẽ do trời lạnh nên nhiều người bị cảm."],
      "어제 늦게 ___ 그런지 하루 종일 피곤해요.|자서|자니까~-니까 khẳng định lý do, không đi với 그런지|자면~= nếu|자도~= dù|Có lẽ vì hôm qua ngủ muộn nên cả ngày mệt."),
  ]),

  L(5, 4, "사회와 봉사", "Xã hội và tình nguyện",
    "봉사하다:phục vụ, tình nguyện|자원봉사자:tình nguyện viên|기부하다:quyên góp|소외 계층:tầng lớp bị bỏ rơi|나눔:sẻ chia|복지:phúc lợi|참여하다:tham gia|보람:ý nghĩa, mãn nguyện|헌혈:hiến máu|이웃 돕기:giúp đỡ hàng xóm", [
    G("V/A-(으)ㄹ 뿐만 아니라", "không những… mà còn", "Thêm thông tin: 봉사는 남을 도울 뿐만 아니라 나에게도 보람이 있어요.",
      ["봉사 활동은 남을 도울 뿐만 아니라 자신도 성장하게 해요.=Tình nguyện không chỉ giúp người khác mà còn khiến bản thân trưởng thành.", "그는 돈을 기부할 뿐만 아니라 직접 봉사도 해요.=Anh ấy không chỉ quyên góp mà còn trực tiếp làm tình nguyện."],
      "헌혈은 생명을 ___ 뿐만 아니라 건강 검진도 받을 수 있어요.|살릴|살리는~cấu trúc là -(으)ㄹ 뿐만 아니라|살려서~-아서 không đi với 뿐|살렸던~-던 không đi với 뿐만|Hiến máu không chỉ cứu người mà còn được kiểm tra sức khỏe."),
    G("V-는 한", "chừng nào còn…", "Điều kiện duy trì: 제가 할 수 있는 한 돕겠습니다.",
      ["건강이 허락하는 한 봉사를 계속할 거예요.=Chừng nào sức khỏe cho phép tôi sẽ tiếp tục tình nguyện.", "가능한 한 많이 참여해 주세요.=Hãy tham gia nhiều nhất có thể."],
      "제가 살아 ___ 한 이 일을 그만두지 않겠어요.|있는|있을~cấu trúc là -는 한|있어서~-아서 không đi với 한|있던~-던 không đi với 한|Chừng nào tôi còn sống tôi sẽ không bỏ việc này."),
  ]),

  L(5, 5, "뉴스와 신문", "Tin tức và báo chí",
    "기사:bài báo|보도하다:đưa tin|언론:ngôn luận|기자:phóng viên|속보:tin nóng|여론:dư luận|사설:xã luận|헤드라인:tiêu đề|취재하다:lấy tin|사실 확인:kiểm chứng", [
    G("V/A-(으)ㅁ", "danh từ hóa (văn viết, tiêu đề, thông báo)", "Dùng trong ghi chú, tiêu đề, thông báo ngắn: 회의가 취소됨, 출입을 금함.",
      ["내일 오전 10시에 회의가 있음.=Có cuộc họp lúc 10 giờ sáng mai.", "이 사실이 확인되었음을 알려 드립니다.=Xin thông báo sự việc này đã được xác nhận."],
      "(thông báo) 오늘 도서관 휴관___.|함|해요~đuôi hội thoại, không dùng cho thông báo ngắn kiểu này|합니까~câu hỏi|하자~lời rủ thân mật|Hôm nay thư viện nghỉ."),
    G("N에 의하면 · N에 따르면", "theo (nguồn tin)", "Dẫn nguồn, thường đi với -다고 하다/-대요: 뉴스에 의하면 …",
      ["기사에 의하면 물가가 또 올랐다고 해요.=Theo bài báo, vật giá lại tăng.", "일기 예보에 따르면 내일 눈이 온대요.=Theo dự báo thời tiết mai có tuyết."],
      "오늘 신문___ 의하면 실업률이 낮아졌다고 해요.|에|을~cấu trúc cố định là N에 의하면|으로~sai cấu trúc|에서~sai cấu trúc|Theo báo hôm nay, tỷ lệ thất nghiệp đã giảm."),
  ]),

  L(5, 6, "역사 속의 인물", "Nhân vật trong lịch sử",
    "위인:vĩ nhân|업적:thành tựu|발명하다:phát minh|세종대왕:vua Sejong|한글:chữ Hangul|창제하다:sáng tạo ra|존경하다:kính trọng|후손:hậu thế|기리다:tưởng nhớ|애국심:lòng yêu nước", [
    G("V-다시피", "như… (đã biết/thấy)", "Nhắc điều người nghe đã biết: 아시다시피 세종대왕은 한글을 만들었습니다.",
      ["여러분도 아시다시피 한글은 과학적인 문자입니다.=Như các bạn đã biết, Hangul là chữ viết khoa học.", "보시다시피 이곳은 오래된 궁입니다.=Như quý vị thấy, đây là cung điện cổ."],
      "___ 이순신 장군은 나라를 지킨 영웅입니다.|아시다시피|아시는데~mở đầu bằng \"biết nhưng…\" không hợp|아시면~= nếu biết|아시니까~= vì quý vị biết nên…|Như quý vị đã biết, tướng Yi Sun-sin là anh hùng bảo vệ đất nước."),
    G("V-(으)ㅁ으로써", "bằng cách, nhờ việc (văn viết)", "Phương tiện dẫn tới kết quả: 한글을 창제함으로써 백성이 글을 읽게 되었다.",
      ["세종대왕은 한글을 만듦으로써 백성을 도왔다.=Vua Sejong đã giúp dân chúng bằng cách tạo ra Hangul.", "꾸준히 노력함으로써 꿈을 이뤘다.=Nhờ nỗ lực bền bỉ mà đạt được ước mơ."],
      "그는 새로운 기술을 ___ 나라 발전에 기여했다.|발명함으로써|발명하면서도~= dù phát minh nhưng|발명해 봤자~= dù có phát minh cũng vô ích|발명할수록~= càng phát minh càng|Ông đã đóng góp cho đất nước bằng việc phát minh công nghệ mới."),
  ]),

  L(5, 7, "속담과 관용표현", "Tục ngữ và thành ngữ",
    "속담:tục ngữ|관용 표현:thành ngữ|비유하다:ví von|발이 넓다:quan hệ rộng|눈이 높다:kén chọn|손이 크다:hào phóng|입이 무겁다:kín miệng|귀가 얇다:cả tin|그림의 떡:bánh vẽ|식은 죽 먹기:dễ như ăn cháo", [
    G("V/A-더니", "trước đây (thấy)… mà giờ / … nên", "Người nói kể lại điều mình trực tiếp thấy, rồi nêu kết quả hoặc thay đổi: 어제는 춥더니 오늘은 따뜻하네요.",
      ["동생이 열심히 공부하더니 시험에 합격했어요.=Em học chăm lắm, rồi đã thi đỗ.", "아침에는 맑더니 오후에 비가 와요.=Sáng thì trời quang, chiều lại mưa."],
      "(mình đã thấy) 친구가 매일 운동을 ___ 살이 많이 빠졌어요.|하더니|하자마자~= ngay sau khi, không diễn tả quá trình đã chứng kiến|하려면~= nếu định|하는데도~= dù đang làm|Thấy bạn ngày nào cũng tập, rồi đã giảm cân nhiều."),
    G("V-는 법이다", "lẽ thường là, vốn dĩ", "Nói chân lý, lẽ tự nhiên: 노력하면 성공하는 법이에요.",
      ["시간이 지나면 잊혀지는 법이에요.=Thời gian trôi thì lẽ thường sẽ quên.", "말이 많으면 실수도 많은 법이다.=Nói nhiều thì lẽ thường sai nhiều."],
      "뿌린 대로 ___ 법이에요.|거두는|거둘~-(으)ㄹ 법하다 có nghĩa khác (có khả năng); mẫu chân lý là -는 법이다|거둬서~-아서 không đi với 법|거두던~-던 không đi với 법이다|Gieo gì gặt nấy là lẽ thường."),
  ]),

  L(5, 8, "광고", "Quảng cáo",
    "광고:quảng cáo|소비자:người tiêu dùng|상품:sản phẩm|홍보하다:quảng bá|효과:hiệu quả|과장 광고:quảng cáo phóng đại|모델:người mẫu|구매욕:ham muốn mua|문구:câu chữ|시선을 끌다:thu hút ánh nhìn", [
    G("N(이)라도", "dù chỉ là, thôi thì… cũng được", "Lựa chọn không tốt nhất nhưng chấp nhận: 시간이 없으면 커피라도 마셔요.",
      ["새 제품이 비싸면 중고라도 살래요.=Nếu sản phẩm mới đắt thì đồ cũ cũng được.", "바쁘면 전화라도 해 주세요.=Bận thì ít ra gọi điện cũng được."],
      "광고 모델이 어려우면 사진___ 찍어 보세요.|이라도|이나마나~sai dạng|밖에~cần đi với phủ định|만큼~= bằng|Nếu làm người mẫu quảng cáo khó thì ít nhất hãy thử chụp ảnh."),
    G("V-기만 하면", "hễ… là (luôn)", "Hễ điều kiện xảy ra thì kết quả luôn theo sau: 광고만 보면 사고 싶어져요.",
      ["이 노래만 들으면 그 광고가 생각나요.=Hễ nghe bài này là nhớ đến quảng cáo đó.", "세일하기만 하면 사람들이 몰려요.=Hễ giảm giá là người ta đổ xô đến."],
      "그 광고를 ___ 웃음이 나요.|보기만 하면|보기 때문에~= vì xem|보기 전에~= trước khi xem|보기로 하면~= nếu quyết định xem|Hễ xem quảng cáo đó là tôi bật cười."),
  ]),

  L(5, 9, "생활의 변화와 주거", "Thay đổi cuộc sống và nhà ở",
    "주거:nhà ở|아파트:chung cư|단독 주택:nhà riêng|한옥:nhà truyền thống|1인 가구:hộ một người|편의 시설:tiện ích|도시화:đô thị hóa|생활 방식:lối sống|변화하다:thay đổi|공동체:cộng đồng", [
    G("V/A-(으)ㄴ/는 셈이다", "coi như là, cũng như là", "Kết luận gần đúng: 한 달에 두 번 이사한 셈이에요.",
      ["월급의 절반을 월세로 내는 셈이에요.=Coi như trả một nửa lương cho tiền thuê nhà.", "거의 다 끝난 셈이에요.=Coi như đã gần xong rồi."],
      "10년 동안 이 집에서 살았으니 여기가 고향인 ___.|셈이에요|척해요~= giả vờ|뻔해요~= suýt|체해요~= làm ra vẻ|Sống ở nhà này 10 năm rồi nên coi như đây là quê."),
    G("V-아/어 오다 · 가다", "(đã) … đến nay / (sẽ) … dần", "-아/어 오다: kéo dài từ quá khứ tới hiện tại; -아/어 가다: tiếp diễn về sau.",
      ["한국의 주거 문화는 크게 변해 왔어요.=Văn hóa nhà ở Hàn đã thay đổi lớn cho đến nay.", "앞으로도 계속 발전해 갈 거예요.=Sau này vẫn sẽ tiếp tục phát triển."],
      "우리 가족은 30년 동안 이 동네에서 ___ 왔어요.|살아|살고~-고 오다 = làm rồi mới đến (nghĩa khác)|살러~-(으)러 오다 = đến để sống|살면~= nếu|Gia đình tôi đã sống ở khu này suốt 30 năm nay."),
  ]),

  L(5, 10, "대중문화", "Văn hóa đại chúng",
    "대중문화:văn hóa đại chúng|한류:làn sóng Hàn|아이돌:thần tượng|팬:người hâm mộ|음원:bản nhạc số|열풍:cơn sốt|드라마:phim truyền hình|공연:biểu diễn|인기:độ nổi tiếng|영향을 미치다:gây ảnh hưởng", [
    G("V/A-(으)ㄹ 만큼", "đến mức, bằng (mức độ)", "Mức độ tương đương: 모르는 사람이 없을 만큼 유명해요.",
      ["그 가수는 모르는 사람이 없을 만큼 유명해요.=Ca sĩ đó nổi tiếng đến mức ai cũng biết.", "먹을 만큼만 사세요.=Chỉ mua vừa đủ ăn thôi."],
      "그 드라마는 밤을 ___ 만큼 재미있어요.|새울|새우는~mẫu mức độ dùng -(으)ㄹ 만큼|새워서~-아서 không đi với 만큼|새웠던~-던 không đi với 만큼|Bộ phim đó hay đến mức thức trắng đêm để xem."),
    G("V-는 데(에)", "cho việc, trong việc", "Mục đích/lĩnh vực: 한국어를 배우는 데 드라마가 도움이 돼요.",
      ["한국어를 공부하는 데 케이팝이 도움이 됐어요.=K-pop đã giúp ích cho việc học tiếng Hàn.", "이 앨범을 만드는 데 2년이 걸렸어요.=Làm album này mất 2 năm."],
      "콘서트 표를 ___ 데 세 시간이 걸렸어요.|사는|산~-(으)ㄴ 데 (quá khứ) không dùng cho \"việc làm gì tốn…\"|살~-(으)ㄹ 데 = chỗ để|사서~-아서 không đi với 데|Mua vé concert mất 3 tiếng."),
  ]),

  L(5, 11, "관광과 안내", "Du lịch và hướng dẫn",
    "관광객:khách du lịch|안내원:hướng dẫn viên|관람하다:tham quan|입장료:phí vào cửa|유적지:di tích|문화재:di sản văn hóa|체험하다:trải nghiệm|일정표:lịch trình|집합 장소:điểm tập trung|주의 사항:lưu ý", [
    G("V/A-거든", "nếu (thì hãy…)", "Điều kiện, vế sau là mệnh lệnh/đề nghị/ý định: 질문이 있거든 말씀하세요.",
      ["궁금한 점이 있거든 안내원에게 물어보세요.=Nếu có thắc mắc thì hãy hỏi hướng dẫn viên.", "도착하거든 연락해 주세요.=Đến nơi thì liên lạc nhé."],
      "길을 ___ 이 번호로 전화하세요.|잃어버리거든|잃어버려서~= vì đã lạc|잃어버렸더니~= đã lạc, kết quả là|잃어버릴수록~= càng lạc càng|Nếu lạc đường thì hãy gọi số này."),
    G("V-(으)시기 바랍니다", "kính mong quý vị… (thông báo trang trọng)", "Dùng khi hướng dẫn, thông báo lịch sự.",
      ["입장하실 때 표를 보여 주시기 바랍니다.=Kính mong quý vị xuất trình vé khi vào.", "사진 촬영은 삼가시기 바랍니다.=Kính mong quý vị không chụp ảnh."],
      "출발 10분 전까지 버스에 ___ 바랍니다.|타시기|타시도록~đúng ngữ pháp với 하다 (-도록 하다) nhưng không đi với 바랍니다 theo mẫu này|타셔서~-아서 không đi với 바라다|타실~-(으)ㄹ không đi với 바랍니다|Kính mong quý vị lên xe trước giờ khởi hành 10 phút."),
  ]),

  L(5, 12, "산업과 경제", "Công nghiệp và kinh tế",
    "경제:kinh tế|산업:công nghiệp|수출:xuất khẩu|수입:nhập khẩu|성장하다:tăng trưởng|기업:doanh nghiệp|투자하다:đầu tư|불황:suy thoái|물가:vật giá|반도체:chất bán dẫn", [
    G("V/A-(으)면서도", "mặc dù… nhưng (đồng thời)", "Hai tính chất/hành động trái ngược cùng tồn tại: 값이 싸면서도 품질이 좋아요.",
      ["그 회사는 규모가 작으면서도 수출을 많이 해요.=Công ty đó quy mô nhỏ nhưng xuất khẩu nhiều.", "알면서도 모르는 척했어요.=Biết mà vẫn giả vờ không biết."],
      "이 제품은 가격이 ___ 성능이 뛰어나요.|저렴하면서도|저렴해서~= vì rẻ nên (không thể hiện sự trái ngược)|저렴하려면~= nếu muốn rẻ|저렴할수록~= càng rẻ càng|Sản phẩm này giá rẻ mà tính năng vẫn vượt trội."),
    G("V-(으)ㅁ에 따라", "theo (sự thay đổi), cùng với việc", "Thay đổi kéo theo thay đổi (văn viết): 경제가 성장함에 따라 소득이 늘었다.",
      ["산업이 발달함에 따라 도시가 커졌다.=Cùng với sự phát triển công nghiệp, thành phố mở rộng.", "수출이 증가함에 따라 경제가 회복되었다.=Theo đà xuất khẩu tăng, kinh tế phục hồi."],
      "기술이 ___ 일자리의 모습도 바뀌고 있다.|발전함에 따라|발전하는 바람에~-는 바람에 dùng cho nguyên nhân bất ngờ, kết quả xấu|발전할 텐데~= chắc sẽ phát triển vậy mà|발전하거든~= nếu phát triển thì hãy|Cùng với sự phát triển công nghệ, diện mạo việc làm cũng đang thay đổi."),
  ]),

  L(5, 13, "한국인의 사고방식", "Cách suy nghĩ của người Hàn",
    "사고방식:cách suy nghĩ|정:tình cảm gắn bó|눈치:tinh ý|체면:thể diện|우리:chúng ta (tinh thần cộng đồng)|빨리빨리:nhanh nhanh|위계질서:thứ bậc|예의:lễ nghĩa|공동체 의식:ý thức cộng đồng|가치관:giá trị quan", [
    G("V/A-게 마련이다", "đương nhiên là, rồi sẽ", "Điều tất yếu: 사람은 누구나 실수하게 마련이에요.",
      ["오래 같이 지내면 정이 들게 마련이에요.=Ở với nhau lâu thì đương nhiên sẽ có tình cảm.", "급하게 하면 실수하게 마련이다.=Làm vội thì đương nhiên sẽ mắc lỗi."],
      "열심히 노력하면 좋은 결과가 ___ 마련이에요.|나오게|나오는~mẫu cố định là -게 마련이다|나와서~-아서 không đi với 마련|나올~-(으)ㄹ không đi với 마련이다|Nỗ lực chăm chỉ thì đương nhiên kết quả tốt sẽ đến."),
    G("N(이)야말로", "chính là, mới thật là", "Nhấn mạnh: 정이야말로 한국인의 특징이에요.",
      ["'정'이야말로 한국 문화를 이해하는 열쇠예요.=\"Jeong\" chính là chìa khóa hiểu văn hóa Hàn.", "이 일이야말로 제가 하고 싶었던 일이에요.=Việc này mới thật là việc tôi muốn làm."],
      "가족___ 가장 소중한 존재예요.|이야말로|이나마~= dù chỉ là (nghĩa hạ thấp)|이라도~= dù chỉ là|이든지~= dù là… gì đi nữa|Gia đình mới chính là điều quý giá nhất."),
  ]),

  L(5, 14, "한국인의 일생", "Cuộc đời người Hàn",
    "돌잔치:tiệc thôi nôi|성년식:lễ trưởng thành|결혼식:lễ cưới|환갑:sinh nhật 60 tuổi|장례식:tang lễ|제사:cúng giỗ|출생:sinh ra|성장:trưởng thành|노후:tuổi già|일생:cả đời", [
    G("V-는 대로", "ngay khi", "Việc sau làm ngay khi việc trước xong: 도착하는 대로 연락드릴게요.",
      ["결과가 나오는 대로 알려 드리겠습니다.=Có kết quả là tôi báo ngay.", "일이 끝나는 대로 돌잔치에 갈게요.=Xong việc là tôi đến tiệc thôi nôi ngay."],
      "날짜가 ___ 대로 청첩장을 보낼게요.|정해지는|정해진~-(으)ㄴ 대로 = theo đúng như đã định (nghĩa khác)|정해져서~-아서 không đi với 대로|정해질~-(으)ㄹ không đi với 대로|Ngày được ấn định là tôi sẽ gửi thiệp cưới ngay."),
    G("V/A-기에 · N이기에", "vì (văn viết, trang trọng)", "Nêu lý do trong văn viết/phát biểu: 소중한 날이기에 가족이 모두 모였다.",
      ["뜻깊은 날이기에 온 가족이 모였습니다.=Vì là ngày ý nghĩa nên cả nhà tụ họp.", "부모님이 연세가 많으시기에 환갑잔치를 크게 했다.=Vì bố mẹ đã cao tuổi nên tổ chức tiệc mừng thọ lớn."],
      "(văn viết) 인생에 한 번뿐인 ___ 정성껏 준비했다.|날이기에|날이거든~-거든 dùng trong hội thoại, không phải văn viết nêu lý do|날일수록~= càng là ngày|날이더라도~= dù là ngày|Vì là ngày chỉ có một lần trong đời nên đã chuẩn bị chu đáo."),
  ]),

  L(5, 15, "한국 유학", "Du học Hàn Quốc",
    "유학생:du học sinh|어학연수:học tiếng|장학생:sinh viên học bổng|논문:luận văn|학위:học vị|지도 교수:giáo sư hướng dẫn|적응:thích nghi|생활비:sinh hoạt phí|비자 연장:gia hạn visa|진학하다:học lên", [
    G("V-(으)ㄹ 겸 (해서)", "nhân tiện, kiêm luôn", "Làm một việc với hai mục đích: 한국어도 배울 겸 친구도 사귈 겸 동아리에 들어갔어요.",
      ["바람도 쐴 겸 산책했어요.=Đi dạo nhân tiện hóng gió.", "어학연수도 할 겸 여행도 할 겸 한국에 갔어요.=Sang Hàn vừa học tiếng vừa du lịch."],
      "논문 자료도 ___ 겸 도서관에 갔어요.|찾을|찾는~mẫu cố định là -(으)ㄹ 겸|찾아서~-아서 không đi với 겸|찾은~-(으)ㄴ không đi với 겸|Tôi đến thư viện, nhân tiện tìm tài liệu luận văn."),
    G("V-(으)ㄹ 게 아니라", "không nên… mà hãy", "Bác bỏ cách làm này và đề xuất cách khác: 걱정만 할 게 아니라 방법을 찾아보세요.",
      ["혼자 고민할 게 아니라 지도 교수님과 상담하세요.=Đừng trăn trở một mình mà hãy tư vấn với giáo sư hướng dẫn.", "기다릴 게 아니라 먼저 연락해 보세요.=Đừng chờ mà hãy liên lạc trước."],
      "한국 친구만 ___ 게 아니라 다른 나라 친구도 사귀어 보세요.|사귈|사귀는~mẫu cố định là -(으)ㄹ 게 아니라|사귀어서~-아서 không đi với 게|사귄~-(으)ㄴ không đi với 게 아니라|Đừng chỉ kết bạn với người Hàn mà hãy thử kết bạn với người nước khác nữa."),
  ]),
];
