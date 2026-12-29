(function (global) {
  "use strict";

  const GRAMMAR_PRO_DATA = {
    "g7-u1": {
      unitId: "g7-u1",
      title: "Unit 1: Hobbies",
      subtitle: "Thì Hiện tại đơn & Động từ chỉ sự yêu thích (V-ing)",
      items: [
        { id: "g7u1-v1", type: "verb_form", prompt: "My brother enjoys (collect) _____ old coins in his free time.", answers: ["collecting"], formula: "enjoy + V-ing", explanation: "Sau 'enjoy' luôn dùng động từ đuôi -ing: 'collecting'." },
        { id: "g7u1-v2", type: "verb_form", prompt: "The Art Club (meet) _____ every Saturday morning at 8:30.", answers: ["meets"], formula: "Lịch trình cố định -> Hiện tại đơn (S số ít + V-s)", explanation: "'The Art Club' là số ít và có lịch cố định -> 'meets'." },
        { id: "g7u1-v3", type: "verb_form", prompt: "She hates (do) _____ the same thing every day.", answers: ["doing", "to do"], formula: "hate + V-ing / to V", explanation: "Sau 'hate' dùng 'doing' (hoặc 'to do')." },
        { id: "g7u1-v4", type: "verb_form", prompt: "Does your sister like (go) _____ horse riding on Sundays?", answers: ["going", "to go"], formula: "like + V-ing / to V", explanation: "Sau 'like' dùng 'going' (hoặc 'to go')." },
        { id: "g7u1-v5", type: "verb_form", prompt: "My grandparents (not / watch) _____ action films; they prefer gardening.", answers: ["do not watch", "don't watch"], formula: "S (số nhiều) + don't + V-inf", explanation: "Chủ ngữ 'My grandparents' là số nhiều -> 'don't watch'." },
        { id: "g7u1-w1", type: "word_form", prompt: "Building dollhouses requires a lot of _____. (PATIENT)", answers: ["patience"], formula: "a lot of + N: patience (sự kiên nhẫn)", explanation: "Sau 'a lot of' cần danh từ 'patience'." },
        { id: "g7u1-w2", type: "word_form", prompt: "Trang has an _____ hobby: carving eggshells. (USUAL)", answers: ["unusual"], formula: "an + adj bắt đầu bằng nguyên âm: unusual (khác thường)", explanation: "Mạo từ 'an' gợi ý tính từ mang nghĩa độc đáo/khác thường: 'unusual'." },
        { id: "g7u1-w3", type: "word_form", prompt: "My father is a great stamp _____. (COLLECT)", answers: ["collector"], formula: "stamp collector: người sưu tập tem", explanation: "Danh từ chỉ người sưu tập là 'collector'." },
        { id: "g7u1-w4", type: "word_form", prompt: "Painting helps students develop their _____. (CREATE)", answers: ["creativity"], formula: "their + N: creativity (sự sáng tạo)", explanation: "Sau tính từ sở hữu 'their' cần danh từ 'creativity'." },
        { id: "g7u1-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Nam loves play judo with his classmates.'", answers: ["playing"], formula: "love + V-ing", explanation: "Sau 'loves' dùng V-ing: 'playing' (hoặc 'to play')." },
        { id: "g7u1-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'The train to Hue leave at 7 p.m. tonight.'", answers: ["leaves"], formula: "Lịch trình tàu xe -> Hiện tại đơn (The train -> leaves)", explanation: "Chủ ngữ 'The train' là số ít -> 'leaves'." },
        { id: "g7u1-r1", type: "rewrite", prompt: "Viết lại câu dùng 'interested in': 'My sister loves taking photos of nature.'", prefix: "My sister is ", answers: ["interested in taking photos of nature"], formula: "be interested in + V-ing", explanation: "Thay 'loves' bằng 'is interested in' + V-ing." },
        { id: "g7u1-r2", type: "rewrite", prompt: "Viết lại câu dùng 'enjoys': 'He likes making models in his free time.'", prefix: "He ", answers: ["enjoys making models in his free time"], formula: "like + V-ing = enjoy + V-ing", explanation: "Chủ ngữ 'He' -> 'enjoys making models in his free time'." },
        { id: "g7u1-r3", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'I find gardening very relaxing.'", prefix: "Gardening ", answers: ["makes me feel very relaxing", "is very relaxing to me", "is very relaxing"], formula: "find X + adj = X is + adj", explanation: "Đưa 'Gardening' lên làm chủ ngữ: 'Gardening is very relaxing (to me)'." },
        { id: "g7u1-r4", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'My brother doesn't like waking up early.'", prefix: "My brother hates ", answers: ["waking up early", "to wake up early"], formula: "not like + V-ing = hate + V-ing", explanation: "Thay 'doesn't like' bằng 'hates waking up early'." }
      ]
    },
    "g7-u2": {
      unitId: "g7-u2",
      title: "Unit 2: Healthy Living",
      subtitle: "Câu đơn (Simple sentences) & Lời khuyên sức khỏe",
      items: [
        { id: "g7u2-v1", type: "verb_form", prompt: "Eating too much fast food (cause) _____ weight gain and acne.", answers: ["causes"], formula: "Danh động từ (V-ing) làm chủ ngữ -> chia động từ số ít", explanation: "Chủ ngữ 'Eating too much fast food' là cụm V-ing -> chia số ít 'causes'." },
        { id: "g7u2-v2", type: "verb_form", prompt: "You should (avoid) _____ sweetened drinks before bedtime.", answers: ["avoid"], formula: "should + V-inf", explanation: "Sau 'should' dùng nguyên mẫu 'avoid'." },
        { id: "g7u2-v3", type: "verb_form", prompt: "My grandparents (exercise) _____ in the park every early morning.", answers: ["exercise"], formula: "S (số nhiều) + V-inf (every morning)", explanation: "Chủ ngữ số nhiều 'My grandparents' -> 'exercise'." },
        { id: "g7u2-v4", type: "verb_form", prompt: "Reading in dim light (harm) _____ your eyes.", answers: ["harms"], formula: "V-ing làm chủ ngữ -> V-s/es", explanation: "'Reading in dim light' là chủ ngữ số ít -> 'harms'." },
        { id: "g7u2-v5", type: "verb_form", prompt: "Remember (wash) _____ your hands carefully before every meal.", answers: ["to wash"], formula: "Remember + to V: nhớ phải làm gì", explanation: "Lời nhắc nhở dùng 'Remember to wash'." },
        { id: "g7u2-w1", type: "word_form", prompt: "Soft drinks and fast food are _____ for teenagers. (HEALTH)", answers: ["unhealthy"], formula: "unhealthy (adj): không tốt cho sức khỏe", explanation: "Đồ uống có ga và đồ ăn nhanh không lành mạnh -> 'unhealthy'." },
        { id: "g7u2-w2", type: "word_form", prompt: "She got a bad _____ after staying on the beach too long. (SUN)", answers: ["sunburn"], formula: "sunburn (n): cháy nắng", explanation: "Ở bãi biển quá lâu bị cháy nắng: 'sunburn'." },
        { id: "g7u2-w3", type: "word_form", prompt: "Regular _____ helps keep your heart strong. (ACTIVE)", answers: ["activity"], formula: "Regular + N: activity (hoạt động)", explanation: "Sau tính từ 'Regular' cần danh từ 'activity'." },
        { id: "g7u2-w4", type: "word_form", prompt: "Wash your face gently to keep your skin clean and _____. (HEALTH)", answers: ["healthy"], formula: "keep + O + adj: healthy (khỏe mạnh)", explanation: "Song song với tính từ 'clean' cần tính từ 'healthy'." },
        { id: "g7u2-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Drink plenty of water is good for your skin.'", answers: ["Drinking"], formula: "V-ing làm chủ ngữ của câu", explanation: "Động từ làm chủ ngữ phải dùng V-ing: 'Drinking'." },
        { id: "g7u2-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'He has chapped lip because of the cold wind.'", answers: ["lips"], formula: "chapped lips (luôn dùng số nhiều cho đôi môi)", explanation: "Đôi môi nứt nẻ dùng số nhiều 'lips'." },
        { id: "g7u2-r1", type: "rewrite", prompt: "Gộp thành 1 câu đơn: 'My sister eats lots of fruit. My sister eats lots of vegetables.'", prefix: "My sister eats ", answers: ["lots of fruit and vegetables"], formula: "S + V + O1 and O2 (Câu đơn có tân ngữ ghép)", explanation: "Gộp hai tân ngữ bằng 'and': 'My sister eats lots of fruit and vegetables'." },
        { id: "g7u2-r2", type: "rewrite", prompt: "Gộp thành 1 câu đơn: 'Minh plays badminton every morning. Hoa plays badminton every morning.'", prefix: "Minh and Hoa ", answers: ["play badminton every morning"], formula: "S1 and S2 + V(số nhiều)", explanation: "Chủ ngữ ghép 'Minh and Hoa' chia động từ số nhiều 'play'." },
        { id: "g7u2-r3", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'It is good for you to sleep eight hours a night.'", prefix: "You should ", answers: ["sleep eight hours a night", "sleep 8 hours a night"], formula: "It is good for you to V = You should V", explanation: "Đổi lời khuyên sang 'You should sleep eight hours a night'." },
        { id: "g7u2-r4", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'Don't spend too much time playing video games.'", prefix: "You shouldn't ", answers: ["spend too much time playing video games"], formula: "Don't V = You shouldn't V", explanation: "Chuyển sang lời khuyên phủ định 'You shouldn't spend...'." }
      ]
    },
    "g7-u3": {
      unitId: "g7-u3",
      title: "Unit 3: Community Service",
      subtitle: "Thì Quá khứ đơn (Past Simple) với động từ có & bất quy tắc",
      items: [
        { id: "g7u3-v1", type: "verb_form", prompt: "Last weekend, our club (clean) _____ up the neighbourhood park.", answers: ["cleaned"], formula: "Last weekend -> Quá khứ đơn (clean -> cleaned)", explanation: "Hành động đã xảy ra cuối tuần trước -> 'cleaned'." },
        { id: "g7u3-v2", type: "verb_form", prompt: "We (give) _____ warm clothes to poor children last winter.", answers: ["gave"], formula: "give -> gave (bất quy tắc)", explanation: "Quá khứ đơn của 'give' là 'gave'." },
        { id: "g7u3-v3", type: "verb_form", prompt: "She (teach) _____ English to street children two years ago.", answers: ["taught"], formula: "teach -> taught (bất quy tắc)", explanation: "Có 'two years ago' -> Quá khứ đơn 'taught'." },
        { id: "g7u3-v4", type: "verb_form", prompt: "They (not / sell) _____ old books; they donated them to the library.", answers: ["did not sell", "didn't sell"], formula: "S + didn't + V-inf", explanation: "Vế sau có 'donated' -> phủ định Quá khứ đơn 'didn't sell'." },
        { id: "g7u3-v5", type: "verb_form", prompt: "Last month, our class (plant) _____ fifty young trees along the street.", answers: ["planted"], formula: "Last month -> Quá khứ đơn (plant -> planted)", explanation: "Động từ có quy tắc 'plant' thêm '-ed' thành 'planted'." },
        { id: "g7u3-w1", type: "word_form", prompt: "Many students work as _____ at the local nursing home. (VOLUNTEER)", answers: ["volunteers"], formula: "work as + N số nhiều: volunteers (tình nguyện viên)", explanation: "Chủ ngữ số nhiều 'Many students' -> danh từ số nhiều 'volunteers'." },
        { id: "g7u3-w2", type: "word_form", prompt: "Thank you for your generous _____ to our charity fund. (DONATE)", answers: ["donation"], formula: "your generous + N: donation (khoản quyên góp)", explanation: "Sau tính từ 'generous' cần danh từ 'donation'." },
        { id: "g7u3-w3", type: "word_form", prompt: "We collected food and blankets for _____ people. (HOME)", answers: ["homeless"], formula: "homeless people: người vô gia cư", explanation: "Tính từ mang nghĩa 'vô gia cư' là 'homeless'." },
        { id: "g7u3-w4", type: "word_form", prompt: "Helping others is a very _____ experience for teenagers. (MEANING)", answers: ["meaningful"], formula: "a very + adj + N: meaningful (đầy ý nghĩa)", explanation: "Trước danh từ 'experience' cần tính từ 'meaningful'." },
        { id: "g7u3-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Yesterday, we buyed ten boxes of milk for the orphanage.'", answers: ["bought"], formula: "buy -> bought (động từ bất quy tắc)", explanation: "Quá khứ đơn của 'buy' là 'bought', không phải 'buyed'." },
        { id: "g7u3-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Did you went to the nursing home last Sunday?'", answers: ["go"], formula: "Did + S + V-inf", explanation: "Đã có 'Did' thì động từ đưa về nguyên mẫu 'go'." },
        { id: "g7u3-r1", type: "rewrite", prompt: "Chuyển sang thì Quá khứ đơn (thay 'every Sunday' bằng 'last Sunday'): 'We pick up litter every Sunday.'", prefix: "We ", answers: ["picked up litter last Sunday"], formula: "pick -> picked + last Sunday", explanation: "Chia 'pick' thành 'picked' và đổi trạng ngữ thời gian." },
        { id: "g7u3-r2", type: "rewrite", prompt: "Chuyển sang câu phủ định: 'Nam joined the Green Summer campaign last year.'", prefix: "Nam ", answers: ["didn't join the Green Summer campaign last year", "did not join the Green Summer campaign last year"], formula: "S + didn't + V-inf", explanation: "Phủ định Quá khứ đơn dùng 'didn't join'." },
        { id: "g7u3-r3", type: "rewrite", prompt: "Đặt câu hỏi cho từ trong ngoặc: 'They donated [old textbooks] to the rural school.'", prefix: "What ", answers: ["did they donate to the rural school?", "did they donate to the rural school"], formula: "What + did + S + V-inf?", explanation: "Hỏi tân ngữ ở quá khứ: 'What did they donate to the rural school?'." },
        { id: "g7u3-r4", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'It was rewarding to tutor primary children.'", prefix: "Tutoring primary children ", answers: ["was rewarding"], formula: "It was + adj + to V = V-ing + was + adj", explanation: "Đưa cụm V-ing lên làm chủ ngữ: 'Tutoring primary children was rewarding'." }
      ]
    },
    "g7-u4": {
      unitId: "g7-u4",
      title: "Unit 4: Music and Arts",
      subtitle: "So sánh bằng (as...as), like, different from",
      items: [
        { id: "g7u4-v1", type: "verb_form", prompt: "My sister can (play) _____ the piano very smoothly.", answers: ["play"], formula: "can + V-inf", explanation: "Sau 'can' dùng nguyên mẫu 'play'." },
        { id: "g7u4-v2", type: "verb_form", prompt: "Water puppetry (begin) _____ in northern Viet Nam in the 11th century.", answers: ["began"], formula: "in the 11th century -> Quá khứ đơn (begin -> began)", explanation: "Mốc thời gian quá khứ 'in the 11th century' -> 'began'." },
        { id: "g7u4-v3", type: "verb_form", prompt: "They prefer (listen) _____ to folk music rather than rock.", answers: ["listening", "to listen"], formula: "prefer + V-ing / to V", explanation: "Sau 'prefer' dùng 'listening' hoặc 'to listen'." },
        { id: "g7u4-v4", type: "verb_form", prompt: "Last night, the orchestra (perform) _____ a famous classical piece.", answers: ["performed"], formula: "Last night -> Quá khứ đơn (perform -> performed)", explanation: "Có 'Last night' nên chia 'performed'." },
        { id: "g7u4-v5", type: "verb_form", prompt: "Do you want (visit) _____ the Fine Arts Museum this afternoon?", answers: ["to visit"], formula: "want + to V", explanation: "Sau 'want' dùng 'to visit'." },
        { id: "g7u4-w1", type: "word_form", prompt: "Van Cao was a great Vietnamese _____. (COMPOSE)", answers: ["composer"], formula: "composer (n): nhà soạn nhạc", explanation: "Danh từ chỉ nhạc sĩ/nhà soạn nhạc là 'composer'." },
        { id: "g7u4-w2", type: "word_form", prompt: "The _____ of the water puppet show lasted 45 minutes. (PERFORM)", answers: ["performance"], formula: "The + N + of: performance (buổi biểu diễn)", explanation: "Sau 'The' cần danh từ 'performance'." },
        { id: "g7u4-w3", type: "word_form", prompt: "The monochord is a traditional _____ instrument. (MUSIC)", answers: ["musical"], formula: "musical instrument: nhạc cụ", explanation: "Cụm từ cố định 'musical instrument'." },
        { id: "g7u4-w4", type: "word_form", prompt: "My brother wants to be a professional _____. (PHOTOGRAPH)", answers: ["photographer"], formula: "photographer (n): nhiếp ảnh gia", explanation: "Danh từ chỉ người chụp ảnh là 'photographer'." },
        { id: "g7u4-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Classical music is not as exciting than pop music.'", answers: ["as"], formula: "not as + adj + as (so sánh không bằng)", explanation: "Cấu trúc so sánh bằng dùng 'as ... as', không dùng 'than'." },
        { id: "g7u4-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Modern painting is very different with traditional folk art.'", answers: ["from"], formula: "different from: khác với", explanation: "Tính từ 'different' luôn đi với giới từ 'from'." },
        { id: "g7u4-r1", type: "rewrite", prompt: "Viết lại câu dùng 'not as ... as': 'Pop music is more popular than jazz.'", prefix: "Jazz is ", answers: ["not as popular as pop music"], formula: "A is more adj than B = B is not as adj as A", explanation: "Nhạc jazz không phổ biến bằng nhạc pop: 'not as popular as pop music'." },
        { id: "g7u4-r2", type: "rewrite", prompt: "Viết lại câu dùng 'different from': 'My taste in music is not the same as yours.'", prefix: "My taste in music is ", answers: ["different from yours"], formula: "not the same as = different from", explanation: "Thay 'not the same as' bằng 'different from'." },
        { id: "g7u4-r3", type: "rewrite", prompt: "Viết lại câu dùng 'as ... as': 'This portrait and that portrait have the same price.'", prefix: "This portrait is ", answers: ["as expensive as that portrait", "as expensive as that one"], formula: "have the same price = be as expensive as", explanation: "Cùng giá tiền nghĩa là đắt ngang nhau: 'as expensive as'." },
        { id: "g7u4-r4", type: "rewrite", prompt: "Viết lại câu dùng 'like': 'Her voice is very similar to her mother's voice.'", prefix: "Her voice is ", answers: ["like her mother's voice", "like her mother's"], formula: "be similar to = be like", explanation: "Dùng giới từ 'like' để so sánh giống nhau." }
      ]
    },
    "g7-u5": {
      unitId: "g7-u5",
      title: "Unit 5: Food and Drink",
      subtitle: "Some, a lot of, lots of & How much / How many",
      items: [
        { id: "g7u5-v1", type: "verb_form", prompt: "How much butter (be) _____ there in the fridge?", answers: ["is"], formula: "How much + N không đếm được + is there?", explanation: "'butter' không đếm được nên chia 'is'." },
        { id: "g7u5-v2", type: "verb_form", prompt: "How many eggs _____ we (need) _____ for the omelette? (Điền trợ động từ và động từ)", answers: ["do need", "do - need", "do / need"], formula: "How many + N số nhiều + do we need?", explanation: "Câu hỏi Hiện tại đơn với 'we' dùng 'do ... need'." },
        { id: "g7u5-v3", type: "verb_form", prompt: "First, (beat) _____ the eggs together with a pinch of salt.", answers: ["beat"], formula: "Công thức nấu ăn dùng câu mệnh lệnh V-inf", explanation: "Bước làm món ăn dùng động từ nguyên mẫu 'beat'." },
        { id: "g7u5-v4", type: "verb_form", prompt: "My mother usually (cook) _____ beef noodle soup on Sundays.", answers: ["cooks"], formula: "S (số ít) + V-s (usually)", explanation: "Chủ ngữ 'My mother' số ít -> 'cooks'." },
        { id: "g7u5-v5", type: "verb_form", prompt: "There (be) _____ lots of fresh apples in the basket.", answers: ["are"], formula: "There are + lots of + N số nhiều", explanation: "'apples' là số nhiều nên dùng 'are'." },
        { id: "g7u5-w1", type: "word_form", prompt: "The spring rolls my aunt made were really _____. (TASTE)", answers: ["tasty"], formula: "tasty (adj): ngon miệng", explanation: "Tính từ mô tả món ăn ngon là 'tasty'." },
        { id: "g7u5-w2", type: "word_form", prompt: "Banh xeo is a _____ dish of southern Viet Nam. (TRADITION)", answers: ["traditional"], formula: "traditional dish: món ăn truyền thống", explanation: "Trước danh từ 'dish' cần tính từ 'traditional'." },
        { id: "g7u5-w3", type: "word_form", prompt: "I don't like this soup because it is too _____. (SALT)", answers: ["salty"], formula: "too + adj: salty (mặn)", explanation: "Tính từ chỉ vị mặn là 'salty'." },
        { id: "g7u5-w4", type: "word_form", prompt: "Lemonade is a _____ drink on hot summer days. (REFRESH)", answers: ["refreshing"], formula: "refreshing drink: thức uống giải khát, sảng khoái", explanation: "Mô tả đặc tính thức uống dùng tính từ đuôi -ing: 'refreshing'." },
        { id: "g7u5-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'How many flour do we need to bake this cake?'", answers: ["much"], formula: "How much + N không đếm được (flour)", explanation: "'flour' (bột mì) không đếm được -> dùng 'How much'." },
        { id: "g7u5-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'We need a lots of tomatoes for the sauce.'", answers: ["lot"], formula: "a lot of = lots of (không viết 'a lots of')", explanation: "Đã có 'a' thì dùng 'lot': 'a lot of'." },
        { id: "g7u5-r1", type: "rewrite", prompt: "Đặt câu hỏi cho từ trong ngoặc: 'She drinks [two glasses of] orange juice every day.'", prefix: "How much ", answers: ["orange juice does she drink every day?", "orange juice does she drink every day"], formula: "How much + N không đếm được + does + S + V?", explanation: "Hỏi lượng nước cam: 'How much orange juice does she drink every day?'." },
        { id: "g7u5-r2", type: "rewrite", prompt: "Đặt câu hỏi cho từ trong ngoặc: 'There are [six] bananas on the table.'", prefix: "How many ", answers: ["bananas are there on the table?", "bananas are there on the table"], formula: "How many + N số nhiều + are there?", explanation: "Hỏi số lượng quả chuối: 'How many bananas are there on the table?'." },
        { id: "g7u5-r3", type: "rewrite", prompt: "Viết lại câu dùng 'lots of': 'There is a lot of sugar in this bottle.'", prefix: "There is ", answers: ["lots of sugar in this bottle"], formula: "a lot of = lots of", explanation: "Thay 'a lot of' bằng 'lots of'." },
        { id: "g7u5-r4", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'What is the price of a bowl of pho?'", prefix: "How much ", answers: ["is a bowl of pho?", "is a bowl of pho", "does a bowl of pho cost?", "does a bowl of pho cost"], formula: "What is the price of X? = How much is X?", explanation: "Hỏi giá dùng 'How much is a bowl of pho?'." }
      ]
    },
    "g7-u6": {
      unitId: "g7-u6",
      title: "Unit 6: A Visit to a School",
      subtitle: "Giới từ chỉ thời gian & nơi chốn (at, in, on)",
      items: [
        { id: "g7u6-v1", type: "verb_form", prompt: "Students have to (pass) _____ an entrance exam to study at that school.", answers: ["pass"], formula: "have to + V-inf", explanation: "Sau 'have to' dùng nguyên mẫu 'pass'." },
        { id: "g7u6-v2", type: "verb_form", prompt: "Our class (visit) _____ the Temple of Literature last Tuesday.", answers: ["visited"], formula: "last Tuesday -> Quá khứ đơn (visited)", explanation: "Có 'last Tuesday' nên chia Quá khứ đơn 'visited'." },
        { id: "g7u6-v3", type: "verb_form", prompt: "The new school year always (begin) _____ on September 5th.", answers: ["begins"], formula: "Hiện tại đơn với chủ ngữ số ít -> begins", explanation: "Sự việc lặp lại hằng năm với chủ ngữ số ít -> 'begins'." },
        { id: "g7u6-v4", type: "verb_form", prompt: "We are looking forward to (meet) _____ the exchange students.", answers: ["meeting"], formula: "look forward to + V-ing", explanation: "Sau 'look forward to' luôn dùng V-ing: 'meeting'." },
        { id: "g7u6-v5", type: "verb_form", prompt: "They enjoy (do) _____ science experiments in the laboratory.", answers: ["doing"], formula: "enjoy + V-ing", explanation: "Sau 'enjoy' dùng 'doing'." },
        { id: "g7u6-w1", type: "word_form", prompt: "The school is famous for its _____ students and teachers. (TALENT)", answers: ["talented"], formula: "talented (adj): tài năng", explanation: "Trước danh từ 'students' cần tính từ 'talented'." },
        { id: "g7u6-w2", type: "word_form", prompt: "There are many modern _____ such as a gym and a computer room. (FACILITY)", answers: ["facilities"], formula: "many + N số nhiều: facilities (cơ sở vật chất)", explanation: "Số nhiều của 'facility' đổi y thành ies: 'facilities'." },
        { id: "g7u6-w3", type: "word_form", prompt: "Students must prepare carefully for the _____ exam. (ENTER)", answers: ["entrance"], formula: "entrance exam: kỳ thi đầu vào", explanation: "Cụm từ cố định 'entrance exam'." },
        { id: "g7u6-w4", type: "word_form", prompt: "We took many photos of the _____ school gate. (HISTORY)", answers: ["historic", "historical"], formula: "historic (adj): mang giá trị lịch sử", explanation: "Trước danh từ 'school gate' dùng tính từ 'historic'." },
        { id: "g7u6-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'The school festival starts in 8:00 a.m. tomorrow.'", answers: ["at"], formula: "at + giờ cụ thể (at 8:00 a.m.)", explanation: "Trước giờ cụ thể dùng giới từ 'at'." },
        { id: "g7u6-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'We have outdoor activities in Friday afternoons.'", answers: ["on"], formula: "on + thứ / buổi của thứ (on Friday afternoons)", explanation: "Trước thứ trong tuần dùng giới từ 'on'." },
        { id: "g7u6-r1", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'The computer room is on the third floor.'", prefix: "There is ", answers: ["a computer room on the third floor", "a computer room on the 3rd floor"], formula: "There is + a/an + N + vị trí", explanation: "Đổi sang cấu trúc 'There is a computer room on the third floor'." },
        { id: "g7u6-r2", type: "rewrite", prompt: "Viết lại câu dùng 'famous for': 'Many people know Quoc Hoc - Hue because of its red buildings.'", prefix: "Quoc Hoc - Hue is ", answers: ["famous for its red buildings"], formula: "be famous for + N", explanation: "Chuyển sang cấu trúc 'be famous for its red buildings'." },
        { id: "g7u6-r3", type: "rewrite", prompt: "Viết lại câu dùng 'in': 'The school was established in the year 1896.'", prefix: "The school was founded ", answers: ["in 1896", "in the year 1896"], formula: "in + năm", explanation: "Rút gọn gọn gàng thành 'in 1896'." },
        { id: "g7u6-r4", type: "rewrite", prompt: "Viết lại câu dùng 'look forward to': 'I am excited to visit your school next week.'", prefix: "I look forward ", answers: ["to visiting your school next week"], formula: "look forward to + V-ing", explanation: "Đổi 'to visit' thành 'to visiting'." }
      ]
    },
    "g7-u7": {
      unitId: "g7-u7",
      title: "Unit 7: Traffic",
      subtitle: "It chỉ khoảng cách & Should / Shouldn't",
      items: [
        { id: "g7u7-v1", type: "verb_form", prompt: "It (be) _____ about two kilometres from my house to the bus stop.", answers: ["is"], formula: "It is + khoảng cách + from A to B", explanation: "Chủ ngữ giả 'It' chỉ khoảng cách luôn đi với 'is'." },
        { id: "g7u7-v2", type: "verb_form", prompt: "You should (look) _____ right and left before crossing the road.", answers: ["look"], formula: "should + V-inf", explanation: "Sau 'should' dùng nguyên mẫu 'look'." },
        { id: "g7u7-v3", type: "verb_form", prompt: "Pedestrians must (walk) _____ on the pavement.", answers: ["walk"], formula: "must + V-inf", explanation: "Sau 'must' dùng nguyên mẫu 'walk'." },
        { id: "g7u7-v4", type: "verb_form", prompt: "It takes me fifteen minutes (cycle) _____ to school.", answers: ["to cycle"], formula: "It takes + O + thời gian + to V", explanation: "Cấu trúc 'It takes someone time to do something' -> 'to cycle'." },
        { id: "g7u7-v5", type: "verb_form", prompt: "Drivers shouldn't (drive) _____ too fast near schools.", answers: ["drive"], formula: "shouldn't + V-inf", explanation: "Sau 'shouldn't' dùng nguyên mẫu 'drive'." },
        { id: "g7u7-w1", type: "word_form", prompt: "Road _____ is taught to all students in our school. (SAFE)", answers: ["safety"], formula: "road safety: an toàn giao thông đường bộ", explanation: "Cụm danh từ cố định 'road safety'." },
        { id: "g7u7-w2", type: "word_form", prompt: "Riding a bike without a helmet is very _____. (DANGER)", answers: ["dangerous"], formula: "be + dangerous (adj): nguy hiểm", explanation: "Sau 'very' cần tính từ 'dangerous'." },
        { id: "g7u7-w3", type: "word_form", prompt: "A _____ should always ride in the cycle lane. (CYCLE)", answers: ["cyclist"], formula: "cyclist (n): người đi xe đạp", explanation: "Danh từ chỉ người đi xe đạp là 'cyclist'." },
        { id: "g7u7-w4", type: "word_form", prompt: "Please drive _____ when the road is wet. (CARE)", answers: ["carefully"], formula: "V + adv: carefully (một cách cẩn thận)", explanation: "Bổ nghĩa cho động từ 'drive' cần trạng từ 'carefully'." },
        { id: "g7u7-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'How long is it from your house to the nearest market?'", answers: ["far"], formula: "How far is it from A to B? (hỏi khoảng cách)", explanation: "Hỏi khoảng cách dùng 'How far', không dùng 'How long'." },
        { id: "g7u7-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'You shouldn't to cross the street when the light is red.' (Viết động từ đúng sau shouldn't)", answers: ["cross"], formula: "shouldn't + V-inf (không có 'to')", explanation: "Sau 'shouldn't' không dùng 'to', chỉ dùng 'cross'." },
        { id: "g7u7-r1", type: "rewrite", prompt: "Viết lại câu dùng 'It is': 'The distance from my home to my school is 3 km.'", prefix: "It is ", answers: ["3 km from my home to my school", "about 3 km from my home to my school", "three kilometres from my home to my school", "three kilometers from my home to my school", "3 kilometres from my home to my school", "3 kilometers from my home to my school", "about three kilometres from my home to my school", "about three kilometers from my home to my school"], formula: "It is + khoảng cách + from A to B", explanation: "Chuyển sang chủ ngữ giả 'It is 3 km from my home to my school'." },
        { id: "g7u7-r2", type: "rewrite", prompt: "Viết lại câu dùng 'should': 'It is a good idea to wear a seatbelt in a car.'", prefix: "You ", answers: ["should wear a seatbelt in a car"], formula: "It is a good idea to V = You should V", explanation: "Khuyên nên thắt dây an toàn: 'You should wear a seatbelt in a car'." },
        { id: "g7u7-r3", type: "rewrite", prompt: "Viết lại câu dùng 'shouldn't': 'Don't ride your bike side by side on the road.'", prefix: "You ", answers: ["shouldn't ride your bike side by side on the road", "should not ride your bike side by side on the road"], formula: "Don't V = You shouldn't V", explanation: "Chuyển sang lời khuyên phủ định 'You shouldn't...'." },
        { id: "g7u7-r4", type: "rewrite", prompt: "Đặt câu hỏi khoảng cách: 'It is about 5 kilometres from here to the station.'", prefix: "How far ", answers: ["is it from here to the station?", "is it from here to the station"], formula: "How far is it from A to B?", explanation: "Câu hỏi khoảng cách chuẩn: 'How far is it from here to the station?'." }
      ]
    },
    "g7-u8": {
      unitId: "g7-u8",
      title: "Unit 8: Films",
      subtitle: "Liên từ tương phản: Although / Though & However",
      items: [
        { id: "g7u8-v1", type: "verb_form", prompt: "Although the ticket (be) _____ expensive, we still went to the premiere.", answers: ["was"], formula: "Vế sau 'went' (quá khứ) -> vế trước chia quá khứ 'was'", explanation: "Chủ ngữ 'the ticket' số ít ở quá khứ -> 'was'." },
        { id: "g7u8-v2", type: "verb_form", prompt: "The documentary (win) _____ two international awards last year.", answers: ["won"], formula: "last year -> Quá khứ đơn (win -> won)", explanation: "Quá khứ đơn của 'win' là 'won'." },
        { id: "g7u8-v3", type: "verb_form", prompt: "How about (watch) _____ a comedy tonight?", answers: ["watching"], formula: "How about + V-ing?", explanation: "Sau 'How about' dùng V-ing: 'watching'." },
        { id: "g7u8-v4", type: "verb_form", prompt: "She was very surprised (see) _____ her favourite actor at the cinema.", answers: ["to see"], formula: "be surprised + to V", explanation: "Cấu trúc 'be surprised to V' -> 'to see'." },
        { id: "g7u8-v5", type: "verb_form", prompt: "They (not / enjoy) _____ the horror film because it was too scary.", answers: ["did not enjoy", "didn't enjoy"], formula: "Vế sau 'was' -> phủ định Quá khứ đơn: didn't enjoy", explanation: "Quá khứ đơn phủ định: 'didn't enjoy'." },
        { id: "g7u8-w1", type: "word_form", prompt: "We were _____ by the sad ending of the movie. (MOVE)", answers: ["moved"], formula: "be + moved (adj -ed): cảm thấy xúc động", explanation: "Chỉ cảm xúc của người ('We') dùng đuôi -ed: 'moved'." },
        { id: "g7u8-w2", type: "word_form", prompt: "That sci-fi film has _____ special effects. (AMAZE)", answers: ["amazing"], formula: "adj -ing mô tả sự vật: amazing special effects", explanation: "Mô tả hiệu ứng kỹ xảo tuyệt vời dùng 'amazing'." },
        { id: "g7u8-w3", type: "word_form", prompt: "The plot was so _____ that I fell asleep halfway through. (BORE)", answers: ["boring"], formula: "adj -ing mô tả cốt truyện: boring", explanation: "Mô tả tính chất nhàm chán của cốt truyện dùng 'boring'." },
        { id: "g7u8-w4", type: "word_form", prompt: "The film is too _____ for young children to watch. (VIOLENCE)", answers: ["violent"], formula: "too + adj: violent (bạo lực)", explanation: "Sau 'too' cần tính từ 'violent'." },
        { id: "g7u8-e1", type: "error_fix", prompt: "Tìm và viết lại CỤM ĐÚNG cho lỗi sai: 'Although he studied hard, but he didn't pass the test.' (bỏ từ thừa 'but' và viết lại 2 từ đầu vế sau)", answers: ["he didn't", "he did not"], formula: "KHÔNG dùng 'Although' và 'but' trong cùng 1 câu", explanation: "Đã có 'Although' ở đầu câu thì không dùng 'but' ở vế sau." },
        { id: "g7u8-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'The film was very frightened; I couldn't sleep.'", answers: ["frightening"], formula: "Mô tả bộ phim gây sợ hãi dùng adj -ing: frightening", explanation: "Bộ phim gây sợ hãi phải dùng 'frightening', không dùng 'frightened'." },
        { id: "g7u8-r1", type: "rewrite", prompt: "Nối 2 câu dùng 'Although': 'The acting was great. The story was a bit confusing.'", prefix: "Although ", answers: ["the acting was great, the story was a bit confusing"], formula: "Although + mệnh đề 1, mệnh đề 2", explanation: "Đặt 'Although' trước mệnh đề 1 và ngăn cách bằng dấu phẩy." },
        { id: "g7u8-r2", type: "rewrite", prompt: "Viết lại câu dùng 'However': 'Although the film was long, we enjoyed every minute.'", prefix: "The film was long. ", answers: ["However, we enjoyed every minute"], formula: "Mệnh đề 1. However, mệnh đề 2", explanation: "Đặt 'However,' ở đầu câu thứ hai." },
        { id: "g7u8-r3", type: "rewrite", prompt: "Viết lại câu dùng 'Though': 'The cinema was crowded, but we found good seats.'", prefix: "Though ", answers: ["the cinema was crowded, we found good seats"], formula: "Though + S + V, S + V (bỏ 'but')", explanation: "Thay 'but' bằng 'Though' ở đầu câu." },
        { id: "g7u8-r4", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'I found the comedy very amusing.'", prefix: "The comedy ", answers: ["was very amusing", "amused me very much"], formula: "find X + adj = X was + adj", explanation: "Đưa 'The comedy' làm chủ ngữ: 'The comedy was very amusing'." }
      ]
    },
    "g7-u9": {
      unitId: "g7-u9",
      title: "Unit 9: Festivals Around the World",
      subtitle: "Câu hỏi Yes/No (Do/Does/Did/Is/Are/Can)",
      items: [
        { id: "g7u9-v1", type: "verb_form", prompt: "_____ people in Spain (celebrate) _____ La Tomatina in August? (Điền trợ động từ và động từ)", answers: ["do celebrate", "do - celebrate", "do / celebrate"], formula: "Do + S (số nhiều) + V-inf?", explanation: "'people' là số nhiều, sự việc thường niên -> 'Do ... celebrate'." },
        { id: "g7u9-v2", type: "verb_form", prompt: "_____ you (go) _____ to the Tulip Festival last spring? (Điền trợ động từ và động từ)", answers: ["did go", "did - go", "did / go"], formula: "Did + S + V-inf? (last spring)", explanation: "Câu hỏi Yes/No ở quá khứ đơn dùng 'Did ... go'." },
        { id: "g7u9-v3", type: "verb_form", prompt: "The Rio Carnival always (attract) _____ millions of tourists.", answers: ["attracts"], formula: "S (số ít) + V-s", explanation: "'The Rio Carnival' là số ít -> 'attracts'." },
        { id: "g7u9-v4", type: "verb_form", prompt: "Children love (carry) _____ star lanterns during the Mid-Autumn Festival.", answers: ["carrying", "to carry"], formula: "love + V-ing / to V", explanation: "Sau 'love' dùng 'carrying' hoặc 'to carry'." },
        { id: "g7u9-v5", type: "verb_form", prompt: "Is she (wear) _____ a colourful costume for the parade now?", answers: ["wearing"], formula: "Is + S + V-ing ... now?", explanation: "Câu hỏi Hiện tại tiếp diễn: 'Is she wearing...'." },
        { id: "g7u9-w1", type: "word_form", prompt: "The dancers wore _____ costumes in the street parade. (COLOUR)", answers: ["colourful", "colorful"], formula: "colourful (adj): đầy màu sắc", explanation: "Trước danh từ 'costumes' cần tính từ 'colourful'." },
        { id: "g7u9-w2", type: "word_form", prompt: "Thanksgiving is an important _____ in the United States. (CELEBRATE)", answers: ["celebration"], formula: "an + adj + N: celebration (lễ kỷ niệm)", explanation: "Sau tính từ 'important' cần danh từ 'celebration'." },
        { id: "g7u9-w3", type: "word_form", prompt: "The firework display on New Year's Eve was truly _____. (WONDER)", answers: ["wonderful"], formula: "be + wonderful (adj): tuyệt vời", explanation: "Tính từ mô tả màn pháo hoa tuyệt đẹp là 'wonderful'." },
        { id: "g7u9-w4", type: "word_form", prompt: "People exchange gifts and good wishes during _____ holidays. (FESTIVAL)", answers: ["festive"], formula: "festive (adj): thuộc về lễ hội", explanation: "Tính từ của 'festival' là 'festive'." },
        { id: "g7u9-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Do your family eat turkey on Thanksgiving?'", answers: ["Does"], formula: "Does + S (số ít 'your family') + V-inf?", explanation: "'your family' được xem là 1 đơn vị số ít -> dùng 'Does'." },
        { id: "g7u9-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Are you join the folk dance tonight?'", answers: ["Will", "Do", "Can"], formula: "Trợ động từ trước V-inf 'join' dùng Will / Can / Do (không dùng Are)", explanation: "Trước động từ nguyên mẫu 'join' không dùng 'Are' mà dùng 'Will' / 'Can' / 'Do'." },
        { id: "g7u9-r1", type: "rewrite", prompt: "Chuyển sang câu hỏi Yes/No: 'They carved pumpkins for Halloween last night.'", prefix: "Did ", answers: ["they carve pumpkins for Halloween last night?", "they carve pumpkins for Halloween last night"], formula: "Did + S + V-inf?", explanation: "Đưa 'carved' về nguyên mẫu 'carve': 'Did they carve pumpkins for Halloween last night?'." },
        { id: "g7u9-r2", type: "rewrite", prompt: "Chuyển sang câu hỏi Yes/No: 'The festival takes place in Da Lat every two years.'", prefix: "Does ", answers: ["the festival take place in Da Lat every two years?", "the festival take place in Da Lat every two years", "the festival take place in Da Lat every 2 years?", "the festival take place in Da Lat every 2 years"], formula: "Does + S + V-inf?", explanation: "Đưa 'takes' về nguyên mẫu 'take'." },
        { id: "g7u9-r3", type: "rewrite", prompt: "Chuyển sang câu hỏi Yes/No: 'Tourists can watch lion dances in the town square.'", prefix: "Can ", answers: ["tourists watch lion dances in the town square?", "tourists watch lion dances in the town square"], formula: "Can + S + V-inf?", explanation: "Đảo động từ khuyết thiếu 'Can' lên đầu câu." },
        { id: "g7u9-r4", type: "rewrite", prompt: "Chuyển sang câu hỏi Yes/No: 'The mooncakes are very delicious.'", prefix: "Are ", answers: ["the mooncakes very delicious?", "the mooncakes very delicious"], formula: "Are + S + adj?", explanation: "Đảo động từ to be 'Are' lên đầu câu." }
      ]
    },
    "g7-u10": {
      unitId: "g7-u10",
      title: "Unit 10: Energy Sources",
      subtitle: "Thì Hiện tại tiếp diễn (Xu hướng đang diễn ra)",
      items: [
        { id: "g7u10-v1", type: "verb_form", prompt: "Right now, workers (install) _____ solar panels on our school roof.", answers: ["are installing"], formula: "Right now -> Hiện tại tiếp diễn (are + V-ing)", explanation: "Có 'Right now' và chủ ngữ số nhiều 'workers' -> 'are installing'." },
        { id: "g7u10-v2", type: "verb_form", prompt: "Nowadays, more and more families (use) _____ energy-saving light bulbs.", answers: ["are using"], formula: "Nowadays / xu hướng đang diễn ra -> are + V-ing", explanation: "Xu hướng hiện nay dùng Hiện tại tiếp diễn: 'are using'." },
        { id: "g7u10-v3", type: "verb_form", prompt: "Look! The giant wind turbines (spin) _____ quickly in the sea breeze.", answers: ["are spinning"], formula: "spin -> gấp đôi n -> are spinning", explanation: "'spin' 1 âm tiết kết thúc phụ âm-nguyên âm-phụ âm -> 'are spinning'." },
        { id: "g7u10-v4", type: "verb_form", prompt: "We (not / waste) _____ electricity this month; we turn off all devices.", answers: ["are not wasting", "aren't wasting"], formula: "this month -> Hiện tại tiếp diễn phủ định", explanation: "Chủ ngữ 'We' -> 'aren't wasting'." },
        { id: "g7u10-v5", type: "verb_form", prompt: "Scientists (develop) _____ cleaner batteries at the moment.", answers: ["are developing"], formula: "at the moment -> are + V-ing", explanation: "Có 'at the moment' -> 'are developing'." },
        { id: "g7u10-w1", type: "word_form", prompt: "Solar power and wind power are _____ energy sources. (RENEW)", answers: ["renewable"], formula: "renewable energy: năng lượng tái tạo", explanation: "Cụm từ chuyên ngành 'renewable energy'." },
        { id: "g7u10-w2", type: "word_form", prompt: "Coal and oil are _____ resources that will run out one day. (LIMIT)", answers: ["limited"], formula: "limited resources: nguồn tài nguyên có hạn", explanation: "Tính từ mang nghĩa 'có hạn' là 'limited'." },
        { id: "g7u10-w3", type: "word_form", prompt: "We should reduce our monthly _____ consumption. (ELECTRIC)", answers: ["electricity"], formula: "electricity consumption: mức tiêu thụ điện", explanation: "Cần danh từ 'electricity'." },
        { id: "g7u10-w4", type: "word_form", prompt: "Hydro power is clean, cheap, and _____ to the environment. (FRIEND)", answers: ["friendly"], formula: "friendly to the environment", explanation: "Tính từ 'friendly'." },
        { id: "g7u10-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'The sun is shine brightly today, so our solar panels work well.'", answers: ["shining"], formula: "is + V-ing (shine -> shining)", explanation: "Sau 'is' dùng V-ing: 'shine' bỏ e thêm ing -> 'shining'." },
        { id: "g7u10-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Fossil fuels is running out very quickly.'", answers: ["are"], formula: "Fossil fuels (số nhiều) + are", explanation: "Chủ ngữ số nhiều 'Fossil fuels' đi với 'are'." },
        { id: "g7u10-r1", type: "rewrite", prompt: "Viết lại câu dùng Hiện tại tiếp diễn (thêm 'now'): 'They build a new wind farm in Ninh Thuan.'", prefix: "They ", answers: ["are building a new wind farm in Ninh Thuan now"], formula: "S + are + V-ing + now", explanation: "Chuyển sang Hiện tại tiếp diễn: 'are building ... now'." },
        { id: "g7u10-r2", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'Remember to switch off the fan when you leave.'", prefix: "Don't forget ", answers: ["to switch off the fan when you leave", "to turn off the fan when you leave"], formula: "Remember to V = Don't forget to V", explanation: "Đồng nghĩa với 'Remember to V' là 'Don't forget to V'." },
        { id: "g7u10-r3", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'Using solar energy helps protect the environment.'", prefix: "We can protect the environment ", answers: ["by using solar energy"], formula: "by + V-ing (bằng cách làm gì)", explanation: "Dùng cấu trúc 'by using solar energy'." },
        { id: "g7u10-r4", type: "rewrite", prompt: "Chuyển sang câu phủ định: 'He is leaving the lights on all night.'", prefix: "He ", answers: ["isn't leaving the lights on all night", "is not leaving the lights on all night"], formula: "S + isn't + V-ing", explanation: "Phủ định Hiện tại tiếp diễn: 'isn't leaving'." }
      ]
    },
    "g7-u11": {
      unitId: "g7-u11",
      title: "Unit 11: Travelling in the Future",
      subtitle: "Thì Tương lai đơn (Will) & Đại từ sở hữu",
      items: [
        { id: "g7u11-v1", type: "verb_form", prompt: "I think driverless cars (become) _____ popular in the next twenty years.", answers: ["will become"], formula: "I think + S + will + V-inf", explanation: "Dự đoán tương lai với 'I think' -> 'will become'." },
        { id: "g7u11-v2", type: "verb_form", prompt: "Electric buses (not / pollute) _____ the city air in the future.", answers: ["will not pollute", "won't pollute"], formula: "S + won't + V-inf", explanation: "Phủ định Tương lai đơn: 'won't pollute'." },
        { id: "g7u11-v3", type: "verb_form", prompt: "_____ people (travel) _____ by hyperloop in 2040? (Điền trợ động từ và động từ)", answers: ["will travel", "will - travel", "will / travel", "will people travel"], formula: "Will + S + V-inf?", explanation: "Câu hỏi Tương lai đơn: 'Will ... travel'." },
        { id: "g7u11-v4", type: "verb_form", prompt: "A teleporter will help us (disappear) _____ here and appear in another place.", answers: ["disappear", "to disappear"], formula: "help + O + V-inf / to V", explanation: "Sau 'help us' dùng 'disappear' hoặc 'to disappear'." },
        { id: "g7u11-v5", type: "verb_form", prompt: "We hope flying taxis (be) _____ affordable for everyone.", answers: ["will be"], formula: "hope + S + will + V-inf", explanation: "Sau 'hope' dự đoán tương lai dùng 'will be'." },
        { id: "g7u11-w1", type: "word_form", prompt: "A _____ car uses cameras and sensors instead of a human driver. (DRIVE)", answers: ["driverless"], formula: "driverless car: ô tô không người lái", explanation: "Tính từ mang nghĩa 'không người lái' là 'driverless'." },
        { id: "g7u11-w2", type: "word_form", prompt: "Solar-powered ships are very _____ because they save fuel. (ECONOMY)", answers: ["economical"], formula: "economical (adj): tiết kiệm", explanation: "Tính từ mang nghĩa 'tiết kiệm' là 'economical'." },
        { id: "g7u11-w3", type: "word_form", prompt: "Travelling by high-speed train is fast and _____. (CONVENIENCE)", answers: ["convenient"], formula: "be + convenient (adj): thuận tiện", explanation: "Song song với 'fast' cần tính từ 'convenient'." },
        { id: "g7u11-w4", type: "word_form", prompt: "In the future, air _____ will decrease thanks to green vehicles. (POLLUTE)", answers: ["pollution"], formula: "air pollution: ô nhiễm không khí", explanation: "Cần danh từ 'pollution'." },
        { id: "g7u11-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'That green solowheel is her, not mine.'", answers: ["hers"], formula: "Đại từ sở hữu đứng cuối câu: hers (của cô ấy)", explanation: "Không có danh từ phía sau -> dùng đại từ sở hữu 'hers'." },
        { id: "g7u11-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'My electric bike is faster than your.'", answers: ["yours"], formula: "than + đại từ sở hữu (yours = your electric bike)", explanation: "So sánh hai chiếc xe đạp -> dùng 'yours'." },
        { id: "g7u11-r1", type: "rewrite", prompt: "Viết lại câu dùng đại từ sở hữu: 'This is my bamboo-copter.'", prefix: "This bamboo-copter ", answers: ["is mine"], formula: "my + N = mine", explanation: "Đổi 'my bamboo-copter' thành 'mine'." },
        { id: "g7u11-r2", type: "rewrite", prompt: "Viết lại câu dùng đại từ sở hữu: 'Their flying car is newer than our flying car.'", prefix: "Their flying car is newer than ", answers: ["ours"], formula: "our + N = ours", explanation: "Thay 'our flying car' bằng 'ours'." },
        { id: "g7u11-r3", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'It is possible that we will use skyTrains soon.'", prefix: "We ", answers: ["will probably use skyTrains soon", "might use skyTrains soon", "may use skyTrains soon"], formula: "It is possible that = might / will probably", explanation: "Diễn đạt khả năng tương lai với 'might' hoặc 'will probably'." },
        { id: "g7u11-r4", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'A solowheel runs on electricity.'", prefix: "A solowheel is ", answers: ["an electric vehicle", "powered by electricity"], formula: "run on electricity = be powered by electricity", explanation: "Diễn đạt chạy bằng điện: 'is powered by electricity' hoặc 'is an electric vehicle'." }
      ]
    },
    "g7-u12": {
      unitId: "g7-u12",
      title: "Unit 12: English-Speaking Countries",
      subtitle: "Mạo từ (a, an, the) với tên quốc gia & địa danh",
      items: [
        { id: "g7u12-v1", type: "verb_form", prompt: "New Zealand (have) _____ more sheep than people.", answers: ["has"], formula: "Sự thật hiển nhiên -> Hiện tại đơn (has)", explanation: "'New Zealand' là số ít -> 'has'." },
        { id: "g7u12-v2", type: "verb_form", prompt: "Millions of visitors (travel) _____ to London every year.", answers: ["travel"], formula: "S (số nhiều) + V-inf (every year)", explanation: "'Millions of visitors' là số nhiều -> 'travel'." },
        { id: "g7u12-v3", type: "verb_form", prompt: "Last summer, my uncle (fly) _____ to Toronto to visit his friends.", answers: ["flew"], formula: "Last summer -> Quá khứ đơn (fly -> flew)", explanation: "Quá khứ đơn bất quy tắc của 'fly' là 'flew'." },
        { id: "g7u12-v4", type: "verb_form", prompt: "Tourists can (enjoy) _____ a boat ride on the River Thames.", answers: ["enjoy"], formula: "can + V-inf", explanation: "Sau 'can' dùng nguyên mẫu 'enjoy'." },
        { id: "g7u12-v5", type: "verb_form", prompt: "She dreams of (study) _____ at a university in Australia.", answers: ["studying"], formula: "dream of + V-ing", explanation: "Sau giới từ 'of' dùng V-ing: 'studying'." },
        { id: "g7u12-w1", type: "word_form", prompt: "English is the _____ language of Australia and New Zealand. (OFFICE)", answers: ["official"], formula: "official language: ngôn ngữ chính thức", explanation: "Cụm từ cố định 'official language'." },
        { id: "g7u12-w2", type: "word_form", prompt: "The Maori are the _____ people of New Zealand. (NATION / bản địa)", answers: ["native"], formula: "native people: người bản địa", explanation: "Tính từ chỉ người bản địa là 'native'." },
        { id: "g7u12-w3", type: "word_form", prompt: "Canada is famous for its _____ maple forests in autumn. (BEAUTY)", answers: ["beautiful"], formula: "adj + N: beautiful maple forests", explanation: "Trước cụm danh từ cần tính từ 'beautiful'." },
        { id: "g7u12-w4", type: "word_form", prompt: "Scotland has many _____ castles built centuries ago. (HISTORY)", answers: ["historic", "historical"], formula: "historic castles: những lâu đài lịch sử", explanation: "Tính từ chỉ giá trị lịch sử là 'historic'." },
        { id: "g7u12-e1", type: "error_fix", prompt: "Tìm và viết lại CỤM ĐÚNG cho lỗi sai: 'My dream is to visit United States next year.' (Thêm mạo từ còn thiếu vào 'United States')", answers: ["the United States"], formula: "Dùng 'the' trước tên quốc gia có United / Kingdom / Republic", explanation: "Tên quốc gia có từ 'United' phải có mạo từ 'the': 'the United States'." },
        { id: "g7u12-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Australia is a island continent in the Southern Hemisphere.'", answers: ["an"], formula: "an + danh từ bắt đầu bằng nguyên âm (island)", explanation: "'island' bắt đầu bằng nguyên âm /aɪ/ -> dùng 'an'." },
        { id: "g7u12-r1", type: "rewrite", prompt: "Viết lại câu dùng 'capital': 'Ottawa is the main government city of Canada.'", prefix: "Ottawa is ", answers: ["the capital of Canada", "the capital city of Canada"], formula: "the capital (city) of + quốc gia", explanation: "Thủ đô của Canada: 'the capital of Canada'." },
        { id: "g7u12-r2", type: "rewrite", prompt: "Viết lại câu dùng 'famous for': 'People know Australia because of its kangaroos.'", prefix: "Australia is ", answers: ["famous for its kangaroos", "famous for kangaroos"], formula: "be famous for + N", explanation: "Chuyển sang cấu trúc 'be famous for'." },
        { id: "g7u12-r3", type: "rewrite", prompt: "Viết lại câu dùng 'the': 'No coral reef in the world is larger than the Great Barrier Reef.'", prefix: "The Great Barrier Reef is ", answers: ["the largest coral reef in the world"], formula: "So sánh nhất với 'the': the largest", explanation: "Đổi sang so sánh nhất: 'the largest coral reef in the world'." },
        { id: "g7u12-r4", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'Both the UK and Canada use English as an official language.'", prefix: "English is ", answers: ["an official language in both the UK and Canada", "used as an official language in both the UK and Canada"], formula: "be an official language in ...", explanation: "Chuyển 'English' lên làm chủ ngữ." }
      ]
    }
  };

  global.GRAMMAR_PRO_DATA = Object.assign(global.GRAMMAR_PRO_DATA || {}, GRAMMAR_PRO_DATA);
})(typeof window !== "undefined" ? window : globalThis);
