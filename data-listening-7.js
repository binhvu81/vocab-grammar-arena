(function (global) {
  "use strict";

  const LISTENING_DATA = {
    "g7-u1": {
      unitId: "g7-u1",
      title: "Unit 1: Hobbies",
      subtitle: "Sở thích làm mô hình và làm vườn",
      audioUrl: "audio/listening/g7-u1.mp3",
      transcript: [
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "What do you usually do in your free time, Mark?",
          vi: "Vào thời gian rảnh cậu thường làm gì thế Mark?"
        },
        {
          speaker: "Mark",
          voice: "en-GB-RyanNeural",
          en: "My favourite hobby is making models of old wooden cars and ships.",
          vi: "Sở thích yêu thích của tớ là làm mô hình ô tô và tàu gỗ cổ."
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "That requires a lot of patience! When did you start this hobby?",
          vi: "Việc đó đòi hỏi nhiều sự kiên nhẫn lắm đấy! Cậu bắt đầu sở thích này từ bao giờ?"
        },
        {
          speaker: "Mark",
          voice: "en-GB-RyanNeural",
          en: "Two years ago, after my uncle gave me a wooden plane kit for my birthday.",
          vi: "Cách đây hai năm, sau khi chú tớ tặng một bộ lắp ghép máy bay gỗ nhân dịp sinh nhật."
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "Awesome! My sister loves building dollhouses and collecting teddy bears, while I enjoy doing gardening.",
          vi: "Tuyệt quá! Em gái tớ thích làm nhà búp bê và sưu tầm gấu bông, còn tớ thích làm vườn."
        },
        {
          speaker: "Mark",
          voice: "en-GB-RyanNeural",
          en: "Gardening is very relaxing! What do you grow in your garden?",
          vi: "Làm vườn rất thư giãn đấy! Cậu trồng gì trong vườn nhà mình thế?"
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "Mostly roses and fresh vegetables. Every morning, I water them before going to school.",
          vi: "Chủ yếu là hoa hồng và rau sạch. Mỗi sáng tớ đều tưới cây trước khi đi học."
        },
        {
          speaker: "Mark",
          voice: "en-GB-RyanNeural",
          en: "We also do judo at the weekend to stay strong. Do you want to join our club?",
          vi: "Cuối tuần bọn tớ còn tập võ judo để khỏe mạnh hơn. Cậu có muốn tham gia câu lạc bộ không?"
        }
      ],
      mcq: [
        {
          id: "g7-u1-m1",
          question: "What is Mark's favourite hobby?",
          options: ["Collecting coins", "Making models", "Horse riding", "Collecting stamps"],
          correctIndex: 1,
          explanation: "Mark nói: 'My favourite hobby is making models of old wooden cars and ships'."
        },
        {
          id: "g7-u1-m2",
          question: "Who gave Mark a wooden plane kit two years ago?",
          options: ["His father", "His brother", "His uncle", "His teacher"],
          correctIndex: 2,
          explanation: "Mark kể chú của cậu ('my uncle') đã tặng bộ lắp ghép máy bay gỗ vào sinh nhật."
        },
        {
          id: "g7-u1-m3",
          question: "Trang's sister enjoys doing gardening every morning.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Em gái Trang thích làm nhà búp bê và sưu tầm gấu bông; chính Trang mới là người thích làm vườn."
        },
        {
          id: "g7-u1-m4",
          question: "When does Mark do judo?",
          options: ["Every morning", "On Tuesdays", "At the weekend", "On Fridays"],
          correctIndex: 2,
          explanation: "Mark nói: 'We also do judo at the weekend to stay strong'."
        }
      ],
      gapfill: [
        {
          id: "g7-u1-g1",
          prompt: "Mark started making models _____ years ago.",
          answers: ["2", "two"],
          explanation: "Mark trả lời: 'Two years ago'."
        },
        {
          id: "g7-u1-g2",
          prompt: "Trang's sister loves building _____ and collecting teddy bears.",
          answers: ["dollhouses", "dollhouse"],
          explanation: "Trang nói: 'My sister loves building dollhouses'."
        },
        {
          id: "g7-u1-g3",
          prompt: "Trang mostly grows _____ and fresh vegetables in her garden.",
          answers: ["roses", "rose"],
          explanation: "Trang nói: 'Mostly roses and fresh vegetables'."
        },
        {
          id: "g7-u1-g4",
          prompt: "Trang waters the plants before going to _____.",
          answers: ["school"],
          explanation: "Trang nói: 'I water them before going to school'."
        }
      ]
    },

    "g7-u2": {
      unitId: "g7-u2",
      title: "Unit 2: Healthy Living",
      subtitle: "Thói quen sống khỏe mỗi ngày",
      audioUrl: "audio/listening/g7-u2.mp3",
      transcript: [
        {
          speaker: "Mi",
          voice: "en-GB-SoniaNeural",
          en: "You look energetic today, Hung! What healthy habits do you follow?",
          vi: "Hôm nay trông cậu tràn đầy năng lượng thế Hùng! Cậu duy trì những thói quen lành mạnh nào vậy?"
        },
        {
          speaker: "Hung",
          voice: "en-GB-RyanNeural",
          en: "I go cycling around the lake every morning for thirty minutes to breathe fresh air.",
          vi: "Tớ đạp xe quanh hồ mỗi sáng ba mươi phút để hít thở không khí trong lành."
        },
        {
          speaker: "Mi",
          voice: "en-GB-SoniaNeural",
          en: "Great! Do you bring your own lunch box to school?",
          vi: "Tuyệt! Cậu có tự mang hộp cơm trưa đến trường không?"
        },
        {
          speaker: "Hung",
          voice: "en-GB-RyanNeural",
          en: "Yes, I avoid fast food and soft drinks. My mum packs rice, fish, and lots of vegetables.",
          vi: "Có chứ, tớ tránh đồ ăn nhanh và nước ngọt. Mẹ tớ chuẩn bị cơm, cá và nhiều rau xanh."
        },
        {
          speaker: "Mi",
          voice: "en-GB-SoniaNeural",
          en: "Remember to use suncream when you go cycling outside, or you might get sunburn.",
          vi: "Nhớ bôi kem chống nắng khi đạp xe ngoài trời nhé, không là dễ bị cháy nắng đấy."
        },
        {
          speaker: "Hung",
          voice: "en-GB-RyanNeural",
          en: "Thanks for the tip! By the way, why are your eyes a bit red today?",
          vi: "Cảm ơn mẹo của cậu! À mà sao hôm nay mắt cậu hơi đỏ thế?"
        },
        {
          speaker: "Mi",
          voice: "en-GB-SoniaNeural",
          en: "I read a comic book in dim light last night, so my eyes feel tired.",
          vi: "Tối qua tớ đọc truyện tranh trong ánh sáng yếu nên mắt bị mỏi."
        },
        {
          speaker: "Hung",
          voice: "en-GB-RyanNeural",
          en: "Oh no! You should read in bright light and go to bed before ten o'clock.",
          vi: "Ôi! Cậu nên đọc nơi đủ sáng và đi ngủ trước mười giờ tối nhé."
        }
      ],
      mcq: [
        {
          id: "g7-u2-m1",
          question: "How long does Hung go cycling every morning?",
          options: ["15 minutes", "20 minutes", "30 minutes", "45 minutes"],
          correctIndex: 2,
          explanation: "Hùng nói: 'I go cycling around the lake every morning for thirty minutes'."
        },
        {
          id: "g7-u2-m2",
          question: "What does Hung avoid eating and drinking?",
          options: [
            "Fish and vegetables",
            "Fast food and soft drinks",
            "Fruit and milk",
            "Rice and soup"
          ],
          correctIndex: 1,
          explanation: "Hùng nói: 'I avoid fast food and soft drinks'."
        },
        {
          id: "g7-u2-m3",
          question: "Mi's eyes are tired because she played video games all night.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Mi đọc truyện tranh trong ánh sáng yếu ('read a comic book in dim light')."
        },
        {
          id: "g7-u2-m4",
          question: "What time does Hung advise Mi to go to bed?",
          options: ["Before 9 o'clock", "Before 10 o'clock", "Before 11 o'clock", "At midnight"],
          correctIndex: 1,
          explanation: "Hùng khuyên: 'go to bed before ten o'clock'."
        }
      ],
      gapfill: [
        {
          id: "g7-u2-g1",
          prompt: "Hung cycles around the lake to breathe _____ air.",
          answers: ["fresh"],
          explanation: "Hùng nói: 'to breathe fresh air'."
        },
        {
          id: "g7-u2-g2",
          prompt: "Hung brings his own _____ box to school.",
          answers: ["lunch"],
          explanation: "Mi hỏi về 'lunch box' và Hùng trả lời Có."
        },
        {
          id: "g7-u2-g3",
          prompt: "Mi reminds Hung to use _____ to avoid sunburn.",
          answers: ["suncream", "sunscreen"],
          explanation: "Mi nhắc: 'Remember to use suncream'."
        },
        {
          id: "g7-u2-g4",
          prompt: "Mi read a comic book in _____ light last night.",
          answers: ["dim"],
          explanation: "Mi nói: 'I read a comic book in dim light last night'."
        }
      ]
    },

    "g7-u3": {
      unitId: "g7-u3",
      title: "Unit 3: Community Service",
      subtitle: "Chiến dịch tình nguyện cuối tuần",
      audioUrl: "audio/listening/g7-u3.mp3",
      transcript: [
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "Are you joining our school's community service programme this Sunday, Tom?",
          vi: "Chủ nhật này cậu có tham gia chương trình phục vụ cộng đồng của trường mình không Tom?"
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "Of course! What activities are we doing?",
          vi: "Tất nhiên rồi! Chúng mình sẽ làm những hoạt động gì thế?"
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "In the morning, our group will pick up litter in the park and water the young trees.",
          vi: "Buổi sáng nhóm mình sẽ nhặt rác trong công viên và tưới những cây non."
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "We should also collect plastic bottles to recycle them and keep the neighbourhood clean.",
          vi: "Chúng mình cũng nên thu gom chai nhựa để tái chế và giữ khu phố sạch đẹp."
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "Good idea! What about the afternoon?",
          vi: "Ý hay đấy! Thế còn buổi chiều thì sao?"
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "We will visit a village school to donate old textbooks, notebooks, and warm clothes.",
          vi: "Chúng mình sẽ đến thăm một trường học ở làng để quyên góp sách giáo khoa cũ, vở và quần áo ấm."
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "I brought twenty storybooks and three warm jackets! My sister even wants to tutor younger kids in English.",
          vi: "Tớ đã mang hai mươi quyển truyện và ba chiếc áo khoác ấm! Em gái tớ còn muốn dạy kèm Tiếng Anh cho các em nhỏ nữa."
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "That's so kind! Helping others makes our weekend meaningful.",
          vi: "Thật tốt bụng quá! Giúp đỡ mọi người làm cuối tuần của chúng mình thật ý nghĩa."
        }
      ],
      mcq: [
        {
          id: "g7-u3-m1",
          question: "When is the school's community service programme?",
          options: ["This Friday", "This Saturday", "This Sunday", "Next Monday"],
          correctIndex: 2,
          explanation: "Lan hỏi: 'this Sunday, Tom?'."
        },
        {
          id: "g7-u3-m2",
          question: "What will their group do in the park in the morning?",
          options: [
            "Paint the benches",
            "Pick up litter and water young trees",
            "Sell storybooks",
            "Cook lunch for elderly people"
          ],
          correctIndex: 1,
          explanation: "Lan nói: 'pick up litter in the park and water the young trees'."
        },
        {
          id: "g7-u3-m3",
          question: "They are visiting a village school in the afternoon to donate books and warm clothes.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Tom nói buổi chiều nhóm sẽ tặng sách vở và quần áo ấm cho trường làng."
        },
        {
          id: "g7-u3-m4",
          question: "How can Lan's sister help younger kids?",
          options: [
            "By donating bicycles",
            "By planting flowers",
            "By tutoring them in English",
            "By singing songs"
          ],
          correctIndex: 2,
          explanation: "Lan nói: 'My sister even wants to tutor younger kids in English'."
        }
      ],
      gapfill: [
        {
          id: "g7-u3-g1",
          prompt: "Tom suggests collecting plastic bottles to _____ them.",
          answers: ["recycle"],
          explanation: "Tom nói: 'collect plastic bottles to recycle them'."
        },
        {
          id: "g7-u3-g2",
          prompt: "In the afternoon, they will _____ old textbooks and warm clothes.",
          answers: ["donate"],
          explanation: "Tom nói: 'to donate old textbooks, notebooks, and warm clothes'."
        },
        {
          id: "g7-u3-g3",
          prompt: "Lan brought _____ storybooks for the children.",
          answers: ["20", "twenty"],
          explanation: "Lan nói: 'I brought twenty storybooks'."
        },
        {
          id: "g7-u3-g4",
          prompt: "Lan also brought three warm _____.",
          answers: ["jackets", "jacket"],
          explanation: "Lan nói: 'and three warm jackets!'."
        }
      ]
    },

    "g7-u4": {
      unitId: "g7-u4",
      title: "Unit 4: Music and Arts",
      subtitle: "Âm nhạc và triển lãm nghệ thuật",
      audioUrl: "audio/listening/g7-u4.mp3",
      transcript: [
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "Hey Linh, are you going to the school Music and Arts Festival this Friday?",
          vi: "Này Linh, thứ Sáu này cậu có đi Lễ hội Âm nhạc và Nghệ thuật của trường không?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "Yes! I'm really excited because I'm playing the piano in the first performance.",
          vi: "Có chứ! Tớ háo hức lắm vì tớ sẽ chơi đàn piano trong tiết mục đầu tiên."
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "Wow, you're so talented! What kind of music will you play?",
          vi: "Ồ, cậu tài năng quá! Cậu sẽ chơi thể loại nhạc nào thế?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "A gentle classical music piece by Mozart. My dad taught me how to play it.",
          vi: "Một bản nhạc cổ điển nhẹ nhàng của Mozart. Bố tớ đã dạy tớ chơi bản đó đấy."
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "I prefer pop music and rock, and I'm learning to play the guitar.",
          vi: "Tớ thích nhạc pop và nhạc rock hơn, và tớ đang học chơi đàn ghi ta."
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "Nice! Don't forget to visit the art gallery in the school hall too.",
          vi: "Hay đấy! Đừng quên ghé phòng trưng bày tranh ở hội trường trường nữa nhé."
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "What's on display there?",
          vi: "Ở đó trưng bày gì vậy?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "Over forty colourful oil paintings and water puppet models made by Grade 7 students!",
          vi: "Hơn bốn mươi bức tranh sơn dầu rực rỡ và các mô hình rối nước do học sinh Khối 7 làm đấy!"
        }
      ],
      mcq: [
        {
          id: "g7-u4-m1",
          question: "Which musical instrument is Linh playing at the festival?",
          options: ["The guitar", "The violin", "The piano", "The flute"],
          correctIndex: 2,
          explanation: "Linh nói: 'I'm playing the piano in the first performance'."
        },
        {
          id: "g7-u4-m2",
          question: "Who taught Linh to play the classical piece by Mozart?",
          options: ["Her music teacher", "Her mother", "Her father", "Her sister"],
          correctIndex: 2,
          explanation: "Linh nói: 'My dad taught me how to play it'."
        },
        {
          id: "g7-u4-m3",
          question: "Nick prefers classical music to pop music and rock.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Nick nói cậu thích nhạc pop và nhạc rock hơn ('I prefer pop music and rock')."
        },
        {
          id: "g7-u4-m4",
          question: "Where is the art gallery located?",
          options: ["In the school library", "In the school hall", "In the music room", "In the playground"],
          correctIndex: 1,
          explanation: "Linh nói: 'the art gallery in the school hall'."
        }
      ],
      gapfill: [
        {
          id: "g7-u4-g1",
          prompt: "The Music and Arts Festival is this _____.",
          answers: ["friday"],
          explanation: "Nick hỏi: 'this Friday?' và Linh trả lời Có."
        },
        {
          id: "g7-u4-g2",
          prompt: "Linh is playing a _____ music piece by Mozart.",
          answers: ["classical"],
          explanation: "Linh nói: 'A gentle classical music piece by Mozart'."
        },
        {
          id: "g7-u4-g3",
          prompt: "Nick is learning to play the _____.",
          answers: ["guitar"],
          explanation: "Nick nói: 'I'm learning to play the guitar'."
        },
        {
          id: "g7-u4-g4",
          prompt: "There are over _____ oil paintings on display.",
          answers: ["40", "forty"],
          explanation: "Linh nói: 'Over forty colourful oil paintings'."
        }
      ]
    },

    "g7-u5": {
      unitId: "g7-u5",
      title: "Unit 5: Food and Drink",
      subtitle: "Gọi món ăn truyền thống tại nhà hàng",
      audioUrl: "audio/listening/g7-u5.mp3",
      transcript: [
        {
          speaker: "Waiter",
          voice: "en-GB-RyanNeural",
          en: "Good evening! Are you ready to order food, miss?",
          vi: "Chào buổi tối! Cô đã sẵn sàng gọi món chưa ạ?"
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Yes, please. I'd like a bowl of beef noodle soup and two spring rolls.",
          vi: "Vâng, cho tôi một bát phở bò và hai chiếc nem rán."
        },
        {
          speaker: "Waiter",
          voice: "en-GB-RyanNeural",
          en: "Certainly. Would you like any vegetables with that?",
          vi: "Vâng ạ. Cô có muốn gọi thêm rau không ạ?"
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Yes, a small plate of fried vegetables and some fried tofu, please. My friend doesn't eat pork or beef.",
          vi: "Có, cho một đĩa nhỏ rau xào và một ít đậu phụ rán nhé. Bạn tôi không ăn thịt lợn hay thịt bò."
        },
        {
          speaker: "Waiter",
          voice: "en-GB-RyanNeural",
          en: "We also have delicious roast chicken and shrimp omelette if your friend wants.",
          vi: "Nhà hàng cũng có gà quay và trứng rán tôm rất ngon nếu bạn cô muốn dùng thêm."
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Oh, a shrimp omelette sounds great! Can we have two glasses of orange juice to drink?",
          vi: "Ồ, trứng rán tôm nghe hấp dẫn đấy! Cho chúng tôi hai ly nước cam để uống nhé?"
        },
        {
          speaker: "Waiter",
          voice: "en-GB-RyanNeural",
          en: "Sure! How much sugar would you like in the orange juice?",
          vi: "Vâng ạ! Cô muốn cho bao nhiêu đường vào nước cam?"
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Just a little sugar, please. Thank you very much!",
          vi: "Cho ít đường thôi ạ. Cảm ơn anh rất nhiều!"
        }
      ],
      mcq: [
        {
          id: "g7-u5-m1",
          question: "What does Mai order first?",
          options: [
            "Eel soup and roast chicken",
            "Beef noodle soup and two spring rolls",
            "Pork noodles and fried rice",
            "Fish soup and bread"
          ],
          correctIndex: 1,
          explanation: "Mai gọi đầu tiên: 'a bowl of beef noodle soup and two spring rolls'."
        },
        {
          id: "g7-u5-m2",
          question: "Why does Mai order fried vegetables and fried tofu?",
          options: [
            "Because they are free",
            "Because her friend doesn't eat pork or beef",
            "Because there is no chicken left",
            "Because she is in a hurry"
          ],
          correctIndex: 1,
          explanation: "Mai giải thích: 'My friend doesn't eat pork or beef'."
        },
        {
          id: "g7-u5-m3",
          question: "Mai orders a shrimp omelette and two glasses of orange juice.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Mai chọn trứng rán tôm và hai ly nước cam."
        },
        {
          id: "g7-u5-m4",
          question: "How much sugar does Mai want in the orange juice?",
          options: ["No sugar", "Just a little", "A lot of sugar", "Two spoons"],
          correctIndex: 1,
          explanation: "Mai nói: 'Just a little sugar, please'."
        }
      ],
      gapfill: [
        {
          id: "g7-u5-g1",
          prompt: "Mai orders a bowl of _____ noodle soup.",
          answers: ["beef"],
          explanation: "Mai nói: 'a bowl of beef noodle soup'."
        },
        {
          id: "g7-u5-g2",
          prompt: "She orders _____ spring rolls.",
          answers: ["2", "two"],
          explanation: "Mai nói: 'two spring rolls'."
        },
        {
          id: "g7-u5-g3",
          prompt: "Her friend also gets a _____ omelette.",
          answers: ["shrimp"],
          explanation: "Mai chọn: 'a shrimp omelette sounds great!'."
        },
        {
          id: "g7-u5-g4",
          prompt: "They order two glasses of _____ juice to drink.",
          answers: ["orange"],
          explanation: "Mai gọi: 'two glasses of orange juice'."
        }
      ]
    },

    "g7-u6": {
      unitId: "g7-u6",
      title: "Unit 6: A Visit to a School",
      subtitle: "Tham quan cơ sở vật chất trường học",
      audioUrl: "audio/listening/g7-u6.mp3",
      transcript: [
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "Welcome to Binh Minh Lower Secondary School, Ann! Let me show you our school facilities.",
          vi: "Chào mừng bạn đến Trường THCS Bình Minh, Ann! Để mình giới thiệu cơ sở vật chất của trường nhé."
        },
        {
          speaker: "Ann",
          voice: "en-GB-SoniaNeural",
          en: "Thank you, Minh! Your playground is so big and clean.",
          vi: "Cảm ơn Minh! Sân chơi của trường bạn rộng và sạch quá."
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "Yes! On the ground floor, we have the staffroom and a large school canteen.",
          vi: "Đúng vậy! Ở tầng trệt chúng mình có phòng giáo viên và căn tin trường rộng lớn."
        },
        {
          speaker: "Ann",
          voice: "en-GB-SoniaNeural",
          en: "Where is the school library? I love reading.",
          vi: "Thư viện trường ở đâu thế? Mình rất thích đọc sách."
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "It's on the second floor, right next to the computer room. There are over five thousand books there.",
          vi: "Ở tầng hai, ngay cạnh phòng tin học. Ở đó có hơn năm nghìn đầu sách."
        },
        {
          speaker: "Ann",
          voice: "en-GB-SoniaNeural",
          en: "Impressive! Do you have a science lab and a school gym?",
          vi: "Ấn tượng thật! Trường bạn có phòng thí nghiệm khoa học và nhà thể chất không?"
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "Yes, our science lab is on the third floor, and the school gym is behind the main building.",
          vi: "Có chứ, phòng thí nghiệm khoa học ở tầng ba, còn nhà thể chất nằm phía sau tòa nhà chính."
        },
        {
          speaker: "Ann",
          voice: "en-GB-SoniaNeural",
          en: "And look at that green school garden! Students can plant flowers there after class.",
          vi: "Và nhìn khu vườn trường xanh mát kia kìa! Học sinh có thể trồng hoa ở đó sau giờ học."
        }
      ],
      mcq: [
        {
          id: "g7-u6-m1",
          question: "What rooms are on the ground floor?",
          options: [
            "The library and computer room",
            "The staffroom and school canteen",
            "The science lab and gym",
            "The music room and art room"
          ],
          correctIndex: 1,
          explanation: "Minh nói: 'On the ground floor, we have the staffroom and a large school canteen'."
        },
        {
          id: "g7-u6-m2",
          question: "Where is the school library?",
          options: [
            "On the ground floor",
            "On the first floor",
            "On the second floor",
            "Behind the main building"
          ],
          correctIndex: 2,
          explanation: "Minh nói thư viện ở tầng hai ('on the second floor'), cạnh phòng tin học."
        },
        {
          id: "g7-u6-m3",
          question: "The science lab is on the third floor.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Minh nói: 'our science lab is on the third floor'."
        },
        {
          id: "g7-u6-m4",
          question: "Where is the school gym located?",
          options: [
            "Next to the canteen",
            "On the second floor",
            "In front of the gate",
            "Behind the main building"
          ],
          correctIndex: 3,
          explanation: "Minh nói: 'the school gym is behind the main building'."
        }
      ],
      gapfill: [
        {
          id: "g7-u6-g1",
          prompt: "Ann thinks the school _____ is big and clean.",
          answers: ["playground"],
          explanation: "Ann khen: 'Your playground is so big and clean'."
        },
        {
          id: "g7-u6-g2",
          prompt: "The school library is next to the _____ room.",
          answers: ["computer"],
          explanation: "Minh nói: 'right next to the computer room'."
        },
        {
          id: "g7-u6-g3",
          prompt: "There are over five _____ books in the library.",
          answers: ["thousand", "5000", "5,000"],
          explanation: "Minh nói: 'There are over five thousand books there'."
        },
        {
          id: "g7-u6-g4",
          prompt: "Students can plant flowers in the green school _____ after class.",
          answers: ["garden"],
          explanation: "Ann nhắc tới 'green school garden'."
        }
      ]
    },

    "g7-u7": {
      unitId: "g7-u7",
      title: "Unit 7: Traffic",
      subtitle: "An toàn giao thông và biển báo",
      audioUrl: "audio/listening/g7-u7.mp3",
      transcript: [
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "You came to school early today, Nam! Did you face any traffic jams?",
          vi: "Hôm nay cậu đến trường sớm thế Nam! Cậu có gặp tắc đường không?"
        },
        {
          speaker: "Nam",
          voice: "en-GB-RyanNeural",
          en: "Not today, because I left home at six thirty before rush hour started.",
          vi: "Hôm nay không, vì tớ ra khỏi nhà lúc sáu giờ ba mươi trước khi giờ cao điểm bắt đầu."
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "Smart! How far is it from your house to school?",
          vi: "Khôn ngoan đấy! Từ nhà cậu đến trường bao xa vậy?"
        },
        {
          speaker: "Nam",
          voice: "en-GB-RyanNeural",
          en: "It's about three kilometres. I always ride my bike in the cycle lane and wear a helmet.",
          vi: "Khoảng ba ki-lô-mét. Tớ luôn đi xe đạp ở làn dành cho xe đạp và đội mũ bảo hiểm."
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "That's very safe! My dad drives me to school, and we always obey all traffic rules and road signs.",
          vi: "Rất an toàn đấy! Bố tớ chở tớ đi học, và bọn tớ luôn tuân thủ mọi luật giao thông và biển báo đường bộ."
        },
        {
          speaker: "Nam",
          voice: "en-GB-RyanNeural",
          en: "Yes! Remember, pedestrians must walk on the pavement and cross the street at the zebra crossing.",
          vi: "Đúng rồi! Nhớ nhé, người đi bộ phải đi trên vỉa hè và sang đường ở vạch kẻ đường cho người đi bộ."
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "And we should never cross when the traffic light is red!",
          vi: "Và chúng ta không bao giờ nên băng qua khi đèn giao thông màu đỏ!"
        },
        {
          speaker: "Nam",
          voice: "en-GB-RyanNeural",
          en: "Definitely! Road safety starts with every road user.",
          vi: "Chắc chắn rồi! An toàn giao thông bắt đầu từ mỗi người tham gia giao thông."
        }
      ],
      mcq: [
        {
          id: "g7-u7-m1",
          question: "Why didn't Nam face any traffic jams today?",
          options: [
            "Because he walked to school",
            "Because he left home before rush hour",
            "Because it was Sunday",
            "Because he took the bus"
          ],
          correctIndex: 1,
          explanation: "Nam nói cậu đi lúc 6:30 trước khi giờ cao điểm bắt đầu ('before rush hour started')."
        },
        {
          id: "g7-u7-m2",
          question: "How does Nam go to school?",
          options: ["By bus", "By car", "By bike", "On foot"],
          correctIndex: 2,
          explanation: "Nam nói: 'I always ride my bike in the cycle lane'."
        },
        {
          id: "g7-u7-m3",
          question: "Pedestrians should walk on the cycle lane.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Người đi bộ phải đi trên vỉa hè ('walk on the pavement')."
        },
        {
          id: "g7-u7-m4",
          question: "Where must pedestrians cross the street?",
          options: [
            "In the middle of the road",
            "At the zebra crossing",
            "Behind the bus stop",
            "Anywhere they want"
          ],
          correctIndex: 1,
          explanation: "Nam nói: 'cross the street at the zebra crossing'."
        }
      ],
      gapfill: [
        {
          id: "g7-u7-g1",
          prompt: "Nam left home at six _____ this morning.",
          answers: ["thirty", "30"],
          explanation: "Nam nói: 'at six thirty'."
        },
        {
          id: "g7-u7-g2",
          prompt: "It is about _____ kilometres from Nam's house to school.",
          answers: ["3", "three"],
          explanation: "Nam nói: 'It's about three kilometres'."
        },
        {
          id: "g7-u7-g3",
          prompt: "Nam rides his bike in the cycle lane and wears a _____.",
          answers: ["helmet"],
          explanation: "Nam nói: 'and wear a helmet'."
        },
        {
          id: "g7-u7-g4",
          prompt: "Never cross the street when the traffic light is _____.",
          answers: ["red"],
          explanation: "Hoa nói: 'when the traffic light is red!'."
        }
      ]
    },

    "g7-u8": {
      unitId: "g7-u8",
      title: "Unit 8: Films",
      subtitle: "Chọn phim xem cuối tuần",
      audioUrl: "audio/listening/g7-u8.mp3",
      transcript: [
        {
          speaker: "Mark",
          voice: "en-GB-RyanNeural",
          en: "Let's go to the cinema this Saturday evening, Trang! What kind of film do you want to see?",
          vi: "Tối thứ Bảy này đi xem phim nhé Trang! Cậu muốn xem thể loại phim gì?"
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "Hmm, how about a comedy? I want something light and funny after our exams.",
          vi: "Ừm, xem phim hài nhé? Tớ muốn xem gì đó nhẹ nhàng, vui vẻ sau kỳ thi."
        },
        {
          speaker: "Mark",
          voice: "en-GB-RyanNeural",
          en: "There's a new comedy called Happy Weekend, or an exciting science fiction film about space.",
          vi: "Có phim hài mới tên là Happy Weekend, hoặc một phim khoa học viễn tưởng gay cấn về vũ trụ."
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "Who stars in the science fiction film?",
          vi: "Ai đóng vai chính trong phim khoa học viễn tưởng đó thế?"
        },
        {
          speaker: "Mark",
          voice: "en-GB-RyanNeural",
          en: "A famous British actor, and the critics say the special effects are gripping!",
          vi: "Một nam diễn viên nổi tiếng người Anh, và các nhà phê bình khen hiệu ứng đặc biệt rất cuốn hút!"
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "Although I like sci-fi, I prefer the comedy because my little brother is coming with us.",
          vi: "Mặc dù tớ thích phim khoa học viễn tưởng, tớ chọn phim hài vì em trai tớ cũng đi cùng."
        },
        {
          speaker: "Mark",
          voice: "en-GB-RyanNeural",
          en: "Good point! He definitely shouldn't watch horror films or violent action films.",
          vi: "Chuẩn luôn! Em ấy chắc chắn không nên xem phim kinh dị hay phim hành động bạo lực."
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "Let's book tickets for the seven o'clock show!",
          vi: "Chúng mình đặt vé suất bảy giờ tối nhé!"
        }
      ],
      mcq: [
        {
          id: "g7-u8-m1",
          question: "When are Mark and Trang going to the cinema?",
          options: ["Friday night", "Saturday evening", "Sunday morning", "Sunday afternoon"],
          correctIndex: 1,
          explanation: "Mark rủ: 'Let's go to the cinema this Saturday evening'."
        },
        {
          id: "g7-u8-m2",
          question: "What do critics say about the science fiction film?",
          options: [
            "The story is boring",
            "The special effects are gripping",
            "The acting is terrible",
            "The film is too long"
          ],
          correctIndex: 1,
          explanation: "Mark nói: 'the critics say the special effects are gripping!'."
        },
        {
          id: "g7-u8-m3",
          question: "They decide to watch the science fiction film together.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Trang chọn phim hài ('I prefer the comedy') vì có em trai đi cùng."
        },
        {
          id: "g7-u8-m4",
          question: "What time is their chosen film show?",
          options: ["6 o'clock", "7 o'clock", "8 o'clock", "9 o'clock"],
          correctIndex: 1,
          explanation: "Trang nói: 'Let's book tickets for the seven o'clock show!'."
        }
      ],
      gapfill: [
        {
          id: "g7-u8-g1",
          prompt: "Trang wants something light and _____ after their exams.",
          answers: ["funny"],
          explanation: "Trang nói: 'I want something light and funny'."
        },
        {
          id: "g7-u8-g2",
          prompt: "The new comedy is called Happy _____.",
          answers: ["weekend"],
          explanation: "Mark nhắc tên phim: 'Happy Weekend'."
        },
        {
          id: "g7-u8-g3",
          prompt: "Trang's little _____ is coming with them to the cinema.",
          answers: ["brother"],
          explanation: "Trang nói: 'my little brother is coming with us'."
        },
        {
          id: "g7-u8-g4",
          prompt: "Children shouldn't watch _____ films or violent action films.",
          answers: ["horror"],
          explanation: "Mark nói: 'watch horror films or violent action films'."
        }
      ]
    },

    "g7-u9": {
      unitId: "g7-u9",
      title: "Unit 9: Festivals around the World",
      subtitle: "Lễ hội Trung Thu và các lễ hội thế giới",
      audioUrl: "audio/listening/g7-u9.mp3",
      transcript: [
        {
          speaker: "Peter",
          voice: "en-GB-RyanNeural",
          en: "What is your favourite festival in Viet Nam, Mai?",
          vi: "Lễ hội yêu thích của cậu ở Việt Nam là gì vậy Mai?"
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Definitely the Mid-Autumn Festival! It takes place in autumn and is great for children.",
          vi: "Chắc chắn là Tết Trung Thu rồi! Nó diễn ra vào mùa thu và rất tuyệt cho trẻ em."
        },
        {
          speaker: "Peter",
          voice: "en-GB-RyanNeural",
          en: "How do people celebrate it?",
          vi: "Mọi người tổ chức lễ hội đó thế nào?"
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Kids carry colourful lanterns, watch exciting lion dances, and eat sweet moon cakes with a big family feast.",
          vi: "Trẻ em rước đèn lồng rực rỡ, xem múa lân sôi động và ăn bánh trung thu ngọt ngào trong bữa tiệc gia đình."
        },
        {
          speaker: "Peter",
          voice: "en-GB-RyanNeural",
          en: "That sounds wonderful! In Brazil, people celebrate Carnival with colourful costumes and street parades.",
          vi: "Nghe tuyệt quá! Ở Brazil mọi người ăn mừng lễ hội Carnival với trang phục sặc sỡ và diễu hành đường phố."
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Do they have samba music and decorated floats?",
          vi: "Họ có nhạc samba và xe hoa trang trí không?"
        },
        {
          speaker: "Peter",
          voice: "en-GB-RyanNeural",
          en: "Yes! Thousands of people dance in the streets and watch a bright fireworks display at night.",
          vi: "Có chứ! Hàng nghìn người nhảy múa trên đường phố và xem màn bắn pháo hoa rực rỡ vào ban đêm."
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Every festival brings people together with joy and music.",
          vi: "Mỗi lễ hội đều gắn kết mọi người lại với nhau bằng niềm vui và âm nhạc."
        }
      ],
      mcq: [
        {
          id: "g7-u9-m1",
          question: "When does the Mid-Autumn Festival take place?",
          options: ["In spring", "In summer", "In autumn", "In winter"],
          correctIndex: 2,
          explanation: "Mai nói: 'It takes place in autumn'."
        },
        {
          id: "g7-u9-m2",
          question: "What do children eat during the Mid-Autumn Festival?",
          options: ["Banh chung", "Moon cakes", "Spring rolls", "Roast turkey"],
          correctIndex: 1,
          explanation: "Mai nói trẻ em ăn 'sweet moon cakes' (bánh trung thu)."
        },
        {
          id: "g7-u9-m3",
          question: "In Brazil, Carnival features colourful costumes and street parades.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Peter nói ở Brazil có trang phục sặc sỡ và diễu hành đường phố."
        },
        {
          id: "g7-u9-m4",
          question: "What do people watch at night during Carnival?",
          options: [
            "A lion dance",
            "A puppet show",
            "A fireworks display",
            "A film festival"
          ],
          correctIndex: 2,
          explanation: "Peter nói: 'watch a bright fireworks display at night'."
        }
      ],
      gapfill: [
        {
          id: "g7-u9-g1",
          prompt: "At Mid-Autumn Festival, kids carry colourful _____.",
          answers: ["lanterns", "lantern"],
          explanation: "Mai nói: 'Kids carry colourful lanterns'."
        },
        {
          id: "g7-u9-g2",
          prompt: "Children also watch exciting _____ dances.",
          answers: ["lion"],
          explanation: "Mai nói: 'watch exciting lion dances'."
        },
        {
          id: "g7-u9-g3",
          prompt: "Carnival in Brazil has samba music and decorated _____.",
          answers: ["floats", "float"],
          explanation: "Mai hỏi về 'decorated floats' và Peter xác nhận Có."
        },
        {
          id: "g7-u9-g4",
          prompt: "Every festival brings people together with _____ and music.",
          answers: ["joy"],
          explanation: "Mai nói ở câu cuối: 'with joy and music'."
        }
      ]
    },

    "g7-u10": {
      unitId: "g7-u10",
      title: "Unit 10: Energy Sources",
      subtitle: "Nguồn năng lượng tái tạo xanh",
      audioUrl: "audio/listening/g7-u10.mp3",
      transcript: [
        {
          speaker: "An",
          voice: "en-GB-SoniaNeural",
          en: "What are you preparing for your Science presentation, Duc?",
          vi: "Cậu đang chuẩn bị gì cho bài thuyết trình Khoa học thế Đức?"
        },
        {
          speaker: "Duc",
          voice: "en-GB-RyanNeural",
          en: "I'm talking about renewable energy sources like solar energy, wind energy, and hydro energy.",
          vi: "Tớ đang làm về các nguồn năng lượng tái tạo như năng lượng mặt trời, năng lượng gió và thủy năng."
        },
        {
          speaker: "An",
          voice: "en-GB-SoniaNeural",
          en: "Why are they better than non-renewable sources like coal, oil, and natural gas?",
          vi: "Tại sao chúng lại tốt hơn các nguồn không tái tạo như than đá, dầu mỏ và khí đốt tự nhiên?"
        },
        {
          speaker: "Duc",
          voice: "en-GB-RyanNeural",
          en: "Because fossil fuels are limited and cause air pollution, while solar and wind power are clean and never run out.",
          vi: "Vì nhiên liệu hóa thạch có hạn và gây ô nhiễm không khí, còn điện mặt trời và gió thì sạch và không bao giờ cạn kiệt."
        },
        {
          speaker: "An",
          voice: "en-GB-SoniaNeural",
          en: "Right! Look—our school has solar panels on the roof now to produce electricity.",
          vi: "Đúng thế! Nhìn kìa—trường mình bây giờ cũng lắp pin mặt trời trên mái để tạo ra điện rồi."
        },
        {
          speaker: "Duc",
          voice: "en-GB-RyanNeural",
          en: "Yes, and students can also save energy every day at home and at school.",
          vi: "Ừ, và học sinh tụi mình cũng có thể tiết kiệm năng lượng mỗi ngày ở nhà và ở trường."
        },
        {
          speaker: "An",
          voice: "en-GB-SoniaNeural",
          en: "How can we save energy easily?",
          vi: "Làm thế nào để tiết kiệm năng lượng dễ dàng nhỉ?"
        },
        {
          speaker: "Duc",
          voice: "en-GB-RyanNeural",
          en: "Always turn off the lights and fans when leaving a room, and use LED bulbs!",
          vi: "Luôn tắt đèn và quạt khi ra khỏi phòng, và sử dụng bóng đèn LED nhé!"
        }
      ],
      mcq: [
        {
          id: "g7-u10-m1",
          question: "Which of these is a renewable energy source mentioned by Duc?",
          options: ["Coal", "Natural gas", "Solar energy", "Oil"],
          correctIndex: 2,
          explanation: "Đức liệt kê các nguồn tái tạo gồm: solar energy, wind energy, và hydro energy."
        },
        {
          id: "g7-u10-m2",
          question: "Why are fossil fuels harmful?",
          options: [
            "They are too bright",
            "They are limited and cause air pollution",
            "They only work on roofs",
            "They are made from water"
          ],
          correctIndex: 1,
          explanation: "Đức nói nhiên liệu hóa thạch có hạn và gây ô nhiễm không khí ('limited and cause air pollution')."
        },
        {
          id: "g7-u10-m3",
          question: "Their school has solar panels on the roof to produce electricity.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. An chỉ ra trường đã lắp pin mặt trời trên mái để tạo điện."
        },
        {
          id: "g7-u10-m4",
          question: "What should students do when leaving a room?",
          options: [
            "Open all windows",
            "Turn off the lights and fans",
            "Turn on the TV",
            "Leave the lights on"
          ],
          correctIndex: 1,
          explanation: "Đức khuyên: 'Always turn off the lights and fans when leaving a room'."
        }
      ],
      gapfill: [
        {
          id: "g7-u10-g1",
          prompt: "Duc's presentation is about _____ energy sources.",
          answers: ["renewable"],
          explanation: "Đức nói: 'I'm talking about renewable energy sources'."
        },
        {
          id: "g7-u10-g2",
          prompt: "Coal, oil, and natural _____ are non-renewable sources.",
          answers: ["gas"],
          explanation: "An nhắc: 'coal, oil, and natural gas'."
        },
        {
          id: "g7-u10-g3",
          prompt: "Their school has solar panels on the _____.",
          answers: ["roof"],
          explanation: "An nói: 'solar panels on the roof now'."
        },
        {
          id: "g7-u10-g4",
          prompt: "Duc advises using _____ bulbs to save energy.",
          answers: ["led"],
          explanation: "Đức khuyên: 'and use LED bulbs!'."
        }
      ]
    },

    "g7-u11": {
      unitId: "g7-u11",
      title: "Unit 11: Travelling in the Future",
      subtitle: "Phương tiện giao thông tương lai",
      audioUrl: "audio/listening/g7-u11.mp3",
      transcript: [
        {
          speaker: "Khang",
          voice: "en-GB-RyanNeural",
          en: "What means of transport do you think will be popular in the year 2050, Vy?",
          vi: "Theo cậu, phương tiện giao thông nào sẽ phổ biến vào năm 2050 thế Vy?"
        },
        {
          speaker: "Vy",
          voice: "en-GB-SoniaNeural",
          en: "I think driverless electric cars will be everywhere! They will run on clean electricity and avoid accidents.",
          vi: "Tớ nghĩ ô tô điện không người lái sẽ có ở khắp nơi! Chúng chạy bằng điện sạch và tránh được tai nạn."
        },
        {
          speaker: "Khang",
          voice: "en-GB-RyanNeural",
          en: "That's cool! What about long trips between cities?",
          vi: "Ngầu đấy! Thế còn những chuyến đi xa giữa các thành phố thì sao?"
        },
        {
          speaker: "Vy",
          voice: "en-GB-SoniaNeural",
          en: "People will travel in a super-fast hyperloop train that goes over one thousand kilometres per hour!",
          vi: "Mọi người sẽ đi bằng tàu siêu tốc hyperloop chạy hơn một nghìn ki-lô-mét mỗi giờ!"
        },
        {
          speaker: "Khang",
          voice: "en-GB-RyanNeural",
          en: "Wow! And for short trips to school, I want a personal bamboo-copter or a solowheel.",
          vi: "Ồ! Còn cho quãng đường ngắn đến trường, tớ muốn một chong chóng tre cá nhân hoặc xe một bánh tự cân bằng."
        },
        {
          speaker: "Vy",
          voice: "en-GB-SoniaNeural",
          en: "Flying to school with a bamboo-copter would save so much time—no traffic jams in the sky!",
          vi: "Bay đến trường bằng chong chóng tre sẽ tiết kiệm bao nhiêu thời gian—trên bầu trời không lo tắc đường!"
        },
        {
          speaker: "Khang",
          voice: "en-GB-RyanNeural",
          en: "What about a teleporter? Imagine appearing at school in just one second!",
          vi: "Còn máy dịch chuyển tức thời thì sao? Thử tưởng tượng xuất hiện ở trường chỉ trong một giây!"
        },
        {
          speaker: "Vy",
          voice: "en-GB-SoniaNeural",
          en: "Haha, if we have a teleporter, we'll never be late for class again!",
          vi: "Haha, nếu có máy dịch chuyển tức thời thì chúng mình sẽ chẳng bao giờ bị muộn học nữa!"
        }
      ],
      mcq: [
        {
          id: "g7-u11-m1",
          question: "What does Vy think will be everywhere in 2050?",
          options: [
            "Gasoline buses",
            "Driverless electric cars",
            "Steam trains",
            "Wooden boats"
          ],
          correctIndex: 1,
          explanation: "Vy nói: 'I think driverless electric cars will be everywhere!'."
        },
        {
          id: "g7-u11-m2",
          question: "How fast can the hyperloop train travel?",
          options: [
            "100 km per hour",
            "500 km per hour",
            "Over 1,000 km per hour",
            "2,000 km per hour"
          ],
          correctIndex: 2,
          explanation: "Vy nói tàu hyperloop chạy hơn một nghìn km/h ('over one thousand kilometres per hour')."
        },
        {
          id: "g7-u11-m3",
          question: "Khang wants a bamboo-copter or a solowheel for short trips to school.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Khang nói cậu muốn chong chóng tre hoặc xe một bánh cho quãng đường ngắn đến trường."
        },
        {
          id: "g7-u11-m4",
          question: "Why does Vy like the idea of a teleporter?",
          options: [
            "Because it is cheap",
            "Because it is green",
            "Because they will never be late for class",
            "Because it can carry heavy luggage"
          ],
          correctIndex: 2,
          explanation: "Vy đùa: 'we'll never be late for class again!'."
        }
      ],
      gapfill: [
        {
          id: "g7-u11-g1",
          prompt: "Driverless cars will run on clean _____.",
          answers: ["electricity"],
          explanation: "Vy nói: 'They will run on clean electricity'."
        },
        {
          id: "g7-u11-g2",
          prompt: "For long trips between cities, people will travel in a _____ train.",
          answers: ["hyperloop"],
          explanation: "Vy nhắc tới 'a super-fast hyperloop train'."
        },
        {
          id: "g7-u11-g3",
          prompt: "With a bamboo-copter, there are no traffic _____ in the sky.",
          answers: ["jams", "jam"],
          explanation: "Vy nói: 'no traffic jams in the sky!'."
        },
        {
          id: "g7-u11-g4",
          prompt: "A teleporter could take you to school in just _____ second.",
          answers: ["1", "one"],
          explanation: "Khang nói: 'appearing at school in just one second!'."
        }
      ]
    },

    "g7-u12": {
      unitId: "g7-u12",
      title: "Unit 12: English-Speaking Countries",
      subtitle: "Tìm hiểu các quốc gia nói tiếng Anh",
      audioUrl: "audio/listening/g7-u12.mp3",
      transcript: [
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "Which English-speaking country would you like to visit, Linh?",
          vi: "Cậu muốn đến thăm quốc gia nói tiếng Anh nào thế Linh?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "I'd love to visit New Zealand! It is a beautiful island country with green valleys and clean beaches.",
          vi: "Tớ rất muốn thăm New Zealand! Đó là một đảo quốc xinh đẹp với những thung lũng xanh và bãi biển sạch."
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "Do you know its capital city?",
          vi: "Cậu có biết thủ đô của nước đó không?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "Yes! Many people think it's Auckland, but the real capital is Wellington.",
          vi: "Biết chứ! Nhiều người tưởng là Auckland, nhưng thủ đô thật sự là Wellington."
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "Good job! What about Scotland in the UK? Have you ever read about it?",
          vi: "Giỏi lắm! Thế còn Scotland ở Vương quốc Anh thì sao? Cậu đã đọc về nơi đó bao giờ chưa?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "Yes, Scotland is famous for ancient stone castles, kilts, and amazing mountain scenery.",
          vi: "Rồi, Scotland nổi tiếng với những lâu đài đá cổ, váy xếp ly truyền thống và phong cảnh núi non tuyệt đẹp."
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "And my cousin lives in Canada. The maple leaf is its national symbol, and Ottawa is the capital.",
          vi: "Còn anh họ tớ sống ở Canada. Lá phong là biểu tượng quốc gia, và thủ đô là Ottawa."
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "Learning English opens the door to explore all these wonderful cultures!",
          vi: "Học Tiếng Anh mở ra cánh cửa để khám phá tất cả những nền văn hóa tuyệt vời này!"
        }
      ],
      mcq: [
        {
          id: "g7-u12-m1",
          question: "Which country would Linh love to visit?",
          options: ["Australia", "Canada", "New Zealand", "The USA"],
          correctIndex: 2,
          explanation: "Linh nói: 'I'd love to visit New Zealand!'."
        },
        {
          id: "g7-u12-m2",
          question: "What is the capital city of New Zealand?",
          options: ["Auckland", "Wellington", "Sydney", "London"],
          correctIndex: 1,
          explanation: "Linh nói thủ đô thật sự của New Zealand là Wellington ('the real capital is Wellington')."
        },
        {
          id: "g7-u12-m3",
          question: "Scotland is famous for ancient stone castles, kilts, and mountain scenery.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Linh nhắc đầy đủ ba đặc điểm nổi tiếng này của Scotland."
        },
        {
          id: "g7-u12-m4",
          question: "What is Canada's national symbol?",
          options: ["The kangaroo", "The rose", "The maple leaf", "The kiwi bird"],
          correctIndex: 2,
          explanation: "Nick nói: 'The maple leaf is its national symbol'."
        }
      ],
      gapfill: [
        {
          id: "g7-u12-g1",
          prompt: "New Zealand is a beautiful _____ country with green valleys.",
          answers: ["island"],
          explanation: "Linh nói: 'It is a beautiful island country'."
        },
        {
          id: "g7-u12-g2",
          prompt: "Scotland is famous for ancient stone _____.",
          answers: ["castles", "castle"],
          explanation: "Linh nói: 'famous for ancient stone castles'."
        },
        {
          id: "g7-u12-g3",
          prompt: "The capital of Canada is _____.",
          answers: ["ottawa"],
          explanation: "Nick nói: 'and Ottawa is the capital'."
        },
        {
          id: "g7-u12-g4",
          prompt: "Learning English helps us explore wonderful _____.",
          answers: ["cultures", "culture"],
          explanation: "Linh nói ở câu cuối: 'explore all these wonderful cultures!'."
        }
      ]
    }
  };

  const PART2_DATA = {
    "g7-u1": {
      title: "Bài nghe 2: Thông báo tuyển thành viên CLB Sở thích",
      audioUrl: "audio/listening/g7-u1-p2.mp3",
      transcript: [
        { speaker: "Coordinator", voice: "en-GB-RyanNeural", en: "Hello Grade 7 students! Are you looking for a creative after-school hobby this term?", vi: "Xin chào các bạn học sinh Khối 7! Bạn có đang tìm một sở thích sáng tạo sau giờ học kỳ này không?" },
        { speaker: "Coordinator", voice: "en-GB-RyanNeural", en: "Our Model Making Club meets every Thursday from 4 p.m. to 5:30 p.m. in Room 204.", vi: "Câu lạc bộ Làm Mô Hình của chúng ta họp mỗi thứ Năm từ 4 giờ đến 5 giờ 30 chiều tại Phòng 204." },
        { speaker: "Coordinator", voice: "en-GB-RyanNeural", en: "Members learn to build miniature boats, wooden planes, and cardboard dollhouses.", vi: "Thành viên sẽ học làm thuyền thu nhỏ, máy bay gỗ và nhà búp bê bằng bìa cứng." },
        { speaker: "Coordinator", voice: "en-GB-RyanNeural", en: "You don't need any experience because our senior students will guide you step by step.", vi: "Bạn không cần kinh nghiệm vì các anh chị khóa trên sẽ hướng dẫn bạn từng bước." },
        { speaker: "Coordinator", voice: "en-GB-RyanNeural", en: "Sign up at the library desk before Friday afternoon to receive a free starter kit!", vi: "Hãy đăng ký tại bàn thư viện trước chiều thứ Sáu để nhận một bộ dụng cụ khởi đầu miễn phí nhé!" }
      ],
      mcq: [
        { id: "g7-u1-p2-m1", question: "When does the Model Making Club meet?", options: ["Every Tuesday", "Every Wednesday", "Every Thursday", "Every Saturday"], correctIndex: 2, explanation: "'meets every Thursday from 4 p.m. to 5:30 p.m.'." },
        { id: "g7-u1-p2-m2", question: "Where do members meet?", options: ["In the library", "In Room 204", "In the art yard", "In Room 104"], correctIndex: 1, explanation: "'in Room 204'." },
        { id: "g7-u1-p2-m3", question: "What will students receive if they sign up before Friday afternoon?", options: ["A free book", "A free starter kit", "A wooden plane", "A club shirt"], correctIndex: 1, explanation: "'receive a free starter kit'." }
      ],
      gapfill: [
        { id: "g7-u1-p2-g1", prompt: "The club finishes at _____ p.m.", answers: ["5:30", "five thirty"], explanation: "'from 4 p.m. to 5:30 p.m.'." },
        { id: "g7-u1-p2-g2", prompt: "Members build miniature boats, wooden planes, and cardboard _____.", answers: ["dollhouses"], explanation: "'and cardboard dollhouses'." },
        { id: "g7-u1-p2-g3", prompt: "Students should sign up at the _____ desk.", answers: ["library"], explanation: "'Sign up at the library desk'." }
      ]
    },
    "g7-u2": {
      title: "Bài nghe 2: Lời khuyên sống khỏe từ bác sĩ trường học",
      audioUrl: "audio/listening/g7-u2-p2.mp3",
      transcript: [
        { speaker: "Nurse", voice: "en-GB-SoniaNeural", en: "Good morning, everyone! As the school nurse, I want to share three simple tips for staying healthy.", vi: "Chào buổi sáng mọi người! Là y tá trường học, cô muốn chia sẻ ba mẹo đơn giản để giữ sức khỏe." },
        { speaker: "Nurse", voice: "en-GB-SoniaNeural", en: "First, never skip breakfast because a nutritious meal gives your brain energy for morning classes.", vi: "Thứ nhất, đừng bao giờ bỏ bữa sáng vì một bữa ăn đủ chất cung cấp năng lượng cho não vào các tiết sáng." },
        { speaker: "Nurse", voice: "en-GB-SoniaNeural", en: "Second, drink at least six glasses of water daily and avoid sugary soft drinks.", vi: "Thứ hai, hãy uống ít nhất sáu cốc nước mỗi ngày và tránh nước ngọt có đường." },
        { speaker: "Nurse", voice: "en-GB-SoniaNeural", en: "Third, turn off phones and screens thirty minutes before bed so you can sleep deeply.", vi: "Thứ ba, hãy tắt điện thoại và màn hình ba mươi phút trước khi ngủ để ngủ sâu giấc." },
        { speaker: "Nurse", voice: "en-GB-SoniaNeural", en: "Remember: healthy habits today build a stronger future tomorrow!", vi: "Hãy nhớ: thói quen lành mạnh hôm nay xây dựng một tương lai khỏe mạnh hơn ngày mai!" }
      ],
      mcq: [
        { id: "g7-u2-p2-m1", question: "Who is giving the health tips?", options: ["The PE teacher", "The school nurse", "A parent", "A student"], correctIndex: 1, explanation: "'As the school nurse, I want to share three simple tips'." },
        { id: "g7-u2-p2-m2", question: "Why shouldn't students skip breakfast?", options: ["It saves money", "It gives their brain energy for morning classes", "It helps them sleep", "It prevents sunburn"], correctIndex: 1, explanation: "'a nutritious meal gives your brain energy for morning classes'." },
        { id: "g7-u2-p2-m3", question: "How long before bed should students turn off screens?", options: ["10 minutes", "15 minutes", "30 minutes", "60 minutes"], correctIndex: 2, explanation: "'thirty minutes before bed'." }
      ],
      gapfill: [
        { id: "g7-u2-p2-g1", prompt: "Students should drink at least _____ glasses of water daily.", answers: ["six", "6"], explanation: "'drink at least six glasses of water daily'." },
        { id: "g7-u2-p2-g2", prompt: "Avoid sugary soft _____.", answers: ["drinks"], explanation: "'avoid sugary soft drinks'." },
        { id: "g7-u2-p2-g3", prompt: "Healthy _____ today build a stronger future.", answers: ["habits"], explanation: "'healthy habits today build a stronger future'." }
      ]
    },
    "g7-u3": {
      title: "Bài nghe 2: Báo cáo chiến dịch Thứ Bảy Tình Nguyện",
      audioUrl: "audio/listening/g7-u3-p2.mp3",
      transcript: [
        { speaker: "Leader", voice: "en-GB-RyanNeural", en: "Thank you, Grade 7 volunteers, for making last Saturday's community event a huge success!", vi: "Cảm ơn các tình nguyện viên Khối 7 đã giúp sự kiện cộng đồng thứ Bảy tuần trước thành công rực rỡ!" },
        { speaker: "Leader", voice: "en-GB-RyanNeural", en: "Together, forty-five students collected over sixty bags of plastic rubbish along the riverbank.", vi: "Cùng nhau, bốn mươi lăm học sinh đã thu gom hơn sáu mươi túi rác nhựa dọc bờ sông." },
        { speaker: "Leader", voice: "en-GB-RyanNeural", en: "Our book drive also raised two hundred storybooks for the rural primary school in Dong Nai.", vi: "Đợt quyên góp sách của chúng ta cũng gom được hai trăm cuốn truyện cho trường tiểu học vùng sâu ở Đồng Nai." },
        { speaker: "Leader", voice: "en-GB-RyanNeural", en: "Next Sunday, we will visit Peace Nursing Home to sing songs and serve afternoon tea to the elderly.", vi: "Chủ nhật tới, chúng ta sẽ thăm Viện Dưỡng Lão Hòa Bình để hát và phục vụ trà chiều cho các cụ." },
        { speaker: "Leader", voice: "en-GB-RyanNeural", en: "Please bring a bright smile and meet at the main gate at 2 p.m.", vi: "Hãy mang theo nụ cười thật tươi và tập trung tại cổng chính lúc 2 giờ chiều nhé." }
      ],
      mcq: [
        { id: "g7-u3-p2-m1", question: "How many bags of plastic rubbish did the students collect?", options: ["Forty-five", "Over sixty", "Two hundred", "Thirty"], correctIndex: 1, explanation: "'collected over sixty bags of plastic rubbish'." },
        { id: "g7-u3-p2-m2", question: "Where will the volunteers go next Sunday?", options: ["To the riverbank", "To a primary school", "To Peace Nursing Home", "To the city park"], correctIndex: 2, explanation: "'Next Sunday, we will visit Peace Nursing Home'." },
        { id: "g7-u3-p2-m3", question: "What time should volunteers meet at the main gate?", options: ["At 8 a.m.", "At 1 p.m.", "At 2 p.m.", "At 4 p.m."], correctIndex: 2, explanation: "'meet at the main gate at 2 p.m.'." }
      ],
      gapfill: [
        { id: "g7-u3-p2-g1", prompt: "_____ students joined the riverbank clean-up.", answers: ["45", "forty-five", "forty five"], explanation: "'forty-five students collected...'." },
        { id: "g7-u3-p2-g2", prompt: "The book drive raised 200 _____.", answers: ["storybooks"], explanation: "'raised two hundred storybooks'." },
        { id: "g7-u3-p2-g3", prompt: "Volunteers will serve afternoon _____ to the elderly.", answers: ["tea"], explanation: "'serve afternoon tea to the elderly'." }
      ]
    },
    "g7-u4": {
      title: "Bài nghe 2: Giới thiệu Nhà hát Múa rối nước Thăng Long",
      audioUrl: "audio/listening/g7-u4-p2.mp3",
      transcript: [
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "Welcome to Thang Long Water Puppet Theatre in the heart of Ha Noi!", vi: "Chào mừng quý khách đến với Nhà hát Múa rối nước Thăng Long ngay giữa lòng Hà Nội!" },
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "Tonight's performance lasts fifty minutes and features sixteen short folk stories.", vi: "Buổi biểu diễn tối nay kéo dài năm mươi phút với mười sáu câu chuyện dân gian ngắn." },
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "All the music is played live by traditional musicians using drums, wooden bells, and bamboo flutes.", vi: "Toàn bộ âm nhạc được biểu diễn trực tiếp bởi các nghệ sĩ truyền thống bằng trống, mõ gỗ và sáo trúc." },
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "Please remember to turn off your camera flash so you do not disturb the performers.", vi: "Quý khách vui lòng tắt đèn flash máy ảnh để không làm ảnh hưởng các nghệ sĩ." },
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "Sit back, relax, and enjoy this unique Vietnamese art form!", vi: "Hãy ngồi xuống, thư giãn và thưởng thức loại hình nghệ thuật độc đáo này của Việt Nam!" }
      ],
      mcq: [
        { id: "g7-u4-p2-m1", question: "How long does tonight's performance last?", options: ["30 minutes", "45 minutes", "50 minutes", "90 minutes"], correctIndex: 2, explanation: "'lasts fifty minutes'." },
        { id: "g7-u4-p2-m2", question: "How many short folk stories are featured?", options: ["Ten", "Twelve", "Sixteen", "Twenty"], correctIndex: 2, explanation: "'features sixteen short folk stories'." },
        { id: "g7-u4-p2-m3", question: "What are visitors asked to turn off?", options: ["Their phones", "Their camera flash", "The lights", "The fans"], correctIndex: 1, explanation: "'turn off your camera flash'." }
      ],
      gapfill: [
        { id: "g7-u4-p2-g1", prompt: "The theatre is in the heart of _____.", answers: ["ha noi", "hanoi"], explanation: "'in the heart of Ha Noi'." },
        { id: "g7-u4-p2-g2", prompt: "Musicians play drums, wooden bells, and bamboo _____.", answers: ["flutes"], explanation: "'drums, wooden bells, and bamboo flutes'." },
        { id: "g7-u4-p2-g3", prompt: "Water puppetry is a unique Vietnamese art _____.", answers: ["form"], explanation: "'this unique Vietnamese art form'." }
      ]
    },
    "g7-u5": {
      title: "Bài nghe 2: Hướng dẫn làm món Sinh tố Xoài",
      audioUrl: "audio/listening/g7-u5-p2.mp3",
      transcript: [
        { speaker: "Chef", voice: "en-GB-SoniaNeural", en: "Hi young chefs! Today I will show you how to make a refreshing mango smoothie in five minutes.", vi: "Chào các đầu bếp nhí! Hôm nay cô sẽ hướng dẫn cách làm sinh tố xoài mát lạnh trong năm phút." },
        { speaker: "Chef", voice: "en-GB-SoniaNeural", en: "First, peel one large ripe mango and cut the sweet yellow fruit into small cubes.", vi: "Đầu tiên, gọt vỏ một quả xoài chín lớn và cắt phần thịt vàng ngọt thành từng khối nhỏ." },
        { speaker: "Chef", voice: "en-GB-SoniaNeural", en: "Put the mango pieces into a blender with half a cup of fresh milk and two spoons of yoghurt.", vi: "Cho các miếng xoài vào máy xay cùng nửa cốc sữa tươi và hai thìa sữa chua." },
        { speaker: "Chef", voice: "en-GB-SoniaNeural", en: "Add a handful of ice cubes and blend for thirty seconds until the mixture is smooth and creamy.", vi: "Thêm một nắm đá viên và xay trong ba mươi giây cho đến khi hỗn hợp mịn mượt." },
        { speaker: "Chef", voice: "en-GB-SoniaNeural", en: "Pour it into a tall glass, top with a mint leaf, and serve immediately!", vi: "Rót ra ly cao, trang trí thêm một lá bạc hà và thưởng thức ngay thôi!" }
      ],
      mcq: [
        { id: "g7-u5-p2-m1", question: "How long does it take to make the mango smoothie?", options: ["Two minutes", "Five minutes", "Ten minutes", "Fifteen minutes"], correctIndex: 1, explanation: "'make a refreshing mango smoothie in five minutes'." },
        { id: "g7-u5-p2-m2", question: "How much yoghurt is needed?", options: ["One cup", "Half a cup", "Two spoons", "Three spoons"], correctIndex: 2, explanation: "'two spoons of yoghurt'." },
        { id: "g7-u5-p2-m3", question: "How long should you blend the mixture?", options: ["10 seconds", "30 seconds", "2 minutes", "5 minutes"], correctIndex: 1, explanation: "'blend for thirty seconds'." }
      ],
      gapfill: [
        { id: "g7-u5-p2-g1", prompt: "Peel one large ripe _____ and cut it into cubes.", answers: ["mango"], explanation: "'peel one large ripe mango'." },
        { id: "g7-u5-p2-g2", prompt: "Add half a cup of fresh _____.", answers: ["milk"], explanation: "'half a cup of fresh milk'." },
        { id: "g7-u5-p2-g3", prompt: "Top the tall glass with a _____ leaf.", answers: ["mint"], explanation: "'top with a mint leaf'." }
      ]
    },
    "g7-u6": {
      title: "Bài nghe 2: Lịch trình tham quan Văn Miếu",
      audioUrl: "audio/listening/g7-u6-p2.mp3",
      transcript: [
        { speaker: "Teacher", voice: "en-GB-RyanNeural", en: "Good morning, Class 7B! Here is our schedule for tomorrow's school trip to the Temple of Literature.", vi: "Chào buổi sáng lớp 7B! Đây là lịch trình cho chuyến tham quan Văn Miếu ngày mai." },
        { speaker: "Teacher", voice: "en-GB-RyanNeural", en: "Our bus leaves the school gate at 7:30 a.m. sharp, so please arrive by 7:15.", vi: "Xe buýt rời cổng trường đúng 7 giờ 30 sáng, nên các em có mặt trước 7 giờ 15 nhé." },
        { speaker: "Teacher", voice: "en-GB-RyanNeural", en: "At 8:30, a local guide will take us through the five courtyards and explain the stone tablets.", vi: "Lúc 8 giờ 30, hướng dẫn viên địa phương sẽ dẫn chúng ta đi qua năm khu sân và giới thiệu các bia đá." },
        { speaker: "Teacher", voice: "en-GB-RyanNeural", en: "Please bring a notebook and a pen because you will write a short report after the trip.", vi: "Các em hãy mang theo sổ tay và bút vì sẽ viết một bài báo cáo ngắn sau chuyến đi." },
        { speaker: "Teacher", voice: "en-GB-RyanNeural", en: "We will return to school at 11:30 a.m. in time for lunch.", vi: "Chúng ta sẽ quay về trường lúc 11 giờ 30 trưa kịp giờ ăn." }
      ],
      mcq: [
        { id: "g7-u6-p2-m1", question: "What time does the bus leave the school gate?", options: ["At 7:15 a.m.", "At 7:30 a.m.", "At 8:00 a.m.", "At 8:30 a.m."], correctIndex: 1, explanation: "'Our bus leaves the school gate at 7:30 a.m. sharp'." },
        { id: "g7-u6-p2-m2", question: "How many courtyards will the guide show the students?", options: ["Three", "Four", "Five", "Six"], correctIndex: 2, explanation: "'take us through the five courtyards'." },
        { id: "g7-u6-p2-m3", question: "Why should students bring a notebook and a pen?", options: ["To draw pictures", "To write a short report", "To do Maths homework", "To play games"], correctIndex: 1, explanation: "'you will write a short report after the trip'." }
      ],
      gapfill: [
        { id: "g7-u6-p2-g1", prompt: "Students should arrive by _____ a.m.", answers: ["7:15"], explanation: "'please arrive by 7:15'." },
        { id: "g7-u6-p2-g2", prompt: "The guide will explain the stone _____.", answers: ["tablets"], explanation: "'explain the stone tablets'." },
        { id: "g7-u6-p2-g3", prompt: "The bus returns to school at _____ a.m.", answers: ["11:30"], explanation: "'return to school at 11:30 a.m.'." }
      ]
    },
    "g7-u7": {
      title: "Bài nghe 2: Thông báo An toàn Giao thông cổng trường",
      audioUrl: "audio/listening/g7-u7-p2.mp3",
      transcript: [
        { speaker: "Officer", voice: "en-GB-RyanNeural", en: "Attention, students and parents! This week is Road Safety Week at our school.", vi: "Các em học sinh và phụ huynh chú ý! Tuần này là Tuần lễ An toàn Giao thông tại trường chúng ta." },
        { speaker: "Officer", voice: "en-GB-RyanNeural", en: "From 7:00 to 7:30 a.m., the street in front of the main gate is very busy during rush hour.", vi: "Từ 7 giờ đến 7 giờ 30 sáng, con đường trước cổng chính rất đông đúc vào giờ cao điểm." },
        { speaker: "Officer", voice: "en-GB-RyanNeural", en: "Students who ride bicycles must dismount and walk their bikes through the school gate.", vi: "Học sinh đi xe đạp phải xuống xe và dắt xe qua cổng trường." },
        { speaker: "Officer", voice: "en-GB-RyanNeural", en: "Everyone sitting on a motorbike must wear a properly fastened helmet.", vi: "Mọi người ngồi trên xe máy phải đội mũ bảo hiểm có cài quai đúng cách." },
        { speaker: "Officer", voice: "en-GB-RyanNeural", en: "Always cross the road at the zebra crossing when the traffic light turns green for pedestrians.", vi: "Luôn sang đường tại vạch kẻ dành cho người đi bộ khi đèn giao thông chuyển xanh cho người đi bộ." }
      ],
      mcq: [
        { id: "g7-u7-p2-m1", question: "When is the street in front of the gate busiest?", options: ["From 6:30 to 7:00 a.m.", "From 7:00 to 7:30 a.m.", "From 8:00 to 8:30 a.m.", "At noon"], correctIndex: 1, explanation: "'From 7:00 to 7:30 a.m., the street in front of the main gate is very busy'." },
        { id: "g7-u7-p2-m2", question: "What must students on bicycles do at the school gate?", options: ["Ring their bell", "Ride slowly", "Dismount and walk their bikes", "Park outside"], correctIndex: 2, explanation: "'must dismount and walk their bikes through the school gate'." },
        { id: "g7-u7-p2-m3", question: "Where should pedestrians cross the road?", options: ["Anywhere", "At the zebra crossing", "Between cars", "Near the bus stop"], correctIndex: 1, explanation: "'Always cross the road at the zebra crossing'." }
      ],
      gapfill: [
        { id: "g7-u7-p2-g1", prompt: "This week is Road _____ Week.", answers: ["safety"], explanation: "'This week is Road Safety Week'." },
        { id: "g7-u7-p2-g2", prompt: "The street is busy during _____ hour.", answers: ["rush"], explanation: "'very busy during rush hour'." },
        { id: "g7-u7-p2-g3", prompt: "Motorbike riders must wear a fastened _____.", answers: ["helmet"], explanation: "'wear a properly fastened helmet'." }
      ]
    },
    "g7-u8": {
      title: "Bài nghe 2: Đánh giá phim cuối tuần trên Radio",
      audioUrl: "audio/listening/g7-u8-p2.mp3",
      transcript: [
        { speaker: "Reviewer", voice: "en-GB-SoniaNeural", en: "Welcome back to Weekend Cinema Review! Today's top pick is a family comedy called Paddington in Peru.", vi: "Chào mừng trở lại với Đánh giá Điện ảnh Cuối tuần! Lựa chọn hàng đầu hôm nay là phim hài gia đình Paddington ở Peru." },
        { speaker: "Reviewer", voice: "en-GB-SoniaNeural", en: "The film follows a polite little bear who travels to South America to visit his beloved aunt.", vi: "Bộ phim theo chân chú gấu nhỏ lịch sự du hành tới Nam Mỹ thăm người cô yêu quý." },
        { speaker: "Reviewer", voice: "en-GB-SoniaNeural", en: "Although the plot is quite simple, the acting is brilliant and the jungle scenery looks breathtaking.", vi: "Mặc dù cốt truyện khá đơn giản, diễn xuất lại xuất sắc và khung cảnh rừng rậm trông ngoạn mục." },
        { speaker: "Reviewer", voice: "en-GB-SoniaNeural", en: "Both children and parents will laugh out loud from start to finish.", vi: "Cả trẻ em lẫn phụ huynh đều sẽ cười sảng khoái từ đầu đến cuối." },
        { speaker: "Reviewer", voice: "en-GB-SoniaNeural", en: "I give this heartwarming film five out of five stars—don't miss it at local cinemas this Saturday!", vi: "Tôi chấm bộ phim ấm áp này năm trên năm sao — đừng bỏ lỡ tại các rạp địa phương thứ Bảy này nhé!" }
      ],
      mcq: [
        { id: "g7-u8-p2-m1", question: "What genre is Paddington in Peru?", options: ["A horror film", "A family comedy", "A sci-fi thriller", "A documentary"], correctIndex: 1, explanation: "'a family comedy called Paddington in Peru'." },
        { id: "g7-u8-p2-m2", question: "Where does the little bear travel?", options: ["To Australia", "To Japan", "To South America", "To Scotland"], correctIndex: 2, explanation: "'travels to South America to visit his beloved aunt'." },
        { id: "g7-u8-p2-m3", question: "How many stars does the reviewer give the film?", options: ["Three stars", "Four stars", "Four and a half stars", "Five out of five stars"], correctIndex: 3, explanation: "'I give this heartwarming film five out of five stars'." }
      ],
      gapfill: [
        { id: "g7-u8-p2-g1", prompt: "The polite little bear visits his beloved _____.", answers: ["aunt"], explanation: "'to visit his beloved aunt'." },
        { id: "g7-u8-p2-g2", prompt: "Although the _____ is simple, the acting is brilliant.", answers: ["plot"], explanation: "'Although the plot is quite simple'." },
        { id: "g7-u8-p2-g3", prompt: "The _____ scenery looks breathtaking.", answers: ["jungle"], explanation: "'the jungle scenery looks breathtaking'." }
      ]
    },
    "g7-u9": {
      title: "Bài nghe 2: Thông báo Lễ hội Hoa Đà Lạt",
      audioUrl: "audio/listening/g7-u9-p2.mp3",
      transcript: [
        { speaker: "Announcer", voice: "en-GB-SoniaNeural", en: "Welcome to the Da Lat Flower Festival, held every two years in our cool highland city!", vi: "Chào mừng đến với Lễ hội Hoa Đà Lạt, được tổ chức hai năm một lần tại thành phố cao nguyên mát mẻ của chúng tôi!" },
        { speaker: "Announcer", voice: "en-GB-SoniaNeural", en: "This year, more than three hundred kinds of flowers are displayed around Xuan Huong Lake.", vi: "Năm nay, hơn ba trăm loài hoa được trưng bày quanh Hồ Xuân Hương." },
        { speaker: "Announcer", voice: "en-GB-SoniaNeural", en: "The opening ceremony starts at 7:30 p.m. on Friday with colourful flower floats and folk dances.", vi: "Lễ khai mạc bắt đầu lúc 7 giờ 30 tối thứ Sáu với những xe hoa rực rỡ và múa dân gian." },
        { speaker: "Announcer", voice: "en-GB-SoniaNeural", en: "During the day, visitors can taste fresh strawberries and drink warm artichoke tea at the night market.", vi: "Ban ngày, du khách có thể thưởng thức dâu tây tươi và uống trà atiso ấm tại chợ đêm." },
        { speaker: "Announcer", voice: "en-GB-SoniaNeural", en: "Please remember to wear a warm jacket because the evening temperature drops to fifteen degrees.", vi: "Quý khách nhớ mặc áo khoác ấm vì nhiệt độ buổi tối giảm xuống mười lăm độ nhé." }
      ],
      mcq: [
        { id: "g7-u9-p2-m1", question: "How often is the Da Lat Flower Festival held?", options: ["Every year", "Every two years", "Every three years", "Every month"], correctIndex: 1, explanation: "'held every two years'." },
        { id: "g7-u9-p2-m2", question: "Where are the flowers displayed?", options: ["Inside a museum", "Around Xuan Huong Lake", "At the airport", "In a stadium"], correctIndex: 1, explanation: "'displayed around Xuan Huong Lake'." },
        { id: "g7-u9-p2-m3", question: "Why should visitors wear a warm jacket?", options: ["It rains heavily", "It is very windy", "The evening temperature drops to 15 degrees", "It snows at night"], correctIndex: 2, explanation: "'the evening temperature drops to fifteen degrees'." }
      ],
      gapfill: [
        { id: "g7-u9-p2-g1", prompt: "Over _____ hundred kinds of flowers are displayed.", answers: ["three", "3"], explanation: "'more than three hundred kinds of flowers'." },
        { id: "g7-u9-p2-g2", prompt: "The opening ceremony starts at _____ p.m. on Friday.", answers: ["7:30"], explanation: "'starts at 7:30 p.m. on Friday'." },
        { id: "g7-u9-p2-g3", prompt: "Visitors can taste fresh _____.", answers: ["strawberries"], explanation: "'taste fresh strawberries'." }
      ]
    },
    "g7-u10": {
      title: "Bài nghe 2: Chiến dịch Giờ Trái Đất tại trường",
      audioUrl: "audio/listening/g7-u10-p2.mp3",
      transcript: [
        { speaker: "Principal", voice: "en-GB-RyanNeural", en: "Good afternoon, students! This Saturday night, our town is joining Earth Hour from 8:30 to 9:30 p.m.", vi: "Chào buổi chiều các em học sinh! Tối thứ Bảy này, thị trấn của chúng ta sẽ tham gia Giờ Trái Đất từ 8 giờ 30 đến 9 giờ 30 tối." },
        { speaker: "Principal", voice: "en-GB-RyanNeural", en: "During this hour, families around the world switch off unnecessary lights and electrical appliances.", vi: "Trong giờ này, các gia đình trên khắp thế giới tắt các đèn và thiết bị điện không cần thiết." },
        { speaker: "Principal", voice: "en-GB-RyanNeural", en: "This simple action reminds us that fossil fuels are limited and we must save energy every day.", vi: "Hành động đơn giản này nhắc nhở chúng ta rằng nhiên liệu hóa thạch có hạn và ta phải tiết kiệm năng lượng mỗi ngày." },
        { speaker: "Principal", voice: "en-GB-RyanNeural", en: "At school, we are also replacing old light bulbs with energy-saving LED lights in every classroom.", vi: "Tại trường, chúng ta cũng đang thay bóng đèn cũ bằng đèn LED tiết kiệm điện ở mọi lớp học." },
        { speaker: "Principal", voice: "en-GB-RyanNeural", en: "Let's work together to make our planet greener and cleaner!", vi: "Hãy cùng chung tay làm cho hành tinh của chúng ta xanh hơn và sạch hơn!" }
      ],
      mcq: [
        { id: "g7-u10-p2-m1", question: "When does Earth Hour take place this Saturday?", options: ["From 7:30 to 8:30 p.m.", "From 8:00 to 9:00 p.m.", "From 8:30 to 9:30 p.m.", "From 9:00 to 10:00 p.m."], correctIndex: 2, explanation: "'from 8:30 to 9:30 p.m.'." },
        { id: "g7-u10-p2-m2", question: "What are families asked to switch off?", options: ["Water taps", "Unnecessary lights and electrical appliances", "Solar panels", "Wind turbines"], correctIndex: 1, explanation: "'switch off unnecessary lights and electrical appliances'." },
        { id: "g7-u10-p2-m3", question: "What is the school installing in every classroom?", options: ["Air conditioners", "Solar heaters", "Energy-saving LED lights", "New computers"], correctIndex: 2, explanation: "'replacing old light bulbs with energy-saving LED lights'." }
      ],
      gapfill: [
        { id: "g7-u10-p2-g1", prompt: "Earth Hour lasts for one _____ on Saturday night.", answers: ["hour"], explanation: "'During this hour' (từ 8:30 đến 9:30)." },
        { id: "g7-u10-p2-g2", prompt: "Fossil fuels are _____ so we must save energy.", answers: ["limited"], explanation: "'fossil fuels are limited'." },
        { id: "g7-u10-p2-g3", prompt: "Let's make our _____ greener and cleaner.", answers: ["planet"], explanation: "'make our planet greener and cleaner'." }
      ]
    },
    "g7-u11": {
      title: "Bài nghe 2: Triển lãm Phương tiện Tương lai",
      audioUrl: "audio/listening/g7-u11-p2.mp3",
      transcript: [
        { speaker: "Host", voice: "en-GB-RyanNeural", en: "Welcome to the Future Transport Exhibition! Today we are showcasing three exciting green vehicles.", vi: "Chào mừng đến với Triển lãm Giao thông Tương lai! Hôm nay chúng tôi trưng bày ba phương tiện xanh đầy thú vị." },
        { speaker: "Host", voice: "en-GB-RyanNeural", en: "First is the Eco-Pod, a driverless electric car that seats four people and parks itself automatically.", vi: "Đầu tiên là Eco-Pod, ô tô điện không người lái chở được bốn người và tự động đỗ xe." },
        { speaker: "Host", voice: "en-GB-RyanNeural", en: "Second is the SkyBus, a quiet flying shuttle that will carry twenty passengers over city traffic jams.", vi: "Thứ hai là SkyBus, tàu bay con thoi êm ái sẽ chở hai mươi hành khách bay qua cảnh tắc đường thành phố." },
        { speaker: "Host", voice: "en-GB-RyanNeural", en: "Finally, students can test our lightweight solowheel, which charges fully in just forty minutes.", vi: "Cuối cùng, học sinh có thể trải nghiệm bánh xe điện một bánh siêu nhẹ, sạc đầy chỉ trong bốn mươi phút." },
        { speaker: "Host", voice: "en-GB-RyanNeural", en: "All these vehicles run on clean electricity and produce zero smoke!", vi: "Tất cả các phương tiện này đều chạy bằng điện sạch và không thải khói!" }
      ],
      mcq: [
        { id: "g7-u11-p2-m1", question: "How many people can the Eco-Pod seat?", options: ["Two", "Four", "Ten", "Twenty"], correctIndex: 1, explanation: "'a driverless electric car that seats four people'." },
        { id: "g7-u11-p2-m2", question: "How many passengers can the SkyBus carry?", options: ["Four", "Ten", "Twenty", "Fifty"], correctIndex: 2, explanation: "'will carry twenty passengers over city traffic jams'." },
        { id: "g7-u11-p2-m3", question: "How long does the solowheel take to charge fully?", options: ["15 minutes", "30 minutes", "40 minutes", "60 minutes"], correctIndex: 2, explanation: "'charges fully in just forty minutes'." }
      ],
      gapfill: [
        { id: "g7-u11-p2-g1", prompt: "The Eco-Pod parks itself _____.", answers: ["automatically"], explanation: "'parks itself automatically'." },
        { id: "g7-u11-p2-g2", prompt: "All three vehicles run on clean _____.", answers: ["electricity"], explanation: "'run on clean electricity'." },
        { id: "g7-u11-p2-g3", prompt: "These green vehicles produce zero _____.", answers: ["smoke"], explanation: "'produce zero smoke'." }
      ]
    },
    "g7-u12": {
      title: "Bài nghe 2: Khám phá New Zealand cùng hướng dẫn viên",
      audioUrl: "audio/listening/g7-u12-p2.mp3",
      transcript: [
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "Kia ora! Welcome to New Zealand, one of the most peaceful English-speaking countries in the world.", vi: "Kia ora! Chào mừng đến với New Zealand, một trong những quốc gia nói tiếng Anh yên bình nhất thế giới." },
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "Our country consists of two main islands: the North Island and the South Island, with Wellington as our capital.", vi: "Đất nước chúng tôi gồm hai hòn đảo chính: Đảo Bắc và Đảo Nam, với Wellington là thủ đô." },
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "New Zealand is famous for snowy mountains, crystal-clear lakes, and the kiwi—a small flightless bird.", vi: "New Zealand nổi tiếng với những ngọn núi tuyết, hồ nước trong vắt và chim kiwi — loài chim nhỏ không biết bay." },
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "Visitors also love learning about the Maori culture and watching the energetic traditional haka dance.", vi: "Du khách cũng rất thích tìm hiểu văn hóa Maori và xem điệu nhảy haka truyền thống đầy năng lượng." },
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "Get your cameras ready, because every view here looks like a postcard!", vi: "Hãy sẵn sàng máy ảnh vì mọi khung cảnh ở đây đều đẹp như tranh bưu thiếp!" }
      ],
      mcq: [
        { id: "g7-u12-p2-m1", question: "What is the capital city of New Zealand?", options: ["Auckland", "Wellington", "Canberra", "Sydney"], correctIndex: 1, explanation: "'with Wellington as our capital'." },
        { id: "g7-u12-p2-m2", question: "What is a kiwi?", options: ["A tall mountain", "A traditional dance", "A small flightless bird", "A clear lake"], correctIndex: 2, explanation: "'the kiwi—a small flightless bird'." },
        { id: "g7-u12-p2-m3", question: "What is the name of the traditional Maori dance?", options: ["The kilt", "The haka", "The samba", "The tango"], correctIndex: 1, explanation: "'watching the energetic traditional haka dance'." }
      ],
      gapfill: [
        { id: "g7-u12-p2-g1", prompt: "New Zealand consists of _____ main islands.", answers: ["two", "2"], explanation: "'consists of two main islands'." },
        { id: "g7-u12-p2-g2", prompt: "Visitors love learning about the _____ culture.", answers: ["maori"], explanation: "'learning about the Maori culture'." },
        { id: "g7-u12-p2-g3", prompt: "Every view in New Zealand looks like a _____.", answers: ["postcard"], explanation: "'every view here looks like a postcard'." }
      ]
    }
  };

  Object.keys(PART2_DATA).forEach(function (k) {
    if (LISTENING_DATA[k]) {
      LISTENING_DATA[k].part2 = PART2_DATA[k];
    }
  });

  global.LISTENING_DATA = Object.assign(global.LISTENING_DATA || {}, LISTENING_DATA);
})(typeof window !== "undefined" ? window : globalThis);
