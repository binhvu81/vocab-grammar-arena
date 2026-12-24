(function (global) {
  "use strict";

  const READING_DATA = {
    "g8-u1": {
      unitId: "g8-u1",
      title: "Unit 1: Leisure Time",
      subtitle: "Đọc điền từ & Đọc hiểu về thời gian rảnh của thanh thiếu niên",
      cloze: {
        title: "Part 1: Cloze Test — Balanced Leisure Activities",
        passage: "After a stressful week of lessons and exams, teenagers need healthy leisure activities to recharge their energy. While many students are keen (1) _____ surfing the internet or playing online games, spending too much time in front of a screen can harm their eyes and sleep. Experts suggest balancing digital hobbies (2) _____ outdoor activities such as cycling, swimming, or hanging out with friends in a park. DIY projects—like knitting, origami, or decorating notebooks—are also becoming popular because they improve patience and (3) _____. Whatever hobby you choose, remember that leisure time should make you feel relaxed, happy, and (4) _____ for a new week of (5) _____.",
        questions: [
          { id: "g8u1-c1", blank: 1, options: ["in", "on", "at", "with"], correctIndex: 1, explanation: "Cụm tính từ cố định 'be keen on' (thích thú, say mê)." },
          { id: "g8u1-c2", blank: 2, options: ["with", "to", "for", "from"], correctIndex: 0, explanation: "Cấu trúc 'balance A with B' (cân bằng A với B)." },
          { id: "g8u1-c3", blank: 3, options: ["creativity", "pollution", "traffic", "pressure"], correctIndex: 0, explanation: "Dự án tự làm (DIY) phát triển sự kiên nhẫn và sáng tạo ('creativity')." },
          { id: "g8u1-c4", blank: 4, options: ["tired", "ready", "bored", "worried"], correctIndex: 1, explanation: "Cảm thấy thư giãn, vui vẻ và sẵn sàng ('ready') cho tuần mới." },
          { id: "g8u1-c5", blank: 5, options: ["study", "holiday", "sleep", "shopping"], correctIndex: 0, explanation: "Sẵn sàng cho một tuần học tập mới: 'a new week of study'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Minh's Origami Club",
        paragraphs: [
          "Two years ago, Minh used to spend almost three hours every evening scrolling through short videos on his phone. He often felt tired in class and struggled to concentrate on his homework.",
          "Everything changed when his art teacher introduced him to origami, the traditional Japanese art of paper folding. At first, Minh found it tricky to fold even a simple paper crane, but he refused to give up. Soon, he could create intricate dragons, flowers, and geometric stars using only square sheets of paper.",
          "Now, Minh leads a small Origami Club at his school with fifteen active members. Every Friday afternoon, they fold paper animals and gift them to children at a local hospital. Minh says doing DIY crafts with friends is far more rewarding than staring at a phone screen."
        ],
        questions: [
          { id: "g8u1-q1", question: "What problem did Minh have two years ago?", options: ["He had no phone", "He felt tired in class and struggled to concentrate", "He hated art lessons", "He lived far from school"], correctIndex: 1, evidence: "He often felt tired in class and struggled to concentrate on his homework.", explanation: "Do xem điện thoại quá nhiều, Minh hay mệt mỏi trên lớp và khó tập trung." },
          { id: "g8u1-q2", question: "Who introduced Minh to origami?", options: ["His grandfather", "His classmate", "His art teacher", "A YouTube video"], correctIndex: 2, evidence: "Everything changed when his art teacher introduced him to origami, the traditional Japanese art of paper folding.", explanation: "Giáo viên mỹ thuật đã giới thiệu nghệ thuật gấp giấy origami cho Minh." },
          { id: "g8u1-q3", question: "How many active members are in Minh's Origami Club?", options: ["Ten", "Twelve", "Fifteen", "Twenty"], correctIndex: 2, evidence: "Now, Minh leads a small Origami Club at his school with fifteen active members.", explanation: "Câu lạc bộ có 15 thành viên tích cực." },
          { id: "g8u1-q4", question: "What do club members do with the paper animals they fold?", options: ["Sell them online", "Gift them to children at a local hospital", "Keep them at home", "Send them to Japan"], correctIndex: 1, evidence: "Every Friday afternoon, they fold paper animals and gift them to children at a local hospital.", explanation: "Họ tặng các con vật bằng giấy cho trẻ em ở bệnh viện địa phương." },
          { id: "g8u1-q5", question: "What does Minh think about doing DIY crafts with friends?", options: ["It is boring", "It is too expensive", "It is far more rewarding than staring at a phone screen", "It takes too much time"], correctIndex: 2, evidence: "Minh says doing DIY crafts with friends is far more rewarding than staring at a phone screen.", explanation: "Minh thấy làm đồ thủ công cùng bạn bè ý nghĩa hơn nhiều so với nhìn màn hình điện thoại." }
        ]
      }
    },
    "g8-u2": {
      unitId: "g8-u2",
      title: "Unit 2: Life in the Countryside",
      subtitle: "Đọc điền từ & Đọc hiểu về cuộc sống nông thôn",
      cloze: {
        title: "Part 1: Cloze Test — Harvest Time in My Village",
        passage: "October is the busiest yet happiest time in my grandparents' village because it is the rice harvest season. Early in the morning, farmers walk out to the golden paddy (1) _____ to cut the ripe rice. Nowadays, combine harvesters help them finish the work much (2) _____ than before. After the rice is harvested, villagers load it onto trucks and dry the golden grains in the sun. In the late afternoon, children love flying kites on the grassy dyke and (3) _____ buffaloes home. Although rural life has fewer modern shopping malls than the city, people here live more (4) _____ and always treat their neighbours with warm (5) _____.",
        questions: [
          { id: "g8u2-c1", blank: 1, options: ["fields", "squares", "streets", "floors"], correctIndex: 0, explanation: "Cánh đồng lúa là 'paddy fields'." },
          { id: "g8u2-c2", blank: 2, options: ["fast", "faster", "fastest", "more fast"], correctIndex: 1, explanation: "So sánh hơn của trạng từ ngắn 'fast' trước 'than' là 'faster'." },
          { id: "g8u2-c3", blank: 3, options: ["herding", "driving", "cooking", "building"], correctIndex: 0, explanation: "Chăn trâu là 'herding buffaloes'." },
          { id: "g8u2-c4", blank: 4, options: ["peaceful", "peacefully", "peace", "noisily"], correctIndex: 1, explanation: "Bổ nghĩa cho động từ 'live' cần trạng từ 'peacefully'." },
          { id: "g8u2-c5", blank: 5, options: ["hospitality", "pollution", "traffic", "stress"], correctIndex: 0, explanation: "Lòng hiếu khách, sự thân tình là 'hospitality'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Eco-Tourism in a Mekong Village",
        paragraphs: [
          "Located along a quiet branch of the Mekong River, Tan Phong Islet is famous for its lush fruit orchards and peaceful waterways. For generations, local families earned their living mainly by growing rambutan, longan, and durian.",
          "In recent years, many villagers have started welcoming eco-tourists from Ho Chi Minh City and abroad. Visitors can cycle along narrow shaded paths, row wooden boats through coconut canals, and pick fresh tropical fruit right off the trees.",
          "Eco-tourism has brought steady extra income to the community while encouraging villagers to keep their rivers clean. However, local leaders remind everyone to protect the quiet charm of the islet so that it does not become overcrowded."
        ],
        questions: [
          { id: "g8u2-q1", question: "What is Tan Phong Islet famous for?", options: ["Tall skyscrapers", "Lush fruit orchards and peaceful waterways", "Snowy mountains", "Ancient castles"], correctIndex: 1, evidence: "Tan Phong Islet is famous for its lush fruit orchards and peaceful waterways.", explanation: "Cù lao Tân Phong nổi tiếng với vườn cây ăn trái trù phú và kênh rạch yên bình." },
          { id: "g8u2-q2", question: "Which fruits did local families grow for generations?", options: ["Apples and pears", "Rambutan, longan, and durian", "Strawberries and grapes", "Oranges and lemons"], correctIndex: 1, evidence: "local families earned their living mainly by growing rambutan, longan, and durian.", explanation: "Chôm chôm, nhãn và sầu riêng." },
          { id: "g8u2-q3", question: "What can visitors do in the coconut canals?", options: ["Drive motorbikes", "Row wooden boats", "Go skiing", "Watch movies"], correctIndex: 1, evidence: "row wooden boats through coconut canals", explanation: "Du khách có thể chèo xuồng gỗ qua các con rạch dừa." },
          { id: "g8u2-q4", question: "How has eco-tourism helped the community?", options: ["It built big factories", "It brought steady extra income and encouraged clean rivers", "It replaced all farms", "It made fruit more expensive"], correctIndex: 1, evidence: "Eco-tourism has brought steady extra income to the community while encouraging villagers to keep their rivers clean.", explanation: "Mang lại thu nhập ổn định và khuyến khích giữ sạch sông ngòi." },
          { id: "g8u2-q5", question: "What do local leaders warn villagers to avoid?", options: ["Growing durian", "Letting the islet become overcrowded", "Welcoming cyclists", "Planting coconut trees"], correctIndex: 1, evidence: "local leaders remind everyone to protect the quiet charm of the islet so that it does not become overcrowded.", explanation: "Họ nhắc giữ nét yên bình để nơi đây không bị quá tải khách." }
        ]
      }
    },
    "g8-u3": {
      unitId: "g8-u3",
      title: "Unit 3: Teenagers",
      subtitle: "Đọc điền từ & Đọc hiểu về áp lực học tập và câu lạc bộ",
      cloze: {
        title: "Part 1: Cloze Test — Dealing with School Stress",
        passage: "Many teenagers face heavy pressure from exams, homework, and high expectations from parents. When stress builds up, students may feel anxious; (1) _____, they can learn healthy ways to manage it. First, creating a realistic study timetable helps you finish tasks on time (2) _____ staying up late at night. Second, joining a school club—such as sports, music, or chess—lets you make supportive friends and build self-(3) _____. If a problem feels too big to handle alone, you should talk openly (4) _____ a parent, teacher, or school counsellor. Remember, asking for help is a sign of strength, not (5) _____.",
        questions: [
          { id: "g8u3-c1", blank: 1, options: ["however", "therefore", "otherwise", "and"], correctIndex: 0, explanation: "Sau dấu chấm phẩy và trước dấu phẩy mang nghĩa tương phản -> 'however'." },
          { id: "g8u3-c2", blank: 2, options: ["without", "with", "during", "between"], correctIndex: 0, explanation: "Hoàn thành bài đúng hạn mà không phải thức khuya: 'without staying up late'." },
          { id: "g8u3-c3", blank: 3, options: ["confidence", "homework", "traffic", "pollution"], correctIndex: 0, explanation: "Xây dựng sự tự tin: 'build self-confidence'." },
          { id: "g8u3-c4", blank: 4, options: ["to", "at", "for", "of"], correctIndex: 0, explanation: "Cụm động từ 'talk to someone' (trò chuyện với ai)." },
          { id: "g8u3-c5", blank: 5, options: ["weakness", "happiness", "kindness", "fitness"], correctIndex: 0, explanation: "Xin giúp đỡ là dấu hiệu của sức mạnh, không phải yếu đuối ('weakness')." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Being Smart on Social Media",
        paragraphs: [
          "Social media platforms allow teenagers to stay connected with friends, join study groups, and share creative videos. For many Grade 8 students, online forums are also a handy place to ask questions about difficult Maths or English exercises.",
          "However, social media has a downside when used carelessly. Cyberbullying—sending unkind comments or spreading rumours online—can hurt a classmate deeply. In addition, comparing yourself constantly with edited photos online can lower your self-esteem.",
          "To stay safe, experts advise teens to keep their accounts private, think twice before posting anything, and report rude behaviour immediately. Using social media wisely turns it into a helpful tool rather than a source of stress."
        ],
        questions: [
          { id: "g8u3-q1", question: "How can online forums help Grade 8 students?", options: ["By doing their exams", "By letting them ask questions about difficult exercises", "By replacing teachers", "By giving free phones"], correctIndex: 1, evidence: "online forums are also a handy place to ask questions about difficult Maths or English exercises.", explanation: "Diễn đàn trực tuyến giúp học sinh hỏi bài Toán hoặc Tiếng Anh khó." },
          { id: "g8u3-q2", question: "What is cyberbullying according to the passage?", options: ["Playing online games", "Sending unkind comments or spreading rumours online", "Studying late at night", "Editing photos"], correctIndex: 1, evidence: "Cyberbullying—sending unkind comments or spreading rumours online—can hurt a classmate deeply.", explanation: "Gửi bình luận ác ý hoặc tung tin đồn trên mạng." },
          { id: "g8u3-q3", question: "What can lower a teenager's self-esteem?", options: ["Joining study groups", "Comparing oneself constantly with edited photos online", "Reporting rude behaviour", "Asking a teacher for help"], correctIndex: 1, evidence: "comparing yourself constantly with edited photos online can lower your self-esteem.", explanation: "Liên tục so sánh bản thân với ảnh đã chỉnh sửa trên mạng." },
          { id: "g8u3-q4", question: "Which safety tip do experts give?", options: ["Share passwords with friends", "Post everything publicly", "Keep accounts private and think twice before posting", "Ignore rude messages forever"], correctIndex: 2, evidence: "experts advise teens to keep their accounts private, think twice before posting anything, and report rude behaviour immediately.", explanation: "Giữ tài khoản riêng tư, suy nghĩ kỹ trước khi đăng và báo cáo hành vi thô lỗ." },
          { id: "g8u3-q5", question: "What is the main message of the passage?", options: ["Teens should never use the internet", "Social media is always dangerous", "Using social media wisely makes it a helpful tool", "Only adults can use forums"], correctIndex: 2, evidence: "Using social media wisely turns it into a helpful tool rather than a source of stress.", explanation: "Sử dụng mạng xã hội thông minh sẽ biến nó thành công cụ hữu ích." }
        ]
      }
    },
    "g8-u4": {
      unitId: "g8-u4",
      title: "Unit 4: Ethnic Groups of Viet Nam",
      subtitle: "Đọc điền từ & Đọc hiểu về các dân tộc Việt Nam",
      cloze: {
        title: "Part 1: Cloze Test — Stilt Houses in the Highlands",
        passage: "Viet Nam is a multi-ethnic country with 54 ethnic groups, each possessing its own colourful costumes, festivals, and architecture. In the northern mountains and Central Highlands, many ethnic minority families live in traditional (1) _____ houses made of wood, bamboo, and palm leaves. These houses stand on tall posts to protect the family (2) _____ wild animals and heavy floods. The space underneath the floor is often used to store farming tools or raise livestock. Inside, an open fire in the centre keeps the home warm (3) _____ cold winter nights and serves as a gathering place where elders tell folk (4) _____ to younger generations. Visiting a stilt house is a memorable way to appreciate Viet Nam's cultural (5) _____.",
        questions: [
          { id: "g8u4-c1", blank: 1, options: ["stilt", "glass", "brick", "steel"], correctIndex: 0, explanation: "Nhà sàn truyền thống là 'stilt houses'." },
          { id: "g8u4-c2", blank: 2, options: ["from", "with", "at", "for"], correctIndex: 0, explanation: "Cấu trúc 'protect someone from something' (bảo vệ khỏi)." },
          { id: "g8u4-c3", blank: 3, options: ["on", "in", "at", "to"], correctIndex: 0, explanation: "Trước buổi/đêm có tính từ bổ nghĩa dùng 'on' ('on cold winter nights')." },
          { id: "g8u4-c4", blank: 4, options: ["tales", "tickets", "exams", "maps"], correctIndex: 0, explanation: "Kể chuyện dân gian: 'tell folk tales'." },
          { id: "g8u4-c5", blank: 5, options: ["diversity", "traffic", "electricity", "weather"], correctIndex: 0, explanation: "Sự đa dạng văn hóa: 'cultural diversity'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Terraced Fields of Mu Cang Chai",
        paragraphs: [
          "High in the mountains of Yen Bai Province, the terraced rice fields of Mu Cang Chai look like giant golden staircases climbing up into the clouds. They were carefully carved out of steep hillsides by the Hmong people over hundreds of years.",
          "Because flat land is rare in the northern highlands, building terraces was a brilliant farming solution. Each step traps rainwater flowing down from the mountain peaks, allowing farmers to grow rice even on steep slopes.",
          "In late September and October, when the rice ripens, photographers and travellers from across the country visit Mu Cang Chai. Besides admiring the landscape, guests can attend highland markets to see hand-woven brocade and taste five-colour sticky rice."
        ],
        questions: [
          { id: "g8u4-q1", question: "Where are the terraced fields of Mu Cang Chai located?", options: ["In Dong Nai Province", "In Yen Bai Province", "In the Mekong Delta", "In Quang Nam Province"], correctIndex: 1, evidence: "High in the mountains of Yen Bai Province, the terraced rice fields of Mu Cang Chai look like giant golden staircases", explanation: "Ở tỉnh Yên Bái." },
          { id: "g8u4-q2", question: "Which ethnic group carved these terraced fields?", options: ["The Khmer", "The Cham", "The Hmong", "The Ede"], correctIndex: 2, evidence: "They were carefully carved out of steep hillsides by the Hmong people over hundreds of years.", explanation: "Do người H'Mông tạo nên qua hàng trăm năm." },
          { id: "g8u4-q3", question: "Why did farmers build terraced fields?", options: ["To attract tourists", "Because flat land is rare and terraces trap rainwater on steep slopes", "To build stilt houses", "To grow coffee"], correctIndex: 1, evidence: "Because flat land is rare in the northern highlands, building terraces was a brilliant farming solution. Each step traps rainwater flowing down from the mountain peaks", explanation: "Vì đất bằng hiếm và mỗi bậc thang giữ nước mưa để trồng lúa." },
          { id: "g8u4-q4", question: "When does the rice ripen in Mu Cang Chai?", options: ["In January and February", "In April and May", "In late September and October", "In December"], correctIndex: 2, evidence: "In late September and October, when the rice ripens", explanation: "Vào cuối tháng Chín và tháng Mười." },
          { id: "g8u4-q5", question: "What local specialty can guests taste at the highland markets?", options: ["Beef pho", "Five-colour sticky rice", "Mooncakes", "Mango smoothies"], correctIndex: 1, evidence: "see hand-woven brocade and taste five-colour sticky rice.", explanation: "Xôi ngũ sắc ('five-colour sticky rice')." }
        ]
      }
    },
    "g8-u5": {
      unitId: "g8-u5",
      title: "Unit 5: Our Customs and Traditions",
      subtitle: "Đọc điền từ & Đọc hiểu về phong tục tập quán Việt Nam",
      cloze: {
        title: "Part 1: Cloze Test — Vietnamese Table Manners",
        passage: "Every culture has its own customs, and Vietnamese family meals follow several respectful traditions. Before eating, younger members always invite grandparents and parents to start the meal first to show (1) _____. When passing a bowl or a cup to an older person, it is polite to use (2) _____ hands. During the meal, people share dishes placed in the middle of the table and use chopsticks carefully. You should not stick your chopsticks upright in a bowl of rice, (3) _____ that custom is only for offerings to ancestors. Maintaining these meaningful table (4) _____ helps strengthen family bonds and preserve our cultural (5) _____.",
        questions: [
          { id: "g8u5-c1", blank: 1, options: ["respect", "noise", "speed", "anger"], correctIndex: 0, explanation: "Mời ông bà bố mẹ trước để thể hiện sự kính trọng ('respect')." },
          { id: "g8u5-c2", blank: 2, options: ["both", "one", "no", "each"], correctIndex: 0, explanation: "Đưa bát bằng cả hai tay: 'both hands'." },
          { id: "g8u5-c3", blank: 3, options: ["because", "although", "so", "but"], correctIndex: 0, explanation: "Giải thích lý do không cắm đũa thẳng đứng -> 'because'." },
          { id: "g8u5-c4", blank: 4, options: ["manners", "tickets", "games", "subjects"], correctIndex: 0, explanation: "Phép lịch sự trên bàn ăn là 'table manners'." },
          { id: "g8u5-c5", blank: 5, options: ["identity", "pollution", "traffic", "device"], correctIndex: 0, explanation: "Gìn giữ bản sắc văn hóa: 'cultural identity'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — The Kitchen Gods Ceremony",
        paragraphs: [
          "On the 23rd day of the twelfth lunar month, Vietnamese families celebrate the Kitchen Gods Ceremony, also known as Ong Cong Ong Tao Day. This beloved tradition marks the official start of Tet preparations.",
          "According to folk legend, three Kitchen Gods watch over each family's home throughout the year and ride golden carp up to Heaven to report the family's good deeds to the Jade Emperor. To prepare for their journey, families clean the kitchen thoroughly and place fresh fruit, sticky rice, and sweet soup on the altar.",
          "After burning incense, people release live golden carp into local rivers or lakes. Today, environmental groups remind everyone to take their plastic bags home after releasing the fish so the waterways stay clean and beautiful."
        ],
        questions: [
          { id: "g8u5-q1", question: "When is the Kitchen Gods Ceremony celebrated?", options: ["On the 1st day of the lunar year", "On the 15th day of the eighth lunar month", "On the 23rd day of the twelfth lunar month", "On December 25th"], correctIndex: 2, evidence: "On the 23rd day of the twelfth lunar month, Vietnamese families celebrate the Kitchen Gods Ceremony", explanation: "Vào ngày 23 tháng Chạp (tháng 12 âm lịch)." },
          { id: "g8u5-q2", question: "How do the Kitchen Gods travel to Heaven in legend?", options: ["By dragon", "By riding golden carp", "By cloud", "By boat"], correctIndex: 1, evidence: "ride golden carp up to Heaven to report the family's good deeds to the Jade Emperor.", explanation: "Cưỡi cá chép vàng lên thiên đình." },
          { id: "g8u5-q3", question: "What do families clean thoroughly before the ceremony?", options: ["The garden", "The kitchen", "The street", "The roof"], correctIndex: 1, evidence: "families clean the kitchen thoroughly and place fresh fruit, sticky rice, and sweet soup on the altar.", explanation: "Các gia đình dọn dẹp nhà bếp thật sạch sẽ." },
          { id: "g8u5-q4", question: "Where do people release the live golden carp?", options: ["Into local rivers or lakes", "Into the sea only", "Into garden buckets", "At the market"], correctIndex: 0, evidence: "people release live golden carp into local rivers or lakes.", explanation: "Thả cá chép sống xuống sông hoặc hồ địa phương." },
          { id: "g8u5-q5", question: "What do environmental groups remind people to do?", options: ["Buy bigger fish", "Take their plastic bags home", "Burn more paper", "Release fish at midnight"], correctIndex: 1, evidence: "environmental groups remind everyone to take their plastic bags home after releasing the fish", explanation: "Nhắc mọi người mang túi ni-lông về nhà sau khi thả cá." }
        ]
      }
    },
    "g8-u6": {
      unitId: "g8-u6",
      title: "Unit 6: Lifestyles",
      subtitle: "Đọc điền từ & Đọc hiểu về các lối sống trên thế giới",
      cloze: {
        title: "Part 1: Cloze Test — Online Learning and Modern Lifestyles",
        passage: "Technology has changed the way students learn and live every day. In the past, learners had to sit in a physical classroom for every lesson, (1) _____ today many students combine school classes with interactive online learning. If you have a stable internet connection, you (2) _____ review English vocabulary or watch science experiments from home at your own pace. However, studying online requires strong self-(3) _____ so you do not get distracted by games or social media. Unless students take short breaks to stretch and rest their eyes, they will soon feel (4) _____. A smart modern lifestyle balances digital convenience with real-world (5) _____.",
        questions: [
          { id: "g8u6-c1", blank: 1, options: ["but", "so", "because", "or"], correctIndex: 0, explanation: "Tương phản giữa quá khứ và hiện tại -> dùng 'but'." },
          { id: "g8u6-c2", blank: 2, options: ["can", "mustn't", "did", "were"], correctIndex: 0, explanation: "Câu điều kiện loại 1 chỉ khả năng -> 'can'." },
          { id: "g8u6-c3", blank: 3, options: ["discipline", "weather", "costume", "traffic"], correctIndex: 0, explanation: "Học trực tuyến đòi hỏi tính tự giác/kỷ luật cao: 'self-discipline'." },
          { id: "g8u6-c4", blank: 4, options: ["exhausted", "excited", "hungry", "proud"], correctIndex: 0, explanation: "Không nghỉ ngơi mắt sẽ sớm cảm thấy kiệt sức ('exhausted')." },
          { id: "g8u6-c5", blank: 5, options: ["interaction", "pollution", "disaster", "homework"], correctIndex: 0, explanation: "Cân bằng tiện ích số với tương tác ngoài đời thực: 'real-world interaction'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — The Nomadic Lifestyle in Mongolia",
        paragraphs: [
          "While most of the world lives in permanent houses and busy cities, about one third of Mongolia's population still follows a traditional nomadic lifestyle. Nomadic families move across the vast green steppes several times a year to find fresh grass for their herds of horses, sheep, and goats.",
          "Their home is a round, portable tent called a ger, made from a wooden frame covered with thick wool felt. Amazingly, a whole family can pack up a ger in less than two hours and load it onto trucks or carts when it is time to relocate.",
          "Even though modern nomads now use solar panels to charge mobile phones and watch satellite TV, they still treasure their close bond with nature and warmly welcome any traveller who stops by for a cup of salted milk tea."
        ],
        questions: [
          { id: "g8u6-q1", question: "Why do Mongolian nomadic families move several times a year?", options: ["To escape tourists", "To find fresh grass for their herds", "To build brick houses", "To go shopping"], correctIndex: 1, evidence: "Nomadic families move across the vast green steppes several times a year to find fresh grass for their herds of horses, sheep, and goats.", explanation: "Để tìm đồng cỏ tươi cho đàn ngựa, cừu và dê." },
          { id: "g8u6-q2", question: "What is a traditional Mongolian round tent called?", options: ["A stilt house", "A igloo", "A ger", "A cabin"], correctIndex: 2, evidence: "Their home is a round, portable tent called a ger", explanation: "Lều tròn di động của người Mông Cổ gọi là 'ger'." },
          { id: "g8u6-q3", question: "How quickly can a family pack up a ger?", options: ["In two days", "In less than two hours", "In ten minutes", "In a week"], correctIndex: 1, evidence: "a whole family can pack up a ger in less than two hours", explanation: "Trong chưa đầy hai tiếng đồng hồ." },
          { id: "g8u6-q4", question: "What modern technology do many nomads use today?", options: ["Subway trains", "Solar panels, mobile phones, and satellite TV", "Skyscrapers", "Electric ferries"], correctIndex: 1, evidence: "modern nomads now use solar panels to charge mobile phones and watch satellite TV", explanation: "Họ dùng pin mặt trời để sạc điện thoại và xem truyền hình vệ tinh." },
          { id: "g8u6-q5", question: "What drink do Mongolian nomads often offer travellers?", options: ["Green tea", "Salted milk tea", "Lemonade", "Coffee"], correctIndex: 1, evidence: "warmly welcome any traveller who stops by for a cup of salted milk tea.", explanation: "Trà sữa mặn ('salted milk tea')." }
        ]
      }
    },
    "g8-u7": {
      unitId: "g8-u7",
      title: "Unit 7: Environmental Protection",
      subtitle: "Đọc điền từ & Đọc hiểu về bảo vệ môi trường",
      cloze: {
        title: "Part 1: Cloze Test — Cutting Down Single-Use Plastics",
        passage: "Plastic waste has become one of the greatest threats to our oceans and marine wildlife. Every year, millions of tonnes of single-use plastic bags, straws, and bottles end (1) _____ in the sea, where sea turtles and seabirds often mistake them for food. Before we throw a plastic bottle away, we should ask ourselves whether it can be reused or (2) _____. Many schools in Viet Nam are now encouraging students to bring refillable water bottles and cloth shopping bags. As soon (3) _____ everyone reduces their daily plastic use, our beaches and rivers will become much cleaner. Protecting endangered (4) _____ and natural habitats is a responsibility we all (5) _____.",
        questions: [
          { id: "g8u7-c1", blank: 1, options: ["up", "in", "on", "at"], correctIndex: 0, explanation: "Cụm động từ 'end up' (kết cục trôi ra biển)." },
          { id: "g8u7-c2", blank: 2, options: ["recycled", "polluted", "damaged", "wasted"], correctIndex: 0, explanation: "Tái sử dụng hoặc tái chế: 'reused or recycled'." },
          { id: "g8u7-c3", blank: 3, options: ["as", "than", "like", "when"], correctIndex: 0, explanation: "Liên từ thời gian 'As soon as' (ngay khi)." },
          { id: "g8u7-c4", blank: 4, options: ["species", "devices", "vehicles", "festivals"], correctIndex: 0, explanation: "Các loài có nguy cơ tuyệt chủng: 'endangered species'." },
          { id: "g8u7-c5", blank: 5, options: ["share", "forget", "ignore", "avoid"], correctIndex: 0, explanation: "Trách nhiệm mà tất cả chúng ta cùng chia sẻ: 'share'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Cat Tien National Park",
        paragraphs: [
          "Located about 150 kilometres northeast of Ho Chi Minh City, Cat Tien National Park is one of Viet Nam's most important wildlife reserves. Covering over 70,000 hectares of lowland tropical forest, the park protects a rich ecosystem of ancient trees, wetlands, and rare animals.",
          "Cat Tien is home to endangered species such as the golden-cheeked gibbon, Asian elephant, and Siamese crocodile. Visitors can take guided walks along forest trails or visit Bau Sau (Crocodile Lake) to observe wildlife quietly from wooden watchtowers.",
          "To reduce our carbon footprint and protect the forest, rangers enforce strict rules against littering and illegal hunting. By supporting eco-friendly tours, students and families help fund conservation programmes that keep Cat Tien thriving."
        ],
        questions: [
          { id: "g8u7-q1", question: "How large is Cat Tien National Park?", options: ["Over 7,000 hectares", "Over 70,000 hectares", "About 150 hectares", "Over 700,000 hectares"], correctIndex: 1, evidence: "Covering over 70,000 hectares of lowland tropical forest", explanation: "Rộng hơn 70.000 héc-ta rừng nhiệt đới." },
          { id: "g8u7-q2", question: "Which endangered animal is mentioned as living in Cat Tien?", options: ["Polar bear", "Golden-cheeked gibbon", "Kangaroo", "Penguin"], correctIndex: 1, evidence: "Cat Tien is home to endangered species such as the golden-cheeked gibbon, Asian elephant, and Siamese crocodile.", explanation: "Vượn má vàng ('golden-cheeked gibbon'), voi châu Á và cá sấu Xiêm." },
          { id: "g8u7-q3", question: "How can visitors observe wildlife at Bau Sau?", options: ["From helicopters", "From wooden watchtowers", "By swimming in the lake", "By feeding the animals"], correctIndex: 1, evidence: "visit Bau Sau (Crocodile Lake) to observe wildlife quietly from wooden watchtowers.", explanation: "Quan sát yên lặng từ các tháp canh bằng gỗ." },
          { id: "g8u7-q4", question: "What do rangers strictly forbid in the park?", options: ["Taking photos", "Walking on trails", "Littering and illegal hunting", "Bird watching"], correctIndex: 2, evidence: "rangers enforce strict rules against littering and illegal hunting.", explanation: "Cấm xả rác và săn bắt trái phép." },
          { id: "g8u7-q5", question: "How do eco-friendly tours benefit the park?", options: ["They build shopping malls", "They help fund conservation programmes", "They cut down old trees", "They expand highways"], correctIndex: 1, evidence: "supporting eco-friendly tours, students and families help fund conservation programmes that keep Cat Tien thriving.", explanation: "Giúp gây quỹ cho các chương trình bảo tồn." }
        ]
      }
    },
    "g8-u8": {
      unitId: "g8-u8",
      title: "Unit 8: Shopping",
      subtitle: "Đọc điền từ & Đọc hiểu về mua sắm truyền thống và trực tuyến",
      cloze: {
        title: "Part 1: Cloze Test — Smart Shopping Habits",
        passage: "Whether you love browsing a colourful open-air market or ordering goods online, being a smart shopper saves both money and time. At traditional markets, prices are not always fixed, so buyers can (1) _____ politely with sellers for a fair deal. On the other hand, modern shopping centres display clear price (2) _____ and offer air-conditioned comfort. Online shopping is even more convenient because you can compare reviews and wait for seasonal (3) _____ from home. However, shoppers should always check the return policy before paying and avoid becoming a (4) _____ who buys things they never actually (5) _____.",
        questions: [
          { id: "g8u8-c1", blank: 1, options: ["bargain", "complain", "shout", "borrow"], correctIndex: 0, explanation: "Mặc cả lịch sự với người bán là 'bargain'." },
          { id: "g8u8-c2", blank: 2, options: ["tags", "bags", "maps", "hats"], correctIndex: 0, explanation: "Nhãn giá là 'price tags'." },
          { id: "g8u8-c3", blank: 3, options: ["discounts", "disasters", "subjects", "habits"], correctIndex: 0, explanation: "Chờ các đợt giảm giá theo mùa: 'seasonal discounts'." },
          { id: "g8u8-c4", blank: 4, options: ["shopaholic", "volunteer", "scientist", "cyclist"], correctIndex: 0, explanation: "Người nghiện mua sắm là 'shopaholic'." },
          { id: "g8u8-c5", blank: 5, options: ["need", "forget", "lose", "break"], correctIndex: 0, explanation: "Mua những thứ không bao giờ thực sự cần: 'need'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Ben Thanh Market and Online Stores",
        paragraphs: [
          "For over a century, Ben Thanh Market in Ho Chi Minh City has been a bustling symbol of local trade. Every morning, hundreds of stalls open with fresh tropical fruit, aromatic coffee beans, handmade silk scarves, and sizzling street food.",
          "While many young people today prefer ordering clothes and books through mobile shopping apps, traditional markets still offer something an app cannot replace: warm face-to-face conversations and the chance to touch, smell, and taste products before buying.",
          "Smart consumers often combine both styles. They buy daily groceries from friendly neighbourhood vendors and use verified online platforms for electronics or hard-to-find textbooks—always checking seller ratings carefully to avoid scams."
        ],
        questions: [
          { id: "g8u8-q1", question: "How long has Ben Thanh Market been a symbol of local trade?", options: ["For ten years", "For fifty years", "For over a century", "Since last year"], correctIndex: 2, evidence: "For over a century, Ben Thanh Market in Ho Chi Minh City has been a bustling symbol of local trade.", explanation: "Hơn một thế kỷ ('over a century')." },
          { id: "g8u8-q2", question: "What do many young people prefer to order through mobile apps?", options: ["Fresh fish", "Clothes and books", "Street food", "Silk lanterns"], correctIndex: 1, evidence: "many young people today prefer ordering clothes and books through mobile shopping apps", explanation: "Quần áo và sách." },
          { id: "g8u8-q3", question: "What can traditional markets offer that shopping apps cannot?", options: ["Free delivery", "Warm face-to-face conversations and testing products directly", "24/7 opening hours", "Digital coupons"], correctIndex: 1, evidence: "warm face-to-face conversations and the chance to touch, smell, and taste products before buying.", explanation: "Trò chuyện trực tiếp thân tình và cơ hội chạm, ngửi, nếm thử sản phẩm." },
          { id: "g8u8-q4", question: "What do smart consumers use verified online platforms for?", options: ["Daily fresh vegetables", "Electronics or hard-to-find textbooks", "Hot noodle soup", "Haircuts"], correctIndex: 1, evidence: "use verified online platforms for electronics or hard-to-find textbooks", explanation: "Đồ điện tử hoặc sách giáo khoa khó tìm." },
          { id: "g8u8-q5", question: "Why should online shoppers check seller ratings carefully?", options: ["To get free gifts", "To avoid scams", "To bargain harder", "To find market maps"], correctIndex: 1, evidence: "always checking seller ratings carefully to avoid scams.", explanation: "Để tránh bị lừa đảo ('to avoid scams')." }
        ]
      }
    },
    "g8-u9": {
      unitId: "g8-u9",
      title: "Unit 9: Natural Disasters",
      subtitle: "Đọc điền từ & Đọc hiểu về phòng chống thiên tai",
      cloze: {
        title: "Part 1: Cloze Test — Preparing an Emergency Kit",
        passage: "Natural disasters such as storms, floods, and earthquakes can strike unexpectedly, so every family should prepare an emergency kit in advance. First, store enough bottled drinking water and canned food to last for at (1) _____ three days. Second, pack a flashlight, extra batteries, a whistle, and a basic first-aid (2) _____ in a waterproof backpack. You should also keep a battery-powered radio so you can listen to official weather (3) _____ if the electricity goes out. When a strong storm is approaching, stay indoors away from glass windows and follow instructions from local (4) _____. Being well prepared can save lives and reduce property (5) _____.",
        questions: [
          { id: "g8u9-c1", blank: 1, options: ["least", "most", "last", "once"], correctIndex: 0, explanation: "Cụm từ 'at least' (ít nhất)." },
          { id: "g8u9-c2", blank: 2, options: ["kit", "map", "toy", "pen"], correctIndex: 0, explanation: "Bộ sơ cứu là 'first-aid kit'." },
          { id: "g8u9-c3", blank: 3, options: ["warnings", "songs", "stories", "movies"], correctIndex: 0, explanation: "Nghe cảnh báo thời tiết chính thức: 'weather warnings'." },
          { id: "g8u9-c4", blank: 4, options: ["authorities", "tourists", "shoppers", "actors"], correctIndex: 0, explanation: "Tuân theo hướng dẫn của chính quyền địa phương: 'local authorities'." },
          { id: "g8u9-c5", blank: 5, options: ["damage", "beauty", "comfort", "success"], correctIndex: 0, explanation: "Giảm thiệt hại về tài sản: 'property damage'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Earthquake Drills in Japanese Schools",
        paragraphs: [
          "Because Japan sits along the Pacific Ring of Fire, earthquakes occur frequently there. Instead of panicking, Japanese students learn calm and practical safety skills from primary school onward.",
          "Several times a year, schools hold surprise earthquake drills. As soon as the alarm sounds, students immediately practice 'Drop, Cover, and Hold On': they drop to the floor, crawl under their sturdy wooden desks, and protect their heads with padded hoods stored on the backs of their chairs.",
          "Once the shaking stops, teachers lead each class calmly in single file out to the open playground, away from tall buildings and power lines. Thanks to regular training and earthquake-resistant buildings, Japan keeps its citizens remarkably safe."
        ],
        questions: [
          { id: "g8u9-q1", question: "Why do earthquakes happen frequently in Japan?", options: ["Because it is very cold", "Because Japan sits along the Pacific Ring of Fire", "Because it has tall buildings", "Because of heavy rain"], correctIndex: 1, evidence: "Because Japan sits along the Pacific Ring of Fire, earthquakes occur frequently there.", explanation: "Vì Nhật Bản nằm dọc Vành đai lửa Thái Bình Dương." },
          { id: "g8u9-q2", question: "What do students do immediately when the drill alarm sounds?", options: ["Run out of the room", "Practice 'Drop, Cover, and Hold On' under their desks", "Open all windows", "Call their parents"], correctIndex: 1, evidence: "students immediately practice 'Drop, Cover, and Hold On': they drop to the floor, crawl under their sturdy wooden desks", explanation: "Họ cúi thấp, chui xuống gầm bàn gỗ chắc chắn và giữ chặt." },
          { id: "g8u9-q3", question: "Where are the students' protective padded hoods stored?", options: ["In the library", "On the backs of their chairs", "In the playground", "In the teacher's office"], correctIndex: 1, evidence: "protect their heads with padded hoods stored on the backs of their chairs.", explanation: "Mũ đệm bảo vệ đầu được treo ngay sau lưng ghế." },
          { id: "g8u9-q4", question: "Where do teachers lead students after the shaking stops?", options: ["To the rooftop", "To the open playground, away from buildings and power lines", "To the basement", "To the nearest shop"], correctIndex: 1, evidence: "teachers lead each class calmly in single file out to the open playground, away from tall buildings and power lines.", explanation: "Ra sân chơi thoáng đãng, tránh xa nhà cao tầng và đường dây điện." },
          { id: "g8u9-q5", question: "What two factors help keep Japanese citizens remarkably safe?", options: ["Regular training and earthquake-resistant buildings", "Deep rivers and forests", "Fast trains and buses", "Warm weather and beaches"], correctIndex: 0, evidence: "Thanks to regular training and earthquake-resistant buildings, Japan keeps its citizens remarkably safe.", explanation: "Nhờ diễn tập thường xuyên và các công trình chống động đất." }
        ]
      }
    },
    "g8-u10": {
      unitId: "g8-u10",
      title: "Unit 10: Communication in the Future",
      subtitle: "Đọc điền từ & Đọc hiểu về giao tiếp trong tương lai",
      cloze: {
        title: "Part 1: Cloze Test — Holography and Real-Time Translation",
        passage: "Communication has evolved dramatically from handwritten letters to instant video calls, and the future promises even more exciting breakthroughs. In twenty years, holography may allow families living in different countries to talk face to face as 3D projections right (1) _____ their living rooms. Moreover, smart earbuds with real-time translation will help travellers understand any foreign language (2) _____ a single second, removing language (3) _____ completely. Even when technology becomes super advanced, experts remind us that warm eye contact, polite tone, and active (4) _____ will always remain the heart of true human (5) _____.",
        questions: [
          { id: "g8u10-c1", blank: 1, options: ["in", "at", "on", "to"], correctIndex: 0, explanation: "Ngay trong phòng khách: 'in their living rooms'." },
          { id: "g8u10-c2", blank: 2, options: ["within", "between", "under", "opposite"], correctIndex: 0, explanation: "Trong vòng một giây: 'within a single second'." },
          { id: "g8u10-c3", blank: 3, options: ["barriers", "tickets", "ladders", "mirrors"], correctIndex: 0, explanation: "Xóa bỏ rào cản ngôn ngữ: 'language barriers'." },
          { id: "g8u10-c4", blank: 4, options: ["listening", "shouting", "typing", "scrolling"], correctIndex: 0, explanation: "Lắng nghe chủ động: 'active listening'." },
          { id: "g8u10-c5", blank: 5, options: ["connection", "pollution", "traffic", "construction"], correctIndex: 0, explanation: "Trái tim của sự kết nối giữa con người: 'human connection'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Emojis: The Visual Language",
        paragraphs: [
          "When we send text messages to friends, we cannot see their facial expressions or hear their tone of voice. That is why emojis—tiny digital icons showing smiles, thumbs-up, or hearts—have become a universal part of modern communication.",
          "Created in Japan in 1999 by designer Shigetaka Kurita, the very first set had only 176 simple pixel symbols. Today, there are more than three thousand official emojis used billions of times every single day across every continent.",
          "Emojis make casual chats warmer and help prevent misunderstandings. However, language teachers point out that emojis should stay in friendly messages; for formal emails to teachers or future employers, clear and polite words are still the best choice."
        ],
        questions: [
          { id: "g8u10-q1", question: "Why have emojis become so important in text messages?", options: ["They make phones faster", "Because we cannot see facial expressions or hear tone of voice in texts", "They replace all books", "They cost money"], correctIndex: 1, evidence: "When we send text messages to friends, we cannot see their facial expressions or hear their tone of voice. That is why emojis—tiny digital icons showing smiles, thumbs-up, or hearts—have become a universal part of modern communication.", explanation: "Vì tin nhắn chữ không thể hiện nét mặt hay giọng điệu." },
          { id: "g8u10-q2", question: "Where and when were emojis first created?", options: ["In the USA in 2010", "In Japan in 1999", "In Korea in 2005", "In the UK in 1990"], correctIndex: 1, evidence: "Created in Japan in 1999 by designer Shigetaka Kurita", explanation: "Tại Nhật Bản năm 1999 bởi nhà thiết kế Shigetaka Kurita." },
          { id: "g8u10-q3", question: "How many symbols were in the very first emoji set?", options: ["50", "100", "176", "3,000"], correctIndex: 2, evidence: "the very first set had only 176 simple pixel symbols.", explanation: "Bộ đầu tiên chỉ có 176 biểu tượng pixel đơn giản." },
          { id: "g8u10-q4", question: "Where should students avoid using emojis?", options: ["In friendly chats", "In formal emails to teachers or future employers", "In family groups", "In birthday wishes"], correctIndex: 1, evidence: "for formal emails to teachers or future employers, clear and polite words are still the best choice.", explanation: "Trong email trang trọng gửi thầy cô hoặc nhà tuyển dụng." },
          { id: "g8u10-q5", question: "How do emojis help in casual chats?", options: ["They make chats warmer and help prevent misunderstandings", "They translate languages", "They check spelling", "They save battery"], correctIndex: 0, evidence: "Emojis make casual chats warmer and help prevent misunderstandings.", explanation: "Làm cuộc trò chuyện thân mật hơn và tránh hiểu lầm." }
        ]
      }
    },
    "g8-u11": {
      unitId: "g8-u11",
      title: "Unit 11: Science and Technology",
      subtitle: "Đọc điền từ & Đọc hiểu về khoa học và công nghệ giáo dục",
      cloze: {
        title: "Part 1: Cloze Test — Smart Classrooms of Tomorrow",
        passage: "Modern science and technology are transforming education faster than ever before. Many schools now use interactive whiteboards and digital tablets to make lessons more (1) _____ and visual. With virtual reality headsets, students can explore the inside of a human cell or walk through ancient Rome without leaving their (2) _____. Fingerprint scanners and face (3) _____ systems can also help schools check attendance automatically in seconds. Although artificial intelligence can answer questions and grade quizzes quickly, teachers remain irreplaceable because they inspire students with care, patience, and real human (4) _____. Technology works best when it supports both teachers and (5) _____.",
        questions: [
          { id: "g8u11-c1", blank: 1, options: ["engaging", "boring", "sleepy", "heavy"], correctIndex: 0, explanation: "Làm bài học sinh động, lôi cuốn hơn: 'engaging'." },
          { id: "g8u11-c2", blank: 2, options: ["classroom", "airport", "stadium", "market"], correctIndex: 0, explanation: "Khám phá thế giới mà không cần rời khỏi lớp học: 'classroom'." },
          { id: "g8u11-c3", blank: 3, options: ["recognition", "pollution", "decoration", "tradition"], correctIndex: 0, explanation: "Hệ thống nhận diện khuôn mặt là 'face recognition'." },
          { id: "g8u11-c4", blank: 4, options: ["empathy", "battery", "plastic", "noise"], correctIndex: 0, explanation: "Sự thấu cảm của con người: 'empathy'." },
          { id: "g8u11-c5", blank: 5, options: ["learners", "drivers", "tourists", "bakers"], correctIndex: 0, explanation: "Hỗ trợ cả giáo viên lẫn người học ('learners')." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — 3D Printing in Medicine and School",
        paragraphs: [
          "A 3D printer does not print ink onto flat paper; instead, it builds real solid objects layer by layer from plastic, metal, or even safe medical materials based on a digital computer design.",
          "In medicine, 3D printing has changed thousands of lives. Doctors can now design lightweight, custom-made prosthetic hands for children at a fraction of the traditional cost. As a child grows, a new hand can be printed in just a few hours.",
          "In schools, 3D printers allow students to turn their Science and Maths ideas into real prototypes—from miniature wind turbines to Braille storybooks for visually impaired readers. This invention shows how technology can solve real-world problems creatively."
        ],
        questions: [
          { id: "g8u11-q1", question: "How does a 3D printer create objects?", options: ["By painting on paper", "By building solid objects layer by layer from a digital design", "By carving stone", "By sewing cloth"], correctIndex: 1, evidence: "it builds real solid objects layer by layer from plastic, metal, or even safe medical materials based on a digital computer design.", explanation: "Tạo vật thể rắn từng lớp một theo thiết kế số." },
          { id: "g8u11-q2", question: "How has 3D printing helped children in medicine?", options: ["By making lightweight, custom-made prosthetic hands at low cost", "By cooking healthy meals", "By replacing hospitals", "By printing paper books"], correctIndex: 0, evidence: "Doctors can now design lightweight, custom-made prosthetic hands for children at a fraction of the traditional cost.", explanation: "In bàn tay giả nhẹ, vừa vặn theo cỡ từng trẻ với chi phí rất thấp." },
          { id: "g8u11-q3", question: "How long does it take to print a new prosthetic hand as a child grows?", options: ["Several months", "Two weeks", "Just a few hours", "Ten minutes"], correctIndex: 2, evidence: "As a child grows, a new hand can be printed in just a few hours.", explanation: "Chỉ mất vài giờ đồng hồ." },
          { id: "g8u11-q4", question: "What example of a school 3D printing project helps visually impaired readers?", options: ["Wind turbines", "Braille storybooks", "Toy cars", "Plastic cups"], correctIndex: 1, evidence: "from miniature wind turbines to Braille storybooks for visually impaired readers.", explanation: "Sách truyện chữ nổi Braille cho người khiếm thị." },
          { id: "g8u11-q5", question: "What is the main idea of the passage?", options: ["3D printers are too expensive", "3D printing is only for artists", "3D printing is a creative technology solving real-world problems", "Paper printers are better"], correctIndex: 2, evidence: "This invention shows how technology can solve real-world problems creatively.", explanation: "In 3D là công nghệ sáng tạo giúp giải quyết các vấn đề thực tiễn." }
        ]
      }
    },
    "g8-u12": {
      unitId: "g8-u12",
      title: "Unit 12: Life on Other Planets",
      subtitle: "Đọc điền từ & Đọc hiểu về vũ trụ và các hành tinh",
      cloze: {
        title: "Part 1: Cloze Test — Could Humans Live on Mars?",
        passage: "For decades, astronomers have wondered whether humans will ever live on another planet, and Mars is the top candidate. Known as the Red Planet because of its rusty iron dust, Mars has a day length almost identical (1) _____ Earth's—about 24 hours and 37 minutes. However, living there would be extremely challenging. The Martian atmosphere is very thin and mostly carbon dioxide, so astronauts cannot breathe without special space (2) _____. Temperatures often drop far (3) _____ freezing at night, and liquid water is scarce on the surface. Scientists are currently sending robotic rovers to search for underground ice and test how crops might (4) _____ inside sealed domes. Exploring Mars inspires us to dream big while reminding us how precious our own (5) _____ truly is.",
        questions: [
          { id: "g8u12-c1", blank: 1, options: ["to", "with", "at", "for"], correctIndex: 0, explanation: "Cấu trúc 'identical to' (giống hệt với)." },
          { id: "g8u12-c2", blank: 2, options: ["suits", "shoes", "bags", "maps"], correctIndex: 0, explanation: "Bộ đồ phi hành gia là 'space suits'." },
          { id: "g8u12-c3", blank: 3, options: ["below", "above", "between", "beside"], correctIndex: 0, explanation: "Nhiệt độ giảm sâu dưới mức đóng băng: 'below freezing'." },
          { id: "g8u12-c4", blank: 4, options: ["grow", "grew", "growing", "grown"], correctIndex: 0, explanation: "Sau động từ khuyết thiếu 'might' dùng nguyên mẫu 'grow'." },
          { id: "g8u12-c5", blank: 5, options: ["Earth", "Moon", "Sun", "Comet"], correctIndex: 0, explanation: "Nhắc nhở Trái Đất của chúng ta quý giá biết bao: 'Earth'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Searching for Exoplanets",
        paragraphs: [
          "Our Solar System has eight planets orbiting the Sun, yet our Milky Way galaxy contains billions of other stars. Using powerful space telescopes like Kepler and James Webb, astronomers have discovered over five thousand exoplanets—planets that orbit stars far outside our Solar System.",
          "To look for signs of possible life, scientists focus on the 'habitable zone' around a star. A planet in this special zone is neither too hot nor too cold, meaning liquid water could exist on its surface.",
          "Even though these distant worlds are light-years away and far beyond the reach of today's rockets, studying their atmospheres helps humanity answer one of science's oldest questions: are we alone in the universe?"
        ],
        questions: [
          { id: "g8u12-q1", question: "What is an exoplanet?", options: ["A moon of Mars", "A planet that orbits a star outside our Solar System", "A small comet", "A space telescope"], correctIndex: 1, evidence: "exoplanets—planets that orbit stars far outside our Solar System.", explanation: "Hành tinh quay quanh ngôi sao nằm ngoài Hệ Mặt Trời của chúng ta." },
          { id: "g8u12-q2", question: "How many exoplanets have astronomers discovered so far?", options: ["About 50", "Over 500", "Over 5,000", "Exactly 8"], correctIndex: 2, evidence: "astronomers have discovered over five thousand exoplanets", explanation: "Hơn 5.000 ngoại hành tinh." },
          { id: "g8u12-q3", question: "What makes a planet in the 'habitable zone' special?", options: ["It is very close to the Sun", "It is neither too hot nor too cold, so liquid water could exist", "It has rings of ice", "It has no gravity"], correctIndex: 1, evidence: "A planet in this special zone is neither too hot nor too cold, meaning liquid water could exist on its surface.", explanation: "Không quá nóng cũng không quá lạnh, nên có thể tồn tại nước lỏng." },
          { id: "g8u12-q4", question: "Which two space telescopes are mentioned in the text?", options: ["Apollo and Voyager", "Kepler and James Webb", "Mars and Venus", "Curiosity and Spirit"], correctIndex: 1, evidence: "Using powerful space telescopes like Kepler and James Webb", explanation: "Kính viễn vọng không gian Kepler và James Webb." },
          { id: "g8u12-q5", question: "Why can't today's rockets visit these exoplanets?", options: ["Because they are light-years away", "Because they have no atmosphere", "Because rockets cannot leave Earth", "Because they are invisible"], correctIndex: 0, evidence: "Even though these distant worlds are light-years away and far beyond the reach of today's rockets", explanation: "Vì chúng cách xa nhiều năm ánh sáng." }
        ]
      }
    }
  };

  global.READING_DATA = Object.assign(global.READING_DATA || {}, READING_DATA);
})(typeof window !== "undefined" ? window : globalThis);
