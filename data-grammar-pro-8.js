(function (global) {
  "use strict";

  const GRAMMAR_PRO_DATA = {
    "g8-u1": {
      unitId: "g8-u1",
      title: "Unit 1: Leisure Time",
      subtitle: "Động từ chỉ sự yêu thích (V-ing / to V)",
      items: [
        { id: "g8u1-v1", type: "verb_form", prompt: "Mai adores (make) _____ handmade origami paper cranes.", answers: ["making"], formula: "adore + V-ing (chỉ dùng V-ing)", explanation: "Sau 'adore' chỉ dùng V-ing: 'making'." },
        { id: "g8u1-v2", type: "verb_form", prompt: "Do you fancy (go) _____ to the cinema with us this Saturday?", answers: ["going"], formula: "fancy + V-ing (chỉ dùng V-ing)", explanation: "Sau 'fancy' bắt buộc dùng V-ing: 'going'." },
        { id: "g8u1-v3", type: "verb_form", prompt: "My brother detests (wash) _____ the dishes after dinner.", answers: ["washing"], formula: "detest + V-ing (ghét cay ghét đắng)", explanation: "Sau 'detest' chỉ dùng V-ing: 'washing'." },
        { id: "g8u1-v4", type: "verb_form", prompt: "She doesn't mind (help) _____ her little sister with English.", answers: ["helping"], formula: "don't/doesn't mind + V-ing", explanation: "Sau 'mind' luôn dùng V-ing: 'helping'." },
        { id: "g8u1-v5", type: "verb_form", prompt: "They are crazy about (play) _____ badminton at the park.", answers: ["playing"], formula: "be crazy about + V-ing", explanation: "Sau giới từ 'about' dùng V-ing: 'playing'." },
        { id: "g8u1-w1", type: "word_form", prompt: "Doing puzzles is a very _____ activity after school. (RELAX)", answers: ["relaxing"], formula: "adj -ing mô tả hoạt động: relaxing", explanation: "Mô tả tính chất thư giãn của hoạt động dùng 'relaxing'." },
        { id: "g8u1-w2", type: "word_form", prompt: "Too much screen time can cause _____ problems for teens. (HEALTHY)", answers: ["health"], formula: "health problems: các vấn đề sức khỏe", explanation: "Cụm danh từ cố định 'health problems'." },
        { id: "g8u1-w3", type: "word_form", prompt: "Knitting helps improve both patience and _____. (CREATE)", answers: ["creativity"], formula: "creativity (n): sự sáng tạo", explanation: "Song song với danh từ 'patience' cần danh từ 'creativity'." },
        { id: "g8u1-w4", type: "word_form", prompt: "Minh is very _____ on building wooden models. (KEENNESS)", answers: ["keen"], formula: "be keen on + V-ing: say mê", explanation: "Cấu trúc 'be keen on'." },
        { id: "g8u1-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'I enjoy to hang out with my cousins on Sundays.'", answers: ["hanging"], formula: "enjoy + V-ing (không dùng to V)", explanation: "Sau 'enjoy' phải dùng V-ing: 'hanging'." },
        { id: "g8u1-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'She is fond in listening to acoustic guitar.'", answers: ["of"], formula: "be fond of + V-ing: thích thú", explanation: "Tính từ 'fond' đi với giới từ 'of'." },
        { id: "g8u1-r1", type: "rewrite", prompt: "Viết lại câu dùng 'keen on': 'Nam likes surfing the internet in his leisure time.'", prefix: "Nam is ", answers: ["keen on surfing the internet in his leisure time"], formula: "be keen on + V-ing", explanation: "Thay 'likes' bằng 'is keen on'." },
        { id: "g8u1-r2", type: "rewrite", prompt: "Viết lại câu dùng 'into': 'My sister loves doing DIY projects.'", prefix: "My sister is ", answers: ["into doing DIY projects"], formula: "be into + V-ing = love + V-ing", explanation: "Thay 'loves' bằng 'is into'." },
        { id: "g8u1-r3", type: "rewrite", prompt: "Viết lại câu dùng 'fancy': 'Would you like to go cycling around the lake?'", prefix: "Do you ", answers: ["fancy going cycling around the lake?", "fancy going cycling around the lake"], formula: "Would you like to V? = Do you fancy V-ing?", explanation: "Đổi 'to go' thành 'going' sau 'fancy'." },
        { id: "g8u1-r4", type: "rewrite", prompt: "Viết lại câu dùng 'detests': 'He really hates waking up late for school.'", prefix: "He ", answers: ["detests waking up late for school"], formula: "really hate + V-ing = detest + V-ing", explanation: "Chia ngôi 3 số ít: 'detests waking up late for school'." }
      ]
    },
    "g8-u2": {
      unitId: "g8-u2",
      title: "Unit 2: Life in the Countryside",
      subtitle: "So sánh hơn của Trạng từ (Comparative Adverbs)",
      items: [
        { id: "g8u2-v1", type: "verb_form", prompt: "Farmers usually (harvest) _____ rice twice a year in the Mekong Delta.", answers: ["harvest"], formula: "S (số nhiều) + V-inf (usually)", explanation: "'Farmers' số nhiều -> 'harvest'." },
        { id: "g8u2-v2", type: "verb_form", prompt: "Look! The boys (herd) _____ the buffaloes along the green dyke.", answers: ["are herding"], formula: "Look! + are + V-ing", explanation: "Hành động đang diễn ra -> 'are herding'." },
        { id: "g8u2-v3", type: "verb_form", prompt: "Villagers helped us (load) _____ the ripe fruit onto the truck.", answers: ["load", "to load"], formula: "help + O + V-inf / to V", explanation: "Sau 'helped us' dùng 'load' hoặc 'to load'." },
        { id: "g8u2-v4", type: "verb_form", prompt: "Last summer, I (spend) _____ two peaceful weeks at my uncle's farm.", answers: ["spent"], formula: "Last summer -> Quá khứ đơn (spend -> spent)", explanation: "Quá khứ đơn của 'spend' là 'spent'." },
        { id: "g8u2-v5", type: "verb_form", prompt: "Children in the countryside enjoy (fly) _____ kites in open fields.", answers: ["flying"], formula: "enjoy + V-ing", explanation: "Sau 'enjoy' dùng 'flying'." },
        { id: "g8u2-w1", type: "word_form", prompt: "People in rural areas often live more _____ than city dwellers. (PEACE)", answers: ["peacefully"], formula: "live + more + adv dài: more peacefully", explanation: "Bổ nghĩa cho động từ 'live' cần trạng từ 'peacefully'." },
        { id: "g8u2-w2", type: "word_form", prompt: "With modern machines, farmers can work much _____. (FAST)", answers: ["faster"], formula: "Trạng từ ngắn 'fast' -> so sánh hơn 'faster'", explanation: "So sánh hơn của trạng từ 'fast' là 'faster'." },
        { id: "g8u2-w3", type: "word_form", prompt: "The local people welcomed us with great _____. (HOSPITABLE)", answers: ["hospitality"], formula: "great + N: hospitality (lòng hiếu khách)", explanation: "Sau tính từ 'great' cần danh từ 'hospitality'." },
        { id: "g8u2-w4", type: "word_form", prompt: "My aunt drives more _____ on narrow village roads. (CARE)", answers: ["carefully"], formula: "drive + more + adv: carefully", explanation: "Bổ nghĩa cho động từ 'drives' cần trạng từ 'carefully'." },
        { id: "g8u2-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'He works more hard than anyone else in the village.' (Sửa cụm 'more hard')", answers: ["harder"], formula: "'hard' là trạng từ ngắn -> so sánh hơn là 'harder'", explanation: "Không dùng 'more hard', phải dùng 'harder'." },
        { id: "g8u2-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Nam speaks English more well than he did last year.' (Sửa cụm 'more well')", answers: ["better"], formula: "Trạng từ bất quy tắc: well -> better", explanation: "So sánh hơn của 'well' là 'better'." },
        { id: "g8u2-r1", type: "rewrite", prompt: "Viết lại câu dùng so sánh hơn của trạng từ: 'A combine harvester works faster than manual tools.' (Đổi chủ ngữ)", prefix: "Manual tools work ", answers: ["more slowly than a combine harvester", "slower than a combine harvester"], formula: "faster <-> more slowly", explanation: "Công cụ thủ công làm việc chậm hơn: 'more slowly than a combine harvester'." },
        { id: "g8u2-r2", type: "rewrite", prompt: "Viết lại câu dùng 'earlier': 'City people get up later than farmers.'", prefix: "Farmers get up ", answers: ["earlier than city people"], formula: "later <-> earlier", explanation: "Nông dân dậy sớm hơn người thành phố: 'earlier than city people'." },
        { id: "g8u2-r3", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'Mai dances more gracefully than Lan.'", prefix: "Lan doesn't dance ", answers: ["as gracefully as Mai", "so gracefully as Mai"], formula: "A + V + more adv than B = B + doesn't V + as adv as A", explanation: "Chuyển sang so sánh không bằng: 'as gracefully as Mai'." },
        { id: "g8u2-r4", type: "rewrite", prompt: "Viết lại câu dùng 'better': 'Phong is a better kite flyer than Minh.'", prefix: "Phong flies kites ", answers: ["better than Minh", "better than Minh does"], formula: "be a better X than = V + better than", explanation: "Đổi sang trạng từ 'better': 'Phong flies kites better than Minh'." }
      ]
    },
    "g8-u3": {
      unitId: "g8-u3",
      title: "Unit 3: Teenagers",
      subtitle: "Câu đơn & Câu ghép (however, therefore, otherwise)",
      items: [
        { id: "g8u3-v1", type: "verb_form", prompt: "Joining a school club helps teens (reduce) _____ exam stress.", answers: ["reduce", "to reduce"], formula: "help + O + V-inf / to V", explanation: "Sau 'helps teens' dùng 'reduce' hoặc 'to reduce'." },
        { id: "g8u3-v2", type: "verb_form", prompt: "She (upload) _____ her group presentation to the class forum yesterday.", answers: ["uploaded"], formula: "yesterday -> Quá khứ đơn (uploaded)", explanation: "Có 'yesterday' -> chia 'uploaded'." },
        { id: "g8u3-v3", type: "verb_form", prompt: "You should (turn) _____ off notifications while studying.", answers: ["turn"], formula: "should + V-inf", explanation: "Sau 'should' dùng nguyên mẫu 'turn'." },
        { id: "g8u3-v4", type: "verb_form", prompt: "My classmates (prepare) _____ for the debate contest at the moment.", answers: ["are preparing"], formula: "at the moment -> are + V-ing", explanation: "Chủ ngữ số nhiều + 'at the moment' -> 'are preparing'." },
        { id: "g8u3-v5", type: "verb_form", prompt: "They decided (create) _____ a study group for English.", answers: ["to create"], formula: "decide + to V", explanation: "Sau 'decide' luôn dùng 'to V': 'to create'." },
        { id: "g8u3-w1", type: "word_form", prompt: "Many teenagers feel _____ before important final exams. (STRESS)", answers: ["stressed"], formula: "feel + stressed (adj -ed): cảm thấy căng thẳng", explanation: "Chỉ cảm xúc của người dùng 'stressed'." },
        { id: "g8u3-w2", type: "word_form", prompt: "Parental _____ can sometimes put heavy pressure on students. (EXPECT)", answers: ["expectations", "expectation"], formula: "Parental expectations: kỳ vọng của cha mẹ", explanation: "Cần danh từ 'expectations' (hoặc 'expectation')." },
        { id: "g8u3-w3", type: "word_form", prompt: "Playing team sports makes teenagers more _____. (CONFIDENCE)", answers: ["confident"], formula: "make + O + adj: confident (tự tin)", explanation: "Sau 'more' cần tính từ 'confident'." },
        { id: "g8u3-w4", type: "word_form", prompt: "Always check your privacy settings to stay safe from _____. (BULLY)", answers: ["bullying", "cyberbullying"], formula: "from + N/V-ing: bullying (bắt nạt)", explanation: "Danh từ chỉ nạn bắt nạt là 'bullying' (hoặc 'cyberbullying')." },
        { id: "g8u3-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Nam studied very hard; however, he got top marks in Maths.'", answers: ["therefore"], formula: "Nguyên nhân; therefore, Kết quả (không dùng however)", explanation: "Học chăm -> đạt điểm cao là quan hệ nguyên nhân-kết quả, phải dùng 'therefore'." },
        { id: "g8u3-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Hurry up, and you will miss the school bus.'", answers: ["or", "otherwise"], formula: "Mệnh lệnh, or/otherwise + hậu quả xấu", explanation: "Nhanh lên kẻo lỡ xe buýt -> dùng 'or' (hoặc 'otherwise')." },
        { id: "g8u3-r1", type: "rewrite", prompt: "Nối 2 câu dùng 'therefore': 'Lan managed her time well. She finished all her homework early.'", prefix: "Lan managed her time well; ", answers: ["therefore, she finished all her homework early"], formula: "Mệnh đề 1; therefore, mệnh đề 2", explanation: "Dùng '; therefore,' để nối nguyên nhân với kết quả." },
        { id: "g8u3-r2", type: "rewrite", prompt: "Nối 2 câu dùng 'however': 'He loves chess. He has no time to join the club.'", prefix: "He loves chess; ", answers: ["however, he has no time to join the club"], formula: "Mệnh đề 1; however, mệnh đề 2", explanation: "Dùng '; however,' nối 2 ý tương phản." },
        { id: "g8u3-r3", type: "rewrite", prompt: "Nối 2 câu dùng 'otherwise': 'Go to bed early. You will feel sleepy in class.'", prefix: "Go to bed early; ", answers: ["otherwise, you will feel sleepy in class"], formula: "Mệnh lệnh; otherwise, hậu quả", explanation: "Dùng '; otherwise,' mang nghĩa 'nếu không thì'." },
        { id: "g8u3-r4", type: "rewrite", prompt: "Viết lại câu dùng 'so': 'The exam was difficult; therefore, we revised carefully.'", prefix: "The exam was difficult, ", answers: ["so we revised carefully"], formula: "; therefore, = , so", explanation: "Thay '; therefore,' bằng ', so'." }
      ]
    },
    "g8-u4": {
      unitId: "g8-u4",
      title: "Unit 4: Ethnic Groups of Viet Nam",
      subtitle: "Câu hỏi Yes/No, Wh-questions & Danh từ đếm được/không đếm được",
      items: [
        { id: "g8u4-v1", type: "verb_form", prompt: "Where _____ the Tay people mainly (live) _____? (Điền trợ động từ và động từ)", answers: ["do live", "do - live", "do / live"], formula: "Where + do + S (số nhiều) + V-inf?", explanation: "'the Tay people' là số nhiều -> 'do ... live'." },
        { id: "g8u4-v2", type: "verb_form", prompt: "The communal house (be) _____ the largest building in a Bana village.", answers: ["is"], formula: "Sự thật hiển nhiên -> is", explanation: "'The communal house' là số ít -> 'is'." },
        { id: "g8u4-v3", type: "verb_form", prompt: "Ethnic women often (weave) _____ colourful clothes by hand.", answers: ["weave"], formula: "S (số nhiều) + V-inf (often)", explanation: "'Ethnic women' là số nhiều -> 'weave'." },
        { id: "g8u4-v4", type: "verb_form", prompt: "Last October, we (attend) _____ a gong festival in the Central Highlands.", answers: ["attended"], formula: "Last October -> Quá khứ đơn (attended)", explanation: "Có 'Last October' -> chia 'attended'." },
        { id: "g8u4-v5", type: "verb_form", prompt: "There (not / be) _____ much flat land in the northern mountains.", answers: ["is not", "isn't"], formula: "There isn't + much + N không đếm được (land)", explanation: "'flat land' không đếm được -> 'isn't'." },
        { id: "g8u4-w1", type: "word_form", prompt: "Viet Nam is famous for its rich cultural _____. (DIVERSE)", answers: ["diversity"], formula: "cultural diversity: sự đa dạng văn hóa", explanation: "Sau tính từ 'cultural' cần danh từ 'diversity'." },
        { id: "g8u4-w2", type: "word_form", prompt: "The Rong house is a _____ house of the Bana and Gia Rai peoples. (COMMUNE)", answers: ["communal"], formula: "communal house: nhà rông / nhà cộng đồng", explanation: "Cụm từ cố định 'communal house'." },
        { id: "g8u4-w3", type: "word_form", prompt: "Five-colour sticky rice is a _____ dish of the Tay people. (TRADITION)", answers: ["traditional"], formula: "traditional dish: món ăn truyền thống", explanation: "Trước danh từ 'dish' cần tính từ 'traditional'." },
        { id: "g8u4-w4", type: "word_form", prompt: "Highland markets are always lively and _____. (COLOUR)", answers: ["colourful", "colorful"], formula: "adj and adj: colourful (đầy màu sắc)", explanation: "Song song với 'lively' cần tính từ 'colourful'." },
        { id: "g8u4-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'How many ethnic group are there in Viet Nam?'", answers: ["groups"], formula: "How many + N đếm được số nhiều", explanation: "Sau 'How many' danh từ phải ở số nhiều: 'groups'." },
        { id: "g8u4-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'She gave me many useful information about stilt houses.'", answers: ["much"], formula: "much + N không đếm được (information)", explanation: "'information' không đếm được -> dùng 'much' (không dùng 'many')." },
        { id: "g8u4-r1", type: "rewrite", prompt: "Đặt câu hỏi cho từ trong ngoặc: 'There are [54] ethnic groups in Viet Nam.'", prefix: "How many ", answers: ["ethnic groups are there in Viet Nam?", "ethnic groups are there in Viet Nam", "ethnic groups are there in Vietnam?", "ethnic groups are there in Vietnam"], formula: "How many + N số nhiều + are there ...?", explanation: "Hỏi số lượng dân tộc: 'How many ethnic groups are there in Viet Nam?'." },
        { id: "g8u4-r2", type: "rewrite", prompt: "Đặt câu hỏi cho từ trong ngoặc: 'The Hmong live mainly [in the northern highlands].'", prefix: "Where ", answers: ["do the Hmong live mainly?", "do the Hmong live mainly", "do the Hmong mainly live?", "do the Hmong mainly live"], formula: "Where + do + S + V-inf?", explanation: "Hỏi nơi sinh sống: 'Where do the Hmong mainly live?'." },
        { id: "g8u4-r3", type: "rewrite", prompt: "Đặt câu hỏi cho từ trong ngoặc: 'The Gong Festival takes place [annually].'", prefix: "How often ", answers: ["does the Gong Festival take place?", "does the Gong Festival take place"], formula: "How often + does + S (số ít) + V-inf?", explanation: "Hỏi tần suất: 'How often does the Gong Festival take place?'." },
        { id: "g8u4-r4", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'Stilt houses are made from wood and bamboo.'", prefix: "People build ", answers: ["stilt houses from wood and bamboo", "stilt houses with wood and bamboo"], formula: "Chuyển bị động đơn giản sang chủ động với People", explanation: "'People build stilt houses from wood and bamboo'." }
      ]
    },
    "g8-u5": {
      unitId: "g8-u5",
      title: "Unit 5: Our Customs and Traditions",
      subtitle: "Mạo từ không (Zero Article) & Các cấu trúc phong tục",
      items: [
        { id: "g8u5-v1", type: "verb_form", prompt: "We have a family tradition of (gather) _____ on Sunday evenings.", answers: ["gathering"], formula: "tradition of + V-ing", explanation: "Sau giới từ 'of' dùng V-ing: 'gathering'." },
        { id: "g8u5-v2", type: "verb_form", prompt: "It is polite (take) _____ off your shoes before entering a Vietnamese home.", answers: ["to take"], formula: "It is + adj + to V", explanation: "Sau 'It is polite' dùng 'to take'." },
        { id: "g8u5-v3", type: "verb_form", prompt: "Vietnamese people often (worship) _____ their ancestors on special occasions.", answers: ["worship"], formula: "S (số nhiều) + V-inf (often)", explanation: "'Vietnamese people' số nhiều -> 'worship'." },
        { id: "g8u5-v4", type: "verb_form", prompt: "They released live golden carp after (burn) _____ incense.", answers: ["burning"], formula: "after + V-ing", explanation: "Sau giới từ 'after' dùng V-ing: 'burning'." },
        { id: "g8u5-v5", type: "verb_form", prompt: "Young people should (respect) _____ the elderly in their community.", answers: ["respect"], formula: "should + V-inf", explanation: "Sau 'should' dùng nguyên mẫu 'respect'." },
        { id: "g8u5-w1", type: "word_form", prompt: "Families place fresh fruit as _____ on the ancestral altar. (OFFER)", answers: ["offerings"], formula: "offerings (n, số nhiều): lễ vật cúng", explanation: "Danh từ chỉ lễ vật cúng là 'offerings'." },
        { id: "g8u5-w2", type: "word_form", prompt: "Children bow slightly to greet elders _____. (RESPECT)", answers: ["respectfully"], formula: "V + adv: respectfully (một cách kính trọng)", explanation: "Bổ nghĩa cho động từ 'greet' cần trạng từ 'respectfully'." },
        { id: "g8u5-w3", type: "word_form", prompt: "The Ok Om Bok Festival is a famous _____ in the Mekong Delta. (CELEBRATE)", answers: ["celebration"], formula: "a famous + N: celebration", explanation: "Sau tính từ 'famous' cần danh từ 'celebration'." },
        { id: "g8u5-w4", type: "word_form", prompt: "Preserving local customs strengthens our cultural _____. (IDENTIFY)", answers: ["identity"], formula: "cultural identity: bản sắc văn hóa", explanation: "Danh từ từ gốc 'IDENTIFY' là 'identity'." },
        { id: "g8u5-e1", type: "error_fix", prompt: "Tìm và viết lại CỤM ĐÚNG cho lỗi sai: 'We usually have the dinner together at 7 p.m.' (bỏ mạo từ thừa)", answers: ["have dinner"], formula: "Zero article: KHÔNG dùng 'the' trước tên bữa ăn nói chung (breakfast/lunch/dinner)", explanation: "Trước bữa ăn nói chung không dùng 'the': 'have dinner'." },
        { id: "g8u5-e2", type: "error_fix", prompt: "Tìm và viết lại CỤM ĐÚNG cho lỗi sai: 'She travels to her hometown by the bus.' (bỏ mạo từ thừa)", answers: ["by bus"], formula: "Zero article: by + phương tiện (by bus/train/car)", explanation: "Sau 'by' chỉ phương tiện không dùng 'the': 'by bus'." },
        { id: "g8u5-r1", type: "rewrite", prompt: "Viết lại câu dùng 'It is customary': 'Vietnamese people invite elders to eat first.'", prefix: "It is customary for Vietnamese people ", answers: ["to invite elders to eat first"], formula: "It is customary for O + to V", explanation: "Cấu trúc 'It is customary for someone to V'." },
        { id: "g8u5-r2", type: "rewrite", prompt: "Viết lại câu dùng 'tradition of': 'My family always makes banh chung before Tet.'", prefix: "My family has a ", answers: ["tradition of making banh chung before Tet"], formula: "have a tradition of + V-ing", explanation: "Đổi động từ 'makes' sang 'making' sau 'tradition of'." },
        { id: "g8u5-r3", type: "rewrite", prompt: "Viết lại câu dùng 'shouldn't': 'It is impolite to point chopsticks at someone.'", prefix: "You ", answers: ["shouldn't point chopsticks at someone", "should not point chopsticks at someone"], formula: "It is impolite to V = You shouldn't V", explanation: "Chuyển sang lời khuyên phủ định 'You shouldn't point...'." },
        { id: "g8u5-r4", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'Taking off your hat indoors shows respect.'", prefix: "It shows respect ", answers: ["to take off your hat indoors"], formula: "V-ing + shows respect = It shows respect + to V", explanation: "Chuyển chủ ngữ V-ing sang chủ ngữ giả 'It ... to take off'." }
      ]
    },
    "g8-u6": {
      unitId: "g8-u6",
      title: "Unit 6: Lifestyles",
      subtitle: "Tương lai đơn (Will) & Câu điều kiện loại 1 với Unless",
      items: [
        { id: "g8u6-v1", type: "verb_form", prompt: "Unless you (study) _____ regularly, you will fall behind in class.", answers: ["study"], formula: "Unless + S + V(hiện tại đơn), S + will + V", explanation: "Mệnh đề Unless chia Hiện tại đơn khẳng định: 'study'." },
        { id: "g8u6-v2", type: "verb_form", prompt: "If it snows heavily tomorrow, the dogsled tour (be) _____ cancelled.", answers: ["will be"], formula: "Câu điều kiện loại 1 (bị động): will be + V3", explanation: "Mệnh đề chính dùng 'will be' (cancelled)." },
        { id: "g8u6-v3", type: "verb_form", prompt: "If she (not / take) _____ short breaks, her eyes will get tired.", answers: ["does not take", "doesn't take"], formula: "If + S (số ít) + doesn't + V-inf", explanation: "Chủ ngữ 'she' chia phủ định Hiện tại đơn: 'doesn't take'." },
        { id: "g8u6-v4", type: "verb_form", prompt: "I promise I (help) _____ you prepare for the English test tonight.", answers: ["will help"], formula: "Lời hứa -> Tương lai đơn: will + V-inf", explanation: "Sau 'I promise' dùng 'will help'." },
        { id: "g8u6-v5", type: "verb_form", prompt: "Unless Minh (hurry) _____ up, he will miss the online lesson.", answers: ["hurries"], formula: "Unless + S (số ít) + V-s/es (hurry -> hurries)", explanation: "Chủ ngữ 'Minh' ngôi 3 số ít -> 'hurries'." },
        { id: "g8u6-w1", type: "word_form", prompt: "Online lessons offer great _____ for students in remote areas. (CONVENIENT)", answers: ["convenience"], formula: "great + N: convenience (sự thuận tiện)", explanation: "Sau tính từ 'great' cần danh từ 'convenience'." },
        { id: "g8u6-w2", type: "word_form", prompt: "Nomadic families live in a _____ tent called a ger. (PORT)", answers: ["portable"], formula: "portable (adj): có thể di chuyển, mang đi được", explanation: "Tính từ chỉ lều di động là 'portable'." },
        { id: "g8u6-w3", type: "word_form", prompt: "Students enjoy _____ exercises on smart learning apps. (INTERACT)", answers: ["interactive"], formula: "interactive exercises: bài tập tương tác", explanation: "Trước danh từ 'exercises' cần tính từ 'interactive'." },
        { id: "g8u6-w4", type: "word_form", prompt: "Keeping a _____ lifestyle helps you feel energetic every day. (HEALTH)", answers: ["healthy"], formula: "healthy lifestyle: lối sống lành mạnh", explanation: "Cụm từ cố định 'healthy lifestyle'." },
        { id: "g8u6-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Unless you don't hurry, we will be late for the show.' (viết động từ đúng sau you)", answers: ["hurry"], formula: "Unless = If ... not (KHÔNG dùng phủ định sau Unless)", explanation: "Sau 'Unless' dùng động từ khẳng định 'hurry'." },
        { id: "g8u6-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'If he will eat more vegetables, he will feel healthier.' (Sửa cụm 'will eat')", answers: ["eats"], formula: "Mệnh đề If loại 1 chia Hiện tại đơn: eats", explanation: "Không dùng 'will' trong mệnh đề If; chia 'eats'." },
        { id: "g8u6-r1", type: "rewrite", prompt: "Viết lại câu dùng 'Unless': 'If you don't practice speaking, your English won't improve.'", prefix: "Unless you ", answers: ["practice speaking, your English won't improve", "practise speaking, your English won't improve"], formula: "If + S + don't V = Unless + S + V", explanation: "Thay 'If you don't' bằng 'Unless you'." },
        { id: "g8u6-r2", type: "rewrite", prompt: "Viết lại câu dùng 'Unless': 'If she doesn't wear a coat, she will catch a cold.'", prefix: "Unless she ", answers: ["wears a coat, she will catch a cold"], formula: "If she doesn't V = Unless she V-s", explanation: "Chú ý chia ngôi 3 số ít 'wears' sau 'Unless she'." },
        { id: "g8u6-r3", type: "rewrite", prompt: "Viết lại câu dùng 'If': 'Unless we leave now, we will miss the train.'", prefix: "If we ", answers: ["don't leave now, we will miss the train", "do not leave now, we will miss the train"], formula: "Unless + S + V = If + S + don't V", explanation: "Đổi 'Unless we leave' về 'If we don't leave'." },
        { id: "g8u6-r4", type: "rewrite", prompt: "Viết câu điều kiện loại 1: 'Eat a balanced diet, and you will stay strong.'", prefix: "If you ", answers: ["eat a balanced diet, you will stay strong"], formula: "V, and S will ... = If you V, you will ...", explanation: "Chuyển sang 'If you eat a balanced diet, you will stay strong'." }
      ]
    },
    "g8-u7": {
      unitId: "g8-u7",
      title: "Unit 7: Environmental Protection",
      subtitle: "Câu phức với Mệnh đề trạng ngữ chỉ thời gian",
      items: [
        { id: "g8u7-v1", type: "verb_form", prompt: "Don't forget to turn off the tap before you (leave) _____ the bathroom.", answers: ["leave"], formula: "before + S + V(hiện tại đơn)", explanation: "Mệnh đề thời gian chỉ tương lai chia Hiện tại đơn: 'leave'." },
        { id: "g8u7-v2", type: "verb_form", prompt: "We will start planting trees as soon as the rain (stop) _____.", answers: ["stops"], formula: "as soon as + S (số ít) + V-s/es", explanation: "Sau 'as soon as' KHÔNG dùng 'will', chia Hiện tại đơn 'stops'." },
        { id: "g8u7-v3", type: "verb_form", prompt: "Wait here until the volunteers (finish) _____ collecting the bottles.", answers: ["finish"], formula: "until + S + V(hiện tại đơn)", explanation: "Sau 'until' chia Hiện tại đơn: 'finish'." },
        { id: "g8u7-v4", type: "verb_form", prompt: "While we (walk) _____ in the park, we saw many people picking up litter.", answers: ["were walking"], formula: "While + S + was/were + V-ing, S + V2/ed", explanation: "Hành động đang diễn ra trong quá khứ sau 'While' -> 'were walking'." },
        { id: "g8u7-v5", type: "verb_form", prompt: "After she (sort) _____ the rubbish, she puts plastic into the blue bin.", answers: ["sorts"], formula: "After + S (số ít) + V-s, S + V(hiện tại đơn)", explanation: "Thói quen hiện tại với chủ ngữ 'she' -> 'sorts'." },
        { id: "g8u7-w1", type: "word_form", prompt: "Environmental _____ is everyone's shared duty. (PROTECT)", answers: ["protection"], formula: "environmental protection: bảo vệ môi trường", explanation: "Cần danh từ 'protection' làm chủ ngữ." },
        { id: "g8u7-w2", type: "word_form", prompt: "Many marine animals are _____ because of plastic waste. (DANGER)", answers: ["endangered"], formula: "be endangered: bị đe dọa tuyệt chủng", explanation: "Tính từ chỉ loài có nguy cơ tuyệt chủng là 'endangered'." },
        { id: "g8u7-w3", type: "word_form", prompt: "Industrial waste causes serious water _____. (POLLUTE)", answers: ["pollution"], formula: "water pollution: ô nhiễm nguồn nước", explanation: "Cụm danh từ cố định 'water pollution'." },
        { id: "g8u7-w4", type: "word_form", prompt: "Switching to cloth bags helps reduce _____ plastic waste. (USE / dùng 1 lần)", answers: ["single-use"], formula: "single-use waste: rác thải dùng một lần", explanation: "Từ vựng trọng tâm Unit 7: 'single-use'." },
        { id: "g8u7-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'I will call you as soon as I will arrive at the national park.' (Sửa cụm 'will arrive')", answers: ["arrive"], formula: "Mệnh đề trạng ngữ chỉ thời gian KHÔNG dùng 'will'", explanation: "Sau 'as soon as' chia Hiện tại đơn: 'arrive'." },
        { id: "g8u7-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Please stay inside till the storm will pass.' (Sửa cụm 'will pass')", answers: ["passes"], formula: "till/until + S (số ít) + V-s/es", explanation: "Sau 'till' chia Hiện tại đơn: 'passes'." },
        { id: "g8u7-r1", type: "rewrite", prompt: "Nối 2 câu dùng 'as soon as': 'The bell rings. Students will start cleaning the schoolyard.'", prefix: "As soon as ", answers: ["the bell rings, students will start cleaning the schoolyard", "the bell rings, students will start to clean the schoolyard"], formula: "As soon as + V(hiện tại đơn), S + will V", explanation: "Đặt 'As soon as' trước hành động xảy ra trước." },
        { id: "g8u7-r2", type: "rewrite", prompt: "Nối 2 câu dùng 'before': 'Turn off all computers. Then you leave the classroom.'", prefix: "Turn off all computers ", answers: ["before you leave the classroom"], formula: "Mệnh lệnh + before + S + V", explanation: "Nối hai hành động bằng 'before you leave the classroom'." },
        { id: "g8u7-r3", type: "rewrite", prompt: "Viết lại câu dùng 'until': 'We won't go home before we finish planting all the trees.'", prefix: "We won't go home ", answers: ["until we finish planting all the trees"], formula: "not ... until: không ... cho đến khi", explanation: "Thay 'before' bằng 'until'." },
        { id: "g8u7-r4", type: "rewrite", prompt: "Viết lại câu dùng 'While': 'During our walk along the beach, we collected twenty bottles.'", prefix: "While we ", answers: ["were walking along the beach, we collected twenty bottles", "were walking along the beach, we collected 20 bottles"], formula: "During + N = While + S + was/were + V-ing", explanation: "Đổi 'During our walk' thành 'While we were walking'." }
      ]
    },
    "g8-u8": {
      unitId: "g8-u8",
      title: "Unit 8: Shopping",
      subtitle: "Trạng từ tần suất & Hiện tại đơn cho lịch trình tương lai",
      items: [
        { id: "g8u8-v1", type: "verb_form", prompt: "The new shopping mall (open) _____ at 9 a.m. tomorrow morning.", answers: ["opens"], formula: "Lịch trình/giờ mở cửa tương lai -> Hiện tại đơn (opens)", explanation: "Giờ mở cửa cố định chia Hiện tại đơn: 'opens'." },
        { id: "g8u8-v2", type: "verb_form", prompt: "Hurry up! The flash sale on that website (end) _____ in ten minutes.", answers: ["ends"], formula: "Lịch trình cố định -> Hiện tại đơn (ends)", explanation: "Thời gian kết thúc chương trình khuyến mãi chia 'ends'." },
        { id: "g8u8-v3", type: "verb_form", prompt: "What time _____ the night market (close) _____ tonight? (Điền trợ động từ và động từ)", answers: ["does close", "does - close", "does / close"], formula: "What time + does + S (số ít) + V-inf?", explanation: "Hỏi giờ đóng cửa cố định: 'does ... close'." },
        { id: "g8u8-v4", type: "verb_form", prompt: "My mother rarely (buy) _____ clothes online without reading reviews.", answers: ["buys"], formula: "S (số ít) + rarely + V-s", explanation: "Chủ ngữ 'My mother' số ít -> 'buys'." },
        { id: "g8u8-v5", type: "verb_form", prompt: "The shuttle bus to the outlet store (leave) _____ every thirty minutes.", answers: ["leaves"], formula: "Lịch trình xe buýt -> Hiện tại đơn (leaves)", explanation: "'The shuttle bus' số ít -> 'leaves'." },
        { id: "g8u8-w1", type: "word_form", prompt: "Online shopping is very _____ for busy families. (CONVENIENCE)", answers: ["convenient"], formula: "be + convenient (adj): tiện lợi", explanation: "Sau 'very' cần tính từ 'convenient'." },
        { id: "g8u8-w2", type: "word_form", prompt: "Always read customer _____ before ordering a product online. (REVIEW)", answers: ["reviews", "complaints"], formula: "customer reviews / complaints", explanation: "Khách hàng nên đọc đánh giá ('reviews') hoặc phản ánh ('complaints')." },
        { id: "g8u8-w3", type: "word_form", prompt: "The shop offered a 30% _____ on all winter jackets. (COUNT / giảm giá)", answers: ["discount"], formula: "a 30% discount: giảm giá 30%", explanation: "Danh từ chỉ mức giảm giá là 'discount'." },
        { id: "g8u8-w4", type: "word_form", prompt: "Online shopping brings great _____ to busy parents. (CONVENIENT)", answers: ["convenience"], formula: "great + N: convenience (sự tiện lợi)", explanation: "Sau tính từ 'great' cần danh từ 'convenience'." },
        { id: "g8u8-e1", type: "error_fix", prompt: "Tìm và viết lại CỤM ĐÚNG cho lỗi sai: 'She never is late for her morning shift at the store.' (sửa trật tự 'never is')", answers: ["is never"], formula: "S + to be + trạng từ tần suất", explanation: "Trạng từ tần suất đứng sau 'to be': 'is never'." },
        { id: "g8u8-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'The train to Bien Hoa depart at 6:45 tomorrow morning.'", answers: ["departs"], formula: "Lịch trình tàu xe -> Hiện tại đơn (The train -> departs)", explanation: "Chủ ngữ 'The train' số ít -> 'departs'." },
        { id: "g8u8-r1", type: "rewrite", prompt: "Viết lại câu dùng 'rarely': 'My father almost never goes window shopping.'", prefix: "My father ", answers: ["rarely goes window shopping"], formula: "almost never = rarely", explanation: "Thay 'almost never' bằng trạng từ tần suất 'rarely'." },
        { id: "g8u8-r2", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'I prefer shopping at open-air markets to shopping online.'", prefix: "I like shopping at open-air markets ", answers: ["better than shopping online", "more than shopping online"], formula: "prefer A to B = like A better/more than B", explanation: "Đổi 'prefer A to B' thành 'like A better/more than B'." },
        { id: "g8u8-r3", type: "rewrite", prompt: "Đặt câu hỏi cho từ trong ngoặc: 'The supermarket opens [at 8 a.m.] tomorrow.'", prefix: "What time ", answers: ["does the supermarket open tomorrow?", "does the supermarket open tomorrow"], formula: "What time + does + S + V-inf?", explanation: "Hỏi giờ mở cửa: 'What time does the supermarket open tomorrow?'." },
        { id: "g8u8-r4", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'All goods in this shop have fixed prices.'", prefix: "You cannot ", answers: ["bargain in this shop", "bargain for goods in this shop"], formula: "fixed prices -> cannot bargain", explanation: "Giá niêm yết cố định nghĩa là bạn không thể mặc cả ('bargain')." }
      ]
    },
    "g8-u9": {
      unitId: "g8-u9",
      title: "Unit 9: Natural Disasters",
      subtitle: "Thì Quá khứ tiếp diễn (Past Continuous)",
      items: [
        { id: "g8u9-v1", type: "verb_form", prompt: "At 8 p.m. yesterday, our family (watch) _____ the storm forecast on TV.", answers: ["were watching", "was watching"], formula: "At + giờ cụ thể + quá khứ -> was/were + V-ing", explanation: "Thời điểm cụ thể trong quá khứ -> 'were watching' (hoặc 'was watching')." },
        { id: "g8u9-v2", type: "verb_form", prompt: "When the earthquake struck, the students (do) _____ a science experiment.", answers: ["were doing"], formula: "When + V2/ed, S + was/were + V-ing", explanation: "Hành động đang diễn ra thì động đất ập đến -> 'were doing'." },
        { id: "g8u9-v3", type: "verb_form", prompt: "While the heavy rain (fall) _____, rescue workers evacuated the villagers.", answers: ["was falling"], formula: "While + S (số ít) + was + V-ing", explanation: "'the heavy rain' là số ít -> 'was falling'." },
        { id: "g8u9-v4", type: "verb_form", prompt: "Nam (not / sleep) _____ at midnight; he was packing an emergency kit.", answers: ["was not sleeping", "wasn't sleeping"], formula: "S (số ít) + wasn't + V-ing", explanation: "Phủ định Quá khứ tiếp diễn với 'Nam' -> 'wasn't sleeping'." },
        { id: "g8u9-v5", type: "verb_form", prompt: "What _____ you (do) _____ when the power went out last night? (Điền trợ động từ và động từ)", answers: ["were doing", "were - doing", "were / doing", "were you doing"], formula: "What + were + you + V-ing?", explanation: "Câu hỏi Quá khứ tiếp diễn với 'you': 'were ... doing'." },
        { id: "g8u9-w1", type: "word_form", prompt: "The volcanic _____ forced thousands of residents to leave. (ERUPT)", answers: ["eruption"], formula: "volcanic eruption: vụ phun trào núi lửa", explanation: "Cần danh từ 'eruption'." },
        { id: "g8u9-w2", type: "word_form", prompt: "Typhoons can be extremely _____ to coastal towns. (DESTROY)", answers: ["destructive"], formula: "be + destructive (adj): có sức tàn phá", explanation: "Tính từ của 'destroy' là 'destructive'." },
        { id: "g8u9-w3", type: "word_form", prompt: "Local authorities issued a flood _____ early this morning. (WARN)", answers: ["warning"], formula: "flood warning: cảnh báo lũ lụt", explanation: "Danh từ chỉ lời cảnh báo là 'warning'." },
        { id: "g8u9-w4", type: "word_form", prompt: "Thankfully, all the hikers reached the shelter _____. (SAFE)", answers: ["safely"], formula: "V + adv: safely (một cách an toàn)", explanation: "Bổ nghĩa cho động từ 'reached' cần trạng từ 'safely'." },
        { id: "g8u9-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'They was running to higher ground when the floodwater rose.'", answers: ["were"], formula: "They + were + V-ing", explanation: "Chủ ngữ 'They' dùng 'were', không dùng 'was'." },
        { id: "g8u9-e2", type: "error_fix", prompt: "Tìm và viết lại CỤM ĐÚNG (2 từ) cho lỗi sai: 'While I walked home, a sudden thunderstorm started.' (Sửa 'walked' thành thì đúng)", answers: ["was walking"], formula: "While + S + was/were + V-ing", explanation: "Hành động kéo dài sau 'While' chia Quá khứ tiếp diễn: 'was walking'." },
        { id: "g8u9-r1", type: "rewrite", prompt: "Nối 2 câu dùng 'when': 'We were having dinner. Suddenly, the lights went out.'", prefix: "We were having dinner ", answers: ["when the lights went out", "when suddenly the lights went out"], formula: "S + was/were V-ing + when + S + V2/ed", explanation: "Hành động xen ngang nối bằng 'when the lights went out'." },
        { id: "g8u9-r2", type: "rewrite", prompt: "Viết lại câu dùng 'While': 'He was reading a book when the alarm rang.'", prefix: "While he ", answers: ["was reading a book, the alarm rang"], formula: "While + Quá khứ tiếp diễn, Quá khứ đơn", explanation: "Đưa mệnh đề Quá khứ tiếp diễn lên đầu với 'While'." },
        { id: "g8u9-r3", type: "rewrite", prompt: "Đặt câu hỏi cho từ trong ngoặc: 'She was [checking the weather app] at 7 p.m. yesterday.'", prefix: "What ", answers: ["was she doing at 7 p.m. yesterday?", "was she doing at 7 p.m. yesterday", "was she doing at seven p.m. yesterday?", "was she doing at seven p.m. yesterday"], formula: "What + was + S + doing + thời điểm quá khứ?", explanation: "Hỏi hành động đang diễn ra tại thời điểm quá khứ." },
        { id: "g8u9-r4", type: "rewrite", prompt: "Viết lại câu giữ nguyên nghĩa: 'The storm damaged many roofs in the village.'", prefix: "Many roofs in the village ", answers: ["were damaged by the storm"], formula: "Bị động Quá khứ đơn: were + V3 + by", explanation: "Chuyển sang bị động quá khứ: 'were damaged by the storm'." }
      ]
    },
    "g8-u10": {
      unitId: "g8-u10",
      title: "Unit 10: Communication in the Future",
      subtitle: "Giới từ chỉ thời gian & vị trí (in, on, at, by, for) & Đại từ sở hữu",
      items: [
        { id: "g8u10-v1", type: "verb_form", prompt: "By 2050, holographic calls (become) _____ common in many homes.", answers: ["will become", "will have become"], formula: "Dự đoán tương lai -> will become", explanation: "Dự đoán mốc tương lai 2050 dùng 'will become'." },
        { id: "g8u10-v2", type: "verb_form", prompt: "Smart earbuds can (translate) _____ twenty languages in real time.", answers: ["translate"], formula: "can + V-inf", explanation: "Sau 'can' dùng nguyên mẫu 'translate'." },
        { id: "g8u10-v3", type: "verb_form", prompt: "We agreed (hold) _____ a video conference at 9 a.m. tomorrow.", answers: ["to hold"], formula: "agree + to V", explanation: "Sau 'agree' dùng 'to V': 'to hold'." },
        { id: "g8u10-v4", type: "verb_form", prompt: "My friend (text) _____ me a funny emoji ten minutes ago.", answers: ["texted"], formula: "ten minutes ago -> Quá khứ đơn (texted)", explanation: "Có 'ten minutes ago' -> chia 'texted'." },
        { id: "g8u10-v5", type: "verb_form", prompt: "Avoid (use) _____ slang in formal emails to your teachers.", answers: ["using"], formula: "avoid + V-ing", explanation: "Sau 'avoid' luôn dùng V-ing: 'using'." },
        { id: "g8u10-w1", type: "word_form", prompt: "Instant _____ apps let us talk to friends across the globe. (MESSAGE)", answers: ["messaging"], formula: "instant messaging: nhắn tin tức thời", explanation: "Cụm từ chuyên ngành 'instant messaging'." },
        { id: "g8u10-w2", type: "word_form", prompt: "Good eye contact helps prevent _____ during a conversation. (UNDERSTAND)", answers: ["misunderstandings", "misunderstanding"], formula: "prevent misunderstandings: tránh hiểu lầm", explanation: "Danh từ mang nghĩa 'sự hiểu lầm' là 'misunderstandings'." },
        { id: "g8u10-w3", type: "word_form", prompt: "Automatic _____ tools save travellers a lot of time. (TRANSLATE)", answers: ["translation"], formula: "translation tools: công cụ dịch thuật", explanation: "Cần danh từ 'translation'." },
        { id: "g8u10-w4", type: "word_form", prompt: "Social _____ has transformed how teenagers share news. (COMMUNICATE)", answers: ["communication"], formula: "communication (n): sự giao tiếp", explanation: "Sau tính từ 'Social' cần danh từ 'communication'." },
        { id: "g8u10-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'The online meeting will last during two hours.'", answers: ["for"], formula: "for + khoảng thời gian (for two hours)", explanation: "Trước khoảng thời gian 'two hours' dùng 'for', không dùng 'during'." },
        { id: "g8u10-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'Please submit your essay until Friday afternoon at the latest.'", answers: ["by"], formula: "by + hạn chót (trước hoặc đúng hạn)", explanation: "Chỉ hạn chót ('at the latest') dùng giới từ 'by'." },
        { id: "g8u10-r1", type: "rewrite", prompt: "Viết lại câu dùng đại từ sở hữu: 'He is one of my pen pals.'", prefix: "He is a pen pal ", answers: ["of mine"], formula: "one of my + N = a + N + of mine", explanation: "Cấu trúc sở hữu kép: 'a pen pal of mine'." },
        { id: "g8u10-r2", type: "rewrite", prompt: "Viết lại câu dùng đại từ sở hữu: 'Lan is one of their classmates.'", prefix: "Lan is a classmate ", answers: ["of theirs"], formula: "one of their + N = a + N + of theirs", explanation: "Sở hữu kép: 'a classmate of theirs'." },
        { id: "g8u10-r3", type: "rewrite", prompt: "Viết lại câu dùng 'by': 'You must finish the report not later than 5 p.m.'", prefix: "You must finish the report ", answers: ["by 5 p.m.", "by 5 p.m", "by five p.m.", "by five pm"], formula: "not later than = by", explanation: "Thay 'not later than' bằng 'by'." },
        { id: "g8u10-r4", type: "rewrite", prompt: "Viết lại câu dùng 'in': 'The video call will start after ten minutes from now.'", prefix: "The video call will start ", answers: ["in ten minutes", "in 10 minutes"], formula: "in + khoảng thời gian (trong vòng ... nữa)", explanation: "Chỉ mốc sau một khoảng thời gian từ hiện tại dùng 'in ten minutes'." }
      ]
    },
    "g8-u11": {
      unitId: "g8-u11",
      title: "Unit 11: Science and Technology",
      subtitle: "Câu tường thuật dạng kể (Reported Speech — Statements)",
      items: [
        { id: "g8u11-v1", type: "verb_form", prompt: "He said that he (invent) _____ a smart watering robot.", answers: ["had invented", "invented"], formula: "Tường thuật: lùi thì (Quá khứ đơn -> Quá khứ hoàn thành / Quá khứ đơn)", explanation: "Lùi thì sang 'had invented' (hoặc 'invented')." },
        { id: "g8u11-v2", type: "verb_form", prompt: "The teacher told us that science (help) _____ solve global problems.", answers: ["helped", "helps"], formula: "Câu tường thuật: lùi thì 'helped' (hoặc giữ 'helps' vì là chân lý)", explanation: "Lùi thì thành 'helped' (chấp nhận 'helps' cho chân lý hiển nhiên)." },
        { id: "g8u11-v3", type: "verb_form", prompt: "Nam said he (be) _____ testing a new 3D printer then.", answers: ["was"], formula: "am/is testing now -> was testing then", explanation: "Lùi Hiện tại tiếp diễn sang Quá khứ tiếp diễn: 'was'." },
        { id: "g8u11-v4", type: "verb_form", prompt: "Mai promised she (send) _____ me the robotics slides the next day.", answers: ["would send"], formula: "will -> would trong câu tường thuật", explanation: "Lùi 'will send' thành 'would send'." },
        { id: "g8u11-v5", type: "verb_form", prompt: "They said they (can) _____ check attendance with a fingerprint scanner.", answers: ["could"], formula: "can -> could trong câu tường thuật", explanation: "Lùi 'can' thành 'could'." },
        { id: "g8u11-w1", type: "word_form", prompt: "The telephone was a world-changing _____. (INVENT)", answers: ["invention"], formula: "a + adj + N: invention (phát minh)", explanation: "Cần danh từ 'invention'." },
        { id: "g8u11-w2", type: "word_form", prompt: "Face _____ technology unlocks smartphones in a split second. (RECOGNISE)", answers: ["recognition"], formula: "face recognition: nhận diện khuôn mặt", explanation: "Cụm từ cố định 'face recognition'." },
        { id: "g8u11-w3", type: "word_form", prompt: "She wants to become a marine _____ when she grows up. (SCIENCE)", answers: ["scientist"], formula: "scientist (n): nhà khoa học", explanation: "Danh từ chỉ người làm khoa học là 'scientist'." },
        { id: "g8u11-w4", type: "word_form", prompt: "Modern labs make chemistry lessons much more _____. (ENGAGE)", answers: ["engaging"], formula: "more + adj -ing: engaging (lôi cuốn)", explanation: "Tính từ mô tả tiết học sinh động là 'engaging'." },
        { id: "g8u11-e1", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'She said me that the robot was very smart.'", answers: ["told"], formula: "tell + O + that (không dùng 'say + O')", explanation: "Có tân ngữ 'me' phải dùng 'told', không dùng 'said'." },
        { id: "g8u11-e2", type: "error_fix", prompt: "Tìm và viết lại CỤM ĐÚNG cho lỗi sai: 'He said he would visit the science museum tomorrow.' (Đổi 'tomorrow' sang câu tường thuật)", answers: ["the next day", "the following day"], formula: "tomorrow -> the next day / the following day", explanation: "Trong câu tường thuật, 'tomorrow' đổi thành 'the next day' hoặc 'the following day'." },
        { id: "g8u11-r1", type: "rewrite", prompt: "Chuyển sang câu tường thuật: 'I love studying robotics,' Minh said.", prefix: "Minh said that ", answers: ["he loved studying robotics"], formula: "I -> he; love -> loved", explanation: "Đổi đại từ 'I' -> 'he' và lùi thì 'love' -> 'loved'." },
        { id: "g8u11-r2", type: "rewrite", prompt: "Chuyển sang câu tường thuật: 'We will build a solar car next week,' the students told us.", prefix: "The students told us that ", answers: ["they would build a solar car the following week", "they would build a solar car the next week"], formula: "We -> they; will -> would; next week -> the following/next week", explanation: "Lùi 'will' -> 'would' và đổi 'next week' -> 'the following week'." },
        { id: "g8u11-r3", type: "rewrite", prompt: "Chuyển sang câu tường thuật: 'I am designing a 3D model now,' Hoa said.", prefix: "Hoa said that ", answers: ["she was designing a 3D model then"], formula: "am designing now -> was designing then", explanation: "Đổi 'I' -> 'she', 'am' -> 'was', 'now' -> 'then'." },
        { id: "g8u11-r4", type: "rewrite", prompt: "Chuyển sang câu tường thuật: 'This app can grade tests automatically,' the teacher said.", prefix: "The teacher said that ", answers: ["that app could grade tests automatically"], formula: "this -> that; can -> could", explanation: "Đổi 'This' -> 'that' và 'can' -> 'could'." }
      ]
    },
    "g8-u12": {
      unitId: "g8-u12",
      title: "Unit 12: Life on Other Planets",
      subtitle: "Câu tường thuật dạng câu hỏi (Reported Speech — Questions)",
      items: [
        { id: "g8u12-v1", type: "verb_form", prompt: "She asked me if I (believe) _____ in life on other planets.", answers: ["believed"], formula: "asked + O + if + S + V(lùi thì)", explanation: "Lùi Hiện tại đơn sang Quá khứ đơn: 'believed'." },
        { id: "g8u12-v2", type: "verb_form", prompt: "Nam asked the astronomer how far Mars (be) _____ from Earth.", answers: ["was"], formula: "asked + O + Wh-word + S + V(lùi thì)", explanation: "Tường thuật câu hỏi không đảo ngữ, lùi 'is' -> 'was'." },
        { id: "g8u12-v3", type: "verb_form", prompt: "The teacher asked us whether humans (can) _____ breathe on Mars.", answers: ["could"], formula: "can -> could trong câu hỏi tường thuật", explanation: "Lùi 'can' thành 'could'." },
        { id: "g8u12-v4", type: "verb_form", prompt: "He wondered what astronauts (eat) _____ on the space station.", answers: ["ate"], formula: "wondered + what + S + V(lùi thì)", explanation: "Lùi 'eat' sang quá khứ 'ate'." },
        { id: "g8u12-v5", type: "verb_form", prompt: "They asked when the next rocket (launch) _____.", answers: ["would launch"], formula: "will launch -> would launch", explanation: "Lùi 'will' thành 'would launch'." },
        { id: "g8u12-w1", type: "word_form", prompt: "Scientists are searching for _____ planets outside our Solar System. (HABIT)", answers: ["habitable"], formula: "habitable (adj): có thể sinh sống được", explanation: "Tính từ chỉ hành tinh có thể ở được là 'habitable'." },
        { id: "g8u12-w2", type: "word_form", prompt: "An _____ studies stars, planets, and distant galaxies. (ASTRONOMY)", answers: ["astronomer"], formula: "astronomer (n): nhà thiên văn học", explanation: "Danh từ chỉ nhà thiên văn học là 'astronomer'." },
        { id: "g8u12-w3", type: "word_form", prompt: "Without _____, astronauts float freely inside the spacecraft. (GRAVITATE)", answers: ["gravity"], formula: "gravity (n): trọng lực", explanation: "Danh từ chỉ trọng lực là 'gravity'." },
        { id: "g8u12-w4", type: "word_form", prompt: "Is there any _____ of finding liquid water on Europa? (POSSIBLE)", answers: ["possibility"], formula: "any + N: possibility (khả năng)", explanation: "Cần danh từ 'possibility'." },
        { id: "g8u12-e1", type: "error_fix", prompt: "Tìm và viết lại CỤM ĐÚNG cho lỗi sai: 'He asked me where was the telescope.' (Sửa trật tự 'was the telescope')", answers: ["the telescope was"], formula: "Câu hỏi tường thuật dùng trật tự khẳng định: Wh + S + V", explanation: "Không đảo 'was' lên trước chủ ngữ: 'the telescope was'." },
        { id: "g8u12-e2", type: "error_fix", prompt: "Tìm và viết lại TỪ ĐÚNG cho lỗi sai: 'She asked me that I liked science fiction films.'", answers: ["if", "whether"], formula: "Tường thuật câu hỏi Yes/No dùng 'if' hoặc 'whether' (không dùng 'that')", explanation: "Thay 'that' bằng 'if' hoặc 'whether'." },
        { id: "g8u12-r1", type: "rewrite", prompt: "Chuyển sang câu tường thuật: 'Do you want to visit Mars?' Lan asked me.", prefix: "Lan asked me ", answers: ["if I wanted to visit Mars", "whether I wanted to visit Mars"], formula: "asked + O + if/whether + S + V(lùi thì)", explanation: "Câu hỏi Yes/No dùng 'if/whether', bỏ 'Do', lùi 'want' -> 'wanted'." },
        { id: "g8u12-r2", type: "rewrite", prompt: "Chuyển sang câu tường thuật: 'How many moons does Jupiter have?' Tom asked the teacher.", prefix: "Tom asked the teacher ", answers: ["how many moons Jupiter had"], formula: "asked + O + Wh + S + V(lùi thì)", explanation: "Bỏ trợ động từ 'does', lùi 'have' -> 'had'." },
        { id: "g8u12-r3", type: "rewrite", prompt: "Chuyển sang câu tường thuật: 'Can robots grow food on the Moon?' she asked.", prefix: "She asked ", answers: ["if robots could grow food on the Moon", "whether robots could grow food on the Moon"], formula: "if/whether + S + could + V", explanation: "Đưa 'robots' lên trước 'could'." },
        { id: "g8u12-r4", type: "rewrite", prompt: "Chuyển sang câu tường thuật: 'Where are the astronauts training now?' he asked me.", prefix: "He asked me ", answers: ["where the astronauts were training then"], formula: "where + S + were V-ing + then", explanation: "Giữ trật tự khẳng định, lùi 'are' -> 'were', đổi 'now' -> 'then'." }
      ]
    }
  };

  global.GRAMMAR_PRO_DATA = Object.assign(global.GRAMMAR_PRO_DATA || {}, GRAMMAR_PRO_DATA);
})(typeof window !== "undefined" ? window : globalThis);
