(function (global) {
  "use strict";

  const LISTENING_DATA = {
    "g8-u1": {
      unitId: "g8-u1",
      title: "Unit 1: Leisure Time",
      subtitle: "Sở thích làm đồ thủ công và hoạt động cuối tuần",
      audioUrl: "audio/listening/g8-u1.mp3",
      transcript: [
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "What do you usually do in your leisure time at the weekend, Mai?",
          vi: "Vào thời gian rảnh cuối tuần cậu thường làm gì thế Mai?"
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "I'm crazy about doing DIY! Last Saturday I used a knitting kit to knit a warm scarf for my mum.",
          vi: "Tớ mê làm đồ tự chế DIY lắm! Thứ Bảy vừa rồi tớ dùng bộ đan len để đan một chiếc khăn ấm cho mẹ."
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "That's so thoughtful! Doesn't knitting take a lot of time?",
          vi: "Thật chu đáo quá! Đan len có tốn nhiều thời gian không?"
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "A little, around three hours, but it helps me relax after a busy week at school.",
          vi: "Một chút, khoảng ba tiếng, nhưng nó giúp tớ thư giãn sau một tuần học bận rộn."
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "I prefer outdoor activities. I often hang out with my cousins and play badminton in the park.",
          vi: "Tớ thích các hoạt động ngoài trời hơn. Tớ hay đi chơi với anh chị em họ và đánh cầu lông ở công viên."
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Do you ever surf the net or do puzzles in the evening?",
          vi: "Buổi tối cậu có hay lướt mạng hoặc giải đố không?"
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "Sometimes I message friends to chat about football, or solve a jigsaw puzzle with my little brother.",
          vi: "Thỉnh thoảng tớ nhắn tin cho bạn bè nói chuyện về bóng đá, hoặc chơi ghép hình cùng em trai."
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Sounds fun! Why don't we go cycling together this Sunday morning?",
          vi: "Nghe vui đấy! Hay sáng Chủ nhật này chúng mình cùng đi đạp xe nhé?"
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "Count me in! Let's meet at the park gate at seven thirty.",
          vi: "Cho tớ tham gia với! Gặp nhau ở cổng công viên lúc bảy giờ ba mươi nhé."
        }
      ],
      mcq: [
        {
          id: "g8-u1-m1",
          question: "What did Mai make for her mum last Saturday?",
          options: ["A paper flower", "A warm scarf", "A jigsaw puzzle", "A photo frame"],
          correctIndex: 1,
          explanation: "Mai nói: 'I used a knitting kit to knit a warm scarf for my mum'."
        },
        {
          id: "g8-u1-m2",
          question: "How long did it take Mai to knit the scarf?",
          options: ["One hour", "Two hours", "Around three hours", "Five hours"],
          correctIndex: 2,
          explanation: "Mai nói mất khoảng ba tiếng ('around three hours')."
        },
        {
          id: "g8-u1-m3",
          question: "Tom prefers doing DIY indoors to outdoor activities.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Tom nói cậu thích hoạt động ngoài trời hơn ('I prefer outdoor activities')."
        },
        {
          id: "g8-u1-m4",
          question: "What are Mai and Tom going to do on Sunday morning?",
          options: ["Do puzzles", "Go cycling", "Play badminton", "Knit together"],
          correctIndex: 1,
          explanation: "Mai rủ đi đạp xe ('go cycling together this Sunday morning') và Tom đồng ý."
        }
      ],
      gapfill: [
        {
          id: "g8-u1-g1",
          prompt: "Mai is crazy about doing _____ in her leisure time.",
          answers: ["diy"],
          explanation: "Mai nói: 'I'm crazy about doing DIY!'."
        },
        {
          id: "g8-u1-g2",
          prompt: "Tom often plays _____ with his cousins in the park.",
          answers: ["badminton"],
          explanation: "Tom nói: 'play badminton in the park'."
        },
        {
          id: "g8-u1-g3",
          prompt: "In the evening, Tom sometimes solves a jigsaw _____ with his brother.",
          answers: ["puzzle"],
          explanation: "Tom nói: 'solve a jigsaw puzzle with my little brother'."
        },
        {
          id: "g8-u1-g4",
          prompt: "They will meet at the park gate at seven _____ on Sunday.",
          answers: ["thirty", "30"],
          explanation: "Tom hẹn: 'at seven thirty'."
        }
      ]
    },

    "g8-u2": {
      unitId: "g8-u2",
      title: "Unit 2: Life in the Countryside",
      subtitle: "Mùa gặt và cuộc sống yên bình ở nông thôn",
      audioUrl: "audio/listening/g8-u2.mp3",
      transcript: [
        {
          speaker: "Minh",
          voice: "en-US-GuyNeural",
          en: "Where did you spend your summer holiday, Sarah?",
          vi: "Kỳ nghỉ hè vừa rồi cậu đi đâu thế Sarah?"
        },
        {
          speaker: "Sarah",
          voice: "en-US-JennyNeural",
          en: "I stayed at my grandparents' farm in the countryside for two weeks. It was peaceful and exciting!",
          vi: "Tớ ở trang trại của ông bà dưới quê hai tuần. Nơi đó thật yên bình và thú vị!"
        },
        {
          speaker: "Minh",
          voice: "en-US-GuyNeural",
          en: "Was it harvest time when you visited?",
          vi: "Lúc cậu đến có phải đang vào mùa gặt không?"
        },
        {
          speaker: "Sarah",
          voice: "en-US-JennyNeural",
          en: "Yes! The golden paddy fields stretched as far as the eye could see. Farmers used a combine harvester to cut the rice quickly.",
          vi: "Đúng rồi! Những cánh đồng lúa vàng trải dài ngút tầm mắt. Bác nông dân dùng máy gặt đập liên hợp để gặt lúa rất nhanh."
        },
        {
          speaker: "Minh",
          voice: "en-US-GuyNeural",
          en: "Did you help your grandparents with any farm work?",
          vi: "Cậu có giúp ông bà làm việc đồng áng gì không?"
        },
        {
          speaker: "Sarah",
          voice: "en-US-JennyNeural",
          en: "I helped load bags of rice onto the truck and dry rice in the yard. I also learned how to milk cows early in the morning.",
          vi: "Tớ phụ chất bao lúa lên xe tải và phơi lúa ngoài sân. Tớ còn học cách vắt sữa bò vào sáng sớm nữa."
        },
        {
          speaker: "Minh",
          voice: "en-US-GuyNeural",
          en: "That sounds amazing! In the city, we rarely see cattle grazing on green pastures.",
          vi: "Nghe tuyệt thật! Ở thành phố hiếm khi thấy gia súc gặm cỏ trên đồng cỏ xanh."
        },
        {
          speaker: "Sarah",
          voice: "en-US-JennyNeural",
          en: "True. In the afternoon, the village children invited me to herd buffaloes and fly colourful kites.",
          vi: "Đúng vậy. Buổi chiều lũ trẻ trong làng rủ tớ đi chăn trâu và thả những chiếc diều sặc sỡ."
        },
        {
          speaker: "Minh",
          voice: "en-US-GuyNeural",
          en: "Life in the countryside moves more slowly, and people are so hospitable.",
          vi: "Cuộc sống ở nông thôn trôi chậm hơn, và mọi người rất mến khách."
        }
      ],
      mcq: [
        {
          id: "g8-u2-m1",
          question: "How long did Sarah stay at her grandparents' farm?",
          options: ["One week", "Two weeks", "Three weeks", "One month"],
          correctIndex: 1,
          explanation: "Sarah nói: 'I stayed at my grandparents' farm ... for two weeks'."
        },
        {
          id: "g8-u2-m2",
          question: "What machine did farmers use to cut the rice?",
          options: ["A tractor", "A combine harvester", "A water pump", "A lorry"],
          correctIndex: 1,
          explanation: "Sarah nói: 'Farmers used a combine harvester to cut the rice quickly'."
        },
        {
          id: "g8-u2-m3",
          question: "Sarah learned how to milk cows early in the morning.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Sarah nói: 'I also learned how to milk cows early in the morning'."
        },
        {
          id: "g8-u2-m4",
          question: "What did Sarah do with the village children in the afternoon?",
          options: [
            "Ploughed fields",
            "Loaded rice onto trucks",
            "Herded buffaloes and flew kites",
            "Caught fish in the river"
          ],
          correctIndex: 2,
          explanation: "Sarah kể: 'invited me to herd buffaloes and fly colourful kites'."
        }
      ],
      gapfill: [
        {
          id: "g8-u2-g1",
          prompt: "The golden _____ fields stretched as far as the eye could see.",
          answers: ["paddy", "rice"],
          explanation: "Sarah mô tả: 'The golden paddy fields'."
        },
        {
          id: "g8-u2-g2",
          prompt: "Sarah helped load bags of rice onto the _____.",
          answers: ["truck"],
          explanation: "Sarah nói: 'load bags of rice onto the truck'."
        },
        {
          id: "g8-u2-g3",
          prompt: "In the city, people rarely see _____ grazing on green pastures.",
          answers: ["cattle"],
          explanation: "Minh nói: 'we rarely see cattle grazing on green pastures'."
        },
        {
          id: "g8-u2-g4",
          prompt: "People in the countryside are very _____.",
          answers: ["hospitable", "friendly"],
          explanation: "Minh nhận xét: 'people are so hospitable'."
        }
      ]
    },

    "g8-u3": {
      unitId: "g8-u3",
      title: "Unit 3: Teenagers",
      subtitle: "Câu lạc bộ trường học và áp lực học tập",
      audioUrl: "audio/listening/g8-u3.mp3",
      transcript: [
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "Hey Kevin, you look a bit stressed today. Is everything alright?",
          vi: "Này Kevin, hôm nay trông cậu hơi căng thẳng. Mọi chuyện ổn cả chứ?"
        },
        {
          speaker: "Kevin",
          voice: "en-GB-RyanNeural",
          en: "I'm okay, just a bit tired because we have three tests this week, and I also spend too much time on social media.",
          vi: "Tớ ổn, chỉ hơi mệt vì tuần này có ba bài kiểm tra, mà tớ lại dành hơi nhiều thời gian trên mạng xã hội."
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "I understand. Joining a school club really helped me balance my studies and relax.",
          vi: "Tớ hiểu mà. Tham gia câu lạc bộ ở trường giúp tớ cân bằng việc học và thư giãn rất hiệu quả."
        },
        {
          speaker: "Kevin",
          voice: "en-GB-RyanNeural",
          en: "Which club did you join?",
          vi: "Cậu tham gia câu lạc bộ nào thế?"
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "I joined the arts and crafts club on Wednesdays, and my brother goes to the chess club.",
          vi: "Tớ vào câu lạc bộ thủ công mỹ nghệ vào thứ Tư, còn anh trai tớ tham gia câu lạc bộ cờ vua."
        },
        {
          speaker: "Kevin",
          voice: "en-GB-RyanNeural",
          en: "That sounds nice! I'm thinking about joining the English language club or the sports club.",
          vi: "Nghe hay đấy! Tớ đang nghĩ sẽ tham gia câu lạc bộ Tiếng Anh hoặc câu lạc bộ thể thao."
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "You should check our school forum! The club leaders upload schedules and photos there every Monday.",
          vi: "Cậu nên xem diễn đàn trường mình đi! Các bạn trưởng câu lạc bộ đăng lịch và ảnh lên đó mỗi thứ Hai."
        },
        {
          speaker: "Kevin",
          voice: "en-GB-RyanNeural",
          en: "Great idea! I'll browse the website tonight and turn off social media notifications while studying.",
          vi: "Ý hay đấy! Tối nay tớ sẽ lướt trang web đó và tắt thông báo mạng xã hội lúc học bài."
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "Good luck with your tests! Let me know which club you pick.",
          vi: "Chúc cậu thi tốt nhé! Nhớ báo tớ biết cậu chọn câu lạc bộ nào."
        }
      ],
      mcq: [
        {
          id: "g8-u3-m1",
          question: "Why does Kevin feel stressed and tired today?",
          options: [
            "He lost his phone",
            "He has three tests this week and spends too much time on social media",
            "He failed his chess match",
            "He had an argument with his brother"
          ],
          correctIndex: 1,
          explanation: "Kevin nói tuần này có 3 bài kiểm tra và dùng mạng xã hội quá nhiều."
        },
        {
          id: "g8-u3-m2",
          question: "Which school club did Lan join?",
          options: ["The chess club", "The sports club", "The arts and crafts club", "The music club"],
          correctIndex: 2,
          explanation: "Lan nói: 'I joined the arts and crafts club on Wednesdays'."
        },
        {
          id: "g8-u3-m3",
          question: "Club leaders upload schedules and photos on the school forum every Monday.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Lan xác nhận trưởng CLB đăng lịch và ảnh lên diễn đàn trường mỗi thứ Hai."
        },
        {
          id: "g8-u3-m4",
          question: "What will Kevin do while studying from now on?",
          options: [
            "Browse the forum",
            "Turn off social media notifications",
            "Chat with Lan",
            "Play chess online"
          ],
          correctIndex: 1,
          explanation: "Kevin nói: 'turn off social media notifications while studying'."
        }
      ],
      gapfill: [
        {
          id: "g8-u3-g1",
          prompt: "Kevin has _____ tests at school this week.",
          answers: ["3", "three"],
          explanation: "Kevin nói: 'we have three tests this week'."
        },
        {
          id: "g8-u3-g2",
          prompt: "Lan's brother goes to the _____ club.",
          answers: ["chess"],
          explanation: "Lan nói: 'my brother goes to the chess club'."
        },
        {
          id: "g8-u3-g3",
          prompt: "Kevin is interested in the English language club or the _____ club.",
          answers: ["sports"],
          explanation: "Kevin nói: 'English language club or the sports club'."
        },
        {
          id: "g8-u3-g4",
          prompt: "Kevin will _____ the school website tonight.",
          answers: ["browse"],
          explanation: "Kevin nói: 'I'll browse the website tonight'."
        }
      ]
    },

    "g8-u4": {
      unitId: "g8-u4",
      title: "Unit 4: Ethnic Groups of Viet Nam",
      subtitle: "Nhà Rông, ruộng bậc thang và cồng chiêng Tây Nguyên",
      audioUrl: "audio/listening/g8-u4.mp3",
      transcript: [
        {
          speaker: "David",
          voice: "en-US-GuyNeural",
          en: "I heard Viet Nam has fifty-four ethnic groups, Nga! Tell me about your trip to the Central Highlands.",
          vi: "Tớ nghe nói Việt Nam có năm mươi tư dân tộc hả Nga! Kể cho tớ nghe về chuyến đi Tây Nguyên của cậu đi."
        },
        {
          speaker: "Nga",
          voice: "en-US-JennyNeural",
          en: "It was unforgettable! We visited a Bana village and saw their tall communal house, called a Rong house.",
          vi: "Chuyến đi thật khó quên! Bọn tớ thăm một buôn làng người Ba Na và thấy ngôi nhà sinh hoạt cộng đồng cao lớn gọi là nhà Rông."
        },
        {
          speaker: "David",
          voice: "en-US-GuyNeural",
          en: "What is the Rong house used for?",
          vi: "Nhà Rông được dùng để làm gì thế?"
        },
        {
          speaker: "Nga",
          voice: "en-US-JennyNeural",
          en: "Villagers gather there for important meetings, festivals, and traditional gong performances.",
          vi: "Người dân tụ họp ở đó để họp làng, tổ chức lễ hội và biểu diễn cồng chiêng truyền thống."
        },
        {
          speaker: "David",
          voice: "en-US-GuyNeural",
          en: "Did you see any stilt houses or terraced fields?",
          vi: "Cậu có thấy nhà sàn hay ruộng bậc thang nào không?"
        },
        {
          speaker: "Nga",
          voice: "en-US-JennyNeural",
          en: "Many ethnic minority groups live in wooden stilt houses. You can see breathtaking terraced fields in the northern mountains like Sa Pa.",
          vi: "Nhiều dân tộc thiểu số sống trong nhà sàn gỗ. Còn ruộng bậc thang ngoạn mục thì cậu có thể ngắm ở vùng núi phía Bắc như Sa Pa."
        },
        {
          speaker: "David",
          voice: "en-US-GuyNeural",
          en: "What musical instruments did the villagers play?",
          vi: "Người dân địa phương chơi những nhạc cụ gì vậy?"
        },
        {
          speaker: "Nga",
          voice: "en-US-JennyNeural",
          en: "Besides gongs, they played the bamboo flute and danced joyful folk dances around a warm fire.",
          vi: "Ngoài cồng chiêng, họ còn thổi sáo trúc và nhảy các điệu múa dân gian vui tươi quanh đống lửa ấm."
        },
        {
          speaker: "David",
          voice: "en-US-GuyNeural",
          en: "I'd love to buy a hand-woven scarf there as a souvenir one day!",
          vi: "Một ngày nào đó tớ rất muốn mua một chiếc khăn dệt thủ công ở đó làm quà lưu niệm!"
        }
      ],
      mcq: [
        {
          id: "g8-u4-m1",
          question: "How many ethnic groups are there in Viet Nam?",
          options: ["45", "50", "54", "64"],
          correctIndex: 2,
          explanation: "David nhắc: 'Viet Nam has fifty-four ethnic groups' (54 dân tộc)."
        },
        {
          id: "g8-u4-m2",
          question: "What is the tall communal house in a Bana village called?",
          options: ["A stilt house", "A Rong house", "A pagoda", "A cottage"],
          correctIndex: 1,
          explanation: "Nga nói: 'their tall communal house, called a Rong house'."
        },
        {
          id: "g8-u4-m3",
          question: "Terraced fields are most famous in the Central Highlands rather than the northern mountains.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Nga nói có thể thấy ruộng bậc thang ngoạn mục ở vùng núi phía Bắc như Sa Pa."
        },
        {
          id: "g8-u4-m4",
          question: "What did villagers do around the warm fire?",
          options: [
            "Cooked sticky rice",
            "Played gongs, bamboo flutes, and danced folk dances",
            "Built a wooden bridge",
            "Wove baskets"
          ],
          correctIndex: 1,
          explanation: "Nga kể họ đánh cồng chiêng, thổi sáo trúc và nhảy múa dân gian quanh lửa."
        }
      ],
      gapfill: [
        {
          id: "g8-u4-g1",
          prompt: "Nga visited a Bana village in the Central _____.",
          answers: ["highlands"],
          explanation: "David hỏi về chuyến đi tới 'the Central Highlands'."
        },
        {
          id: "g8-u4-g2",
          prompt: "Many ethnic minority groups live in wooden _____ houses.",
          answers: ["stilt"],
          explanation: "Nga nói: 'live in wooden stilt houses'."
        },
        {
          id: "g8-u4-g3",
          prompt: "Villagers played gongs and the bamboo _____.",
          answers: ["flute"],
          explanation: "Nga nói: 'they played the bamboo flute'."
        },
        {
          id: "g8-u4-g4",
          prompt: "David wants to buy a hand-woven _____ as a souvenir.",
          answers: ["scarf"],
          explanation: "David nói: 'buy a hand-woven scarf there as a souvenir'."
        }
      ]
    },

    "g8-u5": {
      unitId: "g8-u5",
      title: "Unit 5: Our Customs and Traditions",
      subtitle: "Phong tục thờ cúng tổ tiên và sum họp gia đình",
      audioUrl: "audio/listening/g8-u5.mp3",
      transcript: [
        {
          speaker: "Peter",
          voice: "en-GB-RyanNeural",
          en: "Linh, why do Vietnamese families put fresh flowers and a tray of fruit on the altar during special occasions?",
          vi: "Linh ơi, sao các gia đình Việt Nam lại đặt hoa tươi và mâm ngũ quả lên bàn thờ vào các dịp đặc biệt vậy?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "It's an important custom to worship our ancestors and show respect to older generations.",
          vi: "Đó là một phong tục quan trọng để thờ cúng tổ tiên và bày tỏ lòng kính trọng với các thế hệ đi trước."
        },
        {
          speaker: "Peter",
          voice: "en-GB-RyanNeural",
          en: "That's a beautiful tradition! Do young people still maintain these traditions today?",
          vi: "Đó là một truyền thống đẹp! Ngày nay giới trẻ có còn giữ gìn những truyền thống đó không?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "Yes, we try to maintain traditions while adapting to modern life. For example, we always have a big family reunion on New Year's Eve.",
          vi: "Có chứ, bọn tớ cố gắng duy trì truyền thống đồng thời thích nghi với cuộc sống hiện đại. Ví dụ, cả nhà luôn sum họp vào đêm Giao thừa."
        },
        {
          speaker: "Peter",
          voice: "en-GB-RyanNeural",
          en: "What about coastal villages? I read they have unique festivals too.",
          vi: "Thế còn các làng ven biển thì sao? Tớ đọc thấy họ cũng có những lễ hội độc đáo."
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "Right! Fishermen hold the Whale Worshipping Festival to pray for calm seas and a good catch.",
          vi: "Đúng rồi! Ngư dân tổ chức Lễ hội Nghinh Ông để cầu mong biển lặng và đánh bắt bội thu."
        },
        {
          speaker: "Peter",
          voice: "en-GB-RyanNeural",
          en: "Are there any table manners I should know before visiting a Vietnamese home?",
          vi: "Có quy tắc ăn uống nào tớ cần biết trước khi đến thăm một gia đình Việt Nam không?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "Wait for the oldest person to start eating first, and never stick your chopsticks straight up into a bowl of rice!",
          vi: "Hãy đợi người lớn tuổi nhất ăn trước, và đừng bao giờ cắm thẳng đũa vào bát cơm nhé!"
        },
        {
          speaker: "Peter",
          voice: "en-GB-RyanNeural",
          en: "Thanks for the advice! I'll definitely remember that.",
          vi: "Cảm ơn lời khuyên nhé! Tớ chắc chắn sẽ ghi nhớ điều đó."
        }
      ],
      mcq: [
        {
          id: "g8-u5-m1",
          question: "Why do Vietnamese families put flowers and fruit on the altar?",
          options: [
            "To decorate the kitchen",
            "To worship ancestors and show respect",
            "To celebrate a business opening",
            "To welcome neighbours"
          ],
          correctIndex: 1,
          explanation: "Linh giải thích: 'to worship our ancestors and show respect to older generations'."
        },
        {
          id: "g8-u5-m2",
          question: "Why do fishermen in coastal villages hold the Whale Worshipping Festival?",
          options: [
            "To sell more boats",
            "To pray for calm seas and a good catch",
            "To celebrate a wedding ceremony",
            "To welcome tourists"
          ],
          correctIndex: 1,
          explanation: "Linh nói: 'to pray for calm seas and a good catch'."
        },
        {
          id: "g8-u5-m3",
          question: "In Viet Nam, the youngest person at the table usually starts eating first.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Linh dặn phải đợi người lớn tuổi nhất ('the oldest person') ăn trước."
        },
        {
          id: "g8-u5-m4",
          question: "What should you NEVER do with chopsticks in a bowl of rice?",
          options: [
            "Hold them in your right hand",
            "Put them on the table",
            "Stick them straight up into the rice",
            "Use them for vegetables"
          ],
          correctIndex: 2,
          explanation: "Linh nhắc: 'never stick your chopsticks straight up into a bowl of rice!'."
        }
      ],
      gapfill: [
        {
          id: "g8-u5-g1",
          prompt: "Families put fresh flowers and a tray of _____ on the altar.",
          answers: ["fruit", "fruits"],
          explanation: "Peter hỏi: 'put fresh flowers and a tray of fruit on the altar'."
        },
        {
          id: "g8-u5-g2",
          prompt: "Vietnamese families always have a big family _____ on New Year's Eve.",
          answers: ["reunion"],
          explanation: "Linh nói: 'we always have a big family reunion on New Year's Eve'."
        },
        {
          id: "g8-u5-g3",
          prompt: "Fishermen in _____ villages hold the Whale Worshipping Festival.",
          answers: ["coastal"],
          explanation: "Peter hỏi về 'coastal villages'."
        },
        {
          id: "g8-u5-g4",
          prompt: "Wait for the _____ person to start eating first.",
          answers: ["oldest", "eldest"],
          explanation: "Linh dặn: 'Wait for the oldest person to start eating first'."
        }
      ]
    },

    "g8-u6": {
      unitId: "g8-u6",
      title: "Unit 6: Lifestyles",
      subtitle: "Nếp sống, cách chào hỏi và văn hóa ẩm thực",
      audioUrl: "audio/listening/g8-u6.mp3",
      transcript: [
        {
          speaker: "Emily",
          voice: "en-US-JennyNeural",
          en: "How do people greet each other in different countries, Tuan?",
          vi: "Ở các nước khác nhau mọi người chào hỏi nhau thế nào hả Tuấn?"
        },
        {
          speaker: "Tuan",
          voice: "en-US-GuyNeural",
          en: "Well, in Japan, bowing is a common practice, while in many Western countries people shake hands or hug.",
          vi: "À, ở Nhật Bản cúi chào là thói quen phổ biến, còn ở nhiều nước phương Tây mọi người bắt tay hoặc ôm nhau."
        },
        {
          speaker: "Emily",
          voice: "en-US-JennyNeural",
          en: "Interesting! What about lifestyles in Viet Nam and Alaska?",
          vi: "Thú vị thật! Thế còn lối sống ở Việt Nam và Alaska thì sao?"
        },
        {
          speaker: "Tuan",
          voice: "en-US-GuyNeural",
          en: "In Viet Nam, people are in the habit of eating a hot breakfast like pho or banh mi at street food stalls.",
          vi: "Ở Việt Nam, mọi người có thói quen ăn sáng nóng hổi như phở hoặc bánh mì ở các quán ăn đường phố."
        },
        {
          speaker: "Emily",
          voice: "en-US-JennyNeural",
          en: "I love Vietnamese street food! Is your lifestyle busy in the city?",
          vi: "Tớ mê đồ ăn đường phố Việt Nam lắm! Lối sống ở thành phố của cậu có bận rộn không?"
        },
        {
          speaker: "Tuan",
          voice: "en-US-GuyNeural",
          en: "Yes, during weekdays everyone rushes to work and school. On Sunday mornings, though, people enjoy coffee leisurely.",
          vi: "Có chứ, ngày thường ai cũng vội vã đi làm đi học. Nhưng sáng Chủ nhật thì mọi người thong thả thưởng thức cà phê."
        },
        {
          speaker: "Emily",
          voice: "en-US-JennyNeural",
          en: "In Alaska, native people still use dogsleds in winter, though modern snowmobiles are also popular now.",
          vi: "Ở Alaska, người bản địa vẫn dùng xe chó kéo vào mùa đông, dù hiện nay xe trượt tuyết hiện đại cũng phổ biến."
        },
        {
          speaker: "Tuan",
          voice: "en-US-GuyNeural",
          en: "And I read that many students in remote areas study through online lessons if the weather is too cold!",
          vi: "Và tớ đọc thấy nhiều học sinh ở vùng xa học qua bài giảng trực tuyến nếu thời tiết quá lạnh!"
        },
        {
          speaker: "Emily",
          voice: "en-US-JennyNeural",
          en: "Every lifestyle adapts to its own culture and climate.",
          vi: "Mỗi lối sống đều thích nghi với văn hóa và khí hậu riêng của nơi đó."
        }
      ],
      mcq: [
        {
          id: "g8-u6-m1",
          question: "How do people commonly greet each other in Japan?",
          options: ["By hugging", "By bowing", "By shaking hands", "By waving flags"],
          correctIndex: 1,
          explanation: "Tuấn nói: 'in Japan, bowing is a common practice'."
        },
        {
          id: "g8-u6-m2",
          question: "When do people in Tuan's city enjoy coffee leisurely?",
          options: ["Monday mornings", "Friday nights", "Saturday afternoons", "Sunday mornings"],
          correctIndex: 3,
          explanation: "Tuấn nói: 'On Sunday mornings, though, people enjoy coffee leisurely'."
        },
        {
          id: "g8-u6-m3",
          question: "In Alaska, native people never use snowmobiles in winter.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Emily nói hiện nay xe trượt tuyết hiện đại ('modern snowmobiles') cũng phổ biến."
        },
        {
          id: "g8-u6-m4",
          question: "How do students in remote areas study when the weather is too cold?",
          options: [
            "They stay at the park",
            "Through online lessons",
            "By reading newspapers only",
            "They move to another city"
          ],
          correctIndex: 1,
          explanation: "Tuấn nói: 'study through online lessons if the weather is too cold!'."
        }
      ],
      gapfill: [
        {
          id: "g8-u6-g1",
          prompt: "In many Western countries, people _____ hands or hug.",
          answers: ["shake"],
          explanation: "Tuấn nói: 'people shake hands or hug'."
        },
        {
          id: "g8-u6-g2",
          prompt: "Vietnamese people often eat a hot breakfast at _____ food stalls.",
          answers: ["street"],
          explanation: "Tuấn nói: 'at street food stalls'."
        },
        {
          id: "g8-u6-g3",
          prompt: "In Alaska, native people still use _____ in winter.",
          answers: ["dogsleds", "dogsled"],
          explanation: "Emily nói: 'native people still use dogsleds in winter'."
        },
        {
          id: "g8-u6-g4",
          prompt: "Every lifestyle adapts to its own culture and _____.",
          answers: ["climate"],
          explanation: "Emily nói ở câu cuối: 'adapts to its own culture and climate'."
        }
      ]
    },

    "g8-u7": {
      unitId: "g8-u7",
      title: "Unit 7: Environmental Protection",
      subtitle: "Giảm dấu chân carbon và bảo vệ hệ sinh thái",
      audioUrl: "audio/listening/g8-u7.mp3",
      transcript: [
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "Our Earth Club is organising an Environmental Protection Day next week, Ben!",
          vi: "Câu lạc bộ Trái Đất của tụi mình sẽ tổ chức Ngày Bảo vệ Môi trường vào tuần tới đấy Ben!"
        },
        {
          speaker: "Ben",
          voice: "en-GB-RyanNeural",
          en: "Count me in! What main environmental problems are we focusing on?",
          vi: "Cho tớ tham gia với! Chúng ta sẽ tập trung vào những vấn đề môi trường chính nào?"
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "We're raising awareness about water pollution, habitat loss for endangered species, and global warming.",
          vi: "Tụi mình sẽ nâng cao nhận thức về ô nhiễm nguồn nước, mất môi trường sống của các loài có nguy cơ tuyệt chủng và nóng lên toàn cầu."
        },
        {
          speaker: "Ben",
          voice: "en-GB-RyanNeural",
          en: "Cutting down trees makes things worse because forests absorb carbon dioxide and release oxygen.",
          vi: "Chặt phá cây làm mọi thứ tệ hơn vì rừng hấp thụ khí các-bon đi-ô-xít và nhả ra khí ô-xy."
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "Exactly! That's why we'll plant two hundred saplings along the riverbank on Saturday.",
          vi: "Chính xác! Vì vậy thứ Bảy này chúng mình sẽ trồng hai trăm cây non dọc bờ sông."
        },
        {
          speaker: "Ben",
          voice: "en-GB-RyanNeural",
          en: "What else can each student do to reduce their carbon footprint?",
          vi: "Mỗi học sinh có thể làm gì khác để giảm dấu chân carbon của mình?"
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "Use public transport or bicycles, avoid single-use plastics, and never throw rubbish into lakes or rivers.",
          vi: "Dùng phương tiện công cộng hoặc xe đạp, tránh đồ nhựa dùng một lần và không bao giờ vứt rác xuống hồ hay sông."
        },
        {
          speaker: "Ben",
          voice: "en-GB-RyanNeural",
          en: "Small daily actions can really protect our ecosystem!",
          vi: "Những hành động nhỏ hàng ngày thực sự có thể bảo vệ hệ sinh thái của chúng ta!"
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "Yes! Bring your gardening gloves at eight o'clock sharp on Saturday.",
          vi: "Đúng thế! Nhớ mang găng tay làm vườn lúc tám giờ đúng thứ Bảy nhé."
        }
      ],
      mcq: [
        {
          id: "g8-u7-m1",
          question: "Which of the following is NOT mentioned by Hoa as a focus problem?",
          options: ["Water pollution", "Noise pollution", "Habitat loss", "Global warming"],
          correctIndex: 1,
          explanation: "Hoa nhắc: water pollution, habitat loss for endangered species, và global warming (không nhắc noise pollution)."
        },
        {
          id: "g8-u7-m2",
          question: "What do forests absorb from the air?",
          options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Smoke"],
          correctIndex: 2,
          explanation: "Ben nói: 'forests absorb carbon dioxide and release oxygen'."
        },
        {
          id: "g8-u7-m3",
          question: "The club will plant 200 saplings along the riverbank on Saturday.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Hoa nói sẽ trồng hai trăm cây non ('two hundred saplings') dọc bờ sông vào thứ Bảy."
        },
        {
          id: "g8-u7-m4",
          question: "What time should Ben bring his gardening gloves on Saturday?",
          options: ["7:00", "7:30", "8:00", "8:30"],
          correctIndex: 2,
          explanation: "Hoa hẹn: 'at eight o'clock sharp on Saturday'."
        }
      ],
      gapfill: [
        {
          id: "g8-u7-g1",
          prompt: "Habitat loss threatens many _____ species.",
          answers: ["endangered"],
          explanation: "Hoa nói: 'habitat loss for endangered species'."
        },
        {
          id: "g8-u7-g2",
          prompt: "Forests absorb carbon dioxide and release _____.",
          answers: ["oxygen"],
          explanation: "Ben nói: 'and release oxygen'."
        },
        {
          id: "g8-u7-g3",
          prompt: "Students can cycle or use public transport to reduce their carbon _____.",
          answers: ["footprint"],
          explanation: "Ben hỏi: 'reduce their carbon footprint?'."
        },
        {
          id: "g8-u7-g4",
          prompt: "Never throw _____ into lakes or rivers.",
          answers: ["rubbish", "trash", "litter"],
          explanation: "Hoa nhắc: 'never throw rubbish into lakes or rivers'."
        }
      ]
    },

    "g8-u8": {
      unitId: "g8-u8",
      title: "Unit 8: Shopping",
      subtitle: "Mua sắm ở chợ nông sản và trung tâm thương mại",
      audioUrl: "audio/listening/g8-u8.mp3",
      transcript: [
        {
          speaker: "Vy",
          voice: "en-US-JennyNeural",
          en: "Where do you prefer to shop, Alex—at a shopping centre or an open-air market?",
          vi: "Cậu thích mua sắm ở đâu hơn hả Alex—ở trung tâm thương mại hay chợ ngoài trời?"
        },
        {
          speaker: "Alex",
          voice: "en-US-GuyNeural",
          en: "I like both! For clothes and electronics, I go to a shopping centre because every item has a fixed price tag.",
          vi: "Tớ thích cả hai! Mua quần áo và đồ điện tử thì tớ đến trung tâm thương mại vì món nào cũng có bảng giá niêm yết cố định."
        },
        {
          speaker: "Vy",
          voice: "en-US-JennyNeural",
          en: "True, you don't need to bargain there. What about fresh food?",
          vi: "Đúng rồi, ở đó không cần mặc cả. Thế còn thực phẩm tươi sống thì sao?"
        },
        {
          speaker: "Alex",
          voice: "en-US-GuyNeural",
          en: "My family always goes to the farmers' market on Saturday mornings. The vegetables are home-grown and very fresh!",
          vi: "Gia đình tớ luôn đi chợ nông sản vào sáng thứ Bảy. Rau ở đó tự trồng và rất tươi!"
        },
        {
          speaker: "Vy",
          voice: "en-US-JennyNeural",
          en: "Do you ever do online shopping?",
          vi: "Cậu có hay mua sắm trực tuyến không?"
        },
        {
          speaker: "Alex",
          voice: "en-US-GuyNeural",
          en: "Sometimes, especially when there's a big sale. It saves time, though you can't try things on before buying.",
          vi: "Thỉnh thoảng, nhất là khi có đợt giảm giá lớn. Nó tiết kiệm thời gian, dù không thử đồ trước khi mua được."
        },
        {
          speaker: "Vy",
          voice: "en-US-JennyNeural",
          en: "Yes! Yesterday I bought a cute notebook at a dollar store near school—everything there costs under twenty thousand dong.",
          vi: "Đúng đấy! Hôm qua tớ mua một quyển sổ xinh ở cửa hàng đồng giá gần trường—mọi thứ ở đó đều dưới hai mươi nghìn đồng."
        },
        {
          speaker: "Alex",
          voice: "en-US-GuyNeural",
          en: "Nice! Remember to check the quality and avoid buying things we don't actually need.",
          vi: "Hay đấy! Nhớ kiểm tra chất lượng và tránh mua những thứ mình không thực sự cần nhé."
        },
        {
          speaker: "Vy",
          voice: "en-US-JennyNeural",
          en: "Smart tip! Being a careful shopper saves both money and the environment.",
          vi: "Mẹo hay! Là người mua sắm cẩn thận vừa tiết kiệm tiền vừa bảo vệ môi trường."
        }
      ],
      mcq: [
        {
          id: "g8-u8-m1",
          question: "Why does Alex go to a shopping centre for clothes and electronics?",
          options: [
            "Because it is open 24 hours",
            "Because every item has a fixed price tag",
            "Because he can bargain there",
            "Because vegetables are fresh there"
          ],
          correctIndex: 1,
          explanation: "Alex nói: 'because every item has a fixed price tag'."
        },
        {
          id: "g8-u8-m2",
          question: "When does Alex's family go to the farmers' market?",
          options: ["Friday afternoons", "Saturday mornings", "Sunday mornings", "Every evening"],
          correctIndex: 1,
          explanation: "Alex nói: 'on Saturday mornings'."
        },
        {
          id: "g8-u8-m3",
          question: "A disadvantage of online shopping mentioned by Alex is that you can't try things on.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Alex nói: 'though you can't try things on before buying'."
        },
        {
          id: "g8-u8-m4",
          question: "What did Vy buy at the dollar store yesterday?",
          options: ["A pen", "A backpack", "A cute notebook", "A water bottle"],
          correctIndex: 2,
          explanation: "Vy nói: 'Yesterday I bought a cute notebook at a dollar store'."
        }
      ],
      gapfill: [
        {
          id: "g8-u8-g1",
          prompt: "At a shopping centre, shoppers don't need to _____.",
          answers: ["bargain"],
          explanation: "Vy nói: 'you don't need to bargain there'."
        },
        {
          id: "g8-u8-g2",
          prompt: "Vegetables at the farmers' market are home-grown and very _____.",
          answers: ["fresh"],
          explanation: "Alex nói: 'The vegetables are home-grown and very fresh!'."
        },
        {
          id: "g8-u8-g3",
          prompt: "Alex shops online especially when there is a big _____.",
          answers: ["sale"],
          explanation: "Alex nói: 'especially when there's a big sale'."
        },
        {
          id: "g8-u8-g4",
          prompt: "Alex advises checking the _____ before buying things.",
          answers: ["quality"],
          explanation: "Alex nhắc: 'Remember to check the quality'."
        }
      ]
    },

    "g8-u9": {
      unitId: "g8-u9",
      title: "Unit 9: Natural Disasters",
      subtitle: "Ứng phó bão lũ và chuẩn bị túi khẩn cấp",
      audioUrl: "audio/listening/g8-u9.mp3",
      transcript: [
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "Did you watch the weather forecast on TV last night, Anna?",
          vi: "Tối qua cậu có xem dự báo thời tiết trên ti vi không Anna?"
        },
        {
          speaker: "Anna",
          voice: "en-GB-SoniaNeural",
          en: "Yes! A strong tropical storm is moving towards the central coast and may cause heavy rain and floods.",
          vi: "Có! Một cơn bão nhiệt đới mạnh đang tiến vào bờ biển miền Trung và có thể gây mưa lớn và lũ lụt."
        },
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "In mountainous areas, heavy rain can also trigger dangerous landslides.",
          vi: "Ở vùng núi, mưa lớn còn có thể gây ra sạt lở đất nguy hiểm nữa."
        },
        {
          speaker: "Anna",
          voice: "en-GB-SoniaNeural",
          en: "Our teacher taught us how to prepare an emergency kit for natural disasters!",
          vi: "Cô giáo đã dạy tụi mình cách chuẩn bị túi đồ khẩn cấp cho thiên tai rồi đấy!"
        },
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "What should we put inside an emergency kit?",
          vi: "Chúng ta nên cho những gì vào túi đồ khẩn cấp nhỉ?"
        },
        {
          speaker: "Anna",
          voice: "en-GB-SoniaNeural",
          en: "Bottled water, dry food for three days, a torch with extra batteries, a whistle, and a first-aid kit.",
          vi: "Nước đóng chai, đồ ăn khô dùng trong ba ngày, đèn pin kèm pin dự phòng, một chiếc còi và hộp sơ cứu."
        },
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "And during a violent thunderstorm, remember to stay indoors and unplug electrical devices.",
          vi: "Và trong cơn giông dữ dội, nhớ ở trong nhà và rút phích cắm các thiết bị điện."
        },
        {
          speaker: "Anna",
          voice: "en-GB-SoniaNeural",
          en: "Right! Rescue workers also remind people to listen to local radio warnings and follow evacuation orders.",
          vi: "Đúng rồi! Lực lượng cứu hộ cũng nhắc mọi người nghe cảnh báo trên đài địa phương và tuân theo lệnh sơ tán."
        },
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "Being well-prepared keeps our families safe before any disaster hits.",
          vi: "Chuẩn bị kỹ càng sẽ giúp gia đình chúng ta an toàn trước khi thiên tai ập đến."
        }
      ],
      mcq: [
        {
          id: "g8-u9-m1",
          question: "Where is the strong tropical storm moving towards?",
          options: [
            "The northern mountains",
            "The central coast",
            "The Mekong Delta",
            "An offshore island"
          ],
          correctIndex: 1,
          explanation: "Anna nói cơn bão đang tiến vào bờ biển miền Trung ('the central coast')."
        },
        {
          id: "g8-u9-m2",
          question: "What can heavy rain trigger in mountainous areas?",
          options: ["Tsunamis", "Volcanic eruptions", "Landslides", "Earthquakes"],
          correctIndex: 2,
          explanation: "Kiên nói: 'heavy rain can also trigger dangerous landslides'."
        },
        {
          id: "g8-u9-m3",
          question: "An emergency kit should include dry food for at least three days.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Anna liệt kê: 'dry food for three days'."
        },
        {
          id: "g8-u9-m4",
          question: "What should people do with electrical devices during a violent thunderstorm?",
          options: [
            "Turn them all on",
            "Unplug them",
            "Put them outside",
            "Charge them in water"
          ],
          correctIndex: 1,
          explanation: "Kiên nhắc: 'stay indoors and unplug electrical devices'."
        }
      ],
      gapfill: [
        {
          id: "g8-u9-g1",
          prompt: "The tropical storm may cause heavy rain and _____.",
          answers: ["floods", "flood"],
          explanation: "Anna nói: 'may cause heavy rain and floods'."
        },
        {
          id: "g8-u9-g2",
          prompt: "Include a _____ with extra batteries in your emergency kit.",
          answers: ["torch", "flashlight"],
          explanation: "Anna liệt kê: 'a torch with extra batteries'."
        },
        {
          id: "g8-u9-g3",
          prompt: "You also need bottled water, a whistle, and a _____ kit.",
          answers: ["first-aid", "first aid"],
          explanation: "Anna nói: 'and a first-aid kit'."
        },
        {
          id: "g8-u9-g4",
          prompt: "People should listen to local radio _____ and follow orders.",
          answers: ["warnings", "warning"],
          explanation: "Anna nói: 'listen to local radio warnings'."
        }
      ]
    },

    "g8-u10": {
      unitId: "g8-u10",
      title: "Unit 10: Communication in the Future",
      subtitle: "Giao tiếp bằng công nghệ 3D và dịch tự động",
      audioUrl: "audio/listening/g8-u10.mp3",
      transcript: [
        {
          speaker: "Mark",
          voice: "en-US-GuyNeural",
          en: "How do you usually keep in touch with your friends abroad, Trang?",
          vi: "Cậu thường giữ liên lạc với bạn bè ở nước ngoài bằng cách nào thế Trang?"
        },
        {
          speaker: "Trang",
          voice: "en-US-JennyNeural",
          en: "I use a smartphone or tablet to make video calls and send voice messages when I'm busy.",
          vi: "Tớ dùng điện thoại thông minh hoặc máy tính bảng để gọi video và gửi tin nhắn thoại khi bận."
        },
        {
          speaker: "Mark",
          voice: "en-US-GuyNeural",
          en: "Same here! Sometimes our group call freezes if the Internet connection is weak, though.",
          vi: "Tớ cũng vậy! Tuy nhiên thỉnh thoảng cuộc gọi nhóm bị đứng hình nếu kết nối mạng yếu."
        },
        {
          speaker: "Trang",
          voice: "en-US-JennyNeural",
          en: "In twenty years, I think holography will replace normal video conferences!",
          vi: "Trong hai mươi năm nữa, tớ nghĩ công nghệ ảnh ba chiều sẽ thay thế các cuộc họp video thông thường!"
        },
        {
          speaker: "Mark",
          voice: "en-US-GuyNeural",
          en: "Oh, like talking to a 3D image of your friend right in your living room?",
          vi: "Ồ, giống như nói chuyện với hình ảnh 3D của bạn mình ngay trong phòng khách ấy hả?"
        },
        {
          speaker: "Trang",
          voice: "en-US-JennyNeural",
          en: "Yes! And smart translationearpieces will translate different languages instantly.",
          vi: "Đúng rồi! Và tai nghe dịch thuật thông minh sẽ dịch các ngôn ngữ khác nhau ngay lập tức."
        },
        {
          speaker: "Mark",
          voice: "en-US-GuyNeural",
          en: "That would remove language barriers, though learning foreign languages is still rewarding!",
          vi: "Điều đó sẽ xóa bỏ rào cản ngôn ngữ, dù học ngoại ngữ vẫn rất bổ ích!"
        },
        {
          speaker: "Trang",
          voice: "en-US-JennyNeural",
          en: "Of course! Even with smartwatches and social networks, nothing beats a warm face-to-face chat.",
          vi: "Tất nhiên rồi! Dù có đồng hồ thông minh hay mạng xã hội, không gì bằng một cuộc trò chuyện trực tiếp ấm áp."
        },
        {
          speaker: "Mark",
          voice: "en-US-GuyNeural",
          en: "I totally agree. Let's meet at the school library tomorrow afternoon!",
          vi: "Tớ hoàn toàn đồng ý. Chiều mai gặp nhau ở thư viện trường nhé!"
        }
      ],
      mcq: [
        {
          id: "g8-u10-m1",
          question: "When does Trang send voice messages to her friends?",
          options: [
            "When her tablet is broken",
            "When she is busy",
            "When she is at the library",
            "When the screen freezes"
          ],
          correctIndex: 1,
          explanation: "Trang nói: 'send voice messages when I'm busy'."
        },
        {
          id: "g8-u10-m2",
          question: "Why does Mark's group call sometimes freeze?",
          options: [
            "His webcam is old",
            "His battery is low",
            "The Internet connection is weak",
            "Too many people speak at once"
          ],
          correctIndex: 2,
          explanation: "Mark nói: 'if the Internet connection is weak'."
        },
        {
          id: "g8-u10-m3",
          question: "Trang thinks holography will replace normal video conferences in 20 years.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Trang dự đoán: 'In twenty years, I think holography will replace normal video conferences!'."
        },
        {
          id: "g8-u10-m4",
          question: "What do both Trang and Mark agree is still the best way to communicate?",
          options: [
            "Voice messages",
            "Social networks",
            "A face-to-face chat",
            "Smartwatches"
          ],
          correctIndex: 2,
          explanation: "Trang nói 'nothing beats a warm face-to-face chat' và Mark hoàn toàn đồng ý."
        }
      ],
      gapfill: [
        {
          id: "g8-u10-g1",
          prompt: "Trang uses a smartphone or _____ to make video calls.",
          answers: ["tablet"],
          explanation: "Trang nói: 'I use a smartphone or tablet'."
        },
        {
          id: "g8-u10-g2",
          prompt: "With holography, you can talk to a _____ image of your friend.",
          answers: ["3d"],
          explanation: "Mark hỏi: 'talking to a 3D image of your friend'."
        },
        {
          id: "g8-u10-g3",
          prompt: "Smart translation earpieces will remove _____ barriers.",
          answers: ["language"],
          explanation: "Mark nói: 'That would remove language barriers'."
        },
        {
          id: "g8-u10-g4",
          prompt: "They will meet at the school _____ tomorrow afternoon.",
          answers: ["library"],
          explanation: "Mark hẹn: 'meet at the school library tomorrow afternoon!'."
        }
      ]
    },

    "g8-u11": {
      unitId: "g8-u11",
      title: "Unit 11: Science and Technology",
      subtitle: "Phòng thí nghiệm số và công nghệ trong trường học",
      audioUrl: "audio/listening/g8-u11.mp3",
      transcript: [
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "Our school just opened a new digital Science laboratory, Linda! Have you seen it?",
          vi: "Trường mình vừa khai trương phòng thí nghiệm Khoa học kỹ thuật số mới đấy Linda! Cậu xem chưa?"
        },
        {
          speaker: "Linda",
          voice: "en-GB-SoniaNeural",
          en: "Yes! Yesterday our class did a chemistry experiment using virtual reality headsets.",
          vi: "Rồi! Hôm qua lớp tớ đã làm thí nghiệm hóa học bằng kính thực tế ảo."
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "Sounds super safe and exciting! What else does the school use technology for?",
          vi: "Nghe siêu an toàn và thú vị đấy! Trường còn dùng công nghệ vào việc gì nữa không?"
        },
        {
          speaker: "Linda",
          voice: "en-GB-SoniaNeural",
          en: "Our teachers use an online learning platform with breakout rooms so groups can discuss projects easily.",
          vi: "Thầy cô dùng nền tảng học trực tuyến có các phòng thảo luận nhóm để các nhóm trao đổi dự án dễ dàng."
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "Do you think robot teachers will replace human teachers in the future?",
          vi: "Cậu có nghĩ rô bốt giáo viên sẽ thay thế giáo viên con người trong tương lai không?"
        },
        {
          speaker: "Linda",
          voice: "en-GB-SoniaNeural",
          en: "No, I don't. Robots can check homework fast, but they cannot understand students' feelings or inspire us like human teachers.",
          vi: "Không đâu. Rô bốt có thể chấm bài tập nhanh, nhưng chúng không thể hiểu cảm xúc học sinh hay truyền cảm hứng như thầy cô."
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "True! Also, our school now has biometric fingerprint scanners at the library entrance.",
          vi: "Đúng vậy! Ngoài ra trường mình giờ còn có máy quét vân tay sinh trắc học ở cửa thư viện."
        },
        {
          speaker: "Linda",
          voice: "en-GB-SoniaNeural",
          en: "Science and technology really make borrowing books and studying much faster!",
          vi: "Khoa học và công nghệ thực sự giúp việc mượn sách và học tập nhanh hơn nhiều!"
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "Yes, let's invent a smart study app for our science fair next month!",
          vi: "Ừ, tháng sau chúng mình hãy sáng chế một ứng dụng học tập thông minh cho hội chợ khoa học nhé!"
        }
      ],
      mcq: [
        {
          id: "g8-u11-m1",
          question: "How did Linda's class do a chemistry experiment yesterday?",
          options: [
            "Using a robot teacher",
            "Using virtual reality headsets",
            "Watching a video on TV",
            "Reading an old textbook"
          ],
          correctIndex: 1,
          explanation: "Linda nói: 'did a chemistry experiment using virtual reality headsets'."
        },
        {
          id: "g8-u11-m2",
          question: "Why does the online platform have breakout rooms?",
          options: [
            "For students to play games",
            "So groups can discuss projects easily",
            "To check fingerprints",
            "To store textbooks"
          ],
          correctIndex: 1,
          explanation: "Linda nói: 'so groups can discuss projects easily'."
        },
        {
          id: "g8-u11-m3",
          question: "Linda believes robot teachers will completely replace human teachers.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Linda nói 'No, I don't' vì rô bốt không hiểu cảm xúc hay truyền cảm hứng như thầy cô."
        },
        {
          id: "g8-u11-m4",
          question: "Where are the biometric fingerprint scanners installed?",
          options: [
            "In the science lab",
            "At the school gate",
            "At the library entrance",
            "In the canteen"
          ],
          correctIndex: 2,
          explanation: "Minh nói: 'at the library entrance'."
        }
      ],
      gapfill: [
        {
          id: "g8-u11-g1",
          prompt: "Their school opened a new digital Science _____.",
          answers: ["laboratory", "lab"],
          explanation: "Minh nói: 'a new digital Science laboratory'."
        },
        {
          id: "g8-u11-g2",
          prompt: "Robot teachers can check _____ very fast.",
          answers: ["homework"],
          explanation: "Linda nói: 'Robots can check homework fast'."
        },
        {
          id: "g8-u11-g3",
          prompt: "Technology makes borrowing _____ and studying much faster.",
          answers: ["books"],
          explanation: "Linda nói: 'make borrowing books and studying much faster!'."
        },
        {
          id: "g8-u11-g4",
          prompt: "Minh wants to invent a smart study _____ for the science fair.",
          answers: ["app"],
          explanation: "Minh đề xuất: 'invent a smart study app'."
        }
      ]
    },

    "g8-u12": {
      unitId: "g8-u12",
      title: "Unit 12: Life on Other Planets",
      subtitle: "Khám phá Hệ Mặt Trời và sự sống trên Sao Hỏa",
      audioUrl: "audio/listening/g8-u12.mp3",
      transcript: [
        {
          speaker: "Tom",
          voice: "en-US-GuyNeural",
          en: "I just finished a documentary about the solar system, Mi! Do you think there is life on other planets?",
          vi: "Tớ vừa xem xong phim tài liệu về Hệ Mặt Trời đấy Mi! Cậu có nghĩ có sự sống trên các hành tinh khác không?"
        },
        {
          speaker: "Mi",
          voice: "en-US-JennyNeural",
          en: "Maybe! There are billions of galaxies in outer space, so Earth might not be the only planet with life.",
          vi: "Có thể lắm! Có hàng tỷ thiên hà ngoài không gian, nên Trái Đất có thể không phải hành tinh duy nhất có sự sống."
        },
        {
          speaker: "Tom",
          voice: "en-US-GuyNeural",
          en: "Scientists are exploring Mars carefully because they found traces of frozen water under its surface.",
          vi: "Các nhà khoa học đang khám phá Sao Hỏa rất kỹ vì họ tìm thấy dấu vết nước đóng băng dưới bề mặt hành tinh này."
        },
        {
          speaker: "Mi",
          voice: "en-US-JennyNeural",
          en: "True, but Mars is very cold and has a thin atmosphere with very little oxygen.",
          vi: "Đúng thế, nhưng Sao Hỏa rất lạnh và có bầu khí quyển mỏng với rất ít ô-xy."
        },
        {
          speaker: "Tom",
          voice: "en-US-GuyNeural",
          en: "What about Venus and Mercury?",
          vi: "Thế còn Sao Kim và Sao Thủy thì sao?"
        },
        {
          speaker: "Mi",
          voice: "en-US-JennyNeural",
          en: "They are way too close to the Sun, so temperatures there are extremely hot for humans!",
          vi: "Chúng ở quá gần Mặt Trời nên nhiệt độ cực kỳ nóng đối với con người!"
        },
        {
          speaker: "Tom",
          voice: "en-US-GuyNeural",
          en: "And Jupiter and Saturn are giant gas planets, while Uranus and Neptune are freezing ice giants.",
          vi: "Còn Sao Mộc và Sao Thổ là các hành tinh khí khổng lồ, trong khi Sao Thiên Vương và Sao Hải Vương là những hành tinh băng giá."
        },
        {
          speaker: "Mi",
          voice: "en-US-JennyNeural",
          en: "So right now, Earth is still our most precious home in the universe!",
          vi: "Vậy nên hiện tại, Trái Đất vẫn là ngôi nhà quý giá nhất của chúng ta trong vũ trụ!"
        },
        {
          speaker: "Tom",
          voice: "en-US-GuyNeural",
          en: "Let's visit the planetarium this weekend to look through the big telescope!",
          vi: "Cuối tuần này chúng mình đến cung thiên văn để ngắm qua kính thiên văn lớn nhé!"
        }
      ],
      mcq: [
        {
          id: "g8-u12-m1",
          question: "Why are scientists exploring Mars carefully?",
          options: [
            "Because it is close to the Sun",
            "Because they found traces of frozen water under its surface",
            "Because it has thick oxygen",
            "Because it is a gas giant"
          ],
          correctIndex: 1,
          explanation: "Tom nói: 'they found traces of frozen water under its surface'."
        },
        {
          id: "g8-u12-m2",
          question: "Why can't humans live on Venus and Mercury?",
          options: [
            "They are too cold",
            "They are too far away",
            "They are extremely hot because they are close to the Sun",
            "They are made of ice"
          ],
          correctIndex: 2,
          explanation: "Mi nói chúng quá gần Mặt Trời nên nhiệt độ cực kỳ nóng ('extremely hot')."
        },
        {
          id: "g8-u12-m3",
          question: "Jupiter and Saturn are giant gas planets.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Tom nói: 'Jupiter and Saturn are giant gas planets'."
        },
        {
          id: "g8-u12-m4",
          question: "Where does Tom want to go this weekend?",
          options: ["To a science fair", "To a museum", "To the planetarium", "To a cinema"],
          correctIndex: 2,
          explanation: "Tom rủ: 'Let's visit the planetarium this weekend'."
        }
      ],
      gapfill: [
        {
          id: "g8-u12-g1",
          prompt: "There are billions of _____ in outer space.",
          answers: ["galaxies", "galaxy"],
          explanation: "Mi nói: 'There are billions of galaxies in outer space'."
        },
        {
          id: "g8-u12-g2",
          prompt: "Mars has a thin atmosphere with very little _____.",
          answers: ["oxygen"],
          explanation: "Mi nói: 'with very little oxygen'."
        },
        {
          id: "g8-u12-g3",
          prompt: "Uranus and Neptune are freezing _____ giants.",
          answers: ["ice"],
          explanation: "Tom nói: 'freezing ice giants'."
        },
        {
          id: "g8-u12-g4",
          prompt: "Tom wants to look through the big _____ at the planetarium.",
          answers: ["telescope"],
          explanation: "Tom nói: 'to look through the big telescope!'."
        }
      ]
    }
  };

  global.LISTENING_DATA = Object.assign(global.LISTENING_DATA || {}, LISTENING_DATA);
})(typeof window !== "undefined" ? window : globalThis);
