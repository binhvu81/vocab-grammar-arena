(function (global) {
  "use strict";

  const READING_DATA = {
    "g9-u1": {
      unitId: "g9-u1",
      title: "Unit 1: Local Community",
      subtitle: "Đọc điền từ & Đọc hiểu chuẩn đề thi vào 10 — Cộng đồng địa phương",
      cloze: {
        title: "Part 1: Cloze Test — Preserving Traditional Craft Villages",
        passage: "Across Viet Nam, traditional craft villages have preserved centuries-old skills passed (1) _____ from generation to generation. In Bat Trang Pottery Village near Ha Noi, skilled artisans shape local clay into delicate vases, tea sets, and bowls. However, many craft villages today face fierce competition from cheap factory-made products, making it hard for young artisans to earn a stable (2) _____. To keep these handicrafts alive, local communities are combining traditional artistry (3) _____ modern designs and experiential tourism. Visitors can now try painting their own ceramic cups and learn directly from village elders. When tourists purchase authentic handmade souvenirs, they help protect a precious part of Viet Nam's cultural (4) _____ and support local families to carry (5) _____ their proud crafts.",
        questions: [
          { id: "g9u1-c1", blank: 1, options: ["down", "off", "out", "up"], correctIndex: 0, explanation: "Cụm động từ 'pass down' (truyền lại từ đời này sang đời khác)." },
          { id: "g9u1-c2", blank: 2, options: ["living", "hobby", "habit", "journey"], correctIndex: 0, explanation: "Cụm cố định 'earn a living' (kiếm sống)." },
          { id: "g9u1-c3", blank: 3, options: ["with", "to", "for", "from"], correctIndex: 0, explanation: "Cấu trúc 'combine A with B' (kết hợp A với B)." },
          { id: "g9u1-c4", blank: 4, options: ["heritage", "traffic", "pollution", "facility"], correctIndex: 0, explanation: "Di sản văn hóa là 'cultural heritage'." },
          { id: "g9u1-c5", blank: 5, options: ["on", "away", "back", "down"], correctIndex: 0, explanation: "Cụm động từ 'carry on' (tiếp tục duy trì)." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Everyday Community Helpers",
        paragraphs: [
          "A strong neighbourhood does not rely solely on modern buildings; it thrives because of the dedicated community helpers who keep daily life running smoothly. From sanitation workers who sweep the streets before dawn to firefighters on standby day and night, their quiet efforts often go unnoticed.",
          "In Bien Hoa City, a group of retired teachers and university students recently formed a free weekend tutoring centre inside their ward's cultural house. Every Saturday and Sunday, they help disadvantaged children review Maths and English while teaching them practical life skills.",
          "Whenever neighbours wonder how to make their area safer and cleaner, the answer begins with small acts of cooperation—sorting household rubbish, greeting delivery workers kindly, and looking out for elderly residents living alone."
        ],
        questions: [
          { id: "g9u1-q1", question: "According to the passage, what makes a neighbourhood truly thrive?", options: ["Only tall modern buildings", "Dedicated community helpers who keep daily life running smoothly", "Large shopping centres", "Wide highways"], correctIndex: 1, evidence: "it thrives because of the dedicated community helpers who keep daily life running smoothly.", explanation: "Khu phố phát triển nhờ những người phục vụ cộng đồng tận tụy." },
          { id: "g9u1-q2", question: "When do sanitation workers sweep the streets?", options: ["At noon", "In the late evening", "Before dawn", "Only on Sundays"], correctIndex: 2, evidence: "sanitation workers who sweep the streets before dawn", explanation: "Công nhân vệ sinh quét dọn đường phố từ trước bình minh." },
          { id: "g9u1-q3", question: "Who formed the free weekend tutoring centre in Bien Hoa City?", options: ["Local police officers", "Retired teachers and university students", "Factory workers", "Foreign tourists"], correctIndex: 1, evidence: "a group of retired teachers and university students recently formed a free weekend tutoring centre inside their ward's cultural house.", explanation: "Nhóm giáo viên về hưu và sinh viên đại học." },
          { id: "g9u1-q4", question: "Where is the weekend tutoring centre held?", options: ["At a primary school", "Inside the ward's cultural house", "At a coffee shop", "In a public park"], correctIndex: 1, evidence: "inside their ward's cultural house.", explanation: "Bên trong nhà văn hóa của phường." },
          { id: "g9u1-q5", question: "What is the main message of paragraph 3?", options: ["Only the government can clean a city", "A safer, cleaner neighbourhood starts with small acts of cooperation", "Delivery workers should work faster", "Elderly residents should move away"], correctIndex: 1, evidence: "the answer begins with small acts of cooperation—sorting household rubbish, greeting delivery workers kindly, and looking out for elderly residents living alone.", explanation: "Môi trường sống an toàn và sạch đẹp bắt đầu từ những hành động hợp tác nhỏ của mỗi người dân." }
        ]
      }
    },
    "g9-u2": {
      unitId: "g9-u2",
      title: "Unit 2: City Life",
      subtitle: "Đọc điền từ & Đọc hiểu chuẩn đề thi vào 10 — Cuộc sống đô thị",
      cloze: {
        title: "Part 1: Cloze Test — Building Liveable Cities",
        passage: "More than half of the world's population now lives in urban areas, and the faster cities grow, the (1) _____ complex their challenges become. Heavy traffic congestion during rush hour not only wastes commuters' time (2) _____ also releases harmful exhaust fumes into the air. Moreover, high housing prices and a lack of green spaces can make city life feel stressful. To turn bustling metropolises into truly (3) _____ places, urban planners are expanding metro networks, planting rooftop gardens, and creating pedestrian-only zones downtown. The more convenient public transport becomes, the (4) _____ private motorbikes people will need to drive, resulting in cleaner air and safer streets for (5) _____.",
        questions: [
          { id: "g9u2-c1", blank: 1, options: ["more", "most", "much", "less"], correctIndex: 0, explanation: "So sánh kép 'The + so sánh hơn ..., the + so sánh hơn ...': 'the more complex'." },
          { id: "g9u2-c2", blank: 2, options: ["but", "and", "or", "so"], correctIndex: 0, explanation: "Cấu trúc cố định 'not only ... but also ...'." },
          { id: "g9u2-c3", blank: 3, options: ["liveable", "polluted", "crowded", "noisy"], correctIndex: 0, explanation: "Thành phố đáng sống là 'liveable places'." },
          { id: "g9u2-c4", blank: 4, options: ["fewer", "less", "many", "much"], correctIndex: 0, explanation: "'private motorbikes' đếm được số nhiều -> so sánh kép giảm dần dùng 'the fewer'." },
          { id: "g9u2-c5", blank: 5, options: ["everyone", "nobody", "nothing", "nowhere"], correctIndex: 0, explanation: "Đường phố an toàn hơn cho tất cả mọi người ('everyone')." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Ho Chi Minh City's Metro Line 1",
        paragraphs: [
          "For years, commuters in Ho Chi Minh City struggled with crowded roads and long delays during peak hours. The launch of Metro Line 1, connecting Ben Thanh Market in the city centre to Suoi Tien Theme Park in Thu Duc City, marks a historic step toward modern urban transport.",
          "Running smoothly along nearly 20 kilometres with 14 stations—three underground and eleven elevated—the electric train can carry hundreds of passengers in air-conditioned comfort while cutting travel time dramatically. Passengers can also connect easily to electric feeder buses right outside the stations.",
          "Urban experts believe that as more metro lines are completed in the coming decade, the city will reduce traffic jams, lower air pollution, and become far more convenient for both daily commuters and international visitors."
        ],
        questions: [
          { id: "g9u2-q1", question: "Which two areas does Metro Line 1 connect?", options: ["District 7 and Cu Chi", "Ben Thanh Market and Suoi Tien Theme Park", "Tan Son Nhat Airport and Vung Tau", "Bien Hoa and Can Tho"], correctIndex: 1, evidence: "connecting Ben Thanh Market in the city centre to Suoi Tien Theme Park in Thu Duc City", explanation: "Tuyến Metro số 1 kết nối Chợ Bến Thành và Công viên Suối Tiên." },
          { id: "g9u2-q2", question: "How many stations does Metro Line 1 have in total?", options: ["3", "11", "14", "20"], correctIndex: 2, evidence: "nearly 20 kilometres with 14 stations—three underground and eleven elevated", explanation: "Tổng cộng 14 nhà ga (3 ga ngầm và 11 ga trên cao)." },
          { id: "g9u2-q3", question: "How can passengers continue their journey outside the stations?", options: ["By ferry", "By connecting to electric feeder buses", "By horse cart", "By cable car"], correctIndex: 1, evidence: "Passengers can also connect easily to electric feeder buses right outside the stations.", explanation: "Hành khách kết nối dễ dàng với xe buýt điện trung chuyển ngay ngoài nhà ga." },
          { id: "g9u2-q4", question: "What is one benefit of the electric train mentioned in paragraph 2?", options: ["It is completely free forever", "It cuts travel time dramatically in air-conditioned comfort", "It carries cars as well", "It runs only at night"], correctIndex: 1, evidence: "the electric train can carry hundreds of passengers in air-conditioned comfort while cutting travel time dramatically.", explanation: "Chở hàng trăm hành khách trong khoang máy lạnh và rút ngắn thời gian di chuyển đáng kể." },
          { id: "g9u2-q5", question: "What do urban experts predict as more metro lines are built?", options: ["More traffic jams", "Higher fuel use", "Less traffic congestion and lower air pollution", "Fewer tourists"], correctIndex: 2, evidence: "the city will reduce traffic jams, lower air pollution, and become far more convenient", explanation: "Giảm ùn tắc giao thông và giảm ô nhiễm không khí." }
        ]
      }
    },
    "g9-u3": {
      unitId: "g9-u3",
      title: "Unit 3: Healthy Living for Teens",
      subtitle: "Đọc điền từ & Đọc hiểu chuẩn đề thi vào 10 — Sức khỏe tuổi teen",
      cloze: {
        title: "Part 1: Cloze Test — Mastering Time Management in Grade 9",
        passage: "Grade 9 is a crucial year as students prepare for the high school entrance exam. Without a smart plan, you (1) _____ easily feel exhausted and fall behind with your assignments. First, write down all upcoming deadlines in a weekly planner and give (2) _____ to the most urgent subjects instead of procrastinating. Second, break big revision goals into small, achievable steps so you can see steady progress every day. Remember that physical health directly supports mental focus: if you want to stay sharp in class, you (3) _____ get at least eight hours of sleep and exercise regularly. Finally, take short breaks to chat with family or listen to calming music so your mind remains (4) _____ and optimistic throughout the (5) _____.",
        questions: [
          { id: "g9u3-c1", blank: 1, options: ["may", "must", "shouldn't", "need"], correctIndex: 0, explanation: "Động từ khuyết thiếu chỉ khả năng trong câu điều kiện loại 1: 'may'." },
          { id: "g9u3-c2", blank: 2, options: ["priority", "pressure", "delay", "noise"], correctIndex: 0, explanation: "Cụm cố định 'give priority to' (ưu tiên cho việc gì)." },
          { id: "g9u3-c3", blank: 3, options: ["should", "might not", "couldn't", "wouldn't"], correctIndex: 0, explanation: "Lời khuyên trong câu điều kiện loại 1 dùng 'should'." },
          { id: "g9u3-c4", blank: 4, options: ["balanced", "anxious", "stressed", "angry"], correctIndex: 0, explanation: "Tâm trí cân bằng và lạc quan: 'balanced and optimistic'." },
          { id: "g9u3-c5", blank: 5, options: ["semester", "traffic", "furniture", "weather"], correctIndex: 0, explanation: "Xuyên suốt cả học kỳ: 'throughout the semester'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Why Teenagers Need Quality Sleep",
        paragraphs: [
          "Many ninth-grade students believe that staying up until midnight to cram vocabulary will boost their exam scores. However, sleep scientists warn that losing sleep actually weakens memory and slows down problem-solving.",
          "During deep sleep, the teenage brain sorts and stores everything learned during the day, turning short-term notes into long-term knowledge. Teenagers aged 14 to 17 generally need between eight and nine hours of quality sleep every night to function at their best.",
          "To fall asleep faster, doctors recommend keeping a consistent bedtime even on weekends, avoiding caffeinated milk tea after 4 p.m., and replacing phone scrolling with ten minutes of light reading. A well-rested student learns faster in one focused hour than a sleepy student does in three."
        ],
        questions: [
          { id: "g9u3-q1", question: "What do sleep scientists warn about staying up late to cram?", options: ["It doubles exam scores", "It weakens memory and slows down problem-solving", "It makes teens taller", "It saves study time"], correctIndex: 1, evidence: "sleep scientists warn that losing sleep actually weakens memory and slows down problem-solving.", explanation: "Thiếu ngủ làm suy yếu trí nhớ và làm chậm khả năng giải quyết vấn đề." },
          { id: "g9u3-q2", question: "What happens in the teenage brain during deep sleep?", options: ["It stops working completely", "It forgets daily lessons", "It sorts and stores what was learned into long-term knowledge", "It produces caffeine"], correctIndex: 2, evidence: "During deep sleep, the teenage brain sorts and stores everything learned during the day, turning short-term notes into long-term knowledge.", explanation: "Não sắp xếp và lưu trữ kiến thức đã học thành trí nhớ dài hạn." },
          { id: "g9u3-q3", question: "How many hours of sleep do teenagers aged 14 to 17 need?", options: ["Five to six hours", "Six to seven hours", "Eight to nine hours", "Ten to twelve hours"], correctIndex: 2, evidence: "Teenagers aged 14 to 17 generally need between eight and nine hours of quality sleep every night", explanation: "Từ 8 đến 9 giờ ngủ chất lượng mỗi đêm." },
          { id: "g9u3-q4", question: "What drink should teens avoid after 4 p.m.?", options: ["Plain water", "Warm milk", "Caffeinated milk tea", "Orange juice"], correctIndex: 2, evidence: "avoiding caffeinated milk tea after 4 p.m.", explanation: "Tránh trà sữa có chứa caffeine sau 4 giờ chiều." },
          { id: "g9u3-q5", question: "What activity do doctors suggest instead of scrolling on a phone before bed?", options: ["Playing video games", "Ten minutes of light reading", "Doing heavy workouts", "Eating fast food"], correctIndex: 1, evidence: "replacing phone scrolling with ten minutes of light reading.", explanation: "Thay lướt điện thoại bằng mười phút đọc sách nhẹ nhàng." }
        ]
      }
    },
    "g9-u4": {
      unitId: "g9-u4",
      title: "Unit 4: Remembering the Past",
      subtitle: "Đọc điền từ & Đọc hiểu chuẩn đề thi vào 10 — Ký ức quá khứ",
      cloze: {
        title: "Part 1: Cloze Test — Hoi An Ancient Town",
        passage: "Recognised as a UNESCO World Heritage Site in 1999, Hoi An Ancient Town is a living museum of Viet Nam's rich history. Walking along its narrow cobblestone lanes, visitors admire centuries-old yellow houses with wooden balconies and moss-covered tiled roofs. From the 15th to the 19th century, Hoi An (1) _____ to be one of Southeast Asia's busiest international trading ports, welcoming merchants from Japan, China, and Europe. That is why its architecture reflects a unique blend (2) _____ local and foreign styles, famously seen in the Japanese Covered Bridge. Today, local authorities work hard to (3) _____ these historic structures while keeping the town's peaceful atmosphere. On full-moon nights, electric lights are switched off, and glowing silk lanterns turn the Thu Bon River (4) _____ a magical scene that makes every visitor wish they (5) _____ stay longer.",
        questions: [
          { id: "g9u4-c1", blank: 1, options: ["used", "use", "using", "was used"], correctIndex: 0, explanation: "Cấu trúc 'used to be' (từng là trong quá khứ)." },
          { id: "g9u4-c2", blank: 2, options: ["of", "in", "at", "with"], correctIndex: 0, explanation: "Cụm từ 'a unique blend of' (sự hòa quyện độc đáo giữa)." },
          { id: "g9u4-c3", blank: 3, options: ["preserve", "destroy", "ignore", "replace"], correctIndex: 0, explanation: "Bảo tồn các công trình lịch sử: 'preserve'." },
          { id: "g9u4-c4", blank: 4, options: ["into", "onto", "from", "with"], correctIndex: 0, explanation: "Cấu trúc 'turn A into B' (biến sông Thu Bồn thành khung cảnh huyền ảo)." },
          { id: "g9u4-c5", blank: 5, options: ["could", "can", "will", "may"], correctIndex: 0, explanation: "Câu ước ở hiện tại: 'wish + S + could + V-inf'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Vietnamese Folk Games of the Past",
        paragraphs: [
          "Long before smartphones and online video games existed, Vietnamese children spent their afternoons playing lively folk games in village courtyards and along shady lanes. Games like O An Quan (Mandarin Square Capturing), Nhay Day (jump rope), and Rong Ran Len May required almost no money—just pebbles, chalk, or a piece of rope.",
          "More than simple entertainment, these traditional games taught children valuable social skills. Playing O An Quan sharpened quick mental counting and strategy, while team games encouraged fairness, laughter, and strong neighbourhood friendships.",
          "Although modern teenagers have countless digital hobbies, many Vietnamese schools now organise Folk Game Festivals every spring so students can reconnect with their grandparents' childhood memories and keep these joyful traditions alive."
        ],
        questions: [
          { id: "g9u4-q1", question: "What materials were needed for traditional Vietnamese folk games?", options: ["Expensive electronic devices", "Just pebbles, chalk, or a piece of rope", "Special sports uniforms", "Internet connections"], correctIndex: 1, evidence: "required almost no money—just pebbles, chalk, or a piece of rope.", explanation: "Hầu như không tốn tiền — chỉ cần sỏi, phấn hoặc một sợi dây." },
          { id: "g9u4-q2", question: "Which skill did O An Quan help children sharpen?", options: ["Swimming speed", "Quick mental counting and strategy", "Typing fast", "Singing"], correctIndex: 1, evidence: "Playing O An Quan sharpened quick mental counting and strategy", explanation: "Ô ăn quan rèn kỹ năng tính nhẩm nhanh và chiến thuật." },
          { id: "g9u4-q3", question: "What did team folk games encourage?", options: ["Staying indoors alone", "Fairness, laughter, and strong neighbourhood friendships", "Spending money", "Using smartphones"], correctIndex: 1, evidence: "team games encouraged fairness, laughter, and strong neighbourhood friendships.", explanation: "Khuyến khích sự công bằng, tiếng cười và tình bạn hàng xóm gắn bó." },
          { id: "g9u4-q4", question: "When do many Vietnamese schools organise Folk Game Festivals?", options: ["Every winter", "Every spring", "Every Friday", "Every autumn"], correctIndex: 1, evidence: "many Vietnamese schools now organise Folk Game Festivals every spring", explanation: "Nhiều trường tổ chức Lễ hội Trò chơi Dân gian vào mỗi mùa xuân." },
          { id: "g9u4-q5", question: "Why do schools hold these festivals?", options: ["To ban digital hobbies", "So students can reconnect with their grandparents' childhood memories", "To replace Maths lessons", "To sell pebbles"], correctIndex: 1, evidence: "so students can reconnect with their grandparents' childhood memories and keep these joyful traditions alive.", explanation: "Để học sinh kết nối lại với ký ức tuổi thơ của ông bà và gìn giữ truyền thống." }
        ]
      }
    },
    "g9-u5": {
      unitId: "g9-u5",
      title: "Unit 5: Our Experiences",
      subtitle: "Đọc điền từ & Đọc hiểu chuẩn đề thi vào 10 — Những trải nghiệm đáng nhớ",
      cloze: {
        title: "Part 1: Cloze Test — My First Eco-Tour in Da Lat",
        passage: "Have you (1) _____ slept in a tent under a sky full of bright stars? Last summer, I joined a three-day eco-tour in Da Lat with my classmates, and it was the most exhilarating experience I have ever (2) _____. On the first afternoon, we trekked through pine forests and learned how to pitch our own tents safely. In the evening, we gathered around a warm campfire, roasted sweet potatoes, and sang folk songs (3) _____ the gong music of local K'Ho artisans. Although my legs felt sore after climbing Langbiang Mountain the next morning, reaching the misty summit gave me an unforgettable sense of (4) _____. That trip taught me to step outside my comfort zone and appreciate every real-life (5) _____.",
        questions: [
          { id: "g9u5-c1", blank: 1, options: ["ever", "never", "yet", "already"], correctIndex: 0, explanation: "Câu hỏi trải nghiệm Hiện tại hoàn thành: 'Have you ever + V3?'." },
          { id: "g9u5-c2", blank: 2, options: ["had", "have", "having", "has"], correctIndex: 0, explanation: "Hiện tại hoàn thành: 'have ever had'." },
          { id: "g9u5-c3", blank: 3, options: ["to", "at", "from", "off"], correctIndex: 0, explanation: "Hát theo tiếng nhạc cồng chiêng: 'sang ... to the gong music'." },
          { id: "g9u5-c4", blank: 4, options: ["achievement", "embarrassment", "pollution", "boredom"], correctIndex: 0, explanation: "Cảm giác tự hào về thành tựu chinh phục đỉnh núi: 'sense of achievement'." },
          { id: "g9u5-c5", blank: 5, options: ["adventure", "homework", "traffic", "mistake"], correctIndex: 0, explanation: "Trân trọng từng chuyến phiêu lưu/trải nghiệm đời thực: 'adventure'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Overcoming Stage Fright",
        paragraphs: [
          "For most of secondary school, Khoa was terrified of speaking in front of a crowd. Whenever a teacher asked him to present a poster, his hands would tremble and his mind would suddenly go blank.",
          "Everything shifted in Grade 9 when his English teacher encouraged him to join the school's Storytelling Contest. At first, Khoa wanted to refuse, yet he decided to challenge himself. For three weeks, he practised his three-minute speech in front of a mirror every evening and rehearsed with his younger sister.",
          "On the contest day, Khoa took a deep breath, smiled at the audience, and delivered his story clearly from beginning to end. Even though he won third prize rather than first, he says overcoming his fear was the greatest victory he has ever experienced."
        ],
        questions: [
          { id: "g9u5-q1", question: "What happened to Khoa whenever he had to present in front of a crowd?", options: ["He laughed loudly", "His hands trembled and his mind went blank", "He spoke too fast", "He fell asleep"], correctIndex: 1, evidence: "Whenever a teacher asked him to present a poster, his hands would tremble and his mind would suddenly go blank.", explanation: "Tay cậu run lên và đầu óc bỗng trống rỗng." },
          { id: "g9u5-q2", question: "Who encouraged Khoa to join the Storytelling Contest?", options: ["His father", "His best friend", "His English teacher", "The school principal"], correctIndex: 2, evidence: "when his English teacher encouraged him to join the school's Storytelling Contest.", explanation: "Giáo viên Tiếng Anh đã khuyến khích cậu tham gia." },
          { id: "g9u5-q3", question: "How did Khoa prepare for the contest?", options: ["He memorised it in one night", "He practised in front of a mirror and rehearsed with his sister for three weeks", "He hired a private coach", "He read from his phone"], correctIndex: 1, evidence: "For three weeks, he practised his three-minute speech in front of a mirror every evening and rehearsed with his younger sister.", explanation: "Tập trước gương mỗi tối và diễn tập với em gái trong ba tuần." },
          { id: "g9u5-q4", question: "What prize did Khoa win?", options: ["First prize", "Second prize", "Third prize", "No prize"], correctIndex: 2, evidence: "Even though he won third prize rather than first", explanation: "Cậu giành giải Ba." },
          { id: "g9u5-q5", question: "What did Khoa consider his greatest victory?", options: ["Winning a medal", "Overcoming his fear of public speaking", "Writing a long essay", "Becoming class monitor"], correctIndex: 1, evidence: "he says overcoming his fear was the greatest victory he has ever experienced.", explanation: "Vượt qua nỗi sợ nói trước đám đông là chiến thắng lớn nhất của cậu." }
        ]
      }
    },
    "g9-u6": {
      unitId: "g9-u6",
      title: "Unit 6: Vietnamese Lifestyle: Then and Now",
      subtitle: "Đọc điền từ & Đọc hiểu chuẩn đề thi vào 10 — Lối sống Việt Nam xưa & nay",
      cloze: {
        title: "Part 1: Cloze Test — From Extended Families to Modern Homes",
        passage: "Over the past fifty years, Vietnamese family life has undergone remarkable changes. In the past, three or even four generations lived together under one roof in an (1) _____ family. Grandparents helped look after grandchildren while parents worked in the fields or local workshops. Today, because young couples often move to big cities for career opportunities, smaller (2) _____ families consisting of parents and one or two children have become much more common. Similarly, teenagers today enjoy greater freedom to (3) _____ their own university majors and future jobs rather than simply following their parents' footsteps. Despite these modern shifts, Vietnamese people continue to value filial piety and always look forward to (4) _____ with relatives during Tet and family (5) _____.",
        questions: [
          { id: "g9u6-c1", blank: 1, options: ["extended", "nuclear", "private", "single"], correctIndex: 0, explanation: "Gia đình nhiều thế hệ sống chung là 'extended family'." },
          { id: "g9u6-c2", blank: 2, options: ["nuclear", "extended", "ancient", "rural"], correctIndex: 0, explanation: "Gia đình hạt nhân (chỉ có cha mẹ và con cái) là 'nuclear family'." },
          { id: "g9u6-c3", blank: 3, options: ["pursue", "avoid", "cancel", "forget"], correctIndex: 0, explanation: "Theo đuổi ngành học và nghề nghiệp của riêng mình: 'pursue'." },
          { id: "g9u6-c4", blank: 4, options: ["reuniting", "reunite", "reunited", "reunites"], correctIndex: 0, explanation: "Sau 'look forward to' luôn dùng V-ing: 'reuniting'." },
          { id: "g9u6-c5", blank: 5, options: ["anniversaries", "traffic", "textbooks", "devices"], correctIndex: 0, explanation: "Những dịp giỗ/kỷ niệm gia đình: 'family anniversaries'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — How Learning Has Changed in Viet Nam",
        paragraphs: [
          "Ask your grandparents about their school days in the 1970s, and they will probably describe walking barefoot or cycling kilometres on dirt roads to reach simple bamboo-roofed classrooms. Paper was scarce, so students wrote carefully with fountain pens and relied mainly on memorising notes from the blackboard.",
          "In contrast, today's Vietnamese classrooms are bright, well-equipped, and connected to the world. Students use smart boards, audio pronunciation apps, and online libraries to research projects independently and practise speaking English with confidence.",
          "While modern tools make learning faster and more interactive, educators agree that the timeless values of past generations—respect for teachers, diligence, and love of knowledge—remain the true foundation of academic success."
        ],
        questions: [
          { id: "g9u6-q1", question: "How did many grandparents travel to school in the 1970s?", options: ["By metro", "By school bus", "Walking barefoot or cycling on dirt roads", "By electric motorbike"], correctIndex: 2, evidence: "walking barefoot or cycling kilometres on dirt roads to reach simple bamboo-roofed classrooms.", explanation: "Đi chân đất hoặc đạp xe nhiều cây số trên đường đất." },
          { id: "g9u6-q2", question: "Why did students in the past write very carefully?", options: ["Because pens were heavy", "Because paper was scarce", "Because exams were online", "Because classrooms had no desks"], correctIndex: 1, evidence: "Paper was scarce, so students wrote carefully with fountain pens", explanation: "Vì giấy thời đó rất khan hiếm." },
          { id: "g9u6-q3", question: "What modern tools help students learn today?", options: ["Chalkboards only", "Smart boards, audio apps, and online libraries", "Typewriters", "Oil lamps"], correctIndex: 1, evidence: "Students use smart boards, audio pronunciation apps, and online libraries to research projects independently", explanation: "Bảng thông minh, ứng dụng luyện phát âm và thư viện trực tuyến." },
          { id: "g9u6-q4", question: "Which timeless values from past generations do educators still emphasise?", options: ["Wealth and speed", "Respect for teachers, diligence, and love of knowledge", "Strict silence", "Memorising without understanding"], correctIndex: 1, evidence: "the timeless values of past generations—respect for teachers, diligence, and love of knowledge—remain the true foundation of academic success.", explanation: "Tôn sư trọng đạo, chăm chỉ và ham học hỏi." },
          { id: "g9u6-q5", question: "What is the best title for this passage?", options: ["The Invention of Fountain Pens", "Bamboo Architecture", "Vietnamese Education: Past and Present", "How to Build an Online Library"], correctIndex: 2, evidence: "Ask your grandparents about their school days in the 1970s", explanation: "Bài viết so sánh việc học ở Việt Nam xưa và nay." }
        ]
      }
    },
    "g9-u7": {
      unitId: "g9-u7",
      title: "Unit 7: Natural Wonders of the World",
      subtitle: "Đọc điền từ & Đọc hiểu chuẩn đề thi vào 10 — Kỳ quan thiên nhiên",
      cloze: {
        title: "Part 1: Cloze Test — Son Doong Cave: A Underground World",
        passage: "Hidden deep inside Phong Nha - Ke Bang National Park in Quang Binh Province, Son Doong is the world's largest natural cave. Discovered by a local man named Ho Khanh in 1991 and fully explored by British cavers in 2009, the cave is so massive that it has its own underground river, jungle, and even weather (1) _____. Sunlight streams through giant openings in the ceiling, allowing lush tropical plants to (2) _____ hundreds of metres below the ground. To protect this fragile ecosystem from mass tourism, park authorities strictly (3) _____ the number of visitors to about one thousand per year. Every expedition requires months of physical training and strict environmental rules: trekkers must not touch ancient stalagmites or leave any (4) _____ behind. Son Doong proves that sustainable conservation is essential (5) _____ preserving Earth's rarest treasures.",
        questions: [
          { id: "g9u7-c1", blank: 1, options: ["system", "ticket", "market", "traffic"], correctIndex: 0, explanation: "Hệ thống thời tiết riêng: 'weather system'." },
          { id: "g9u7-c2", blank: 2, options: ["flourish", "sink", "vanish", "freeze"], correctIndex: 0, explanation: "Cây cối nhiệt đới phát triển tươi tốt: 'flourish'." },
          { id: "g9u7-c3", blank: 3, options: ["limit", "double", "encourage", "ignore"], correctIndex: 0, explanation: "Giới hạn nghiêm ngặt số lượng khách: 'strictly limit'." },
          { id: "g9u7-c4", blank: 4, options: ["waste", "water", "light", "air"], correctIndex: 0, explanation: "Không để lại bất kỳ rác thải nào: 'leave any waste behind'." },
          { id: "g9u7-c5", blank: 5, options: ["for", "at", "on", "by"], correctIndex: 0, explanation: "Cấu trúc 'be essential for + V-ing' (thiết yếu cho việc gì)." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Protecting the Great Barrier Reef",
        paragraphs: [
          "Stretching over 2,300 kilometres off the northeastern coast of Australia, the Great Barrier Reef is the largest coral reef system on Earth and is even visible from outer space. It shelters more than 1,500 species of colourful fish, sea turtles, dolphins, and countless marine organisms.",
          "Sadly, this natural wonder is facing serious danger from climate change. When ocean temperatures rise too high, corals lose their bright colours in a process called coral bleaching. Water pollution and careless boat anchors also damage delicate coral reefs.",
          "Scientists and volunteers are working urgently to save the reef by cutting carbon emissions, planting heat-resistant corals in underwater nurseries, and educating tourists to use reef-safe sunscreen. Protecting the reef is not just Australia's duty—it matters to the health of all our planet's oceans."
        ],
        questions: [
          { id: "g9u7-q1", question: "How long does the Great Barrier Reef stretch?", options: ["Over 230 km", "Over 1,500 km", "Over 2,300 km", "Over 5,000 km"], correctIndex: 2, evidence: "Stretching over 2,300 kilometres off the northeastern coast of Australia", explanation: "Trải dài hơn 2.300 ki-lô-mét." },
          { id: "g9u7-q2", question: "What causes coral bleaching?", options: ["Too many dolphins", "Ocean temperatures rising too high", "Heavy snowfall", "Deep-sea fishing only"], correctIndex: 1, evidence: "When ocean temperatures rise too high, corals lose their bright colours in a process called coral bleaching.", explanation: "Khi nhiệt độ đại dương tăng quá cao, san hô mất màu rực rỡ (tẩy trắng san hô)." },
          { id: "g9u7-q3", question: "How many species of fish live in the Great Barrier Reef?", options: ["About 500", "More than 1,500", "Exactly 100", "Less than 200"], correctIndex: 1, evidence: "It shelters more than 1,500 species of colourful fish", explanation: "Hơn 1.500 loài cá rực rỡ sắc màu." },
          { id: "g9u7-q4", question: "What are scientists planting in underwater nurseries?", options: ["Seaweed", "Heat-resistant corals", "Plastic reefs", "Mangrove trees"], correctIndex: 1, evidence: "planting heat-resistant corals in underwater nurseries", explanation: "Họ ươm trồng san hô chịu nhiệt trong các vườn ươm dưới nước." },
          { id: "g9u7-q5", question: "What are tourists educated to use when visiting the reef?", options: ["Plastic bags", "Heavy anchors", "Reef-safe sunscreen", "Speedboats"], correctIndex: 2, evidence: "educating tourists to use reef-safe sunscreen.", explanation: "Dùng kem chống nắng thân thiện với rạn san hô." }
        ]
      }
    },
    "g9-u8": {
      unitId: "g9-u8",
      title: "Unit 8: Tourism",
      subtitle: "Đọc điền từ & Đọc hiểu chuẩn đề thi vào 10 — Du lịch bền vững",
      cloze: {
        title: "Part 1: Cloze Test — Package Tours vs. Self-Guided Trips",
        passage: "When planning a holiday, travellers often choose between booking a package tour and organising a self-guided trip. A package tour, (1) _____ includes flights, hotel accommodation, and a fixed itinerary, is ideal for families who prefer convenience and have limited time to plan. An experienced tour guide handles tickets and shares fascinating stories about every landmark. On the other (2) _____, independent travellers enjoy the freedom to explore hidden alleys, change their schedule spontaneously, and dine at tiny local eateries (3) _____ locals actually eat. Thanks to smartphone maps and booking apps, planning your own itinerary has never been easier. Whichever travel style you pick, being a responsible tourist (4) _____ respects local customs and avoids littering ensures that popular (5) _____ remain welcoming for years to come.",
        questions: [
          { id: "g9u8-c1", blank: 1, options: ["which", "that", "who", "whose"], correctIndex: 0, explanation: "Mệnh đề quan hệ không xác định (sau dấu phẩy, thay cho vật) bắt buộc dùng 'which' (không dùng 'that')." },
          { id: "g9u8-c2", blank: 2, options: ["hand", "side", "way", "part"], correctIndex: 0, explanation: "Cụm từ nối tương phản cố định 'On the other hand' (Mặt khác)." },
          { id: "g9u8-c3", blank: 3, options: ["where", "which", "who", "when"], correctIndex: 0, explanation: "Trạng từ quan hệ chỉ nơi chốn 'where' (= in which)." },
          { id: "g9u8-c4", blank: 4, options: ["who", "which", "whose", "where"], correctIndex: 0, explanation: "Đại từ quan hệ thay cho người 'a responsible tourist' -> 'who'." },
          { id: "g9u8-c5", blank: 5, options: ["destinations", "itineraries", "passports", "airlines"], correctIndex: 0, explanation: "Các điểm đến du lịch nổi tiếng: 'popular destinations'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Responsible Ecotourism in Phu Quoc",
        paragraphs: [
          "Known as Viet Nam's Pearl Island, Phu Quoc attracts millions of domestic and international tourists every year with its white sandy beaches, turquoise bays, and lush national park. Tourism has created thousands of jobs in hotels, restaurants, and local boat services.",
          "However, rapid growth has also brought environmental pressures, including plastic waste along some beaches and heavy water consumption during the dry season. Recognising these challenges, local resorts and community groups have launched green initiatives across the island.",
          "Many hotels now replace plastic bottles with glass dispensers, organise weekly beach clean-ups, and offer eco-tours where visitors learn about pepper farms and coral conservation. When travellers choose eco-friendly homestays and support local fishermen, tourism becomes a powerful force for good."
        ],
        questions: [
          { id: "g9u8-q1", question: "What is Phu Quoc commonly known as?", options: ["The Green Valley", "Viet Nam's Pearl Island", "The City of Flowers", "The Coral Peninsula"], correctIndex: 1, evidence: "Known as Viet Nam's Pearl Island, Phu Quoc attracts millions of domestic and international tourists", explanation: "Phú Quốc được mệnh danh là Đảo Ngọc của Việt Nam." },
          { id: "g9u8-q2", question: "What environmental pressures has rapid tourism growth caused?", options: ["Snowstorms", "Plastic waste along beaches and heavy water consumption", "Earthquakes", "Lack of sunlight"], correctIndex: 1, evidence: "rapid growth has also brought environmental pressures, including plastic waste along some beaches and heavy water consumption during the dry season.", explanation: "Rác thải nhựa dọc bãi biển và tiêu thụ nước lớn vào mùa khô." },
          { id: "g9u8-q3", question: "What have many hotels used to replace plastic bottles?", options: ["Paper cups", "Glass dispensers", "Metal buckets", "Bamboo pipes"], correctIndex: 1, evidence: "Many hotels now replace plastic bottles with glass dispensers", explanation: "Dùng bình thủy tinh thay cho chai nhựa." },
          { id: "g9u8-q4", question: "What can visitors learn about on the island's eco-tours?", options: ["Skyscrapers", "Pepper farms and coral conservation", "Coal mining", "Subway trains"], correctIndex: 1, evidence: "offer eco-tours where visitors learn about pepper farms and coral conservation.", explanation: "Tìm hiểu vườn tiêu và bảo tồn san hô." },
          { id: "g9u8-q5", question: "How can travellers make tourism a force for good?", options: ["By staying only in big malls", "By choosing eco-friendly homestays and supporting local fishermen", "By driving fast boats near coral", "By ignoring local customs"], correctIndex: 1, evidence: "When travellers choose eco-friendly homestays and support local fishermen, tourism becomes a powerful force for good.", explanation: "Chọn homestay thân thiện môi trường và ủng hộ ngư dân địa phương." }
        ]
      }
    },
    "g9-u9": {
      unitId: "g9-u9",
      title: "Unit 9: World Englishes",
      subtitle: "Đọc điền từ & Đọc hiểu chuẩn đề thi vào 10 — Tiếng Anh toàn cầu",
      cloze: {
        title: "Part 1: Cloze Test — Why English Has So Many Varieties",
        passage: "Today, English is spoken by more than 1.5 billion people around the world, and the majority of them use it as a second or foreign language rather than their mother (1) _____. Because English has spread to every continent, it has naturally developed into many lively varieties such as British, American, Australian, Indian, and Singaporean English. Even spelling and vocabulary can differ slightly: a 'flat' in London is called an 'apartment' in New York, and 'autumn' becomes 'fall'. Furthermore, English constantly (2) _____ words from other languages—like 'karaoke' from Japanese or 'pho' and 'banh mi' from Vietnamese—to enrich its dictionary. Learners (3) _____ expose themselves to diverse accents through podcasts and films often communicate much more (4) _____ with international friends. Understanding World Englishes reminds us that clear communication matters far more than having one single 'perfect' (5) _____.",
        questions: [
          { id: "g9u9-c1", blank: 1, options: ["tongue", "voice", "word", "sound"], correctIndex: 0, explanation: "Cụm từ cố định 'mother tongue' (tiếng mẹ đẻ)." },
          { id: "g9u9-c2", blank: 2, options: ["borrows", "lends", "erases", "hides"], correctIndex: 0, explanation: "Vay mượn từ ngữ từ các ngôn ngữ khác: 'borrows'." },
          { id: "g9u9-c3", blank: 3, options: ["who", "which", "whose", "where"], correctIndex: 0, explanation: "Đại từ quan hệ thay cho người 'Learners' -> 'who'." },
          { id: "g9u9-c4", blank: 4, options: ["confidently", "confident", "confidence", "confide"], correctIndex: 0, explanation: "Bổ nghĩa cho động từ 'communicate' cần trạng từ 'confidently'." },
          { id: "g9u9-c5", blank: 5, options: ["accent", "grammar", "notebook", "pencil"], correctIndex: 0, explanation: "Giao tiếp rõ ràng quan trọng hơn việc có một giọng ('accent') hoàn hảo duy nhất." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Kachru's Three Circles of English",
        paragraphs: [
          "To explain how English functions globally, linguist Braj Kachru introduced the famous Three Circles model in 1985. The Inner Circle includes countries where English is the primary native language, such as the UK, the USA, Canada, Australia, and New Zealand.",
          "The Outer Circle consists of nations where English plays an important official role in government, law, and education due to history—for example, India, Singapore, and the Philippines. Speakers here often mix English smoothly with local expressions.",
          "Finally, the Expanding Circle covers countries like Viet Nam, Japan, and Brazil, where English is taught widely as a foreign language for international business, science, and tourism. Together, all three circles show that English now belongs to the entire global community."
        ],
        questions: [
          { id: "g9u9-q1", question: "Who introduced the Three Circles model of English?", options: ["Shigetaka Kurita", "Braj Kachru", "Isaac Newton", "Charles Darwin"], correctIndex: 1, evidence: "linguist Braj Kachru introduced the famous Three Circles model in 1985.", explanation: "Nhà ngôn ngữ học Braj Kachru giới thiệu mô hình này năm 1985." },
          { id: "g9u9-q2", question: "Which countries belong to the Inner Circle?", options: ["Viet Nam and Japan", "India and the Philippines", "Countries where English is the primary native language like the UK and Australia", "Brazil and Spain"], correctIndex: 2, evidence: "The Inner Circle includes countries where English is the primary native language, such as the UK, the USA, Canada, Australia, and New Zealand.", explanation: "Vòng trong gồm các nước nói tiếng Anh như ngôn ngữ bản địa chính." },
          { id: "g9u9-q3", question: "Which of the following is an example of an Outer Circle country?", options: ["Singapore", "Japan", "Brazil", "New Zealand"], correctIndex: 0, evidence: "for example, India, Singapore, and the Philippines.", explanation: "Singapore thuộc Vòng ngoài (Outer Circle)." },
          { id: "g9u9-q4", question: "Which circle does Viet Nam belong to?", options: ["The Inner Circle", "The Outer Circle", "The Expanding Circle", "None of the circles"], correctIndex: 2, evidence: "the Expanding Circle covers countries like Viet Nam, Japan, and Brazil", explanation: "Việt Nam thuộc Vòng mở rộng (Expanding Circle)." },
          { id: "g9u9-q5", question: "What is the main conclusion of the passage?", options: ["Only British English is correct", "English now belongs to the entire global community", "People should stop learning foreign languages", "English will disappear soon"], correctIndex: 1, evidence: "Together, all three circles show that English now belongs to the entire global community.", explanation: "Tiếng Anh ngày nay thuộc về toàn thể cộng đồng toàn cầu." }
        ]
      }
    },
    "g9-u10": {
      unitId: "g9-u10",
      title: "Unit 10: Planet Earth",
      subtitle: "Đọc điền từ & Đọc hiểu chuẩn đề thi vào 10 — Hành tinh Trái Đất",
      cloze: {
        title: "Part 1: Cloze Test — Why Rainforests Are Earth's Lungs",
        passage: "Covering only about six percent of Earth's land surface, tropical rainforests—(1) _____ include the vast Amazon Basin—are home to more than half of the world's plant and animal species. Often called the 'lungs of the planet', rainforest trees absorb massive amounts of carbon dioxide and release fresh (2) _____ into the atmosphere. They also regulate global rainfall patterns and provide vital ingredients for life-saving medicines. Sadly, rapid deforestation for timber and farming is destroying delicate food (3) _____ and pushing thousands of rare creatures toward extinction. Protecting tropical forests, (4) _____ survival directly affects Earth's climate, requires global cooperation. Even as students, we can help by recycling paper, avoiding products linked to illegal logging, and raising (5) _____ about biodiversity.",
        questions: [
          { id: "g9u10-c1", blank: 1, options: ["which", "that", "who", "where"], correctIndex: 0, explanation: "Mệnh đề quan hệ không xác định (sau dấu gạch ngang/phẩy) dùng 'which'." },
          { id: "g9u10-c2", blank: 2, options: ["oxygen", "plastic", "smoke", "petrol"], correctIndex: 0, explanation: "Cây xanh hấp thụ CO2 và nhả khí oxy ('oxygen')." },
          { id: "g9u10-c3", blank: 3, options: ["chains", "markets", "menus", "shops"], correctIndex: 0, explanation: "Chuỗi thức ăn trong hệ sinh thái là 'food chains'." },
          { id: "g9u10-c4", blank: 4, options: ["whose", "which", "who", "that"], correctIndex: 0, explanation: "Đại từ quan hệ sở hữu 'whose' đứng trước danh từ 'survival' (sự sống còn của chúng)." },
          { id: "g9u10-c5", blank: 5, options: ["awareness", "pollution", "noise", "prices"], correctIndex: 0, explanation: "Cụm từ cố định 'raise awareness' (nâng cao nhận thức)." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Oceans and the Water Cycle",
        paragraphs: [
          "Seen from space, Earth glows as a brilliant 'Blue Marble' because liquid water covers roughly 71 percent of its surface. Oceans, polar ice caps, rivers, and freshwater lakes all work together to keep our planet's temperature stable and livable.",
          "The oceans play a central role in Earth's water cycle. Warm sunlight evaporates ocean water into vapour, which rises to form clouds and eventually falls back onto land as life-giving rain and snow. Without this continuous cycle, forests, farms, and cities would quickly dry up.",
          "In addition, tiny marine plants called phytoplankton produce over half of the oxygen we breathe. Keeping our oceans free from oil spills, chemical runoff, and plastic debris is therefore essential for every living creature on Earth—both in the sea and on land."
        ],
        questions: [
          { id: "g9u10-q1", question: "Why does Earth look like a 'Blue Marble' from space?", options: ["Because of blue clouds", "Because liquid water covers roughly 71 percent of its surface", "Because of polar snow only", "Because of space dust"], correctIndex: 1, evidence: "Earth glows as a brilliant 'Blue Marble' because liquid water covers roughly 71 percent of its surface.", explanation: "Vì nước lỏng bao phủ khoảng 71% bề mặt Trái Đất." },
          { id: "g9u10-q2", question: "What starts the evaporation of ocean water in the water cycle?", options: ["Strong wind", "Warm sunlight", "Marine animals", "Ice caps"], correctIndex: 1, evidence: "Warm sunlight evaporates ocean water into vapour", explanation: "Ánh nắng ấm áp làm bốc hơi nước biển thành hơi nước." },
          { id: "g9u10-q3", question: "What produces over half of the oxygen we breathe?", options: ["Mountain rocks", "Tiny marine plants called phytoplankton", "Rainforest animals", "Freshwater rivers"], correctIndex: 1, evidence: "tiny marine plants called phytoplankton produce over half of the oxygen we breathe.", explanation: "Thực vật phù du biển ('phytoplankton') tạo ra hơn một nửa lượng oxy." },
          { id: "g9u10-q4", question: "What would happen without the continuous water cycle?", options: ["Oceans would freeze", "Forests, farms, and cities would quickly dry up", "More fish would appear", "Sunlight would stop"], correctIndex: 1, evidence: "Without this continuous cycle, forests, farms, and cities would quickly dry up.", explanation: "Rừng, nông trại và thành phố sẽ nhanh chóng khô hạn." },
          { id: "g9u10-q5", question: "Which threats to oceans are mentioned in the final paragraph?", options: ["Volcanoes and comets", "Oil spills, chemical runoff, and plastic debris", "Wind turbines", "Cold currents"], correctIndex: 1, evidence: "Keeping our oceans free from oil spills, chemical runoff, and plastic debris", explanation: "Tràn dầu, dòng chảy hóa chất và rác thải nhựa." }
        ]
      }
    },
    "g9-u11": {
      unitId: "g9-u11",
      title: "Unit 11: Electronic Devices",
      subtitle: "Đọc điền từ & Đọc hiểu chuẩn đề thi vào 10 — Thiết bị điện tử",
      cloze: {
        title: "Part 1: Cloze Test — Choosing the Right Study Device",
        passage: "Modern electronic devices such as laptops, tablets, and e-readers have revolutionised how teenagers study at home. A lightweight tablet with a stylus allows students to take digital notes, highlight PDF textbooks, and practise listening skills anywhere. Teachers often suggest (1) _____ students use dedicated e-readers for long novels because their e-ink screens do not strain the eyes like bright phone displays. Before buying a new gadget, experts advise (2) _____ battery life, durability, and warranty policies rather than just picking the trendiest brand. Most importantly, remember that even the smartest device cannot replace daily effort: we should control our gadgets so they serve our learning goals instead of (3) _____ our valuable time. Setting daily screen-time limits ensures that technology remains a helpful (4) _____ rather than a constant (5) _____.",
        questions: [
          { id: "g9u11-c1", blank: 1, options: ["that", "which", "who", "what"], correctIndex: 0, explanation: "Cấu trúc 'suggest that + S + (should) V-inf'." },
          { id: "g9u11-c2", blank: 2, options: ["comparing", "compare", "compared", "compares"], correctIndex: 0, explanation: "Cấu trúc 'advise + V-ing' (không có tân ngữ): 'advise comparing'." },
          { id: "g9u11-c3", blank: 3, options: ["wasting", "saving", "creating", "protecting"], correctIndex: 0, explanation: "Thay vì lãng phí thời gian quý giá: 'instead of wasting'." },
          { id: "g9u11-c4", blank: 4, options: ["assistant", "problem", "accident", "mistake"], correctIndex: 0, explanation: "Trợ lý học tập hữu ích: 'helpful assistant'." },
          { id: "g9u11-c5", blank: 5, options: ["distraction", "solution", "tradition", "invention"], correctIndex: 0, explanation: "Thay vì nguồn gây xao nhãng liên tục: 'constant distraction'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Dealing with Electronic Waste (E-Waste)",
        paragraphs: [
          "Every year, millions of old smartphones, broken laptops, and worn-out chargers are thrown away as consumers upgrade to newer models. This growing mountain of discarded gadgets is known as electronic waste, or e-waste.",
          "Unlike paper or food scraps, electronic devices contain toxic metals such as lead and mercury that can leak into soil and groundwater if dumped in ordinary landfills. At the same time, old circuit boards contain valuable materials like copper, silver, and tiny amounts of gold that can be safely recovered.",
          "Environmentalists recommend following the 'Repair, Donate, Recycle' rule: fix cracked screens or weak batteries instead of immediately buying new devices, donate working tablets to rural schools, and drop broken electronics at certified e-waste collection points."
        ],
        questions: [
          { id: "g9u11-q1", question: "What is electronic waste (e-waste)?", options: ["Paper and food scraps", "Discarded old smartphones, broken laptops, and chargers", "Plastic bottles", "Solar panels only"], correctIndex: 1, evidence: "This growing mountain of discarded gadgets is known as electronic waste, or e-waste.", explanation: "Các thiết bị điện tử cũ, hỏng bị vứt bỏ." },
          { id: "g9u11-q2", question: "Why is dumping e-waste in ordinary landfills dangerous?", options: ["It takes no space", "Toxic metals like lead and mercury can leak into soil and groundwater", "It smells sweet", "It attracts birds"], correctIndex: 1, evidence: "electronic devices contain toxic metals such as lead and mercury that can leak into soil and groundwater if dumped in ordinary landfills.", explanation: "Kim loại độc như chì và thủy ngân có thể ngấm vào đất và nước ngầm." },
          { id: "g9u11-q3", question: "What valuable materials can be recovered from old circuit boards?", options: ["Wood and glass", "Copper, silver, and tiny amounts of gold", "Cotton and silk", "Coal and oil"], correctIndex: 1, evidence: "old circuit boards contain valuable materials like copper, silver, and tiny amounts of gold that can be safely recovered.", explanation: "Đồng, bạc và một lượng nhỏ vàng." },
          { id: "g9u11-q4", question: "What does the 'Repair, Donate, Recycle' rule advise doing with working old tablets?", options: ["Throw them in the bin", "Donate them to rural schools", "Bury them", "Keep them broken"], correctIndex: 1, evidence: "donate working tablets to rural schools", explanation: "Tặng máy tính bảng còn dùng được cho trường học nông thôn." },
          { id: "g9u11-q5", question: "Where should broken electronics be dropped off?", options: ["In household food bins", "At certified e-waste collection points", "In riverbanks", "At grocery stores"], correctIndex: 1, evidence: "drop broken electronics at certified e-waste collection points.", explanation: "Mang tới các điểm thu gom rác thải điện tử được chứng nhận." }
        ]
      }
    },
    "g9-u12": {
      unitId: "g9-u12",
      title: "Unit 12: Career Choices",
      subtitle: "Đọc điền từ & Đọc hiểu chuẩn đề thi vào 10 — Định hướng nghề nghiệp",
      cloze: {
        title: "Part 1: Cloze Test — Preparing for Future Careers",
        passage: "Choosing a future career can feel exciting yet overwhelming for Grade 9 students. (1) _____ many teenagers dream of high-tech fields like software engineering or robotics, others discover deep satisfaction in vocational careers such as culinary arts, fashion design, or automotive mechanics. Every profession is valuable as long as it matches your strengths and brings real benefit to society. (2) _____ rapid advances in artificial intelligence are automating repetitive tasks, jobs requiring creativity, emotional intelligence, and hands-on skills remain in high demand. Career counsellors advise students to explore different paths early—by talking to professionals, joining school clubs, and building strong communication skills in English. Remember, a career is not a single fixed decision; it is a lifelong journey of learning and (3) _____ that becomes (4) _____ rewarding when you follow both your passion and practical (5) _____.",
        questions: [
          { id: "g9u12-c1", blank: 1, options: ["Although", "Because", "Since", "Therefore"], correctIndex: 0, explanation: "Mệnh đề trạng ngữ chỉ sự nhượng bộ/tương phản: 'Although'." },
          { id: "g9u12-c2", blank: 2, options: ["Since", "Though", "Unless", "However"], correctIndex: 0, explanation: "Mệnh đề chỉ nguyên nhân ('Bởi vì trí tuệ nhân tạo đang tự động hóa...') -> 'Since'." },
          { id: "g9u12-c3", blank: 3, options: ["growth", "delay", "noise", "waste"], correctIndex: 0, explanation: "Hành trình học hỏi và trưởng thành/phát triển suốt đời: 'growth'." },
          { id: "g9u12-c4", blank: 4, options: ["so", "such", "too", "enough"], correctIndex: 0, explanation: "Trước tính từ 'rewarding' (không có danh từ theo sau) dùng 'so'." },
          { id: "g9u12-c5", blank: 5, options: ["skills", "tickets", "dreams", "habits"], correctIndex: 0, explanation: "Kết hợp đam mê với các kỹ năng thực tế ('practical skills')." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Academic Path or Vocational Training?",
        paragraphs: [
          "After finishing Grade 9, Vietnamese students stand at an important crossroads. Many aim to enter public high schools and later pursue university degrees in medicine, law, education, or information technology.",
          "At the same time, vocational colleges have become an increasingly smart and respected option. These programmes focus heavily on practical training—such as hotel management, graphic design, electrical engineering, or professional cooking—allowing graduates to earn a good income and start working in just two or three years.",
          "Career experts stress that there is no single 'best' road for everyone. A student who reflects honestly on their personal interests, learning style, and family situation will choose the path that leads to a fulfilling and confident adulthood."
        ],
        questions: [
          { id: "g9u12-q1", question: "What are the two main paths mentioned for students after Grade 9?", options: ["Travelling abroad or staying home", "High school/university path and vocational college training", "Sports or music only", "Farming or fishing"], correctIndex: 1, evidence: "At the same time, vocational colleges have become an increasingly smart and respected option.", explanation: "Đoạn 1–2 nêu hai con đường chính: THPT/Đại học và đào tạo trường cao đẳng nghề." },
          { id: "g9u12-q2", question: "What do vocational college programmes focus heavily on?", options: ["Memorising long essays", "Practical training", "Only foreign languages", "Historical dates"], correctIndex: 1, evidence: "These programmes focus heavily on practical training—such as hotel management, graphic design, electrical engineering, or professional cooking", explanation: "Tập trung mạnh vào đào tạo thực hành." },
          { id: "g9u12-q3", question: "How quickly can vocational graduates typically start working?", options: ["In six months", "In just two or three years", "In ten years", "In one week"], correctIndex: 1, evidence: "allowing graduates to earn a good income and start working in just two or three years.", explanation: "Chỉ sau hai đến ba năm." },
          { id: "g9u12-q4", question: "Which of the following is mentioned as a vocational field?", options: ["Medicine", "Graphic design", "Law", "Astronomy"], correctIndex: 1, evidence: "hotel management, graphic design, electrical engineering, or professional cooking", explanation: "Thiết kế đồ họa ('graphic design') được nhắc đến trong nhóm nghề thực hành." },
          { id: "g9u12-q5", question: "What do career experts say helps a student choose the right path?", options: ["Following whatever friends do", "Reflecting honestly on personal interests, learning style, and family situation", "Picking the most expensive school", "Ignoring practical skills"], correctIndex: 1, evidence: "A student who reflects honestly on their personal interests, learning style, and family situation will choose the path that leads to a fulfilling and confident adulthood.", explanation: "Suy ngẫm trung thực về sở thích cá nhân, phong cách học và hoàn cảnh gia đình." }
        ]
      }
    }
  };

  global.READING_DATA = Object.assign(global.READING_DATA || {}, READING_DATA);
})(typeof window !== "undefined" ? window : globalThis);
