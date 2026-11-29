/**
 * ============================================================================
 * VOCAB & GRAMMAR ARENA v3.2 — BÍ KÍP NGỮ PHÁP SIÊU TỐC (48 UNITS: KHỐI 6–9)
 * Hệ thống Luyện tập Độc quyền — Tiếng Anh cùng thầy Bình
 * ============================================================================
 */
(() => {
  "use strict";

  const GRAMMAR_GUIDES = {
    // ============================ KHỐI 6 (GLOBAL SUCCESS 6) ============================
    "g6-u1": {
      focus: "Thì Hiện tại đơn & Trạng từ chỉ tần suất",
      bullets: [
        "Dấu hiệu: always, usually, often, sometimes, never, every day.",
        "Công thức V thường: I/You/We/They/Số nhiều + V nguyên; He/She/It/Số ít + V-s/es (phủ định: don't / doesn't + V).",
        "Công thức To-be: I + am; He/She/It + is; You/We/They + are.",
        "Vị trí trạng từ tần suất: Đứng SAU To-be (is always) và TRƯỚC V thường (often go)."
      ]
    },
    "g6-u2": {
      focus: "Sở hữu cách ('s) & Giới từ chỉ vị trí",
      bullets: [
        "Sở hữu cách: Tên riêng/Danh từ số ít + 's (Lan's room); Số nhiều có -s chỉ thêm dấu phẩy (students').",
        "Vị trí cơ bản: in (trong), on (trên bề mặt/tường), under (dưới), behind (sau), in front of (trước).",
        "Cặp hay nhầm: next to (bên cạnh) vs between A and B (ở giữa 2 vật).",
        "Mẹo: Thấy cặp 'and' nối 2 đồ vật → chọn ngay between!"
      ]
    },
    "g6-u3": {
      focus: "Thì Hiện tại tiếp diễn & Tính từ miêu tả",
      bullets: [
        "Dấu hiệu: now, at the moment, right now, Look!, Listen!.",
        "Công thức: S + am / is / are (+ not) + V-ing (I→am, He/She/It→is, You/We/They→are).",
        "Không dùng V-ing ở thì này với hành động lặp lại (every day → chia Hiện tại đơn).",
        "Tính từ tính cách hay gặp: creative (sáng tạo), friendly (thân thiện), confident (tự tin), shy (nhút nhát)."
      ]
    },
    "g6-u4": {
      focus: "So sánh hơn của Tính từ (Comparatives)",
      bullets: [
        "Dấu hiệu nhận biết chắc chắn: Có từ 'than' ngay sau chỗ trống.",
        "Tính từ ngắn (1 âm tiết / 2 âm tận cùng -y): adj-er + than (taller, hotter, happier, noisier).",
        "Tính từ dài (≥ 2 âm tiết): more + adj + than (more modern, more expensive, more peaceful).",
        "Bất quy tắc: good → better, bad → worse, far → farther/further."
      ]
    },
    "g6-u5": {
      focus: "Danh từ đếm được / không đếm được & Must / Mustn't",
      bullets: [
        "A / An / Many / Few + Danh từ đếm được số nhiều hoặc ít (a river, many islands).",
        "Much / A little + Danh từ không đếm được (water, luggage, snow, sand); Some (câu khẳng định), Any (phủ định & nghi vấn).",
        "Must + V nguyên: Bắt buộc phải làm (nội quy, điều cần thiết).",
        "Mustn't + V nguyên: Cấm tuyệt đối không được làm."
      ]
    },
    "g6-u6": {
      focus: "Should / Shouldn't (Lời khuyên) & Some / Any ngày Tết",
      bullets: [
        "Should + V nguyên: Nên làm điều tốt (giữ im lặng, chúc Tết, dọn nhà).",
        "Shouldn't + V nguyên: Không nên làm điều xấu (làm vỡ bát, nói dối, thức khuya).",
        "Some dùng trong câu khẳng định & lời mời (Would you like some...?); Any dùng trong câu phủ định (not) & câu hỏi (?).",
        "Mẹo: Không bao giờ thêm 'to' hay '-s/-ing' sau should / shouldn't."
      ]
    },
    "g6-u7": {
      focus: "Từ để hỏi (Wh-questions) & Liên từ (and / but / so)",
      bullets: [
        "Từ để hỏi nhanh: How often (bao lâu 1 lần), Where (ở đâu), When (khi nào), Who (ai), What time (mấy giờ).",
        "AND: Nối 2 ý cùng chiều, bổ sung thông tin (A và B).",
        "BUT: Nối 2 ý trái ngược nhau (thích xem nhưng bận).",
        "SO: Chỉ kết quả phía sau (trời mưa nên ở nhà); BECAUSE: chỉ nguyên nhân."
      ]
    },
    "g6-u8": {
      focus: "Thì Quá khứ đơn (Past Simple) & Câu mệnh lệnh",
      bullets: [
        "Dấu hiệu: yesterday, last (week/night/year), ... ago, in + năm quá khứ (in 2020).",
        "Công thức: S + V2/ed (was với I/He/She/It, were với You/We/They); Phủ định/Hỏi mượn did / didn't + V nguyên.",
        "Mệnh lệnh khẳng định: Đứng đầu câu là V nguyên mẫu (Open the door!).",
        "Mệnh lệnh phủ định: Don't + V nguyên mẫu (Don't make noise!)."
      ]
    },
    "g6-u9": {
      focus: "Tính từ sở hữu & Đại từ sở hữu",
      bullets: [
        "Tính từ sở hữu (my, your, our, their, his, her, its) + LUÔN CÓ Danh từ đứng ngay sau.",
        "Đại từ sở hữu (mine, yours, ours, theirs, his, hers) = Đứng MỘT MÌNH, KHÔNG có danh từ sau.",
        "Dịch nhanh: mine = của tôi, yours = của bạn, ours = của chúng ta, theirs = của họ.",
        "Mẹo: Nhìn sau chỗ trống — có danh từ chọn my/our/its; hết câu hoặc gặp động từ/giới từ chọn mine/ours!"
      ]
    },
    "g6-u10": {
      focus: "Will (Tương lai đơn) & Might (Khả năng không chắc)",
      bullets: [
        "Dấu hiệu tương lai: tomorrow, next (year/month), in the future, someday, in 2050.",
        "Công thức: S + will / won't + V nguyên mẫu (dùng cho dự đoán, lời hứa tương lai).",
        "Might / Might not + V nguyên: Có thể xảy ra nhưng CHƯA CHẮC CHẮN (dấu hiệu: I'm not sure, maybe, perhaps).",
        "Mẹo: Sau will / won't / might luôn là V nguyên mẫu không 'to'."
      ]
    },
    "g6-u11": {
      focus: "Mạo từ (a / an / the) & Câu điều kiện loại 1",
      bullets: [
        "AN + âm nguyên âm (u, e, o, a, i: an ant, an hour); A + âm phụ âm (đếm được số ít nhắc lần đầu); THE + đã xác định / duy nhất (the Sun).",
        "Điều kiện loại 1: If + S + V (Hiện tại đơn), S + will / won't + V nguyên mẫu.",
        "Mẹo cực nhạy: Vế có 'If' KHÔNG BAO GIỜ chọn 'will' — chỉ chia Hiện tại đơn (thêm s/es nếu chủ ngữ số ít).",
        "Vế chính không có 'If' mới dùng will / won't + V nguyên."
      ]
    },
    "g6-u12": {
      focus: "So sánh nhất của Tính từ ngắn (Superlatives)",
      bullets: [
        "Dấu hiệu nhận biết: Có mạo từ 'the' trước chỗ trống + nhóm đối tượng phía sau (of all, in the world, in my class).",
        "Tính từ ngắn (1 âm tiết): the + adj-est (the tallest, the fastest, the smallest).",
        "Lưu ý chính tả: 1 nguyên âm kẹp giữa phụ âm → gấp đôi chữ cuối (the biggest, the hottest); đuôi -y → -iest (the heaviest).",
        "Bất quy tắc: the best (tốt nhất), the worst (tệ nhất)."
      ]
    },

    // ============================ KHỐI 7 (GLOBAL SUCCESS 7) ============================
    "g7-u1": {
      focus: "Thì Hiện tại đơn (Lịch trình) & Động từ chỉ sở thích",
      bullets: [
        "Lịch trình tàu xe, lớp học cố định (at 6 p.m., every Tuesday): Vẫn chia Hiện tại đơn (starts, arrives).",
        "Sau love / like / enjoy / hate + V-ing (I enjoy gardening).",
        "Chủ ngữ số ít (He/She/It/My dad/Each of...) → V-s/es; Phủ định mượn doesn't + V nguyên.",
        "Chủ ngữ số nhiều (I/You/We/They/A and B) → V nguyên; Phủ định mượn don't + V nguyên."
      ]
    },
    "g7-u2": {
      focus: "Câu đơn (Simple Sentences: S + V + O / Adj)",
      bullets: [
        "Câu đơn chỉ có 1 chủ ngữ + 1 động từ chính (hoặc chủ ngữ ghép A and B + V số nhiều).",
        "Dấu hiệu Hiện tại đơn cho sự thật/thói quen: every day, always, usually.",
        "Chú ý: 'The Japanese' (người Nhật nói chung) = số nhiều → V nguyên; 'Acne / Fast food' = không đếm được → V-s/es.",
        "Sau To-be (am/is/are) dùng Tính từ (keep fit, stay healthy); câu mệnh lệnh phủ định dùng Don't + V."
      ]
    },
    "g7-u3": {
      focus: "Thì Quá khứ đơn (Hoạt động cộng đồng)",
      bullets: [
        "Dấu hiệu: last (spring/year/month), ... ago (two years ago), yesterday, in 2021.",
        "Khẳng định: S + V2/ed (planted, donated, helped, taught, bought, grew).",
        "Phủ định & Câu hỏi: S + didn't + V nguyên; Did + S + V nguyên? (KHÔNG chia V2 khi đã có did/didn't).",
        "To-be quá khứ: was (số ít/I), were (số nhiều/you)."
      ]
    },
    "g7-u4": {
      focus: "So sánh bằng & khác: like, (not) as...as, different from",
      bullets: [
        "So sánh bằng/không bằng: S1 + be/V + (not) as + adj/adv + as + S2 (nhìn thấy 2 chữ 'as').",
        "Diễn tả sự giống nhau: like + Danh từ/Đại từ (trông giống như); hoặc the same as.",
        "Diễn tả sự khác biệt: different from + Danh từ (nhớ cặp từ đi chung: different FROM).",
        "Mẹo: Thấy 'from' sau chỗ trống → chọn different; thấy 'as' sau tính từ → chọn as/so."
      ]
    },
    "g7-u5": {
      focus: "Lượng từ: Some / A lot of / Lots of & How many / How much",
      bullets: [
        "How many + Danh từ đếm được SỐ NHIỀU (eggs, apples, bottles) → Hỏi số lượng.",
        "How much + Danh từ KHÔNG ĐẾM ĐƯỢC (water, sugar, milk, beef) → Hỏi lượng / giá tiền.",
        "A lot of / Lots of: Dùng được cho CẢ danh từ đếm được số nhiều lẫn không đếm được trong câu khẳng định.",
        "Some (khẳng định/mời); Any (phủ định & câu hỏi)."
      ]
    },
    "g7-u6": {
      focus: "Giới từ chỉ thời gian & nơi chốn (at / in / on)",
      bullets: [
        "AT: Giờ chính xác (at 9 a.m., at noon) và điểm cụ thể (at school, at home, at the gate).",
        "ON: Thứ, ngày cụ thể (on Monday, on May 5th) và bề mặt (on the wall, on the second floor).",
        "IN: Tháng, năm, mùa, buổi (in July, in 2025, in the morning) và không gian khép kín (in the kitchen, in Ha Noi).",
        "Mẹo nhớ nhanh: AT giờ điểm — ON ngày thứ bề mặt — IN tháng năm phòng rộng."
      ]
    },
    "g7-u7": {
      focus: "Chủ ngữ giả 'It' chỉ khoảng cách & Should / Shouldn't",
      bullets: [
        "Hỏi & nói khoảng cách: How far is it from A to B? → It is about + khoảng cách + from A to B.",
        "Bắt buộc dùng chủ ngữ giả 'It' (KHÔNG dùng There / This / That trước 'is about 500 metres').",
        "Should + V nguyên: Nên làm để an toàn giao thông (wear a helmet, obey traffic rules).",
        "Shouldn't + V nguyên: Không nên làm (drive fast, cross on a red light)."
      ]
    },
    "g7-u8": {
      focus: "Liên từ tương phản: Although / Though & However",
      bullets: [
        "Although / Though + Mệnh đề (S + V): Mặc dù... (KHÔNG bao giờ đi kèm 'but' trong cùng 1 câu!).",
        "Despite / In spite of + Cụm danh từ / V-ing (không có động từ chia thì theo sau).",
        "However (Tuy nhiên): Thường đứng sau dấu chấm hoặc giữa 2 dấu phẩy (, however,).",
        "Mẹo: Thấy mệnh đề S+V phía sau mà không có dấu chấm/phẩy chặn riêng chữ → chọn Although/Though."
      ]
    },
    "g7-u9": {
      focus: "Câu hỏi Yes/No (Hiện tại đơn & Hiện tại tiếp diễn & Quá khứ)",
      bullets: [
        "Câu hỏi có V thường ở Hiện tại đơn: Do (you/they/số nhiều) / Does (he/she/số ít) + S + V nguyên?.",
        "Câu hỏi Quá khứ đơn: Did + S + V nguyên? (câu trả lời dùng Yes, S did / No, S didn't).",
        "Câu hỏi với To-be / V-ing: Am/Is/Are (hoặc Was/Were) đứng đầu câu trước chủ ngữ.",
        "Mẹo nhìn câu trả lời ngắn: Có 'Yes, he is' → đầu câu hỏi là Is; 'Yes, they do' → Do."
      ]
    },
    "g7-u10": {
      focus: "Thì Hiện tại tiếp diễn (Present Continuous)",
      bullets: [
        "Dấu hiệu: at the moment, right now, now, today, this week, Look!, Listen!.",
        "Công thức: S + am / is / are (+ not) + V-ing.",
        "Câu hỏi: Am / Is / Are + S + V-ing? (Is she saving energy now?).",
        "Phân biệt nhanh với Hiện tại đơn: Có 'now/at the moment' → bắt buộc có be + V-ing!"
      ]
    },
    "g7-u11": {
      focus: "Thì Tương lai đơn (Will) & Đại từ sở hữu",
      bullets: [
        "Dự đoán tương lai (in 2050, in the future, probably, I think): S + will / won't + V nguyên.",
        "Đại từ sở hữu đứng 1 mình cuối câu thay cho 'tính từ sở hữu + danh từ': mine, yours, ours, theirs, his, hers.",
        "Ví dụ: That solowheel is mine (không lặp lại 'my solowheel').",
        "Mẹo: Thấy cuối câu không có danh từ sau chỗ trống → chọn dạng có '-s' (hers/ours/theirs/yours) hoặc mine."
      ]
    },
    "g7-u12": {
      focus: "Mạo từ A / An / The / Ø (Zero article)",
      bullets: [
        "AN + bắt đầu bằng âm nguyên âm (an island, an English book); A + âm phụ âm (a kangaroo).",
        "THE + tên đại dương, sông, dãy núi, quốc gia dạng hợp chúng/số nhiều (the Pacific Ocean, the USA, the UK).",
        "THE + sự vật duy nhất (the Earth, the Sun, the Moon) hoặc so sánh nhất (the largest).",
        "Ø (không mạo từ) + tên quốc gia/thành phố số ít (Australia, Canada, London, Viet Nam)."
      ]
    },

    // ============================ KHỐI 8 (GLOBAL SUCCESS 8) ============================
    "g8-u1": {
      focus: "Động từ chỉ sự yêu thích (love/like/dislike/detest + V-ing / to-V)",
      bullets: [
        "Nhóm CHỈ đi với V-ing: detest (ghét cay đắng), fancy (thích), adore (yêu thích), dislike (không thích).",
        "Nhóm đi với cả V-ing lẫn to-V: love, like, prefer, hate.",
        "Cụm hay ra thi: be keen on + V-ing, be fond of + V-ing, be crazy about + V-ing, be interested in + V-ing.",
        "Mẹo: Sau giới từ (on / of / in / about) luôn 100% chọn V-ing!"
      ]
    },
    "g8-u2": {
      focus: "So sánh hơn của Trạng từ (Comparative Adverbs)",
      bullets: [
        "Dấu hiệu: Có 'than' sau chỗ trống và đi bổ nghĩa cho ĐỘNG TỪ THƯỜNG (runs, drives, works, jumps).",
        "Trạng từ đuôi -ly (carefully, beautifully, fluently): more + adv + than.",
        "Trạng từ ngắn không có -ly (fast, hard, early, late, high): adv-er + than (faster, harder, earlier).",
        "Bất quy tắc: well → better than; badly → worse than."
      ]
    },
    "g8-u3": {
      focus: "Câu đơn & Câu ghép (and / but / so / or / therefore / however)",
      bullets: [
        "Dấu phẩy đứng trước từ nối: , and (và), , but (nhưng), , so (vì vậy), , or (hoặc/nếu không thì).",
        "Dấu chấm phẩy (;) hoặc chấm câu + dấu phẩy sau từ nối: ; however, (tuy nhiên) | ; therefore, (do đó).",
        "Otherwise = hoặc là / nếu không thì (Học chăm chỉ, otherwise bạn sẽ trượt).",
        "Mẹo nhìn dấu câu: Có dấu ';' trước và ',' sau → ưu tiên chọn however hoặc therefore!"
      ]
    },
    "g8-u4": {
      focus: "Câu hỏi Yes/No, Wh- & Danh từ đếm được / không đếm được",
      bullets: [
        "Câu hỏi Yes/No với V thường: Do/Does (hiện tại) hoặc Did (quá khứ) + S + V nguyên?.",
        "How many + Danh từ đếm được số nhiều (ethnic groups, rooms); How much + Không đếm được (water, information).",
        "A few / Many + Đếm được số nhiều; A little / Much + Không đếm được.",
        "Chú ý: Danh từ 'information / furniture / luggage / rice' luôn KHÔNG đếm được (không thêm -s)."
      ]
    },
    "g8-u5": {
      focus: "Mạo từ A / An / The & Mạo từ rỗng (Ø)",
      bullets: [
        "AN + âm nguyên âm (chú ý âm câm 'h': an hour, an honest man); A + âm phụ âm (a uniform đọc /juː/).",
        "Ø (không mạo từ) với: bữa ăn (breakfast/lunch/dinner), môn học, ngày lễ, phương tiện sau 'by' (by bus).",
        "Ø với danh từ số nhiều/không đếm được nói chung chung (Dogs are loyal).",
        "THE khi danh từ đã xác định rõ hoặc đứng trước nhạc cụ (play the guitar/piano)."
      ]
    },
    "g8-u6": {
      focus: "Tương lai đơn & Câu điều kiện loại 1 với If / Unless",
      bullets: [
        "Điều kiện loại 1: If + S + V (Hiện tại đơn), S + will/won't + V nguyên.",
        "Unless = If ... not (Nếu không / Trừ khi): Sau Unless chia câu KHẲNG ĐỊNH ở Hiện tại đơn.",
        "Ví dụ: Unless she studies hard, she will fail (= If she doesn't study hard...).",
        "Mẹo: Vế chứa 'if' hoặc 'unless' tuyệt đối KHÔNG chọn 'will'!"
      ]
    },
    "g8-u7": {
      focus: "Câu phức với Mệnh đề trạng ngữ chỉ thời gian",
      bullets: [
        "Từ nối chính: when (khi), while (trong khi), before (trước khi), after (sau khi), until (cho đến khi), as soon as (ngay khi).",
        "Quy tắc vàng: Sau when / before / after / until / as soon as chỉ tương lai → CHỈ CHIA HIỆN TẠI ĐƠN (KHÔNG dùng will).",
        "While (trong khi): Thường đi với Quá khứ tiếp diễn (was/were + V-ing) cho hành động kéo dài / song song.",
        "Until (cho đến khi): Hay đi sau vế phủ định (won't go home until..., wait here until...)."
      ]
    },
    "g8-u8": {
      focus: "Trạng từ tần suất & Hiện tại đơn cho Lịch trình tương lai",
      bullets: [
        "Mức độ tần suất: always (100%) > usually > often > sometimes > rarely/seldom > never (0%).",
        "Vị trí: Đứng TRƯỚC động từ thường (never shops), đứng SAU To-be (is always).",
        "Lịch trình mở/đóng cửa, tàu xe, giờ bay cố định trong tương lai (tomorrow, next Sunday): Chia HIỆN TẠI ĐƠN (opens, leaves, starts).",
        "Mẹo: Thấy tên siêu thị, chuyến tàu, lịch chiếu phim dù có 'tomorrow' vẫn chia Hiện tại đơn!"
      ]
    },
    "g8-u9": {
      focus: "Thì Quá khứ tiếp diễn (Past Continuous)",
      bullets: [
        "Dấu hiệu giờ xác định trong quá khứ: at 10 o'clock last night, at this time yesterday, all morning yesterday.",
        "Công thức: S + was (I/He/She/It/Số ít) / were (You/We/They/Số nhiều) + V-ing.",
        "1 hành động đang xảy ra (was/were + V-ing) thì có hành động khác xen vào (when + V2/ed).",
        "2 hành động xảy ra song song cùng lúc: While + was/were + V-ing, S + was/were + V-ing."
      ]
    },
    "g8-u10": {
      focus: "Giới từ chỉ thời gian, nơi chốn & Đại từ sở hữu",
      bullets: [
        "Cụm giới từ thời gian cố định: in + tương lai (in 10 years, in the near future), by + mốc kết thúc (by 2030 = trước/tính tới 2030), for + khoảng thời gian (for 2 hours).",
        "Cụm nơi chốn hay thi: at the end of (cuối đường), in front of (trước), opposite (đối diện), on the Internet/phone.",
        "Đại từ sở hữu (mine, yours, ours, theirs, his, hers): Thay cho 'tính từ sở hữu + N' để tránh lặp từ.",
        "Mẹo: Thấy 'in + khoảng thời gian tương lai' (in 20 years) → nói về bao lâu nữa sẽ xảy ra."
      ]
    },
    "g8-u11": {
      focus: "Câu tường thuật dạng Trần thuật (Reported Speech - Statements)",
      bullets: [
        "Công thức dẫn: S + said (that) / told + O (that) + S + V (LÙI 1 THÌ).",
        "Lùi thì chuẩn: Hiện tại đơn → Quá khứ đơn (want → wanted); Hiện tại tiếp diễn → Quá khứ tiếp diễn; Will → Would; Can → Could.",
        "Đổi từ chỉ thời gian/nơi chốn: now → then, today → that day, tomorrow → the next day, here → there, this/these → that/those.",
        "Đổi đại từ nhân xưng (I/my/we → he/she/his/her/they) khớp với người nói."
      ]
    },
    "g8-u12": {
      focus: "Câu tường thuật dạng Câu hỏi (Reported Questions)",
      bullets: [
        "Câu hỏi Yes/No: S + asked (+ O) / wanted to know + if / whether + S + V (lùi thì).",
        "Câu hỏi Wh-: S + asked (+ O) + Wh-word (what/where/how...) + S + V (lùi thì).",
        "QUY TẮC SỐNG CÒN: Không đảo trợ động từ do/does/did/is/are ra trước chủ ngữ; không dùng dấu '?' cuối câu.",
        "Mẹo chọn đáp án nhanh: Loại ngay mọi đáp án có 'do/does/did' hoặc 'was/were/are + S' đứng đảo ngược!"
      ]
    },

    // ============================ KHỐI 9 (GLOBAL SUCCESS 9) ============================
    "g9-u1": {
      focus: "Từ để hỏi trước To-infinitive & Cụm động từ (Phrasal Verbs)",
      bullets: [
        "Công thức: Từ để hỏi (what / where / when / how / who) + to-V (không dùng 'why + to-V').",
        "Chọn từ để hỏi: how (cách làm), what (cái gì - sau do/buy chưa có tân ngữ), where (ở đâu), when (khi nào), who (ai).",
        "Cụm động từ cốt lõi: pass down / hand down (truyền lại), cut down on (cắt giảm), run out of (cạn kiệt).",
        "Thêm: get on with (hòa thuận), look around (ngắm xung quanh), find out (tìm hiểu), take care of (chăm sóc)."
      ]
    },
    "g9-u2": {
      focus: "So sánh kép (Double Comparatives) & Cụm động từ Đô thị",
      bullets: [
        "Công thức So sánh kép: The + so sánh hơn + S + V, the + so sánh hơn + S + V (càng... càng...).",
        "Tính từ ngắn thêm '-er' (the later, the hotter, the uglier); tính từ dài dùng 'the more + adj' (the more modern).",
        "BẮT BUỘC có mạo từ 'the' ở ĐẦU CẢ 2 VẾ (loại ngay đáp án thiếu 'the' hoặc dùng 'most/est').",
        "Cụm động từ cần nhớ: carry out (tiến hành), come down with (bị ốm/cảm), get around (đi lại), hang out with (đi chơi cùng)."
      ]
    },
    "g9-u3": {
      focus: "Động từ khuyết thiếu trong Câu điều kiện loại 1",
      bullets: [
        "Mệnh đề If: Chia Hiện tại đơn (If + S + V nguyên / V-s/es; phủ định don't/doesn't + V).",
        "Mệnh đề chính dùng Modal Verbs + V nguyên mẫu tùy theo ý nghĩa câu:",
        "• should / shouldn't (khuyên bảo); must / mustn't (bắt buộc / cấm đoán).",
        "• can (có thể/cho phép); may / might (khả năng có thể xảy ra ở tương lai)."
      ]
    },
    "g9-u4": {
      focus: "Thì Quá khứ tiếp diễn & Câu ước Wish + Quá khứ đơn",
      bullets: [
        "Quá khứ tiếp diễn (at 9 p.m. last night, while...): S + was / were + V-ing (diễn tả hành động đang xảy ra hoặc song song).",
        "Câu ước không có thật ở hiện tại: S + wish(es) + S + V2/ed (lùi về Quá khứ đơn).",
        "Với động từ khuyết thiếu trong câu ước: can → could + V nguyên; will → would.",
        "Mẹo: Thấy 'wish' → loại hết đáp án ở hiện tại (have/has/is/can/will) → chọn dạng quá khứ (had/got/was/were/could)."
      ]
    },
    "g9-u5": {
      focus: "Thì Hiện tại hoàn thành (Present Perfect)",
      bullets: [
        "Dấu hiệu trải nghiệm: ever, never, before, once, several times, yet (cuối câu phủ định/hỏi), already.",
        "Dấu hiệu kéo dài tới hiện tại: for + khoảng thời gian (for 2 years), since + mốc quá khứ (since 2020 / since I left).",
        "Công thức: S + have (I/You/We/They/Số nhiều) / has (He/She/It/Số ít) + V3/ed (have been, has gone, hasn't met).",
        "Mẹo: Không dùng Quá khứ đơn (V2) nếu thấy 'since / for / never...before / yet / ever'!"
      ]
    },
    "g9-u6": {
      focus: "Động từ theo sau bởi V-ing hoặc To-infinitive",
      bullets: [
        "Nhóm + V-ing (Bắt buộc): enjoy, fancy, mind (phiền), avoid (tránh), finish, suggest (gợi ý).",
        "Nhóm + to-V (Bắt buộc): decide (quyết định), plan (lên kế hoạch), want, promise (hứa), agree (đồng ý), learn, hope.",
        "Dạng phủ định: mind + not + V-ing; promise + not + to-V.",
        "Mẹo nhớ nhanh 6 từ V-ing hay ra thi: Fancy - Enjoy - Mind - Avoid - Finish - Suggest!"
      ]
    },
    "g9-u7": {
      focus: "Câu tường thuật Câu hỏi Yes/No (Reported Yes/No Questions)",
      bullets: [
        "Động từ dẫn: S + asked (+ O) / wanted to know + if / whether + S + V (lùi 1 thì).",
        "Bắt buộc GIỮ TRẬT TỰ CÂU KỂ (S trước, V sau — KHÔNG đảo is/are/was/were/did ra trước chủ ngữ, bỏ dấu '?').",
        "Lùi thì: am/is/are → was/were; V hiện tại → V2/ed (do you know → if I knew); can → could; will → would.",
        "Đổi nơi chốn: here → there; thời gian: next week → the next week."
      ]
    },
    "g9-u8": {
      focus: "Mệnh đề quan hệ với Who / Which / Whose",
      bullets: [
        "WHO: Thay thế cho danh từ chỉ NGƯỜI (tourists, local guide, Mr Minh) làm chủ ngữ hoặc tân ngữ.",
        "WHICH: Thay thế cho danh từ chỉ VẬT / ĐỊA ĐIỂM / TỔ CHỨC (brochure, city, company, bus).",
        "WHOSE + Danh từ: Chỉ sự SỞ HỮU (whose book, whose passport, whose beauty = của người/vật đó).",
        "Mẹo phân biệt nhanh: Nhìn ngay SAU chỗ trống — là Danh từ thì chọn WHOSE; là Động từ thì xét Người (who) hay Vật (which)!"
      ]
    },
    "g9-u9": {
      focus: "Mệnh đề quan hệ xác định (Defining Relative Clauses)",
      bullets: [
        "Mệnh đề quan hệ xác định (không có dấu phẩy) dùng để làm rõ danh từ đứng trước là ai / cái gì.",
        "WHO (người) / WHICH (vật) / THAT (dùng cho cả người và vật ở mệnh đề xác định).",
        "WHOSE + Danh từ đứng ngay sau (whose son, whose first language, whose grades).",
        "Mẹo: Không bao giờ bỏ sót đại từ quan hệ khi chỗ trống làm CHỦ NGỮ cho động từ theo sau."
      ]
    },
    "g9-u10": {
      focus: "Mệnh đề quan hệ không xác định (Non-defining Relative Clauses)",
      bullets: [
        "Dấu hiệu nhận biết: Có DẤU PHẨY ngăn cách trước chỗ trống (sau tên riêng hoặc vật duy nhất: Ha Noi, The Earth, Mr An, My uncle).",
        "QUY TẮC VÀNG: TUYỆT ĐỐI KHÔNG DÙNG 'THAT' sau dấu phẩy!",
        "Chỉ dùng WHO (người), WHICH (vật/địa danh), WHOSE + Danh từ (sở hữu).",
        "Mẹo cực nhanh: Thấy có dấu ',' ngay trước chỗ trống → gạch bỏ đáp án 'that' ngay lập tức!"
      ]
    },
    "g9-u11": {
      focus: "Cấu trúc Suggest / Advise / Recommend",
      bullets: [
        "Không có tân ngữ / mệnh đề: suggest / advise / recommend + V-ing (I recommend choosing...).",
        "Có tân ngữ chỉ người (me/us/him): advise / recommend + O + (not) to-V (advised me not to look).",
        "Có 'that' + Chủ ngữ mới: suggest / advise / recommend + (that) + S + (should) + V nguyên mẫu (kể cả S là he/she vẫn để V nguyên!).",
        "Mẹo: Thấy 'that + S + ____' sau suggest/recommend → chọn V nguyên mẫu hoặc should + V nguyên (không thêm -s/-ing/to)."
      ]
    },
    "g9-u12": {
      focus: "Mệnh đề trạng ngữ Nhượng bộ, Nguyên nhân & Kết quả",
      bullets: [
        "Nhượng bộ (Mặc dù - 2 ý ngược nhau): Although / Though / Even though + S + V.",
        "Nguyên nhân (Bởi vì): Because / Since + S + V; Kết quả (Vì vậy): , so + S + V.",
        "Kết quả nhấn mạnh 'quá... đến nỗi mà': so + adj/adv + that (so noisy that, so hard that).",
        "Với cụm danh từ dùng SUCH: such + (a/an) + adj + Danh từ + that (such a demanding career that)."
      ]
    }
  };

  let ctx = null;
  let onCloseCallback = null;
  let eventsBound = false;

  function getEl(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getGuideForUnit(unit) {
    if (unit && unit.id && GRAMMAR_GUIDES[unit.id]) {
      return GRAMMAR_GUIDES[unit.id];
    }
    const topic = unit?.topic ? String(unit.topic) : "Ngữ pháp trọng tâm của bài học";
    const bullets = [
      `Trọng tâm bài học: ${topic}.`,
      "Dấu hiệu nhận biết: Đọc kỹ từ khóa thời gian, chủ ngữ số ít/nhiều và từ nối quanh chỗ trống.",
      "Mẹo loại trừ: Bỏ đáp án sai cấu trúc (thiếu trợ động từ, sai thì, thừa/thiếu giới từ)."
    ];
    return { focus: topic, bullets };
  }

  function formatBulletHtml(rawText) {
    const safe = escapeHtml(rawText);
    const colonIdx = safe.indexOf(":");
    if (colonIdx > 0 && colonIdx <= 34) {
      const prefix = safe.slice(0, colonIdx + 1);
      const rest = safe.slice(colonIdx + 1);
      return `<strong class="text-indigo-700 font-black">${prefix}</strong>${rest}`;
    }
    return safe;
  }

  function bindEventsOnce() {
    if (eventsBound) return;
    eventsBound = true;

    const modal = getEl("modal-grammar-guide");
    const closeBtn = getEl("btn-close-grammar-guide");
    const closeActionBtn = getEl("btn-gg-close-action");
    const startBtn = getEl("btn-gg-start-arena");

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (closeActionBtn) closeActionBtn.addEventListener("click", close);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) close();
      });
    }

    if (startBtn) {
      startBtn.addEventListener("click", () => {
        close();
        if (typeof ctx?.onStartFromGuide === "function") {
          ctx.onStartFromGuide();
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!isOpen()) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    });
  }

  function init(options) {
    ctx = options || {};
    bindEventsOnce();
  }

  function open({ unit, grade, inGame = false, preStart = false, isTimedPenalty = false, onClose = null } = {}) {
    bindEventsOnce();
    if (!unit) return;

    onCloseCallback = typeof onClose === "function" ? onClose : null;
    const guide = getGuideForUnit(unit);

    const metaEl = getEl("gg-unit-meta");
    const focusEl = getEl("gg-focus-title");
    const penaltyEl = getEl("gg-penalty-badge");
    const bulletsEl = getEl("gg-bullets-list");
    const closeActionBtn = getEl("btn-gg-close-action");
    const startBtn = getEl("btn-gg-start-arena");

    if (metaEl) metaEl.textContent = `Khối ${grade} • ${unit.title}`;
    if (focusEl) focusEl.textContent = guide.focus;

    if (penaltyEl) {
      if (!inGame || preStart) {
        penaltyEl.classList.add("hidden");
      } else if (isTimedPenalty) {
        penaltyEl.className =
          "p-2.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 font-black text-xs sm:text-sm flex items-center gap-2";
        penaltyEl.innerHTML = `<i data-lucide="alert-circle" class="w-4 h-4 shrink-0"></i><span>Đã cộng phạt +5 giây vào đồng hồ thi đấu!</span>`;
      } else {
        penaltyEl.className =
          "p-2.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900 font-black text-xs sm:text-sm flex items-center gap-2";
        penaltyEl.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4 shrink-0"></i><span>Vòng sửa lỗi sai: Xem Bí kíp Ngữ pháp miễn phí!</span>`;
      }
    }

    if (bulletsEl) {
      const limitedBullets = (guide.bullets || []).slice(0, 4);
      bulletsEl.innerHTML = limitedBullets
        .map(
          (b, idx) => `
          <div class="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200/80 flex items-start gap-2.5 text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
            <span class="w-6 h-6 rounded-lg bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
            <div class="flex-1 min-w-0">${formatBulletHtml(b)}</div>
          </div>
        `
        )
        .join("");
    }

    if (closeActionBtn) {
      closeActionBtn.textContent = inGame ? "Đã hiểu — Tiếp tục làm bài" : "Quay lại";
    }
    if (startBtn) {
      startBtn.classList.toggle("hidden", inGame);
    }

    const modal = getEl("modal-grammar-guide");
    if (modal) {
      modal.classList.remove("hidden");
      if (typeof ctx?.renderIcons === "function") ctx.renderIcons(modal);
    }

    if (document.activeElement && typeof document.activeElement.blur === "function") {
      document.activeElement.blur();
    }
  }

  function close() {
    const modal = getEl("modal-grammar-guide");
    if (modal) modal.classList.add("hidden");
    const cb = onCloseCallback;
    onCloseCallback = null;
    if (typeof cb === "function") cb();
  }

  function isOpen() {
    const modal = getEl("modal-grammar-guide");
    return Boolean(modal && !modal.classList.contains("hidden"));
  }

  window.VGAGrammarGuide = {
    GRAMMAR_GUIDES,
    getGuideForUnit,
    init,
    open,
    close,
    isOpen
  };
})();
