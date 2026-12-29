(function (global) {
  "use strict";

  const GRAMMAR_PRO_DATA = {
    "g6-u1": {
      unitId: "g6-u1",
      title: "Unit 1: My New School",
      subtitle: "Thì Hiện tại đơn & Trạng từ tần suất",
      items: [
        {
          id: "g6u1-v1",
          type: "verb_form",
          prompt: "Lan usually (walk) _____ to school with her friends.",
          answers: ["walks"],
          formula: "S (ngôi 3 số ít) + V-s/es (Hiện tại đơn với usually)",
          explanation: "Chủ ngữ 'Lan' là ngôi 3 số ít và có 'usually' nên động từ 'walk' thêm '-s' thành 'walks'."
        },
        {
          id: "g6u1-v2",
          type: "verb_form",
          prompt: "My brother (not / like) _____ doing homework at night.",
          answers: ["does not like", "doesn't like"],
          formula: "S (số ít) + does not / doesn't + V-inf",
          explanation: "Câu phủ định Hiện tại đơn với chủ ngữ số ít 'My brother' dùng 'doesn't like'."
        },
        {
          id: "g6u1-v3",
          type: "verb_form",
          prompt: "_____ your new school (have) _____ a big playground? (Điền trợ động từ và động từ, cách nhau dấu cách hoặc 'does ... have')",
          answers: ["does have", "does - have", "does / have"],
          formula: "Does + S (số ít) + V-inf ...?",
          explanation: "Câu hỏi Hiện tại đơn với chủ ngữ số ít 'your new school' dùng 'Does ... have'."
        },
        {
          id: "g6u1-v4",
          type: "verb_form",
          prompt: "Our English lessons always (start) _____ at 7:15 a.m.",
          answers: ["start"],
          formula: "S (số nhiều) + V-inf",
          explanation: "Chủ ngữ 'Our English lessons' là số nhiều nên động từ 'start' giữ nguyên."
        },
        {
          id: "g6u1-v5",
          type: "verb_form",
          prompt: "Nam (study) _____ Maths and Science on Monday mornings.",
          answers: ["studies"],
          formula: "Động từ tận cùng phụ âm + y -> đổi y thành ies",
          explanation: "'study' có phụ âm 'd' trước 'y' nên chia ngôi 3 số ít thành 'studies'."
        },
        {
          id: "g6u1-w1",
          type: "word_form",
          prompt: "The students are very _____ about their first day at school. (EXCITE)",
          answers: ["excited"],
          formula: "be + excited (adj) + about: hào hứng về",
          explanation: "Chỉ cảm xúc của người (students) dùng tính từ đuôi -ed: 'excited'."
        },
        {
          id: "g6u1-w2",
          type: "word_form",
          prompt: "My new classmates are kind and _____. (FRIEND)",
          answers: ["friendly"],
          formula: "be + adj: friendly (thân thiện)",
          explanation: "Sau 'and' nối với tính từ 'kind' cần tính từ 'friendly'."
        },
        {
          id: "g6u1-w3",
          type: "word_form",
          prompt: "We wear our school _____ every Monday. (UNIFORM)",
          answers: ["uniform"],
          formula: "school uniform (n): đồng phục học sinh",
          explanation: "Cụm danh từ quen thuộc 'school uniform' (đồng phục trường)."
        },
        {
          id: "g6u1-w4",
          type: "word_form",
          prompt: "Miss Hoa is a very good English _____. (TEACH)",
          answers: ["teacher"],
          formula: "a/an + adj + N (chỉ người: V + -er)",
          explanation: "Sau cụm 'a very good English' cần danh từ chỉ nghề nghiệp 'teacher'."
        },
        {
          id: "g6u1-e1",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai trong câu: 'She go to the school library every afternoon.'",
          answers: ["goes"],
          formula: "S (she) + V-es (go -> goes)",
          explanation: "Chủ ngữ 'She' là ngôi 3 số ít nên 'go' phải sửa thành 'goes'."
        },
        {
          id: "g6u1-e2",
          type: "error_fix",
          prompt: "Tìm và viết lại CỤM ĐÚNG (2 từ) cho lỗi sai trong câu: 'He is late never for class.' (Sửa cụm 'late never')",
          answers: ["never late"],
          formula: "S + be + trạng từ tần suất + adj",
          explanation: "Trạng từ tần suất đứng sau 'to be' và trước tính từ: 'never late'."
        },
        {
          id: "g6u1-r1",
          type: "rewrite",
          prompt: "Viết lại câu dùng 'often': 'Nam plays football after school.'",
          prefix: "Nam ",
          answers: ["often plays football after school", "often plays football after school."],
          formula: "S + trạng từ tần suất + V thường",
          explanation: "Trạng từ tần suất 'often' đứng trước động từ thường 'plays'."
        },
        {
          id: "g6u1-r2",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'There are 35 students in my class.'",
          prefix: "My class ",
          answers: ["has 35 students", "has 35 students.", "has thirty-five students", "has thirty five students"],
          formula: "There are + N + in + X = X + has + N",
          explanation: "Chuyển cấu trúc 'There are' sang 'My class has 35 students'."
        },
        {
          id: "g6u1-r3",
          type: "rewrite",
          prompt: "Chuyển sang câu phủ định: 'They study English on Sunday.'",
          prefix: "They ",
          answers: ["do not study English on Sunday", "don't study English on Sunday"],
          formula: "S (số nhiều) + don't + V-inf",
          explanation: "Phủ định Hiện tại đơn với 'They' dùng 'don't study'."
        },
        {
          id: "g6u1-r4",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'I walk to school every morning.'",
          prefix: "I go ",
          answers: ["to school on foot every morning", "to school on foot every morning."],
          formula: "walk to + nơi chốn = go to + nơi chốn + on foot",
          explanation: "'walk to school' đồng nghĩa với 'go to school on foot'."
        }
      ]
    },
    "g6-u2": {
      unitId: "g6-u2",
      title: "Unit 2: My House",
      subtitle: "Sở hữu cách ('s) & Giới từ chỉ vị trí",
      items: [
        {
          id: "g6u2-v1",
          type: "verb_form",
          prompt: "There (be) _____ a sofa and two armchairs in the living room.",
          answers: ["is"],
          formula: "There is + N số ít (chia theo danh từ gần nhất)",
          explanation: "Danh từ đứng ngay sau là 'a sofa' (số ít) nên dùng 'There is'."
        },
        {
          id: "g6u2-v2",
          type: "verb_form",
          prompt: "There (be) _____ four chairs around the dining table.",
          answers: ["are"],
          formula: "There are + N số nhiều",
          explanation: "'four chairs' là danh từ số nhiều nên dùng 'are'."
        },
        {
          id: "g6u2-v3",
          type: "verb_form",
          prompt: "My sister (have) _____ a pink lamp on her desk.",
          answers: ["has"],
          formula: "S (số ít) + has",
          explanation: "'My sister' là chủ ngữ số ít nên 'have' chia thành 'has'."
        },
        {
          id: "g6u2-v4",
          type: "verb_form",
          prompt: "Let's (put) _____ the television in front of the sofa.",
          answers: ["put"],
          formula: "Let's + V-inf (đề nghị làm gì)",
          explanation: "Sau 'Let's' luôn dùng động từ nguyên mẫu không 'to': 'put'."
        },
        {
          id: "g6u2-v5",
          type: "verb_form",
          prompt: "How about (buy) _____ a new bookshelf for your bedroom?",
          answers: ["buying"],
          formula: "How about + V-ing ...?",
          explanation: "Sau 'How about' dùng động từ thêm '-ing': 'buying'."
        },
        {
          id: "g6u2-w1",
          type: "word_form",
          prompt: "The armchair in my living room is very _____. (COMFORT)",
          answers: ["comfortable"],
          formula: "be + adj: comfortable (thoải mái)",
          explanation: "Sau 'very' cần tính từ mô tả chiếc ghế: 'comfortable'."
        },
        {
          id: "g6u2-w2",
          type: "word_form",
          prompt: "My family lives in a _____ house near the park. (BEAUTY)",
          answers: ["beautiful"],
          formula: "a/an + adj + N: beautiful house",
          explanation: "Trước danh từ 'house' cần tính từ 'beautiful'."
        },
        {
          id: "g6u2-w3",
          type: "word_form",
          prompt: "Please keep your bedroom _____ and clean. (TIDINESS)",
          answers: ["tidy"],
          formula: "keep + O + adj: giữ cho ... gọn gàng",
          explanation: "Cần tính từ 'tidy' song song với tính từ 'clean'."
        },
        {
          id: "g6u2-w4",
          type: "word_form",
          prompt: "There is a big _____ in our kitchen to keep food cold. (REFRIGERATE)",
          answers: ["refrigerator", "fridge"],
          formula: "a + adj + N (fridge / refrigerator)",
          explanation: "Tủ lạnh trong tiếng Anh là 'fridge' hoặc 'refrigerator'."
        },
        {
          id: "g6u2-e1",
          type: "error_fix",
          prompt: "Tìm và viết lại CỤM ĐÚNG cho lỗi sai: 'This is Elena bedroom.' (dùng sở hữu cách 's)",
          answers: ["Elena's bedroom"],
          formula: "Tên riêng + 's + Danh từ",
          explanation: "Sở hữu cách cho người dùng dấu phẩy trên + s: 'Elena's bedroom'."
        },
        {
          id: "g6u2-e2",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'The cat is sleeping under of the table.' (chỉ viết giới từ đúng)",
          answers: ["under"],
          formula: "under + N (không có 'of')",
          explanation: "Giới từ 'under' không đi kèm 'of': 'under the table'."
        },
        {
          id: "g6u2-r1",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'The television is in front of the picture.'",
          prefix: "The picture is ",
          answers: ["behind the television", "behind the TV"],
          formula: "A is in front of B = B is behind A",
          explanation: "Trái nghĩa với 'in front of' (phía trước) là 'behind' (phía sau)."
        },
        {
          id: "g6u2-r2",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'My house has six rooms.'",
          prefix: "There ",
          answers: ["are six rooms in my house", "are 6 rooms in my house"],
          formula: "X has N = There are N in X",
          explanation: "Đổi sang cấu trúc 'There are six rooms in my house'."
        },
        {
          id: "g6u2-r3",
          type: "rewrite",
          prompt: "Viết lại câu dùng 'Let's': 'How about putting a clock on the wall?'",
          prefix: "Let's ",
          answers: ["put a clock on the wall"],
          formula: "How about + V-ing = Let's + V-inf",
          explanation: "Sau 'Let's' đổi 'putting' về nguyên mẫu 'put'."
        },
        {
          id: "g6u2-r4",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'The lamp is to the left of the computer.'",
          prefix: "The computer is ",
          answers: ["to the right of the lamp", "on the right of the lamp"],
          formula: "A is to the left of B = B is to the right of A",
          explanation: "Đèn ở bên trái máy tính nghĩa là máy tính ở bên phải đèn."
        }
      ]
    },
    "g6-u3": {
      unitId: "g6-u3",
      title: "Unit 3: My Friends",
      subtitle: "Thì Hiện tại tiếp diễn & Tính từ miêu tả bạn bè",
      items: [
        {
          id: "g6u3-v1",
          type: "verb_form",
          prompt: "Look! Mai and Hoa (play) _____ badminton in the yard.",
          answers: ["are playing"],
          formula: "Look! + S + am/is/are + V-ing (Hiện tại tiếp diễn)",
          explanation: "Có dấu hiệu 'Look!' và chủ ngữ số nhiều 'Mai and Hoa' nên chia 'are playing'."
        },
        {
          id: "g6u3-v2",
          type: "verb_form",
          prompt: "Be quiet! The baby (sleep) _____ in the next room.",
          answers: ["is sleeping"],
          formula: "Be quiet! + S + is + V-ing",
          explanation: "Hành động đang diễn ra lúc nói với chủ ngữ số ít 'The baby' -> 'is sleeping'."
        },
        {
          id: "g6u3-v3",
          type: "verb_form",
          prompt: "I (not / watch) _____ TV at the moment; I am reading a book.",
          answers: ["am not watching", "'m not watching"],
          formula: "I + am not + V-ing (at the moment)",
          explanation: "Dấu hiệu 'at the moment' -> Hiện tại tiếp diễn phủ định: 'am not watching'."
        },
        {
          id: "g6u3-v4",
          type: "verb_form",
          prompt: "My best friend (have) _____ short curly hair and big brown eyes.",
          answers: ["has"],
          formula: "Miêu tả ngoại hình: S + have/has + cụm danh từ",
          explanation: "Miêu tả đặc điểm ngoại hình dùng Hiện tại đơn: 'has'."
        },
        {
          id: "g6u3-v5",
          type: "verb_form",
          prompt: "Right now, Phong (write) _____ a letter to his pen pal.",
          answers: ["is writing"],
          formula: "write -> bỏ e thêm ing -> is writing",
          explanation: "Có 'Right now' -> Hiện tại tiếp diễn; 'write' bỏ 'e' thêm '-ing' thành 'is writing'."
        },
        {
          id: "g6u3-w1",
          type: "word_form",
          prompt: "Minh is very _____; he always helps his classmates. (CARE)",
          answers: ["caring"],
          formula: "caring (adj): chu đáo, biết quan tâm",
          explanation: "Tính từ chỉ tính cách biết quan tâm là 'caring'."
        },
        {
          id: "g6u3-w2",
          type: "word_form",
          prompt: "Lan is a _____ student; she draws amazing pictures. (CREATE)",
          answers: ["creative"],
          formula: "a + adj + N: creative (sáng tạo)",
          explanation: "Trước danh từ 'student' cần tính từ 'creative'."
        },
        {
          id: "g6u3-w3",
          type: "word_form",
          prompt: "Nam is very _____ in class; he joins every club. (ACT)",
          answers: ["active"],
          formula: "be + active (adj): năng động",
          explanation: "Tính từ chỉ sự năng động từ gốc 'ACT' là 'active'."
        },
        {
          id: "g6u3-w4",
          type: "word_form",
          prompt: "She feels _____ when speaking in front of the class. (CONFIDENCE)",
          answers: ["confident"],
          formula: "feel + adj: confident (tự tin)",
          explanation: "Sau động từ liên kết 'feel' cần tính từ 'confident'."
        },
        {
          id: "g6u3-e1",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'They are runing around the park now.'",
          answers: ["running"],
          formula: "run (1 âm tiết, 1 nguyên âm + 1 phụ âm) -> gấp đôi n -> running",
          explanation: "Động từ 'run' phải gấp đôi chữ 'n' trước khi thêm '-ing': 'running'."
        },
        {
          id: "g6u3-e2",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'She is tall and she have long black hair.'",
          answers: ["has"],
          formula: "she + has",
          explanation: "Chủ ngữ 'she' chia với 'has', không dùng 'have'."
        },
        {
          id: "g6u3-r1",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'Her hair is long and black.'",
          prefix: "She has ",
          answers: ["long black hair", "long, black hair"],
          formula: "S + has + adj + hair",
          explanation: "Chuyển sang cấu trúc miêu tả tóc: 'She has long black hair'."
        },
        {
          id: "g6u3-r2",
          type: "rewrite",
          prompt: "Viết lại câu dùng Hiện tại tiếp diễn (thêm 'now'): 'They play chess.'",
          prefix: "They ",
          answers: ["are playing chess now"],
          formula: "S + are + V-ing + now",
          explanation: "Đổi sang Hiện tại tiếp diễn: 'They are playing chess now'."
        },
        {
          id: "g6u3-r3",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'My friend is very funny and kind.'",
          prefix: "I have ",
          answers: ["a very funny and kind friend", "a funny and kind friend"],
          formula: "S + have + a/an + adj + friend",
          explanation: "Đưa tính từ lên trước danh từ 'friend': 'I have a very funny and kind friend'."
        },
        {
          id: "g6u3-r4",
          type: "rewrite",
          prompt: "Viết câu hỏi cho từ gạch chân: 'He is doing [his homework] now.'",
          prefix: "What ",
          answers: ["is he doing now?", "is he doing now"],
          formula: "What + is + S + doing + now?",
          explanation: "Hỏi hành động đang làm: 'What is he doing now?'."
        }
      ]
    },
    "g6-u4": {
      unitId: "g6-u4",
      title: "Unit 4: My Neighbourhood",
      subtitle: "So sánh hơn của tính từ & Chỉ đường",
      items: [
        {
          id: "g6u4-v1",
          type: "verb_form",
          prompt: "First, (go) _____ straight ahead, then turn left at the traffic lights.",
          answers: ["go"],
          formula: "Câu mệnh lệnh chỉ đường bắt đầu bằng V-inf",
          explanation: "Câu chỉ đường dùng động từ nguyên mẫu 'go'."
        },
        {
          id: "g6u4-v2",
          type: "verb_form",
          prompt: "Could you (tell) _____ me the way to the nearest post office?",
          answers: ["tell"],
          formula: "Could you + V-inf ...?",
          explanation: "Sau động từ khuyết thiếu 'Could' dùng nguyên mẫu 'tell'."
        },
        {
          id: "g6u4-v3",
          type: "verb_form",
          prompt: "Life in the city (be) _____ noisier than life in the countryside.",
          answers: ["is"],
          formula: "S (danh từ không đếm được 'Life') + is",
          explanation: "'Life' là danh từ không đếm được nên chia 'is'."
        },
        {
          id: "g6u4-v4",
          type: "verb_form",
          prompt: "(Take) _____ the second turning on the right to find the bank.",
          answers: ["Take"],
          formula: "Take the first/second turning on the left/right",
          explanation: "Câu mệnh lệnh chỉ đường dùng nguyên mẫu 'Take'."
        },
        {
          id: "g6u4-v5",
          type: "verb_form",
          prompt: "My parents prefer (live) _____ in a quiet neighbourhood.",
          answers: ["living", "to live"],
          formula: "prefer + V-ing / to V",
          explanation: "Sau 'prefer' có thể dùng 'living' hoặc 'to live'."
        },
        {
          id: "g6u4-w1",
          type: "word_form",
          prompt: "This street is much _____ than that one. (BUSY)",
          answers: ["busier"],
          formula: "Tính từ 2 âm tiết tận cùng -y -> đổi y thành -ier",
          explanation: "So sánh hơn của 'busy' là 'busier'."
        },
        {
          id: "g6u4-w2",
          type: "word_form",
          prompt: "Living in the suburbs is more _____ than living downtown. (PEACE)",
          answers: ["peaceful"],
          formula: "more + adj dài: peaceful (yên bình)",
          explanation: "Sau 'more' cần tính từ 'peaceful'."
        },
        {
          id: "g6u4-w3",
          type: "word_form",
          prompt: "The new shopping mall is very _____ for local people. (CONVENIENCE)",
          answers: ["convenient"],
          formula: "be + convenient (adj): thuận tiện",
          explanation: "Sau 'very' cần tính từ 'convenient'."
        },
        {
          id: "g6u4-w4",
          type: "word_form",
          prompt: "That old market is always _____ on Sunday mornings. (CROWD)",
          answers: ["crowded"],
          formula: "be + crowded (adj): đông đúc",
          explanation: "Tính từ mô tả nơi đông đúc là 'crowded'."
        },
        {
          id: "g6u4-e1",
          type: "error_fix",
          prompt: "Tìm và viết lại CỤM ĐÚNG cho lỗi sai: 'This building is more tall than my house.'",
          answers: ["taller"],
          formula: "Tính từ ngắn 1 âm tiết: adj-er + than (không dùng more)",
          explanation: "'tall' là tính từ ngắn nên so sánh hơn là 'taller', không dùng 'more tall'."
        },
        {
          id: "g6u4-e2",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'The weather today is gooder than yesterday.'",
          answers: ["better"],
          formula: "So sánh hơn bất quy tắc: good -> better",
          explanation: "So sánh hơn của 'good' là 'better', không phải 'gooder'."
        },
        {
          id: "g6u4-r1",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'The city is noisier than the countryside.'",
          prefix: "The countryside is ",
          answers: ["quieter than the city", "more peaceful than the city"],
          formula: "A is noisier than B = B is quieter than A",
          explanation: "Trái nghĩa với 'noisier' là 'quieter'."
        },
        {
          id: "g6u4-r2",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'The red car is cheaper than the black car.'",
          prefix: "The black car is ",
          answers: ["more expensive than the red car"],
          formula: "cheaper <-> more expensive",
          explanation: "Xe đỏ rẻ hơn xe đen -> Xe đen đắt hơn xe đỏ ('more expensive than')."
        },
        {
          id: "g6u4-r3",
          type: "rewrite",
          prompt: "Viết lại câu hỏi chỉ đường: 'Where is the nearest cinema?'",
          prefix: "Could you tell me ",
          answers: ["the way to the nearest cinema?", "the way to the nearest cinema", "how to get to the nearest cinema?", "how to get to the nearest cinema"],
          formula: "Could you tell me the way to + địa điểm?",
          explanation: "Cấu trúc hỏi đường lịch sự: 'Could you tell me the way to ...?'."
        },
        {
          id: "g6u4-r4",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'My street is narrower than your street.'",
          prefix: "Your street is ",
          answers: ["wider than my street", "wider than mine"],
          formula: "narrower <-> wider",
          explanation: "Trái nghĩa với 'narrower' (hẹp hơn) là 'wider' (rộng hơn)."
        }
      ]
    },
    "g6-u5": {
      unitId: "g6-u5",
      title: "Unit 5: Natural Wonders of Viet Nam",
      subtitle: "Danh từ đếm được/không đếm được & Must / Mustn't",
      items: [
        {
          id: "g6u5-v1",
          type: "verb_form",
          prompt: "Visitors must (follow) _____ the park rules carefully.",
          answers: ["follow"],
          formula: "must + V-inf (bắt buộc phải làm)",
          explanation: "Sau động từ khuyết thiếu 'must' dùng động từ nguyên mẫu 'follow'."
        },
        {
          id: "g6u5-v2",
          type: "verb_form",
          prompt: "You mustn't (drop) _____ litter in the national park.",
          answers: ["drop"],
          formula: "mustn't + V-inf (cấm làm gì)",
          explanation: "Sau 'mustn't' dùng động từ nguyên mẫu 'drop'."
        },
        {
          id: "g6u5-v3",
          type: "verb_form",
          prompt: "There (be) _____ a little water left in my bottle.",
          answers: ["is"],
          formula: "There is + a little + N không đếm được",
          explanation: "'water' là danh từ không đếm được nên chia 'is'."
        },
        {
          id: "g6u5-v4",
          type: "verb_form",
          prompt: "Remember (bring) _____ suncream and a hat to the desert.",
          answers: ["to bring"],
          formula: "Remember + to V: nhớ phải làm gì",
          explanation: "Nhắc nhở việc cần làm trong tương lai dùng 'Remember to bring'."
        },
        {
          id: "g6u5-v5",
          type: "verb_form",
          prompt: "How many islands (be) _____ there in Ha Long Bay?",
          answers: ["are"],
          formula: "How many + N số nhiều + are there ...?",
          explanation: "'islands' là danh từ số nhiều nên dùng 'are'."
        },
        {
          id: "g6u5-w1",
          type: "word_form",
          prompt: "Ha Long Bay is one of the most famous _____ wonders in Viet Nam. (NATURE)",
          answers: ["natural"],
          formula: "natural wonder: kỳ quan thiên nhiên",
          explanation: "Trước danh từ 'wonders' cần tính từ 'natural'."
        },
        {
          id: "g6u5-w2",
          type: "word_form",
          prompt: "We had a _____ trip to Phu Quoc Island last summer. (WONDER)",
          answers: ["wonderful"],
          formula: "a + adj + N: wonderful trip",
          explanation: "Tính từ mô tả chuyến đi tuyệt vời là 'wonderful'."
        },
        {
          id: "g6u5-w3",
          type: "word_form",
          prompt: "It is _____ to climb the mountain in heavy rain. (DANGER)",
          answers: ["dangerous"],
          formula: "It is + adj + to V: dangerous (nguy hiểm)",
          explanation: "Sau 'It is' cần tính từ 'dangerous'."
        },
        {
          id: "g6u5-w4",
          type: "word_form",
          prompt: "Fansipan is the _____ mountain in Viet Nam. (HIGH)",
          answers: ["highest"],
          formula: "the + adj-est (So sánh nhất)",
          explanation: "Có 'the' và phạm vi 'in Viet Nam' -> so sánh nhất 'highest'."
        },
        {
          id: "g6u5-e1",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'How many sugar do you need for the tea?'",
          answers: ["much"],
          formula: "How much + N không đếm được (sugar)",
          explanation: "'sugar' không đếm được nên phải dùng 'How much', không dùng 'How many'."
        },
        {
          id: "g6u5-e2",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'You must to arrive at school on time.' (viết động từ đúng sau must)",
          answers: ["arrive"],
          formula: "must + V-inf (không có 'to')",
          explanation: "Sau 'must' dùng thẳng 'arrive', không thêm 'to'."
        },
        {
          id: "g6u5-r1",
          type: "rewrite",
          prompt: "Viết lại câu dùng 'mustn't': 'Don't pick flowers in the park.'",
          prefix: "You ",
          answers: ["mustn't pick flowers in the park", "must not pick flowers in the park"],
          formula: "Don't + V = You mustn't + V",
          explanation: "Chuyển câu cấm đoán sang 'You mustn't pick flowers in the park'."
        },
        {
          id: "g6u5-r2",
          type: "rewrite",
          prompt: "Viết lại câu dùng 'must': 'It is necessary for you to bring a compass.'",
          prefix: "You ",
          answers: ["must bring a compass"],
          formula: "It is necessary for you to V = You must + V",
          explanation: "Diễn đạt sự cần thiết/bắt buộc bằng 'You must bring a compass'."
        },
        {
          id: "g6u5-r3",
          type: "rewrite",
          prompt: "Viết lại câu dùng 'any': 'There is no milk in the fridge.'",
          prefix: "There isn't ",
          answers: ["any milk in the fridge"],
          formula: "There is no + N = There isn't any + N",
          explanation: "Trong câu phủ định dùng 'any' thay cho 'no'."
        },
        {
          id: "g6u5-r4",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'No mountain in Viet Nam is higher than Fansipan.'",
          prefix: "Fansipan is ",
          answers: ["the highest mountain in Viet Nam", "the highest mountain in Vietnam"],
          formula: "No X is adj-er than Y = Y is the adj-est X",
          explanation: "Chuyển sang so sánh nhất: 'Fansipan is the highest mountain in Viet Nam'."
        }
      ]
    },
    "g6-u6": {
      unitId: "g6-u6",
      title: "Unit 6: Our Tet Holiday",
      subtitle: "Should / Shouldn't & Some / Any",
      items: [
        {
          id: "g6u6-v1",
          type: "verb_form",
          prompt: "Children should (wish) _____ their grandparents good health at Tet.",
          answers: ["wish"],
          formula: "should + V-inf (nên làm gì)",
          explanation: "Sau 'should' dùng động từ nguyên mẫu 'wish'."
        },
        {
          id: "g6u6-v2",
          type: "verb_form",
          prompt: "You shouldn't (break) _____ things during the first days of Tet.",
          answers: ["break"],
          formula: "shouldn't + V-inf (không nên làm gì)",
          explanation: "Sau 'shouldn't' dùng động từ nguyên mẫu 'break'."
        },
        {
          id: "g6u6-v3",
          type: "verb_form",
          prompt: "My family always (clean) _____ and decorates the house before Tet.",
          answers: ["cleans"],
          formula: "S (số ít 'My family') + V-s/es (song song với 'decorates')",
          explanation: "Đồng bộ với 'decorates', động từ 'clean' chia số ít thành 'cleans'."
        },
        {
          id: "g6u6-v4",
          type: "verb_form",
          prompt: "Look! They (watch) _____ fireworks in the town square.",
          answers: ["are watching"],
          formula: "Look! + S + are + V-ing",
          explanation: "Có 'Look!' nên chia Hiện tại tiếp diễn 'are watching'."
        },
        {
          id: "g6u6-v5",
          type: "verb_form",
          prompt: "Would you like (eat) _____ some banh chung?",
          answers: ["to eat"],
          formula: "Would you like + to V ...?",
          explanation: "Lời mời lịch sự dùng 'Would you like to eat'."
        },
        {
          id: "g6u6-w1",
          type: "word_form",
          prompt: "Children are excited to receive _____ money in red envelopes. (LUCK)",
          answers: ["lucky"],
          formula: "lucky money: tiền lì xì",
          explanation: "Cụm từ cố định 'lucky money'."
        },
        {
          id: "g6u6-w2",
          type: "word_form",
          prompt: "We buy peach blossoms to _____ our living room. (DECORATION)",
          answers: ["decorate"],
          formula: "to + V-inf (chỉ mục đích): decorate (trang trí)",
          explanation: "Sau 'to' cần động từ nguyên mẫu 'decorate'."
        },
        {
          id: "g6u6-w3",
          type: "word_form",
          prompt: "Tet is the most important _____ in Viet Nam. (CELEBRATE)",
          answers: ["celebration"],
          formula: "the most + adj + N: celebration (lễ kỷ niệm)",
          explanation: "Sau tính từ 'important' cần danh từ 'celebration'."
        },
        {
          id: "g6u6-w4",
          type: "word_form",
          prompt: "Our family gathers _____ to enjoy New Year's Eve dinner. (HAPPY)",
          answers: ["happily"],
          formula: "V + adv: happily (một cách vui vẻ)",
          explanation: "Bổ nghĩa cho động từ 'gathers' cần trạng từ 'happily'."
        },
        {
          id: "g6u6-e1",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'I don't have some apricot blossoms in my garden.'",
          answers: ["any"],
          formula: "Câu phủ định dùng 'any', không dùng 'some'",
          explanation: "Trong câu phủ định 'don't have' phải đổi 'some' thành 'any'."
        },
        {
          id: "g6u6-e2",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'He shouldn't eats too many sweets.'",
          answers: ["eat"],
          formula: "shouldn't + V-inf",
          explanation: "Sau 'shouldn't' động từ giữ nguyên mẫu 'eat'."
        },
        {
          id: "g6u6-r1",
          type: "rewrite",
          prompt: "Viết lại câu dùng 'should': 'It is a good idea to visit relatives at Tet.'",
          prefix: "We ",
          answers: ["should visit relatives at Tet"],
          formula: "It is a good idea to V = S + should + V",
          explanation: "Khuyên nên làm gì dùng 'We should visit relatives at Tet'."
        },
        {
          id: "g6u6-r2",
          type: "rewrite",
          prompt: "Viết lại câu dùng 'shouldn't': 'It is not good to make noise at night.'",
          prefix: "You ",
          answers: ["shouldn't make noise at night", "should not make noise at night"],
          formula: "It is not good to V = You shouldn't + V",
          explanation: "Khuyên không nên làm gì dùng 'You shouldn't make noise at night'."
        },
        {
          id: "g6u6-r3",
          type: "rewrite",
          prompt: "Viết lại câu dùng 'some': 'There are a few red envelopes on the table.'",
          prefix: "There are ",
          answers: ["some red envelopes on the table"],
          formula: "There are some + N số nhiều",
          explanation: "Thay 'a few' bằng 'some' trong câu khẳng định."
        },
        {
          id: "g6u6-r4",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'I like watching fireworks best.'",
          prefix: "My favourite ",
          answers: ["activity is watching fireworks", "thing is watching fireworks"],
          formula: "like V-ing best = My favourite activity is V-ing",
          explanation: "Diễn đạt hoạt động yêu thích nhất: 'My favourite activity is watching fireworks'."
        }
      ]
    },
    "g6-u7": {
      unitId: "g6-u7",
      title: "Unit 7: Television",
      subtitle: "Từ để hỏi Wh-questions & Liên từ (and, but, so)",
      items: [
        {
          id: "g6u7-v1",
          type: "verb_form",
          prompt: "How often _____ you (watch) _____ cartoons on TV? (Điền trợ động từ và động từ)",
          answers: ["do watch", "do - watch", "do / watch"],
          formula: "How often + do + you + V-inf?",
          explanation: "Câu hỏi tần suất với chủ ngữ 'you' dùng 'do ... watch'."
        },
        {
          id: "g6u7-v2",
          type: "verb_form",
          prompt: "This game show (start) _____ at 8 p.m. every Saturday.",
          answers: ["starts"],
          formula: "Lịch phát sóng cố định -> Hiện tại đơn (S số ít + V-s)",
          explanation: "Lịch trình TV cố định chia Hiện tại đơn: 'starts'."
        },
        {
          id: "g6u7-v3",
          type: "verb_form",
          prompt: "My father loves (watch) _____ the 7 o'clock news.",
          answers: ["watching", "to watch"],
          formula: "love + V-ing / to V",
          explanation: "Sau 'love' dùng 'watching' (hoặc 'to watch')."
        },
        {
          id: "g6u7-v4",
          type: "verb_form",
          prompt: "Don't (sit) _____ too close to the television screen.",
          answers: ["sit"],
          formula: "Don't + V-inf",
          explanation: "Câu mệnh lệnh phủ định dùng động từ nguyên mẫu 'sit'."
        },
        {
          id: "g6u7-v5",
          type: "verb_form",
          prompt: "The children (laugh) _____ at the funny comedy right now.",
          answers: ["are laughing"],
          formula: "right now -> Hiện tại tiếp diễn (are + V-ing)",
          explanation: "'The children' là số nhiều + 'right now' -> 'are laughing'."
        },
        {
          id: "g6u7-w1",
          type: "word_form",
          prompt: "That wildlife documentary is very _____. (EDUCATE)",
          answers: ["educational"],
          formula: "be + educational (adj): mang tính giáo dục",
          explanation: "Tính từ mô tả chương trình bổ ích là 'educational'."
        },
        {
          id: "g6u7-w2",
          type: "word_form",
          prompt: "Millions of _____ watch this music show every week. (VIEW)",
          answers: ["viewers"],
          formula: "Millions of + N số nhiều: viewers (khán giả truyền hình)",
          explanation: "Danh từ chỉ người xem TV số nhiều là 'viewers'."
        },
        {
          id: "g6u7-w3",
          type: "word_form",
          prompt: "The cartoon characters are cute and _____. (FUN)",
          answers: ["funny"],
          formula: "adj and adj: funny (hài hước)",
          explanation: "Song song với tính từ 'cute' cần tính từ 'funny'."
        },
        {
          id: "g6u7-w4",
          type: "word_form",
          prompt: "He wants to become a famous TV _____ in the future. (PRESENT)",
          answers: ["presenter"],
          formula: "TV presenter: người dẫn chương trình truyền hình",
          explanation: "Danh từ chỉ người dẫn chương trình là 'presenter'."
        },
        {
          id: "g6u7-e1",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'I like watching football, so my sister prefers cartoons.'",
          answers: ["but"],
          formula: "Hai vế tương phản dùng liên từ 'but'",
          explanation: "Hai sở thích trái ngược nhau phải nối bằng 'but', không dùng 'so'."
        },
        {
          id: "g6u7-e2",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'What time do the talent show begin?'",
          answers: ["does"],
          formula: "What time + does + S (số ít) + V-inf?",
          explanation: "'the talent show' là chủ ngữ số ít nên dùng trợ động từ 'does'."
        },
        {
          id: "g6u7-r1",
          type: "rewrite",
          prompt: "Nối 2 câu dùng 'so': 'It is raining heavily. We stay at home and watch TV.'",
          prefix: "It is raining heavily, ",
          answers: ["so we stay at home and watch TV"],
          formula: "Nguyên nhân, so + Kết quả",
          explanation: "Dùng ', so' để nối nguyên nhân với kết quả."
        },
        {
          id: "g6u7-r2",
          type: "rewrite",
          prompt: "Nối 2 câu dùng 'but': 'The film is long. It is very interesting.'",
          prefix: "The film is long, ",
          answers: ["but it is very interesting"],
          formula: "Vế 1, but + Vế 2 (tương phản)",
          explanation: "Dùng ', but' để nối hai ý tương phản."
        },
        {
          id: "g6u7-r3",
          type: "rewrite",
          prompt: "Đặt câu hỏi cho từ trong ngoặc: 'I watch TV [twice a week].'",
          prefix: "How often ",
          answers: ["do you watch TV?", "do you watch TV"],
          formula: "How often + do you + V-inf?",
          explanation: "Hỏi tần suất dùng 'How often do you watch TV?'."
        },
        {
          id: "g6u7-r4",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'I like cartoons most.'",
          prefix: "My favourite TV programme ",
          answers: ["is cartoons", "is watching cartoons"],
          formula: "like X most = My favourite TV programme is X",
          explanation: "Diễn đạt chương trình yêu thích: 'My favourite TV programme is cartoons'."
        }
      ]
    },
    "g6-u8": {
      unitId: "g6-u8",
      title: "Unit 8: Sports and Games",
      subtitle: "Thì Quá khứ đơn (Past Simple) & Câu mệnh lệnh",
      items: [
        {
          id: "g6u8-v1",
          type: "verb_form",
          prompt: "Yesterday, our school team (win) _____ the football match 3–1.",
          answers: ["won"],
          formula: "Yesterday -> Quá khứ đơn (win -> won)",
          explanation: "Động từ bất quy tắc 'win' chia Quá khứ đơn là 'won'."
        },
        {
          id: "g6u8-v2",
          type: "verb_form",
          prompt: "Last Sunday, I (go) _____ swimming with my cousin.",
          answers: ["went"],
          formula: "Last Sunday -> Quá khứ đơn (go -> went)",
          explanation: "Quá khứ đơn của 'go' là 'went'."
        },
        {
          id: "g6u8-v3",
          type: "verb_form",
          prompt: "They (not / play) _____ table tennis two days ago.",
          answers: ["did not play", "didn't play"],
          formula: "S + did not / didn't + V-inf (Quá khứ đơn)",
          explanation: "Có 'two days ago' -> phủ định Quá khứ đơn: 'didn't play'."
        },
        {
          id: "g6u8-v4",
          type: "verb_form",
          prompt: "_____ you (watch) _____ the Olympic Games last night? (Điền trợ động từ và động từ)",
          answers: ["did watch", "did - watch", "did / watch"],
          formula: "Did + S + V-inf ...?",
          explanation: "Câu hỏi Quá khứ đơn dùng 'Did ... watch'."
        },
        {
          id: "g6u8-v5",
          type: "verb_form",
          prompt: "Nam (be) _____ very tired after the marathon yesterday.",
          answers: ["was"],
          formula: "S (số ít) + was (Quá khứ đơn của be)",
          explanation: "'Nam' là số ít + 'yesterday' -> dùng 'was'."
        },
        {
          id: "g6u8-w1",
          type: "word_form",
          prompt: "Pelé was a legendary football _____ from Brazil. (PLAY)",
          answers: ["player"],
          formula: "football player: cầu thủ bóng đá",
          explanation: "Danh từ chỉ người chơi thể thao là 'player'."
        },
        {
          id: "g6u8-w2",
          type: "word_form",
          prompt: "Doing morning exercise keeps us fit and _____. (HEALTH)",
          answers: ["healthy"],
          formula: "fit and healthy (adj): khỏe mạnh",
          explanation: "Song song với tính từ 'fit' cần tính từ 'healthy'."
        },
        {
          id: "g6u8-w3",
          type: "word_form",
          prompt: "Who was the _____ of the school chess contest? (WIN)",
          answers: ["winner"],
          formula: "the + winner (n): người chiến thắng",
          explanation: "Sau 'the' cần danh từ chỉ người chiến thắng 'winner'."
        },
        {
          id: "g6u8-w4",
          type: "word_form",
          prompt: "My sister goes _____ every weekend at the pool. (SWIM)",
          answers: ["swimming"],
          formula: "go + V-ing (môn thể thao): go swimming",
          explanation: "Cụm cố định 'go swimming' (gấp đôi chữ m)."
        },
        {
          id: "g6u8-e1",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Did he played badminton yesterday?'",
          answers: ["play"],
          formula: "Did + S + V-inf (không thêm -ed)",
          explanation: "Đã có trợ động từ 'Did' nên động từ chính trở về nguyên mẫu 'play'."
        },
        {
          id: "g6u8-e2",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'We was at the stadium last Saturday.'",
          answers: ["were"],
          formula: "We/You/They + were",
          explanation: "Chủ ngữ 'We' chia Quá khứ đơn của 'to be' là 'were'."
        },
        {
          id: "g6u8-r1",
          type: "rewrite",
          prompt: "Chuyển sang câu phủ định: 'She bought a new racket yesterday.'",
          prefix: "She ",
          answers: ["didn't buy a new racket yesterday", "did not buy a new racket yesterday"],
          formula: "S + didn't + V-inf (bought -> buy)",
          explanation: "Phủ định Quá khứ đơn đưa 'bought' về nguyên mẫu 'buy'."
        },
        {
          id: "g6u8-r2",
          type: "rewrite",
          prompt: "Viết câu mệnh lệnh yêu cầu không chạy trên sàn ướt: 'You mustn't run on the wet floor.'",
          prefix: "Don't ",
          answers: ["run on the wet floor"],
          formula: "Don't + V-inf",
          explanation: "Câu mệnh lệnh phủ định: 'Don't run on the wet floor'."
        },
        {
          id: "g6u8-r3",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'Nam plays football very well.'",
          prefix: "Nam is ",
          answers: ["a very good football player", "good at playing football", "very good at playing football", "good at football", "very good at football"],
          formula: "play X well = be a good X player / be good at playing X",
          explanation: "Chuyển sang 'Nam is a very good football player' hoặc 'good at playing football'."
        },
        {
          id: "g6u8-r4",
          type: "rewrite",
          prompt: "Đặt câu hỏi cho từ trong ngoặc: 'They played chess [in the club] yesterday.'",
          prefix: "Where ",
          answers: ["did they play chess yesterday?", "did they play chess yesterday"],
          formula: "Where + did + S + V-inf?",
          explanation: "Hỏi địa điểm ở quá khứ dùng 'Where did they play chess yesterday?'."
        }
      ]
    },
    "g6-u9": {
      unitId: "g6-u9",
      title: "Unit 9: Cities of the World",
      subtitle: "Tính từ sở hữu, Đại từ sở hữu & Câu cảm thán (What...!)",
      items: [
        {
          id: "g6u9-v1",
          type: "verb_form",
          prompt: "Last year, my family (visit) _____ Sydney and saw the Opera House.",
          answers: ["visited"],
          formula: "Last year -> Quá khứ đơn (visit -> visited)",
          explanation: "Có 'Last year' và 'saw' nên chia Quá khứ đơn 'visited'."
        },
        {
          id: "g6u9-v2",
          type: "verb_form",
          prompt: "London (be) _____ famous for Big Ben and red double-decker buses.",
          answers: ["is"],
          formula: "Sự thật hiển nhiên -> Hiện tại đơn (is)",
          explanation: "Đặc điểm nổi tiếng của thành phố dùng Hiện tại đơn: 'is'."
        },
        {
          id: "g6u9-v3",
          type: "verb_form",
          prompt: "We (take) _____ lots of photos on the floating market yesterday.",
          answers: ["took"],
          formula: "take -> took (Quá khứ đơn)",
          explanation: "Có 'yesterday', động từ bất quy tắc 'take' chuyển thành 'took'."
        },
        {
          id: "g6u9-v4",
          type: "verb_form",
          prompt: "Tourists enjoy (walk) _____ along the River Thames.",
          answers: ["walking"],
          formula: "enjoy + V-ing",
          explanation: "Sau 'enjoy' luôn dùng V-ing: 'walking'."
        },
        {
          id: "g6u9-v5",
          type: "verb_form",
          prompt: "It (rain) _____ a lot in London, so bring an umbrella.",
          answers: ["rains"],
          formula: "It + V-s (Hiện tại đơn)",
          explanation: "Sự thật khí hậu ở London -> chia ngôi 3 số ít 'rains'."
        },
        {
          id: "g6u9-w1",
          type: "word_form",
          prompt: "Tokyo is a very _____ city with bright lights at night. (EXCITE)",
          answers: ["exciting"],
          formula: "adj đuôi -ing mô tả vật/nơi chốn: exciting",
          explanation: "Mô tả tính chất của thành phố dùng 'exciting'."
        },
        {
          id: "g6u9-w2",
          type: "word_form",
          prompt: "The street food in Bangkok is cheap and _____. (TASTE)",
          answers: ["tasty"],
          formula: "tasty (adj): ngon miệng",
          explanation: "Tính từ chỉ món ăn ngon là 'tasty'."
        },
        {
          id: "g6u9-w3",
          type: "word_form",
          prompt: "Ha Noi is famous for its _____ buildings and old streets. (HISTORY)",
          answers: ["historic", "historical"],
          formula: "historic / historical (adj): mang tính lịch sử",
          explanation: "Trước danh từ 'buildings' cần tính từ 'historic'."
        },
        {
          id: "g6u9-w4",
          type: "word_form",
          prompt: "The weather in Da Lat is cool and _____ all year round. (SUN)",
          answers: ["sunny"],
          formula: "sunny (adj): có nắng",
          explanation: "Tính từ chỉ thời tiết có nắng là 'sunny'."
        },
        {
          id: "g6u9-e1",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'This postcard is my, not yours.'",
          answers: ["mine"],
          formula: "Đại từ sở hữu đứng độc lập: mine (của tôi)",
          explanation: "Không có danh từ theo sau nên phải dùng đại từ sở hữu 'mine'."
        },
        {
          id: "g6u9-e2",
          type: "error_fix",
          prompt: "Tìm và viết lại CỤM ĐÚNG (2 từ) cho lỗi sai: 'What a nice weather we are having!' (bỏ mạo từ thừa)",
          answers: ["nice weather"],
          formula: "What + adj + N không đếm được! (không dùng 'a/an')",
          explanation: "'weather' là danh từ không đếm được nên bỏ 'a': 'What nice weather!'."
        },
        {
          id: "g6u9-r1",
          type: "rewrite",
          prompt: "Viết lại câu dùng đại từ sở hữu: 'This is her camera.'",
          prefix: "This camera ",
          answers: ["is hers"],
          formula: "her + N = hers",
          explanation: "Đổi 'her camera' thành đại từ sở hữu 'hers'."
        },
        {
          id: "g6u9-r2",
          type: "rewrite",
          prompt: "Viết câu cảm thán với 'What': 'The city is very beautiful.'",
          prefix: "What ",
          answers: ["a beautiful city!", "a beautiful city"],
          formula: "What + a/an + adj + N số ít!",
          explanation: "'city' là danh từ đếm được số ít -> 'What a beautiful city!'."
        },
        {
          id: "g6u9-r3",
          type: "rewrite",
          prompt: "Viết lại câu dùng đại từ sở hữu: 'Our city is bigger than their city.'",
          prefix: "Our city is bigger than ",
          answers: ["theirs"],
          formula: "their + N = theirs",
          explanation: "Tránh lặp từ 'city' bằng đại từ sở hữu 'theirs'."
        },
        {
          id: "g6u9-r4",
          type: "rewrite",
          prompt: "Viết câu cảm thán với 'What': 'The buildings are very tall.'",
          prefix: "What ",
          answers: ["tall buildings!", "tall buildings"],
          formula: "What + adj + N số nhiều! (không dùng a/an)",
          explanation: "'buildings' là số nhiều nên không dùng 'a/an': 'What tall buildings!'."
        }
      ]
    },
    "g6-u10": {
      unitId: "g6-u10",
      title: "Unit 10: Our Houses in the Future",
      subtitle: "Tương lai đơn (Will) & Might cho khả năng tương lai",
      items: [
        {
          id: "g6u10-v1",
          type: "verb_form",
          prompt: "In the future, robots (help) _____ us do all the housework.",
          answers: ["will help"],
          formula: "In the future + S + will + V-inf",
          explanation: "Dự đoán tương lai với 'In the future' dùng 'will help'."
        },
        {
          id: "g6u10-v2",
          type: "verb_form",
          prompt: "We might (live) _____ in smart houses on the ocean.",
          answers: ["live"],
          formula: "might + V-inf (có thể sẽ)",
          explanation: "Sau động từ khuyết thiếu 'might' dùng nguyên mẫu 'live'."
        },
        {
          id: "g6u10-v3",
          type: "verb_form",
          prompt: "My future house (not / use) _____ coal; it will use solar energy.",
          answers: ["will not use", "won't use"],
          formula: "S + will not / won't + V-inf",
          explanation: "Phủ định Tương lai đơn: 'won't use'."
        },
        {
          id: "g6u10-v4",
          type: "verb_form",
          prompt: "A wireless TV will help us (watch) _____ programmes from space.",
          answers: ["watch", "to watch"],
          formula: "help + O + V-inf / to V",
          explanation: "Sau 'help us' dùng 'watch' (hoặc 'to watch')."
        },
        {
          id: "g6u10-v5",
          type: "verb_form",
          prompt: "_____ you (buy) _____ a smart fridge next year? (Điền trợ động từ và động từ)",
          answers: ["will buy", "will - buy", "will / buy"],
          formula: "Will + S + V-inf ...?",
          explanation: "Câu hỏi Tương lai đơn dùng 'Will ... buy'."
        },
        {
          id: "g6u10-w1",
          type: "word_form",
          prompt: "Solar energy is clean and _____ to the environment. (FRIEND)",
          answers: ["friendly"],
          formula: "friendly to the environment: thân thiện với môi trường",
          explanation: "Cần tính từ 'friendly' song song với 'clean'."
        },
        {
          id: "g6u10-w2",
          type: "word_form",
          prompt: "We have modern _____ like a dishwasher and a smart TV. (APPLY)",
          answers: ["appliances"],
          formula: "modern appliances: các thiết bị gia dụng hiện đại",
          explanation: "Danh từ số nhiều chỉ thiết bị gia dụng là 'appliances'."
        },
        {
          id: "g6u10-w3",
          type: "word_form",
          prompt: "A _____ TV does not need any cables to connect. (WIRE)",
          answers: ["wireless"],
          formula: "wireless (adj): không dây",
          explanation: "Tính từ 'không dây' là 'wireless'."
        },
        {
          id: "g6u10-w4",
          type: "word_form",
          prompt: "Our house will be _____ by tall green trees. (SURROUND)",
          answers: ["surrounded"],
          formula: "be surrounded by: được bao quanh bởi",
          explanation: "Cấu trúc cố định 'be surrounded by'."
        },
        {
          id: "g6u10-e1",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'She will goes to the moon in 2050.'",
          answers: ["go"],
          formula: "will + V-inf",
          explanation: "Sau 'will' động từ phải ở dạng nguyên mẫu 'go'."
        },
        {
          id: "g6u10-e2",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'They might to have a flying car.' (Viết động từ đúng sau might)",
          answers: ["have"],
          formula: "might + V-inf (không có 'to')",
          explanation: "Sau 'might' không dùng 'to', chỉ dùng 'have'."
        },
        {
          id: "g6u10-r1",
          type: "rewrite",
          prompt: "Viết lại câu dùng 'might': 'Perhaps we will live on the Moon one day.'",
          prefix: "We ",
          answers: ["might live on the Moon one day"],
          formula: "Perhaps + S + will V = S + might + V",
          explanation: "Thay 'Perhaps ... will' bằng động từ khuyết thiếu 'might'."
        },
        {
          id: "g6u10-r2",
          type: "rewrite",
          prompt: "Viết lại câu dùng 'might not': 'Maybe robots won't cook dinner tonight.'",
          prefix: "Robots ",
          answers: ["might not cook dinner tonight"],
          formula: "Maybe ... won't V = might not V",
          explanation: "Thay 'Maybe ... won't' bằng 'might not'."
        },
        {
          id: "g6u10-r3",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'There will be a swimming pool in my future house.'",
          prefix: "My future house ",
          answers: ["will have a swimming pool"],
          formula: "There will be N in X = X will have N",
          explanation: "Đổi sang 'My future house will have a swimming pool'."
        },
        {
          id: "g6u10-r4",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'A smart clock will wake me up every morning.'",
          prefix: "I will use ",
          answers: ["a smart clock to wake me up every morning", "a smart clock to wake up every morning"],
          formula: "use + N + to V (dùng ... để làm gì)",
          explanation: "Cấu trúc 'use a smart clock to wake (me) up every morning'."
        }
      ]
    },
    "g6-u11": {
      unitId: "g6-u11",
      title: "Unit 11: Our Greener World",
      subtitle: "Mạo từ (a/an/the) & Câu điều kiện loại 1",
      items: [
        {
          id: "g6u11-v1",
          type: "verb_form",
          prompt: "If we (plant) _____ more trees, the air will be fresher.",
          answers: ["plant"],
          formula: "Câu điều kiện loại 1: If + S + V(hiện tại đơn), S + will + V",
          explanation: "Mệnh đề If ở câu điều kiện loại 1 chia Hiện tại đơn: 'plant'."
        },
        {
          id: "g6u11-v2",
          type: "verb_form",
          prompt: "If she turns off the lights, she (save) _____ electricity.",
          answers: ["will save"],
          formula: "If + V(hiện tại đơn), S + will + V-inf",
          explanation: "Mệnh đề chính câu điều kiện loại 1 dùng 'will save'."
        },
        {
          id: "g6u11-v3",
          type: "verb_form",
          prompt: "If people (not / stop) _____ polluting the river, fish will die.",
          answers: ["do not stop", "don't stop"],
          formula: "If + S (số nhiều) + don't + V-inf, S + will + V",
          explanation: "Phủ định Hiện tại đơn trong mệnh đề If với 'people' -> 'don't stop'."
        },
        {
          id: "g6u11-v4",
          type: "verb_form",
          prompt: "If Nam (cycle) _____ to school, he will reduce air pollution.",
          answers: ["cycles"],
          formula: "If + S (số ít) + V-s/es",
          explanation: "Chủ ngữ 'Nam' ngôi 3 số ít -> 'cycles'."
        },
        {
          id: "g6u11-v5",
          type: "verb_form",
          prompt: "We should (reuse) _____ plastic bottles instead of throwing them away.",
          answers: ["reuse"],
          formula: "should + V-inf",
          explanation: "Sau 'should' dùng động từ nguyên mẫu 'reuse'."
        },
        {
          id: "g6u11-w1",
          type: "word_form",
          prompt: "Bring a _____ bag when you go shopping. (REUSE)",
          answers: ["reusable"],
          formula: "reusable bag: túi có thể tái sử dụng",
          explanation: "Trước danh từ 'bag' cần tính từ 'reusable'."
        },
        {
          id: "g6u11-w2",
          type: "word_form",
          prompt: "Air _____ is a serious problem in big cities. (POLLUTE)",
          answers: ["pollution"],
          formula: "air pollution: ô nhiễm không khí",
          explanation: "Cần danh từ 'pollution' làm chủ ngữ."
        },
        {
          id: "g6u11-w3",
          type: "word_form",
          prompt: "We collect old paper and bottles for _____. (RECYCLE)",
          answers: ["recycling"],
          formula: "for + N/V-ing: recycling (việc tái chế)",
          explanation: "Sau giới từ 'for' dùng danh từ/V-ing 'recycling'."
        },
        {
          id: "g6u11-w4",
          type: "word_form",
          prompt: "Planting trees makes our school much _____. (GREEN)",
          answers: ["greener"],
          formula: "much + adj-er (So sánh hơn)",
          explanation: "Sau 'much' dùng so sánh hơn 'greener'."
        },
        {
          id: "g6u11-e1",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'If it will rain tomorrow, we will stay at home.' (Sửa cụm 'will rain')",
          answers: ["rains"],
          formula: "Mệnh đề If loại 1 KHÔNG dùng 'will', chia Hiện tại đơn",
          explanation: "Trong mệnh đề If chia Hiện tại đơn: 'rains'."
        },
        {
          id: "g6u11-e2",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'She bought a umbrella at the eco-shop.'",
          answers: ["an"],
          formula: "an + danh từ bắt đầu bằng nguyên âm (u, e, o, a, i)",
          explanation: "'umbrella' bắt đầu bằng âm nguyên âm /ʌ/ nên dùng mạo từ 'an'."
        },
        {
          id: "g6u11-r1",
          type: "rewrite",
          prompt: "Viết câu điều kiện loại 1: 'Reuse paper. You will save many trees.'",
          prefix: "If you ",
          answers: ["reuse paper, you will save many trees"],
          formula: "If + S + V(hiện tại đơn), S + will + V",
          explanation: "Ghép 2 vế thành câu điều kiện loại 1: 'If you reuse paper, you will save many trees'."
        },
        {
          id: "g6u11-r2",
          type: "rewrite",
          prompt: "Viết câu điều kiện loại 1: 'Turn off the tap, or you will waste water.'",
          prefix: "If you don't ",
          answers: ["turn off the tap, you will waste water"],
          formula: "V, or S will ... = If you don't V, you will ...",
          explanation: "Không tắt vòi nước -> sẽ lãng phí nước: 'If you don't turn off the tap, you will waste water'."
        },
        {
          id: "g6u11-r3",
          type: "rewrite",
          prompt: "Viết câu điều kiện loại 1: 'We cycle more. The air becomes cleaner.'",
          prefix: "If we ",
          answers: ["cycle more, the air will become cleaner", "cycle more, the air becomes cleaner"],
          formula: "If + V(hiện tại đơn), S + will + V-inf",
          explanation: "Mệnh đề chính chia 'will become'."
        },
        {
          id: "g6u11-r4",
          type: "rewrite",
          prompt: "Viết lại câu giữ nguyên nghĩa: 'Don't throw away old clothes; give them to charity.'",
          prefix: "You shouldn't ",
          answers: ["throw away old clothes; give them to charity", "throw away old clothes"],
          formula: "Don't V = You shouldn't V",
          explanation: "Đổi lời khuyên sang 'You shouldn't throw away old clothes...'."
        }
      ]
    },
    "g6-u12": {
      unitId: "g6-u12",
      title: "Unit 12: Robots",
      subtitle: "So sánh nhất của tính từ ngắn & Can / Could",
      items: [
        {
          id: "g6u12-v1",
          type: "verb_form",
          prompt: "This modern robot can (understand) _____ human voices.",
          answers: ["understand"],
          formula: "can + V-inf",
          explanation: "Sau 'can' dùng động từ nguyên mẫu 'understand'."
        },
        {
          id: "g6u12-v2",
          type: "verb_form",
          prompt: "Ten years ago, robots couldn't (do) _____ complex housework.",
          answers: ["do"],
          formula: "couldn't + V-inf",
          explanation: "Sau 'couldn't' dùng động từ nguyên mẫu 'do'."
        },
        {
          id: "g6u12-v3",
          type: "verb_form",
          prompt: "In 2040, home robots (be) _____ able to cook any meal.",
          answers: ["will be"],
          formula: "In 2040 -> Tương lai đơn: will be able to",
          explanation: "Chỉ khả năng trong tương lai dùng 'will be able to'."
        },
        {
          id: "g6u12-v4",
          type: "verb_form",
          prompt: "Worker robots help people (build) _____ houses faster.",
          answers: ["build", "to build"],
          formula: "help + O + V-inf / to V",
          explanation: "Sau 'help people' dùng 'build' (hoặc 'to build')."
        },
        {
          id: "g6u12-v5",
          type: "verb_form",
          prompt: "Doctor robots (look) _____ after sick people in hospitals every day.",
          answers: ["look"],
          formula: "S (số nhiều) + V-inf (every day)",
          explanation: "'Doctor robots' là số nhiều nên 'look' giữ nguyên."
        },
        {
          id: "g6u12-w1",
          type: "word_form",
          prompt: "Robo-X is the _____ robot in the international show. (SMART)",
          answers: ["smartest"],
          formula: "the + adj-est (So sánh nhất tính từ ngắn)",
          explanation: "So sánh nhất của 'smart' là 'smartest'."
        },
        {
          id: "g6u12-w2",
          type: "word_form",
          prompt: "That worker robot is the _____ of all three models. (STRONG)",
          answers: ["strongest"],
          formula: "the + adj-est + of all",
          explanation: "So sánh nhất của 'strong' là 'strongest'."
        },
        {
          id: "g6u12-w3",
          type: "word_form",
          prompt: "This tiny robot is very _____ for cleaning under beds. (USE)",
          answers: ["useful"],
          formula: "be + useful (adj): hữu ích",
          explanation: "Tính từ mang nghĩa 'hữu ích' là 'useful'."
        },
        {
          id: "g6u12-w4",
          type: "word_form",
          prompt: "Space robots can repair broken satellites in space _____. (SAFE)",
          answers: ["safely"],
          formula: "V + adv: safely (một cách an toàn)",
          explanation: "Bổ nghĩa cho động từ 'repair' cần trạng từ 'safely'."
        },
        {
          id: "g6u12-e1",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Milo is the bigest robot in the exhibition.'",
          answers: ["biggest"],
          formula: "big -> gấp đôi g -> biggest",
          explanation: "'big' là tính từ 1 âm tiết kết thúc phụ âm-nguyên âm-phụ âm nên gấp đôi 'g': 'biggest'."
        },
        {
          id: "g6u12-e2",
          type: "error_fix",
          prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'This is the heavier box in the room.'",
          answers: ["heaviest"],
          formula: "the + adj-est (heavy -> heaviest)",
          explanation: "Có 'the' và 'in the room' là so sánh nhất -> 'heaviest', không phải 'heavier'."
        },
        {
          id: "g6u12-r1",
          type: "rewrite",
          prompt: "Viết lại câu dùng so sánh nhất: 'No robot in the show is faster than M-10.'",
          prefix: "M-10 is ",
          answers: ["the fastest robot in the show"],
          formula: "No X is adj-er than Y = Y is the adj-est X",
          explanation: "Chuyển sang so sánh nhất: 'M-10 is the fastest robot in the show'."
        },
        {
          id: "g6u12-r2",
          type: "rewrite",
          prompt: "Viết lại câu dùng so sánh nhất: 'All other robots are taller than Mini-Bot.'",
          prefix: "Mini-Bot is ",
          answers: ["the shortest robot", "the shortest robot of all"],
          formula: "the + shortest",
          explanation: "Mọi rô bốt khác đều cao hơn Mini-Bot -> Mini-Bot là rô bốt thấp nhất ('the shortest robot')."
        },
        {
          id: "g6u12-r3",
          type: "rewrite",
          prompt: "Viết lại câu dùng 'can': 'Home robots are able to iron clothes.'",
          prefix: "Home robots ",
          answers: ["can iron clothes"],
          formula: "be able to V = can V",
          explanation: "Thay 'are able to' bằng 'can'."
        },
        {
          id: "g6u12-r4",
          type: "rewrite",
          prompt: "Viết lại câu dùng 'the cheapest': 'This robot costs less than any other robot here.'",
          prefix: "This is ",
          answers: ["the cheapest robot here"],
          formula: "cost less than any other = be the cheapest",
          explanation: "Giá thấp hơn mọi rô bốt khác -> 'This is the cheapest robot here'."
        }
      ]
    }
  };

  global.GRAMMAR_PRO_DATA = Object.assign(global.GRAMMAR_PRO_DATA || {}, GRAMMAR_PRO_DATA);
})(typeof window !== "undefined" ? window : globalThis);
