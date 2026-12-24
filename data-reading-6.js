(function (global) {
  "use strict";

  const READING_DATA = {
    "g6-u1": {
      unitId: "g6-u1",
      title: "Unit 1: My New School",
      subtitle: "Cloze Test & Reading Comprehension • 10 câu",
      cloze: {
        title: "Part 1: Cloze Test — A New School Year",
        passage: "Today is my first day at a new secondary school. I wear a clean white (1) and carry my heavy school bag. In my pencil case, I have a compass, a ruler, and a (2) for Maths lessons. My new classroom is on the second floor, and my (3) are very friendly and helpful. Our teacher, Ms Hoa, teaches English, which is my (4) subject. After school, we often (5) football together in the big playground.",
        questions: [
          { id: "g6-u1-c1", blank: 1, options: ["uniform", "bicycle", "notebook", "rubber"], correctIndex: 0, explanation: "'wear a clean white uniform' nghĩa là mặc đồng phục trắng sạch sẽ." },
          { id: "g6-u1-c2", blank: 2, options: ["pillow", "calculator", "wardrobe", "blanket"], correctIndex: 1, explanation: "Dùng máy tính cầm tay (calculator) cho tiết học Toán." },
          { id: "g6-u1-c3", blank: 3, options: ["classmates", "subjects", "lessons", "uniforms"], correctIndex: 0, explanation: "'classmates' (bạn cùng lớp) mới phù hợp với 'friendly and helpful'." },
          { id: "g6-u1-c4", blank: 4, options: ["smart", "heavy", "favourite", "quiet"], correctIndex: 2, explanation: "'my favourite subject' nghĩa là môn học yêu thích của tôi." },
          { id: "g6-u1-c5", blank: 5, options: ["do", "play", "have", "study"], correctIndex: 1, explanation: "Cụm từ đúng là 'play football' (chơi bóng đá)." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Sunrise Boarding School",
        paragraphs: [
          "Sunrise is a famous boarding school in the countryside. About 400 students study and live there from Monday to Friday. The school is surrounded by green mountains and wide fields, so the air is always fresh and quiet.",
          "Every morning, students wake up at six o'clock and do morning exercise in the yard. Classes start at seven thirty and finish at four in the afternoon. Students learn many interesting subjects such as English, Science, History, and Art.",
          "In the evening, students do their homework in the modern library or join clubs like the English Speaking Club and the Music Club. At weekends, they go home to visit their families and share stories about their week."
        ],
        questions: [
          { id: "g6-u1-r1", question: "Where is Sunrise Boarding School located?", options: ["In the city centre", "In the countryside", "Near the beach", "On an island"], correctIndex: 1, evidence: "Sunrise is a famous boarding school in the countryside.", explanation: "Đoạn 1 nêu rõ trường nội trú Sunrise nằm ở vùng nông thôn (in the countryside)." },
          { id: "g6-u1-r2", question: "How many students study and live at Sunrise School?", options: ["About 200", "About 300", "About 400", "About 500"], correctIndex: 2, evidence: "About 400 students study and live there from Monday to Friday.", explanation: "Có khoảng 400 học sinh học và sống tại trường." },
          { id: "g6-u1-r3", question: "What time do classes start?", options: ["At 6:00", "At 7:00", "At 7:30", "At 8:00"], correctIndex: 2, evidence: "Classes start at seven thirty and finish at four in the afternoon.", explanation: "Các tiết học bắt đầu lúc 7 giờ 30 (seven thirty)." },
          { id: "g6-u1-r4", question: "Where do students do their homework in the evening?", options: ["In the playground", "In the modern library", "In the music room", "In the yard"], correctIndex: 1, evidence: "In the evening, students do their homework in the modern library", explanation: "Buổi tối học sinh làm bài tập trong thư viện hiện đại." },
          { id: "g6-u1-r5", question: "What do students do at weekends?", options: ["Stay at school", "Do extra Maths tests", "Go home to visit their families", "Clean the mountains"], correctIndex: 2, evidence: "At weekends, they go home to visit their families and share stories about their week.", explanation: "Cuối tuần học sinh về nhà thăm gia đình." }
        ]
      }
    },
    "g6-u2": {
      unitId: "g6-u2",
      title: "Unit 2: My House",
      subtitle: "Cloze Test & Reading Comprehension • 10 câu",
      cloze: {
        title: "Part 1: Cloze Test — My Cosy Bedroom",
        passage: "My family lives in a small town (1) near the city centre. There are five rooms, and my favourite room is my (2) on the second floor. Next to the window, there is a wooden (3) where I do my homework every evening. Above the desk, I put a small (4) for my storybooks and notebooks. I always keep my room (5) and tidy.",
        questions: [
          { id: "g6-u2-c1", blank: 1, options: ["house", "kitchen", "sofa", "lamp"], correctIndex: 0, explanation: "'town house' nghĩa là nhà phố." },
          { id: "g6-u2-c2", blank: 2, options: ["bathroom", "hall", "bedroom", "garden"], correctIndex: 2, explanation: "Phòng có bàn học ở tầng hai là phòng ngủ (bedroom)." },
          { id: "g6-u2-c3", blank: 3, options: ["fridge", "desk", "sink", "cooker"], correctIndex: 1, explanation: "'wooden desk' (bàn học bằng gỗ) là nơi làm bài tập." },
          { id: "g6-u2-c4", blank: 4, options: ["bookshelf", "shower", "toilet", "armchair"], correctIndex: 0, explanation: "Giá sách (bookshelf) dùng để đặt truyện và vở." },
          { id: "g6-u2-c5", blank: 5, options: ["dirty", "clean", "noisy", "heavy"], correctIndex: 1, explanation: "'clean and tidy' nghĩa là sạch sẽ và gọn gàng." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — A Stilt House in Hoa Binh",
        paragraphs: [
          "My cousin Phong lives in a traditional stilt house in Hoa Binh province. The house is made of strong wood and bamboo, and it stands on tall wooden posts to stay dry during the rainy season.",
          "Under the house, his family keeps farming tools and bicycles. Upstairs, there is a wide open living area with a low wooden table and colourful cushions. There is also a cosy kitchen with a warm fireplace.",
          "Phong loves his stilt house because it is very cool in summer. Every evening, his family sits together on the balcony to drink green tea and listen to the sounds of nature."
        ],
        questions: [
          { id: "g6-u2-r1", question: "Where does Phong live?", options: ["In Ha Noi", "In Hoa Binh province", "In Da Nang", "In Hue"], correctIndex: 1, evidence: "My cousin Phong lives in a traditional stilt house in Hoa Binh province.", explanation: "Phong sống trong nhà sàn truyền thống ở tỉnh Hòa Bình." },
          { id: "g6-u2-r2", question: "What is the stilt house made of?", options: ["Brick and glass", "Metal and plastic", "Strong wood and bamboo", "Stone and clay"], correctIndex: 2, evidence: "The house is made of strong wood and bamboo", explanation: "Ngôi nhà được làm từ gỗ chắc chắn và tre." },
          { id: "g6-u2-r3", question: "What does Phong's family keep under the house?", options: ["Books and toys", "Farming tools and bicycles", "Sofas and armchairs", "Clothes and shoes"], correctIndex: 1, evidence: "Under the house, his family keeps farming tools and bicycles.", explanation: "Dưới gầm nhà sàn gia đình để nông cụ và xe đạp." },
          { id: "g6-u2-r4", question: "Why does Phong love his stilt house?", options: ["Because it is very cool in summer", "Because it has a swimming pool", "Because it is near a cinema", "Because it has ten bedrooms"], correctIndex: 0, evidence: "Phong loves his stilt house because it is very cool in summer.", explanation: "Phong thích nhà sàn vì rất mát mẻ vào mùa hè." },
          { id: "g6-u2-r5", question: "Where does his family sit every evening?", options: ["In the garden", "Under the house", "On the balcony", "In the bedroom"], correctIndex: 2, evidence: "Every evening, his family sits together on the balcony to drink green tea", explanation: "Mỗi tối cả nhà ngồi cùng nhau ngoài ban công uống trà xanh." }
        ]
      }
    },
    "g6-u3": {
      unitId: "g6-u3",
      title: "Unit 3: My Friends",
      subtitle: "Cloze Test & Reading Comprehension • 10 câu",
      cloze: {
        title: "Part 1: Cloze Test — My Best Friend Minh",
        passage: "Minh is my best friend at school. He is tall with short black (1) and a bright smile. He is very (2) because he always helps classmates with difficult Maths problems. At break time, we often tell funny stories and (3) a lot. Minh is also very (4); he loves drawing cartoons and making paper planes. This Saturday, we are (5) to the bookshop together.",
        questions: [
          { id: "g6-u3-c1", blank: 1, options: ["hair", "ears", "knees", "feet"], correctIndex: 0, explanation: "'short black hair' nghĩa là mái tóc đen ngắn." },
          { id: "g6-u3-c2", blank: 2, options: ["shy", "kind", "lazy", "boring"], correctIndex: 1, explanation: "Luôn giúp bạn giải toán khó là người tốt bụng (kind)." },
          { id: "g6-u3-c3", blank: 3, options: ["cry", "sleep", "laugh", "shout"], correctIndex: 2, explanation: "Kể chuyện vui và cười rất nhiều (laugh)." },
          { id: "g6-u3-c4", blank: 4, options: ["creative", "careless", "angry", "tired"], correctIndex: 0, explanation: "Thích vẽ hoạt hình và gấp máy bay giấy thể hiện sự sáng tạo (creative)." },
          { id: "g6-u3-c5", blank: 5, options: ["go", "goes", "going", "went"], correctIndex: 2, explanation: "Thì hiện tại tiếp diễn diễn tả kế hoạch: 'we are going'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Summer Camp Friends",
        paragraphs: [
          "Last July, Lan joined an English Summer Camp in Da Lat. On the first day, she met two wonderful friends: Tom from England and Yuki from Japan. Tom is tall with curly blonde hair, and Yuki has round dark eyes.",
          "Tom is confident and sporty. He loves playing basketball and leading team games. Yuki is a bit shy at first, but she is very clever and hardworking. She always helps the group solve puzzles quickly.",
          "During the five-day camp, the three friends cooked meals, sang songs around the campfire, and took many photos. They still send emails to each other every Sunday to practise English."
        ],
        questions: [
          { id: "g6-u3-r1", question: "Where did Lan join the English Summer Camp?", options: ["In Ha Noi", "In Da Lat", "In England", "In Japan"], correctIndex: 1, evidence: "Last July, Lan joined an English Summer Camp in Da Lat.", explanation: "Lan tham gia trại hè Tiếng Anh tại Đà Lạt." },
          { id: "g6-u3-r2", question: "What does Tom look like?", options: ["Short with black hair", "Tall with curly blonde hair", "Tall with brown eyes", "Short with straight hair"], correctIndex: 1, evidence: "Tom is tall with curly blonde hair", explanation: "Tom cao và có mái tóc vàng xoăn." },
          { id: "g6-u3-r3", question: "What is Yuki's personality like?", options: ["Lazy and noisy", "Shy at first, but clever and hardworking", "Confident and sporty", "Funny and careless"], correctIndex: 1, evidence: "Yuki is a bit shy at first, but she is very clever and hardworking.", explanation: "Yuki ban đầu hơi nhút nhát nhưng rất thông minh và chăm chỉ." },
          { id: "g6-u3-r4", question: "How long was the summer camp?", options: ["Three days", "Five days", "One week", "Two weeks"], correctIndex: 1, evidence: "During the five-day camp, the three friends cooked meals", explanation: "Trại hè kéo dài 5 ngày (five-day camp)." },
          { id: "g6-u3-r5", question: "How often do they send emails to each other?", options: ["Every day", "Every Saturday", "Every Sunday", "Once a month"], correctIndex: 2, evidence: "They still send emails to each other every Sunday to practise English.", explanation: "Họ gửi email cho nhau mỗi Chủ nhật để luyện Tiếng Anh." }
        ]
      }
    },
    "g6-u4": {
      unitId: "g6-u4",
      title: "Unit 4: My Neighbourhood",
      subtitle: "Cloze Test & Reading Comprehension • 10 câu",
      cloze: {
        title: "Part 1: Cloze Test — Exploring My Neighbourhood",
        passage: "I love living in my neighbourhood because everything is very (1). There is a big supermarket, a post office, and a quiet (2) with lots of green trees. To get to the library from my house, go (3) along Tran Phu Street and turn left at the traffic lights. My neighbourhood is cleaner and (4) than the busy downtown area. The people here are also very (5) and welcoming.",
        questions: [
          { id: "g6-u4-c1", blank: 1, options: ["convenient", "boring", "polluted", "crowded"], correctIndex: 0, explanation: "Có đủ siêu thị, bưu điện, công viên nên rất tiện lợi (convenient)." },
          { id: "g6-u4-c2", blank: 2, options: ["factory", "park", "highway", "airport"], correctIndex: 1, explanation: "Nơi yên tĩnh có nhiều cây xanh là công viên (park)." },
          { id: "g6-u4-c3", blank: 3, options: ["straight", "round", "heavy", "wide"], correctIndex: 0, explanation: "Cụm chỉ đường: 'go straight along...' (đi thẳng dọc theo)." },
          { id: "g6-u4-c4", blank: 4, options: ["peaceful", "more peaceful", "most peaceful", "peacefully"], correctIndex: 1, explanation: "So sánh hơn với tính từ dài: 'more peaceful than'." },
          { id: "g6-u4-c5", blank: 5, options: ["friendly", "noisy", "expensive", "terrible"], correctIndex: 0, explanation: "'friendly and welcoming' (thân thiện và hiếu khách)." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Hoi An Old Town",
        paragraphs: [
          "Hoi An is a charming historic town in central Viet Nam. Its streets are narrow and peaceful because cars are not allowed in the old town during most of the day.",
          "Visitors love walking past ancient yellow houses, old temples, and small art galleries. There is a famous Japanese Covered Bridge right in the heart of the town.",
          "In the evening, hundreds of colourful silk lanterns light up the river bank. Although Hoi An is smaller than Da Nang, many travellers say it is more relaxing and romantic."
        ],
        questions: [
          { id: "g6-u4-r1", question: "Where is Hoi An located?", options: ["In northern Viet Nam", "In central Viet Nam", "In southern Viet Nam", "On a remote island"], correctIndex: 1, evidence: "Hoi An is a charming historic town in central Viet Nam.", explanation: "Hội An nằm ở miền Trung Việt Nam." },
          { id: "g6-u4-r2", question: "Why are the streets in the old town peaceful?", options: ["Because it always rains", "Because cars are not allowed during most of the day", "Because nobody lives there", "Because there are no shops"], correctIndex: 1, evidence: "Its streets are narrow and peaceful because cars are not allowed in the old town during most of the day.", explanation: "Đường phố yên bình vì ô tô bị cấm hầu hết thời gian trong ngày." },
          { id: "g6-u4-r3", question: "What famous landmark is in the heart of the town?", options: ["A tall tower", "A modern mall", "A famous Japanese Covered Bridge", "A railway station"], correctIndex: 2, evidence: "There is a famous Japanese Covered Bridge right in the heart of the town.", explanation: "Chùa Cầu Nhật Bản nổi tiếng nằm ngay trung tâm thị trấn." },
          { id: "g6-u4-r4", question: "What lights up the river bank in the evening?", options: ["Fireworks", "Hundreds of colourful silk lanterns", "Car headlights", "Campfires"], correctIndex: 1, evidence: "In the evening, hundreds of colourful silk lanterns light up the river bank.", explanation: "Hàng trăm chiếc đèn lồng lụa rực rỡ thắp sáng bờ sông." },
          { id: "g6-u4-r5", question: "How do travellers compare Hoi An with Da Nang?", options: ["Bigger and noisier", "More expensive", "More relaxing and romantic", "More crowded"], correctIndex: 2, evidence: "many travellers say it is more relaxing and romantic.", explanation: "Nhiều du khách nói Hội An thư thái và lãng mạn hơn Đà Nẵng." }
        ]
      }
    },
    "g6-u5": {
      unitId: "g6-u5",
      title: "Unit 5: Natural Wonders of Viet Nam",
      subtitle: "Cloze Test & Reading Comprehension • 10 câu",
      cloze: {
        title: "Part 1: Cloze Test — A Trip to Phu Quoc Island",
        passage: "Phu Quoc is a beautiful (1) in southern Viet Nam. It is famous for its long white sandy (2) and clear blue sea. When you visit in summer, you (3) bring suncream and a hat to protect your skin. You can swim, dive to see colourful coral, and taste fresh seafood at the night (4). Visitors mustn't (5) litter on the beach so it stays clean.",
        questions: [
          { id: "g6-u5-c1", blank: 1, options: ["desert", "island", "mountain", "valley"], correctIndex: 1, explanation: "Phú Quốc là một hòn đảo (island)." },
          { id: "g6-u5-c2", blank: 2, options: ["beaches", "caves", "forests", "waterfalls"], correctIndex: 0, explanation: "'long white sandy beaches' (bãi biển cát trắng dài)." },
          { id: "g6-u5-c3", blank: 3, options: ["mustn't", "must", "aren't", "don't"], correctIndex: 1, explanation: "'must bring' diễn tả sự cần thiết phải mang kem chống nắng và mũ." },
          { id: "g6-u5-c4", blank: 4, options: ["school", "market", "library", "hospital"], correctIndex: 1, explanation: "'night market' (chợ đêm)." },
          { id: "g6-u5-c5", blank: 5, options: ["drop", "eat", "buy", "read"], correctIndex: 0, explanation: "'mustn't drop litter' (không được xả rác)." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Ha Long Bay",
        paragraphs: [
          "Ha Long Bay in Quang Ninh province is one of the most famous natural wonders in Viet Nam. UNESCO recognised it as a World Heritage Site because of its extraordinary beauty.",
          "The bay has more than 1,600 limestone islands and islets rising from emerald green water. Many islands have amazing caves such as Sung Sot Cave and Thien Cung Cave.",
          "Tourists can take a boat cruise to admire the stunning landscape, go kayaking, and enjoy fresh seafood on board. Remember to bring a camera and a light jacket if you visit in winter."
        ],
        questions: [
          { id: "g6-u5-r1", question: "Where is Ha Long Bay located?", options: ["In Quang Binh", "In Quang Ninh province", "In Khanh Hoa", "In Kien Giang"], correctIndex: 1, evidence: "Ha Long Bay in Quang Ninh province is one of the most famous natural wonders in Viet Nam.", explanation: "Vịnh Hạ Long thuộc tỉnh Quảng Ninh." },
          { id: "g6-u5-r2", question: "How many limestone islands and islets are there in Ha Long Bay?", options: ["About 600", "More than 1,600", "Less than 1,000", "Exactly 500"], correctIndex: 1, evidence: "The bay has more than 1,600 limestone islands and islets rising from emerald green water.", explanation: "Vịnh có hơn 1.600 hòn đảo đá vôi lớn nhỏ." },
          { id: "g6-u5-r3", question: "Which caves are mentioned in the text?", options: ["Son Doong and Phong Nha", "Sung Sot Cave and Thien Cung Cave", "Huong Tich and Tam Coc", "Dau Go and Ba Be"], correctIndex: 1, evidence: "Many islands have amazing caves such as Sung Sot Cave and Thien Cung Cave.", explanation: "Bài đọc nhắc đến hang Sửng Sốt và động Thiên Cung." },
          { id: "g6-u5-r4", question: "What activities can tourists do on Ha Long Bay?", options: ["Skiing and climbing", "Take a boat cruise, go kayaking, and enjoy fresh seafood", "Ride camels in the desert", "Visit ancient castles"], correctIndex: 1, evidence: "Tourists can take a boat cruise to admire the stunning landscape, go kayaking, and enjoy fresh seafood on board.", explanation: "Du khách có thể đi du thuyền, chèo thuyền kayak và ăn hải sản tươi." },
          { id: "g6-u5-r5", question: "What should visitors bring if they go in winter?", options: ["Suncream and shorts", "A camera and a light jacket", "A compass and a tent", "A sleeping bag"], correctIndex: 1, evidence: "Remember to bring a camera and a light jacket if you visit in winter.", explanation: "Nên mang máy ảnh và áo khoác nhẹ nếu đi vào mùa đông." }
        ]
      }
    },
    "g6-u6": {
      unitId: "g6-u6",
      title: "Unit 6: Our Tet Holiday",
      subtitle: "Cloze Test & Reading Comprehension • 10 câu",
      cloze: {
        title: "Part 1: Cloze Test — Getting Ready for Tet",
        passage: "Tet is the biggest and most joyful festival in Viet Nam. Before Tet, families clean and (1) their houses with peach flowers or apricot blossoms. Everyone buys new clothes and prepares special (2) like banh chung and spring rolls. On New Year's Eve, people gather to watch bright (3) in the sky. During Tet, children (4) say bad words; they should greet elders politely to receive lucky money in (5) envelopes.",
        questions: [
          { id: "g6-u6-c1", blank: 1, options: ["decorate", "break", "forget", "close"], correctIndex: 0, explanation: "'decorate their houses' (trang trí nhà cửa)." },
          { id: "g6-u6-c2", blank: 2, options: ["furniture", "food", "books", "clothes"], correctIndex: 1, explanation: "Bánh chưng và nem rán là món ăn đặc biệt (special food)." },
          { id: "g6-u6-c3", blank: 3, options: ["fireworks", "homework", "rubbish", "umbrellas"], correctIndex: 0, explanation: "'watch bright fireworks' (xem pháo hoa rực rỡ)." },
          { id: "g6-u6-c4", blank: 4, options: ["should", "shouldn't", "must", "can"], correctIndex: 1, explanation: "Ngày Tết trẻ em không nên nói lời xấu ('shouldn't say bad words')." },
          { id: "g6-u6-c5", blank: 5, options: ["black", "grey", "red", "brown"], correctIndex: 2, explanation: "Tiền lì xì được đựng trong phong bao màu đỏ (red envelopes)." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — New Year Around the World",
        paragraphs: [
          "People around the world welcome the New Year in many interesting ways. In Viet Nam, Tet usually takes place in late January or early February, and families enjoy a warm reunion.",
          "In Japan, people ring temple bells 108 times at midnight to welcome a peaceful year. On New Year's Day, Japanese families eat special dishes and send colourful greeting cards to friends.",
          "In Spain, there is a fun tradition: at midnight on December 31st, people eat twelve grapes—one for each chime of the clock—to bring good luck for all twelve months of the new year."
        ],
        questions: [
          { id: "g6-u6-r1", question: "When does Tet usually take place in Viet Nam?", options: ["In March", "In late January or early February", "In December", "In April"], correctIndex: 1, evidence: "In Viet Nam, Tet usually takes place in late January or early February", explanation: "Tết Việt Nam thường diễn ra vào cuối tháng 1 hoặc đầu tháng 2." },
          { id: "g6-u6-r2", question: "How many times do Japanese people ring temple bells at midnight?", options: ["12 times", "50 times", "100 times", "108 times"], correctIndex: 3, evidence: "In Japan, people ring temple bells 108 times at midnight to welcome a peaceful year.", explanation: "Ở Nhật Bản, chuông chùa được đánh 108 tiếng lúc nửa đêm." },
          { id: "g6-u6-r3", question: "What do Japanese families send to friends on New Year's Day?", options: ["Red envelopes", "Twelve grapes", "Colourful greeting cards", "Peach flowers"], correctIndex: 2, evidence: "Japanese families eat special dishes and send colourful greeting cards to friends.", explanation: "Họ gửi thiệp chúc mừng đầy màu sắc cho bạn bè." },
          { id: "g6-u6-r4", question: "What do people in Spain eat at midnight on December 31st?", options: ["Rice cakes", "Twelve grapes", "Apples", "Noodles"], correctIndex: 1, evidence: "people eat twelve grapes—one for each chime of the clock—to bring good luck", explanation: "Người Tây Ban Nha ăn 12 quả nho lúc giao thừa." },
          { id: "g6-u6-r5", question: "Why do Spanish people eat twelve grapes?", options: ["To stay full", "To bring good luck for all twelve months", "Because grapes are cheap", "To celebrate summer"], correctIndex: 1, evidence: "to bring good luck for all twelve months of the new year.", explanation: "Để cầu may mắn cho cả 12 tháng trong năm mới." }
        ]
      }
    },
    "g6-u7": {
      unitId: "g6-u7",
      title: "Unit 7: Television",
      subtitle: "Cloze Test & Reading Comprehension • 10 câu",
      cloze: {
        title: "Part 1: Cloze Test — Smart TV Habits",
        passage: "Television is a popular source of entertainment (1) education. Children love watching funny (2) and exciting talent shows at weekends. However, we should choose good (3) carefully. Watching too much TV is bad for our eyes, (4) we should turn off the TV after two hours. Instead, we can read books (5) play outdoor games with friends.",
        questions: [
          { id: "g6-u7-c1", blank: 1, options: ["and", "but", "so", "because"], correctIndex: 0, explanation: "Liên từ 'and' nối hai danh từ song song: giải trí và giáo dục." },
          { id: "g6-u7-c2", blank: 2, options: ["cartoons", "bicycles", "islands", "pencils"], correctIndex: 0, explanation: "Trẻ em thích xem phim hoạt hình vui nhộn (funny cartoons)." },
          { id: "g6-u7-c3", blank: 3, options: ["channels", "programmes", "viewers", "characters"], correctIndex: 1, explanation: "'choose good programmes carefully' (chọn chương trình hay cẩn thận)." },
          { id: "g6-u7-c4", blank: 4, options: ["but", "or", "so", "although"], correctIndex: 2, explanation: "'so' (vì vậy) chỉ kết quả." },
          { id: "g6-u7-c5", blank: 5, options: ["or", "so", "but", "because"], correctIndex: 0, explanation: "'read books or play outdoor games' (đọc sách hoặc chơi trò chơi ngoài trời)." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Let's Learn Science!",
        paragraphs: [
          "Let's Learn Science is a popular educational TV programme for primary and secondary students. It is broadcast on Channel 4 every Saturday morning at nine o'clock.",
          "The show is hosted by Professor Minh, a cheerful scientist who explains difficult ideas in a very simple and funny way. Each episode lasts thirty minutes and includes two safe experiments that kids can try at home.",
          "Last week's episode showed how to make a mini volcano using vinegar and baking soda. Thousands of young viewers sent photos of their experiments to the studio."
        ],
        questions: [
          { id: "g6-u7-r1", question: "What kind of programme is Let's Learn Science?", options: ["A comedy", "A talent show", "An educational TV programme", "A sports show"], correctIndex: 2, evidence: "Let's Learn Science is a popular educational TV programme for primary and secondary students.", explanation: "Đây là chương trình truyền hình giáo dục nổi tiếng." },
          { id: "g6-u7-r2", question: "When is the programme broadcast?", options: ["Every Friday at 8:00", "Every Saturday morning at 9:00", "Every Sunday evening", "Every Monday morning"], correctIndex: 1, evidence: "It is broadcast on Channel 4 every Saturday morning at nine o'clock.", explanation: "Chương trình phát sóng trên Kênh 4 mỗi sáng thứ Bảy lúc 9 giờ." },
          { id: "g6-u7-r3", question: "Who hosts the show?", options: ["A famous singer", "Professor Minh", "A student", "A cartoon dog"], correctIndex: 1, evidence: "The show is hosted by Professor Minh, a cheerful scientist", explanation: "Người dẫn chương trình là Giáo sư Minh." },
          { id: "g6-u7-r4", question: "How long does each episode last?", options: ["15 minutes", "20 minutes", "30 minutes", "60 minutes"], correctIndex: 2, evidence: "Each episode lasts thirty minutes and includes two safe experiments", explanation: "Mỗi tập kéo dài 30 phút." },
          { id: "g6-u7-r5", question: "What did last week's episode show how to make?", options: ["A paper plane", "A mini volcano", "A wooden bridge", "A robot"], correctIndex: 1, evidence: "Last week's episode showed how to make a mini volcano using vinegar and baking soda.", explanation: "Tập tuần trước hướng dẫn làm núi lửa mini bằng giấm và muối nở." }
        ]
      }
    },
    "g6-u8": {
      unitId: "g6-u8",
      title: "Unit 8: Sports and Games",
      subtitle: "Cloze Test & Reading Comprehension • 10 câu",
      cloze: {
        title: "Part 1: Cloze Test — School Sports Day",
        passage: "Last Sunday, our school (1) its annual Sports Day in the stadium. Hundreds of students joined different sports like football, badminton, and table (2). My class played very well and (3) first prize in the relay race! Everyone cheered loudly (4) our runners crossed the finish line. Although I felt tired, I (5) a fantastic day.",
        questions: [
          { id: "g6-u8-c1", blank: 1, options: ["hold", "held", "holds", "holding"], correctIndex: 1, explanation: "'Last Sunday' dùng thì quá khứ đơn: 'held' (đã tổ chức)." },
          { id: "g6-u8-c2", blank: 2, options: ["chess", "karate", "tennis", "aerobics"], correctIndex: 2, explanation: "'table tennis' (bóng bàn)." },
          { id: "g6-u8-c3", blank: 3, options: ["won", "win", "wins", "winning"], correctIndex: 0, explanation: "Quá khứ đơn của 'win' là 'won'." },
          { id: "g6-u8-c4", blank: 4, options: ["when", "where", "who", "what"], correctIndex: 0, explanation: "'when our runners crossed the finish line' (khi các vận động viên về đích)." },
          { id: "g6-u8-c5", blank: 5, options: ["have", "has", "had", "having"], correctIndex: 2, explanation: "Quá khứ đơn: 'I had a fantastic day'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Pelé, the King of Football",
        paragraphs: [
          "Pelé is widely regarded as one of the greatest football players of all time. He was born in Brazil in 1940 into a poor family, and as a boy he often practised football with a sock stuffed with paper.",
          "His father taught him how to play, and Pelé joined his first professional club when he was only fifteen years old. In 1958, at the age of seventeen, he helped Brazil win its first World Cup.",
          "During his amazing career, Pelé won three World Cups and scored more than 1,200 goals. Fans around the world still remember him for his skill, speed, and love for the game."
        ],
        questions: [
          { id: "g6-u8-r1", question: "Where and when was Pelé born?", options: ["In England in 1950", "In Brazil in 1940", "In Spain in 1945", "In France in 1958"], correctIndex: 1, evidence: "He was born in Brazil in 1940 into a poor family", explanation: "Pelé sinh tại Brazil năm 1940." },
          { id: "g6-u8-r2", question: "Who taught Pelé how to play football?", options: ["His uncle", "His teacher", "His father", "His brother"], correctIndex: 2, evidence: "His father taught him how to play", explanation: "Chính cha ông đã dạy ông chơi bóng đá." },
          { id: "g6-u8-r3", question: "How old was Pelé when he joined his first professional club?", options: ["12 years old", "15 years old", "17 years old", "20 years old"], correctIndex: 1, evidence: "Pelé joined his first professional club when he was only fifteen years old.", explanation: "Ông gia nhập câu lạc bộ chuyên nghiệp đầu tiên năm 15 tuổi." },
          { id: "g6-u8-r4", question: "When did Pelé help Brazil win its first World Cup?", options: ["In 1940", "In 1955", "In 1958", "In 1970"], correctIndex: 2, evidence: "In 1958, at the age of seventeen, he helped Brazil win its first World Cup.", explanation: "Năm 1958, ở tuổi 17, ông giúp Brazil vô địch World Cup lần đầu." },
          { id: "g6-u8-r5", question: "How many World Cups did Pelé win during his career?", options: ["One", "Two", "Three", "Four"], correctIndex: 2, evidence: "During his amazing career, Pelé won three World Cups and scored more than 1,200 goals.", explanation: "Pelé đã giành 3 chức vô địch World Cup trong sự nghiệp." }
        ]
      }
    },
    "g6-u9": {
      unitId: "g6-u9",
      title: "Unit 9: Cities of the World",
      subtitle: "Cloze Test & Reading Comprehension • 10 câu",
      cloze: {
        title: "Part 1: Cloze Test — A Postcard from Sydney",
        passage: "Dear Mai, I'm having a wonderful time in Sydney, Australia! The weather is sunny and warm. Yesterday we visited the Sydney Opera House, (1) is the most famous landmark here. Today we took a ferry across the blue (2) and walked on Bondi Beach. The seafood is delicious, and (3) hotel is very comfortable. How is (4) holiday in Da Nang? See you soon! Best, (5) friend, Nam.",
        questions: [
          { id: "g6-u9-c1", blank: 1, options: ["which", "who", "where", "when"], correctIndex: 0, explanation: "Đại từ quan hệ 'which' thay cho địa danh Sydney Opera House." },
          { id: "g6-u9-c2", blank: 2, options: ["harbour", "desert", "mountain", "forest"], correctIndex: 0, explanation: "Đi phà qua bến cảng xanh biếc (blue harbour)." },
          { id: "g6-u9-c3", blank: 3, options: ["we", "us", "our", "ours"], correctIndex: 2, explanation: "Tính từ sở hữu đứng trước danh từ 'hotel': 'our hotel'." },
          { id: "g6-u9-c4", blank: 4, options: ["you", "your", "yours", "yourself"], correctIndex: 1, explanation: "Tính từ sở hữu trước 'holiday': 'your holiday'." },
          { id: "g6-u9-c5", blank: 5, options: ["Your", "Yours", "You", "Me"], correctIndex: 0, explanation: "'Your friend, Nam' (Bạn của cậu, Nam)." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Amazing Tokyo",
        paragraphs: [
          "Tokyo is the lively capital city of Japan. It is famous for blending ancient traditions with ultra-modern technology. Visitors can see peaceful wooden temples right next to towering glass skyscrapers.",
          "Getting around Tokyo is very easy because its trains and subways are clean, fast, and always on time. In spring, local people and tourists gather in Ueno Park to admire beautiful pink cherry blossoms.",
          "Tokyo is also a paradise for food lovers. From fresh sushi and hot ramen noodles to sweet street snacks, there is something tasty on every corner."
        ],
        questions: [
          { id: "g6-u9-r1", question: "What is Tokyo famous for blending?", options: ["Mountains and deserts", "Ancient traditions with ultra-modern technology", "Beaches and caves", "Farms and factories"], correctIndex: 1, evidence: "It is famous for blending ancient traditions with ultra-modern technology.", explanation: "Tokyo nổi tiếng với sự kết hợp giữa truyền thống cổ xưa và công nghệ siêu hiện đại." },
          { id: "g6-u9-r2", question: "Why is getting around Tokyo very easy?", options: ["Because there are no cars", "Because its trains and subways are clean, fast, and always on time", "Because the city is tiny", "Because taxis are free"], correctIndex: 1, evidence: "Getting around Tokyo is very easy because its trains and subways are clean, fast, and always on time.", explanation: "Tàu hỏa và tàu điện ngầm sạch, nhanh và luôn đúng giờ." },
          { id: "g6-u9-r3", question: "Where do people gather in spring to see cherry blossoms?", options: ["At the harbour", "In Ueno Park", "At the airport", "In a palace"], correctIndex: 1, evidence: "In spring, local people and tourists gather in Ueno Park to admire beautiful pink cherry blossoms.", explanation: "Mùa xuân mọi người tụ họp ở Công viên Ueno ngắm hoa anh đào." },
          { id: "g6-u9-r4", question: "Which foods are mentioned in the last paragraph?", options: ["Pizza and burgers", "Pho and banh mi", "Fresh sushi, hot ramen noodles, and sweet street snacks", "Roast chicken and soup"], correctIndex: 2, evidence: "From fresh sushi and hot ramen noodles to sweet street snacks, there is something tasty on every corner.", explanation: "Bài đọc nhắc đến sushi tươi, mì ramen nóng và đồ ăn vặt đường phố." },
          { id: "g6-u9-r5", question: "What kind of city is Tokyo described as in the first sentence?", options: ["A quiet village", "A lively capital city", "A cold mountain town", "A small port"], correctIndex: 1, evidence: "Tokyo is the lively capital city of Japan.", explanation: "Tokyo được miêu tả là thủ đô sôi động của Nhật Bản." }
        ]
      }
    },
    "g6-u10": {
      unitId: "g6-u10",
      title: "Unit 10: Our Houses in the Future",
      subtitle: "Cloze Test & Reading Comprehension • 10 câu",
      cloze: {
        title: "Part 1: Cloze Test — My Dream Eco-Villa",
        passage: "In the future, I (1) live in a hi-tech villa by the sea. It will use solar energy, so it (2) pollute the air. Inside the house, there will be smart (3) like a robot cleaner and a wireless TV. We (4) have a flying car on the roof to visit friends quickly. Life in my dream house will (5) very comfortable and green.",
        questions: [
          { id: "g6-u10-c1", blank: 1, options: ["will", "am", "was", "did"], correctIndex: 0, explanation: "Thì tương lai đơn với 'In the future': 'I will live'." },
          { id: "g6-u10-c2", blank: 2, options: ["will", "won't", "isn't", "didn't"], correctIndex: 1, explanation: "Dùng năng lượng mặt trời nên sẽ không gây ô nhiễm ('won't pollute')." },
          { id: "g6-u10-c3", blank: 3, options: ["appliances", "animals", "subjects", "rivers"], correctIndex: 0, explanation: "'smart appliances' (thiết bị gia dụng thông minh)." },
          { id: "g6-u10-c4", blank: 4, options: ["might", "are", "were", "have"], correctIndex: 0, explanation: "'We might have...' (Chúng tôi có thể sẽ có...) diễn tả khả năng tương lai." },
          { id: "g6-u10-c5", blank: 5, options: ["is", "are", "be", "being"], correctIndex: 2, explanation: "Sau 'will' dùng động từ nguyên mẫu 'be'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Living Under the Ocean",
        paragraphs: [
          "Some architects believe that in the year 2080, people might live in underwater apartments under the ocean. Each apartment will have thick glass walls so families can watch colourful fish swim past every day.",
          "Special solar stations floating on the water surface will send clean electricity down to the homes. Smart appliances will cook healthy meals and recycle fresh water automatically.",
          "Children will travel to underwater schools in fast electric submarines. Although living under the sea sounds unusual, it could help solve the problem of crowded cities on land."
        ],
        questions: [
          { id: "g6-u10-r1", question: "Where do some architects think people might live in 2080?", options: ["On Mars", "In underwater apartments", "In tree houses", "In deserts"], correctIndex: 1, evidence: "Some architects believe that in the year 2080, people might live in underwater apartments under the ocean.", explanation: "Một số kiến trúc sư tin rằng năm 2080 con người có thể sống trong căn hộ dưới đại dương." },
          { id: "g6-u10-r2", question: "Why will the underwater apartments have thick glass walls?", options: ["To keep out rain", "So families can watch colourful fish swim past", "To make them warmer", "To save money"], correctIndex: 1, evidence: "Each apartment will have thick glass walls so families can watch colourful fish swim past every day.", explanation: "Tường kính dày giúp gia đình ngắm cá đầy màu sắc bơi qua mỗi ngày." },
          { id: "g6-u10-r3", question: "How will the homes get clean electricity?", options: ["From coal", "From floating solar stations on the water surface", "From wind turbines underground", "From batteries only"], correctIndex: 1, evidence: "Special solar stations floating on the water surface will send clean electricity down to the homes.", explanation: "Các trạm năng lượng mặt trời nổi trên mặt nước sẽ truyền điện sạch xuống." },
          { id: "g6-u10-r4", question: "How will children travel to underwater schools?", options: ["By flying car", "By fast electric submarines", "By bicycle", "By train"], correctIndex: 1, evidence: "Children will travel to underwater schools in fast electric submarines.", explanation: "Trẻ em sẽ đi học bằng tàu ngầm điện tốc độ cao." },
          { id: "g6-u10-r5", question: "What problem could underwater living help solve?", options: ["Cold weather", "Crowded cities on land", "Lack of fish", "Traffic in the sky"], correctIndex: 1, evidence: "it could help solve the problem of crowded cities on land.", explanation: "Nó có thể giúp giải quyết tình trạng thành phố đông đúc trên đất liền." }
        ]
      }
    },
    "g6-u11": {
      unitId: "g6-u11",
      title: "Unit 11: Our Greener World",
      subtitle: "Cloze Test & Reading Comprehension • 10 câu",
      cloze: {
        title: "Part 1: Cloze Test — Simple Ways to Go Green",
        passage: "Protecting the environment is everyone's job. If we (1) plastic bags less, there will be less rubbish in the ocean. Always bring a (2) bag when you go shopping. At home, turn off the lights when you leave a room to (3) electricity. If students (4) more trees in the schoolyard, the school (5) be cooler and greener.",
        questions: [
          { id: "g6-u11-c1", blank: 1, options: ["use", "used", "will use", "using"], correctIndex: 0, explanation: "Câu điều kiện loại 1: mệnh đề If dùng thì hiện tại đơn ('If we use')." },
          { id: "g6-u11-c2", blank: 2, options: ["reusable", "broken", "heavy", "noisy"], correctIndex: 0, explanation: "'reusable bag' (túi có thể tái sử dụng)." },
          { id: "g6-u11-c3", blank: 3, options: ["waste", "save", "throw", "burn"], correctIndex: 1, explanation: "'save electricity' (tiết kiệm điện)." },
          { id: "g6-u11-c4", blank: 4, options: ["plant", "planted", "will plant", "planting"], correctIndex: 0, explanation: "Câu điều kiện loại 1: 'If students plant...'." },
          { id: "g6-u11-c5", blank: 5, options: ["will", "was", "did", "is"], correctIndex: 0, explanation: "Mệnh đề chính câu điều kiện loại 1 dùng 'will + V': 'will be'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Green Saturday at Le Loi School",
        paragraphs: [
          "Every first Saturday of the month, students at Le Loi Secondary School take part in Green Saturday. They bring old newspapers, plastic bottles, and used cans from home to the school recycling corner.",
          "In exchange for ten plastic bottles, a student receives a small potted plant or a recycled notebook. Last month, the school collected over 1,500 bottles and raised money to buy new recycling bins for every classroom.",
          "The principal says that if young people build green habits early, our planet will become much cleaner and healthier in the future."
        ],
        questions: [
          { id: "g6-u11-r1", question: "When does Green Saturday take place?", options: ["Every Sunday", "Every first Saturday of the month", "Once a year", "Every Monday"], correctIndex: 1, evidence: "Every first Saturday of the month, students at Le Loi Secondary School take part in Green Saturday.", explanation: "Sự kiện diễn ra vào thứ Bảy đầu tiên của mỗi tháng." },
          { id: "g6-u11-r2", question: "What do students bring to the school recycling corner?", options: ["Old toys and shoes", "Old newspapers, plastic bottles, and used cans", "Food and drinks", "Chairs and desks"], correctIndex: 1, evidence: "They bring old newspapers, plastic bottles, and used cans from home to the school recycling corner.", explanation: "Học sinh mang báo cũ, chai nhựa và lon đã dùng." },
          { id: "g6-u11-r3", question: "What does a student get for ten plastic bottles?", options: ["A new bicycle", "A small potted plant or a recycled notebook", "A school bag", "A cinema ticket"], correctIndex: 1, evidence: "In exchange for ten plastic bottles, a student receives a small potted plant or a recycled notebook.", explanation: "Đổi 10 chai nhựa lấy một chậu cây nhỏ hoặc quyển vở tái chế." },
          { id: "g6-u11-r4", question: "How many bottles did the school collect last month?", options: ["500", "1,000", "Over 1,500", "2,500"], correctIndex: 2, evidence: "Last month, the school collected over 1,500 bottles", explanation: "Tháng trước trường đã thu gom hơn 1.500 chai nhựa." },
          { id: "g6-u11-r5", question: "What did the school buy with the money raised?", options: ["New computers", "New recycling bins for every classroom", "Sports equipment", "School uniforms"], correctIndex: 1, evidence: "raised money to buy new recycling bins for every classroom.", explanation: "Trường dùng tiền gây quỹ mua thùng rác tái chế mới cho mỗi lớp." }
        ]
      }
    },
    "g6-u12": {
      unitId: "g6-u12",
      title: "Unit 12: Robots",
      subtitle: "Cloze Test & Reading Comprehension • 10 câu",
      cloze: {
        title: "Part 1: Cloze Test — Helpful Robots Today",
        passage: "Robots are becoming smarter every year. Today, home robots can (1) the floors and do the dishes to help busy families. In factories, worker robots are the (2) helpers because they can lift very heavy machines. Doctor robots help look (3) sick people in modern hospitals. In the future, robots (4) even understand human feelings, but they will never replace (5) teachers and parents.",
        questions: [
          { id: "g6-u12-c1", blank: 1, options: ["clean", "cleaned", "cleaning", "cleans"], correctIndex: 0, explanation: "Sau động từ khuyết thiếu 'can' dùng động từ nguyên mẫu 'clean'." },
          { id: "g6-u12-c2", blank: 2, options: ["strong", "stronger", "strongest", "strongly"], correctIndex: 2, explanation: "So sánh nhất với 'the': 'the strongest helpers'." },
          { id: "g6-u12-c3", blank: 3, options: ["after", "at", "up", "for"], correctIndex: 0, explanation: "Cụm động từ 'look after' nghĩa là chăm sóc." },
          { id: "g6-u12-c4", blank: 4, options: ["might", "were", "did", "have"], correctIndex: 0, explanation: "'might even understand' (thậm chí có thể hiểu)." },
          { id: "g6-u12-c5", blank: 5, options: ["human", "plastic", "wooden", "wireless"], correctIndex: 0, explanation: "Rô bốt không thể thay thế thầy cô và bố mẹ con người ('human')." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Meet Robo-Helper!",
        paragraphs: [
          "At the Science Exhibition in Ha Noi, a group of Grade 6 students introduced their invention called Robo-Helper. It is 60 centimetres tall and moves smoothly on four small wheels.",
          "Robo-Helper can pick up rubbish in classrooms, carry light books to the library, and remind students to drink water. It speaks both Vietnamese and English clearly.",
          "The students spent three months building and testing the robot with their IT teacher. They hope Robo-Helper will inspire more kids to love science and engineering."
        ],
        questions: [
          { id: "g6-u12-r1", question: "Who invented Robo-Helper?", options: ["A factory team", "A group of Grade 6 students", "University professors", "A Japanese company"], correctIndex: 1, evidence: "a group of Grade 6 students introduced their invention called Robo-Helper.", explanation: "Một nhóm học sinh lớp 6 đã giới thiệu phát minh Robo-Helper." },
          { id: "g6-u12-r2", question: "How tall is Robo-Helper?", options: ["40 centimetres", "50 centimetres", "60 centimetres", "100 centimetres"], correctIndex: 2, evidence: "It is 60 centimetres tall and moves smoothly on four small wheels.", explanation: "Rô bốt cao 60 cm." },
          { id: "g6-u12-r3", question: "Which of the following can Robo-Helper do?", options: ["Cook dinner", "Pick up rubbish and carry light books", "Repair satellites", "Drive a bus"], correctIndex: 1, evidence: "Robo-Helper can pick up rubbish in classrooms, carry light books to the library, and remind students to drink water.", explanation: "Nó có thể nhặt rác, mang sách nhẹ và nhắc học sinh uống nước." },
          { id: "g6-u12-r4", question: "What languages can Robo-Helper speak?", options: ["Only English", "Only Vietnamese", "Both Vietnamese and English", "French and English"], correctIndex: 2, evidence: "It speaks both Vietnamese and English clearly.", explanation: "Rô bốt nói rõ cả tiếng Việt và tiếng Anh." },
          { id: "g6-u12-r5", question: "How long did the students spend building and testing it?", options: ["One month", "Two months", "Three months", "Six months"], correctIndex: 2, evidence: "The students spent three months building and testing the robot with their IT teacher.", explanation: "Các bạn dành 3 tháng để chế tạo và thử nghiệm." }
        ]
      }
    }
  };

  global.READING_DATA = Object.assign(global.READING_DATA || {}, READING_DATA);
})(typeof window !== "undefined" ? window : globalThis);
