(function (global) {
  "use strict";

  const LISTENING_DATA = {
    "g6-u1": {
      unitId: "g6-u1",
      title: "Unit 1: My New School",
      subtitle: "Ngày đầu tiên ở trường mới",
      audioUrl: "audio/listening/g6-u1.mp3",
      transcript: [
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "Hi, Nam! You look very smart in your new uniform today.",
          vi: "Chào Nam! Hôm nay cậu trông rất bảnh bao trong bộ đồng phục mới đấy."
        },
        {
          speaker: "Nam",
          voice: "en-GB-RyanNeural",
          en: "Thanks, Lan! I am so excited about our first day at secondary school.",
          vi: "Cảm ơn Lan! Tớ rất háo hức về ngày đầu tiên ở trường trung học cơ sở."
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "What time does our first lesson start?",
          vi: "Tiết học đầu tiên của chúng mình bắt đầu lúc mấy giờ thế?"
        },
        {
          speaker: "Nam",
          voice: "en-GB-RyanNeural",
          en: "It starts at seven o'clock, and our first subject is Maths.",
          vi: "Bắt đầu lúc bảy giờ đúng, và môn đầu tiên của chúng mình là môn Toán."
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "Oh, Maths! Do you have a calculator and a compass in your school bag?",
          vi: "Ồ, môn Toán à! Cậu có mang máy tính cầm tay và compa trong cặp sách không?"
        },
        {
          speaker: "Nam",
          voice: "en-GB-RyanNeural",
          en: "Yes, I do. I also have a new pencil case, a rubber, and two notebooks.",
          vi: "Có chứ. Tớ còn có một hộp bút mới, một cục tẩy và hai quyển vở nữa."
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "Great! What is your favourite subject, Nam?",
          vi: "Tuyệt quá! Môn học yêu thích của cậu là gì vậy Nam?"
        },
        {
          speaker: "Nam",
          voice: "en-GB-RyanNeural",
          en: "My favourite subject is English because I love learning new words with our classmates.",
          vi: "Môn yêu thích của tớ là Tiếng Anh vì tớ thích học từ mới cùng các bạn cùng lớp."
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "Me too! Look, our new classmates are going into Room 6A. Let's go!",
          vi: "Tớ cũng vậy! Nhìn kìa, các bạn cùng lớp mới đang vào phòng 6A rồi. Đi thôi!"
        }
      ],
      mcq: [
        {
          id: "g6-u1-m1",
          question: "How does Nam look in his new uniform?",
          options: ["Very tired", "Very smart", "Very worried", "Very quiet"],
          correctIndex: 1,
          explanation: "Lan nói: 'You look very smart in your new uniform today' (trông rất bảnh bao)."
        },
        {
          id: "g6-u1-m2",
          question: "What is their first subject today?",
          options: ["English", "Science", "Maths", "History"],
          correctIndex: 2,
          explanation: "Nam nói tiết đầu tiên bắt đầu lúc 7 giờ và là môn Toán ('our first subject is Maths')."
        },
        {
          id: "g6-u1-m3",
          question: "Nam has a calculator, a compass, a pencil case, a rubber, and notebooks.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Nam xác nhận cậu có mang máy tính, compa, hộp bút mới, tẩy và hai quyển vở."
        },
        {
          id: "g6-u1-m4",
          question: "Why does Nam like English?",
          options: [
            "Because the teacher is funny",
            "Because he loves learning new words with his classmates",
            "Because it has no homework",
            "Because it starts at nine"
          ],
          correctIndex: 1,
          explanation: "Nam nói: 'because I love learning new words with our classmates'."
        }
      ],
      gapfill: [
        {
          id: "g6-u1-g1",
          prompt: "Their first lesson starts at _____ o'clock.",
          answers: ["7", "seven", "7:00"],
          explanation: "Trong bài nghe, Nam nói: 'It starts at seven o'clock'."
        },
        {
          id: "g6-u1-g2",
          prompt: "Nam puts his calculator and compass in his school _____.",
          answers: ["bag"],
          explanation: "Lan hỏi: 'in your school bag?' và Nam trả lời có mang đầy đủ."
        },
        {
          id: "g6-u1-g3",
          prompt: "Nam has _____ new notebooks in his bag.",
          answers: ["2", "two"],
          explanation: "Nam nói: '...a rubber, and two notebooks'."
        },
        {
          id: "g6-u1-g4",
          prompt: "Nam's favourite subject is _____.",
          answers: ["english"],
          explanation: "Nam nói: 'My favourite subject is English'."
        }
      ]
    },

    "g6-u2": {
      unitId: "g6-u2",
      title: "Unit 2: My House",
      subtitle: "Ngôi nhà mới của gia đình",
      audioUrl: "audio/listening/g6-u2.mp3",
      transcript: [
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "Welcome to my new home, Mai! We moved from a small flat to this town house last week.",
          vi: "Chào mừng đến nhà mới của tớ, Mai! Tuần trước nhà tớ mới chuyển từ căn hộ nhỏ sang ngôi nhà phố này."
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Wow, it's lovely! How many rooms are there in your house?",
          vi: "Ồ, đẹp quá! Nhà cậu có bao nhiêu phòng vậy?"
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "There are six rooms: a hall, a living room, a kitchen, two bedrooms, and a bathroom.",
          vi: "Có sáu phòng: một sảnh, một phòng khách, một nhà bếp, hai phòng ngủ và một phòng tắm."
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "The living room is very bright! I love the big blue sofa and the two armchairs.",
          vi: "Phòng khách sáng sủa quá! Tớ thích chiếc ghế sofa lớn màu xanh và hai chiếc ghế bành này."
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "Thank you. My parents bought some new furniture yesterday, including that wooden cupboard in the kitchen.",
          vi: "Cảm ơn cậu. Hôm qua bố mẹ tớ mới mua thêm đồ nội thất, gồm cả chiếc tủ gỗ trong bếp kia."
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Is your bedroom upstairs or downstairs?",
          vi: "Phòng ngủ của cậu ở tầng trên hay tầng dưới thế?"
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "It's upstairs, next to my sister's bedroom. From my window, I can see a green park.",
          vi: "Ở tầng trên, ngay cạnh phòng ngủ của em gái tớ. Từ cửa sổ phòng tớ có thể nhìn thấy một công viên xanh."
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "That sounds wonderful! Do you miss your old flat?",
          vi: "Nghe tuyệt thật đấy! Cậu có nhớ căn hộ cũ không?"
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "A little, but I like this town house much better because we have more space.",
          vi: "Có một chút, nhưng tớ thích ngôi nhà phố này hơn nhiều vì có nhiều không gian hơn."
        }
      ],
      mcq: [
        {
          id: "g6-u2-m1",
          question: "What kind of house does Tom live in now?",
          options: ["A country house", "A small flat", "A town house", "A stilt house"],
          correctIndex: 2,
          explanation: "Tom nói: 'We moved from a small flat to this town house last week'."
        },
        {
          id: "g6-u2-m2",
          question: "How many bedrooms are there in Tom's house?",
          options: ["One", "Two", "Three", "Four"],
          correctIndex: 1,
          explanation: "Tom liệt kê có tổng cộng 6 phòng, trong đó có 'two bedrooms' (hai phòng ngủ)."
        },
        {
          id: "g6-u2-m3",
          question: "Where is the new wooden cupboard?",
          options: ["In the hall", "In the bedroom", "In the bathroom", "In the kitchen"],
          correctIndex: 3,
          explanation: "Tom nói: '...that wooden cupboard in the kitchen'."
        },
        {
          id: "g6-u2-m4",
          question: "Tom's bedroom is downstairs next to the living room.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Phòng ngủ của Tom ở tầng trên ('upstairs, next to my sister's bedroom')."
        }
      ],
      gapfill: [
        {
          id: "g6-u2-g1",
          prompt: "Tom's new house has _____ rooms in total.",
          answers: ["6", "six"],
          explanation: "Tom nói: 'There are six rooms'."
        },
        {
          id: "g6-u2-g2",
          prompt: "There is a big blue _____ and two armchairs in the living room.",
          answers: ["sofa"],
          explanation: "Mai khen: 'I love the big blue sofa and the two armchairs'."
        },
        {
          id: "g6-u2-g3",
          prompt: "Tom's parents bought some new _____ yesterday.",
          answers: ["furniture"],
          explanation: "Tom nói: 'My parents bought some new furniture yesterday'."
        },
        {
          id: "g6-u2-g4",
          prompt: "From his bedroom window, Tom can see a green _____.",
          answers: ["park"],
          explanation: "Tom nói: 'From my window, I can see a green park'."
        }
      ]
    },

    "g6-u3": {
      unitId: "g6-u3",
      title: "Unit 3: My Friends",
      subtitle: "Người bạn thân và kế hoạch cuối tuần",
      audioUrl: "audio/listening/g6-u3.mp3",
      transcript: [
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "Hey Linh, who is that girl with long blonde hair standing near the school gate?",
          vi: "Này Linh, cô bạn có mái tóc vàng dài đang đứng gần cổng trường kia là ai thế?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "Oh, that's Anna! She is my new friend from Australia. Look at her curly hair and bright blue eyes.",
          vi: "Ồ, đó là Anna! Bạn ấy là bạn mới của tớ đến từ Úc. Nhìn mái tóc xoăn và đôi mắt xanh sáng của bạn ấy kìa."
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "She has a very friendly appearance. What is her personality like?",
          vi: "Bạn ấy có vẻ ngoài rất thân thiện. Tính cách của bạn ấy thế nào?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "She is kind, funny, and very creative. She loves drawing pictures of nature.",
          vi: "Bạn ấy tốt bụng, vui tính và rất sáng tạo. Bạn ấy thích vẽ tranh thiên nhiên lắm."
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "Does she play any sports?",
          vi: "Bạn ấy có chơi môn thể thao nào không?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "Yes! She plays basketball very well because she has long arms and strong legs.",
          vi: "Có chứ! Bạn ấy chơi bóng rổ rất giỏi vì có đôi tay dài và đôi chân khỏe."
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "Are you meeting her this weekend?",
          vi: "Cuối tuần này cậu có gặp bạn ấy không?"
        },
        {
          speaker: "Linh",
          voice: "en-GB-SoniaNeural",
          en: "Yes. On Saturday morning, we are going to the bookshop, and then we are having lunch together.",
          vi: "Có. Sáng thứ Bảy bọn tớ sẽ đi hiệu sách, rồi cùng nhau ăn trưa."
        }
      ],
      mcq: [
        {
          id: "g6-u3-m1",
          question: "Where is Anna from?",
          options: ["England", "Australia", "America", "Singapore"],
          correctIndex: 1,
          explanation: "Linh nói: 'She is my new friend from Australia'."
        },
        {
          id: "g6-u3-m2",
          question: "What does Anna look like?",
          options: [
            "Short black hair and brown eyes",
            "Long blonde curly hair and blue eyes",
            "Short blonde hair and green eyes",
            "Straight brown hair and dark eyes"
          ],
          correctIndex: 1,
          explanation: "Minh nhắc 'long blonde hair', Linh bổ sung 'curly hair and bright blue eyes'."
        },
        {
          id: "g6-u3-m3",
          question: "Which sport does Anna play very well?",
          options: ["Football", "Badminton", "Basketball", "Swimming"],
          correctIndex: 2,
          explanation: "Linh nói: 'She plays basketball very well'."
        },
        {
          id: "g6-u3-m4",
          question: "Linh and Anna are going to the cinema on Saturday morning.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Sáng thứ Bảy họ đi hiệu sách ('going to the bookshop'), rồi ăn trưa."
        }
      ],
      gapfill: [
        {
          id: "g6-u3-g1",
          prompt: "Anna is standing near the school _____.",
          answers: ["gate"],
          explanation: "Minh hỏi về cô bạn đứng gần cổng trường ('standing near the school gate')."
        },
        {
          id: "g6-u3-g2",
          prompt: "Anna is kind, funny, and very _____.",
          answers: ["creative"],
          explanation: "Linh miêu tả tính cách Anna: 'She is kind, funny, and very creative'."
        },
        {
          id: "g6-u3-g3",
          prompt: "Anna has long arms and strong _____.",
          answers: ["legs"],
          explanation: "Linh nói: 'she has long arms and strong legs'."
        },
        {
          id: "g6-u3-g4",
          prompt: "On _____ morning, Linh and Anna are going to the bookshop.",
          answers: ["saturday"],
          explanation: "Linh nói: 'On Saturday morning, we are going to the bookshop'."
        }
      ]
    },

    "g6-u4": {
      unitId: "g6-u4",
      title: "Unit 4: My Neighbourhood",
      subtitle: "Hỏi đường quanh khu phố",
      audioUrl: "audio/listening/g6-u4.mp3",
      transcript: [
        {
          speaker: "Visitor",
          voice: "en-GB-RyanNeural",
          en: "Excuse me, is there a post office near here in this neighbourhood?",
          vi: "Xin lỗi, quanh khu phố này có bưu điện nào gần đây không ạ?"
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "Yes, there is one on Le Loi Street. Go straight along this road for five minutes.",
          vi: "Có ạ, có một bưu điện ở đường Lê Lợi. Anh đi thẳng con đường này khoảng năm phút."
        },
        {
          speaker: "Visitor",
          voice: "en-GB-RyanNeural",
          en: "Go straight for five minutes. And then?",
          vi: "Đi thẳng năm phút. Rồi sao nữa ạ?"
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "Then turn left at the bus stop. The post office is right next to a big bank.",
          vi: "Sau đó rẽ trái ở trạm xe buýt. Bưu điện nằm ngay cạnh một ngân hàng lớn."
        },
        {
          speaker: "Visitor",
          voice: "en-GB-RyanNeural",
          en: "Thank you! Also, I want to visit the art gallery and the old pagoda.",
          vi: "Cảm ơn em! À, anh cũng muốn ghé phòng trưng bày nghệ thuật và ngôi chùa cổ nữa."
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "The art gallery is opposite the city square. It is very quiet and peaceful there.",
          vi: "Phòng trưng bày nghệ thuật nằm đối diện quảng trường thành phố. Ở đó rất yên tĩnh và thanh bình."
        },
        {
          speaker: "Visitor",
          voice: "en-GB-RyanNeural",
          en: "Is the railway station far from the square?",
          vi: "Ga tàu hỏa có xa quảng trường không em?"
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "No, it's quite close. It takes only ten minutes on foot, and there is a cinema on the corner.",
          vi: "Không ạ, khá gần thôi. Đi bộ chỉ mất mười phút, và có một rạp chiếu phim ngay góc đường."
        }
      ],
      mcq: [
        {
          id: "g6-u4-m1",
          question: "Where does the visitor want to go first?",
          options: ["The railway station", "The post office", "The cinema", "The bank"],
          correctIndex: 1,
          explanation: "Người khách hỏi đầu tiên: 'is there a post office near here...?'"
        },
        {
          id: "g6-u4-m2",
          question: "Where should the visitor turn left?",
          options: ["At the cinema", "At the city square", "At the bus stop", "At the art gallery"],
          correctIndex: 2,
          explanation: "Hoa chỉ dẫn: 'Then turn left at the bus stop'."
        },
        {
          id: "g6-u4-m3",
          question: "The art gallery is opposite the city square.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Hoa nói: 'The art gallery is opposite the city square'."
        },
        {
          id: "g6-u4-m4",
          question: "How long does it take to walk from the square to the railway station?",
          options: ["Five minutes", "Ten minutes", "Fifteen minutes", "Twenty minutes"],
          correctIndex: 1,
          explanation: "Hoa nói: 'It takes only ten minutes on foot'."
        }
      ],
      gapfill: [
        {
          id: "g6-u4-g1",
          prompt: "The post office is on Le Loi _____.",
          answers: ["street"],
          explanation: "Hoa nói: 'there is one on Le Loi Street'."
        },
        {
          id: "g6-u4-g2",
          prompt: "The post office is next to a big _____.",
          answers: ["bank"],
          explanation: "Hoa nói: 'The post office is right next to a big bank'."
        },
        {
          id: "g6-u4-g3",
          prompt: "The art gallery is very quiet and _____.",
          answers: ["peaceful"],
          explanation: "Hoa miêu tả phòng tranh: 'It is very quiet and peaceful there'."
        },
        {
          id: "g6-u4-g4",
          prompt: "There is a _____ on the corner near the railway station.",
          answers: ["cinema"],
          explanation: "Hoa nói ở câu cuối: 'there is a cinema on the corner'."
        }
      ]
    },

    "g6-u5": {
      unitId: "g6-u5",
      title: "Unit 5: Natural Wonders of Viet Nam",
      subtitle: "Chuẩn bị chuyến đi Vịnh Hạ Long",
      audioUrl: "audio/listening/g6-u5.mp3",
      transcript: [
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "Are you ready for our class trip to Ha Long Bay tomorrow, Nga?",
          vi: "Nga ơi, cậu sẵn sàng cho chuyến đi Vịnh Hạ Long của lớp mình ngày mai chưa?"
        },
        {
          speaker: "Nga",
          voice: "en-GB-SoniaNeural",
          en: "Almost! Ha Long Bay is my favourite natural wonder in Viet Nam. I can't wait to see the islands and caves!",
          vi: "Gần xong rồi! Vịnh Hạ Long là kỳ quan thiên nhiên yêu thích nhất của tớ ở Việt Nam. Tớ nóng lòng muốn ngắm các hòn đảo và hang động quá!"
        },
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "Me too! The landscape there is amazing with green mountains and blue water.",
          vi: "Tớ cũng thế! Phong cảnh ở đó tuyệt đẹp với núi xanh và nước biển biếc."
        },
        {
          speaker: "Nga",
          voice: "en-GB-SoniaNeural",
          en: "What should we bring in our backpacks?",
          vi: "Chúng mình nên mang gì trong ba lô nhỉ?"
        },
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "Our teacher says we must bring suncream, a hat, and a bottle of water because it will be sunny.",
          vi: "Cô giáo dặn chúng mình phải mang kem chống nắng, mũ và một chai nước vì trời sẽ nắng."
        },
        {
          speaker: "Nga",
          voice: "en-GB-SoniaNeural",
          en: "Got it! Should we bring a sleeping bag?",
          vi: "Hiểu rồi! Chúng mình có cần mang túi ngủ không?"
        },
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "No, we don't need a sleeping bag because we are staying at a small hotel near the beach.",
          vi: "Không cần túi ngủ đâu vì bọn mình sẽ ở một khách sạn nhỏ gần bãi biển."
        },
        {
          speaker: "Nga",
          voice: "en-GB-SoniaNeural",
          en: "Great! Remember to meet at the school bus at six thirty tomorrow morning!",
          vi: "Tuyệt! Nhớ có mặt ở xe buýt trường lúc sáu giờ ba mươi sáng mai nhé!"
        }
      ],
      mcq: [
        {
          id: "g6-u5-m1",
          question: "Where is the class trip tomorrow?",
          options: ["Phu Quoc Island", "Ha Long Bay", "Mui Ne", "Cat Tien National Park"],
          correctIndex: 1,
          explanation: "Kiên hỏi Nga về chuyến đi của lớp đến Vịnh Hạ Long ('trip to Ha Long Bay tomorrow')."
        },
        {
          id: "g6-u5-m2",
          question: "What does Nga want to see in Ha Long Bay?",
          options: [
            "Deserts and waterfalls",
            "Rivers and forests",
            "Islands and caves",
            "Old temples"
          ],
          correctIndex: 2,
          explanation: "Nga nói: 'I can't wait to see the islands and caves!'."
        },
        {
          id: "g6-u5-m3",
          question: "The students must bring suncream, a hat, and water.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Cô giáo dặn mang kem chống nắng, mũ và một chai nước vì trời nắng."
        },
        {
          id: "g6-u5-m4",
          question: "Why don't they need a sleeping bag?",
          options: [
            "Because it is a one-day trip",
            "Because they are staying at a hotel near the beach",
            "Because the bus has beds",
            "Because they are sleeping in a cave"
          ],
          correctIndex: 1,
          explanation: "Kiên nói không cần túi ngủ vì lớp sẽ ở một khách sạn nhỏ gần bãi biển."
        }
      ],
      gapfill: [
        {
          id: "g6-u5-g1",
          prompt: "Ha Long Bay is Nga's favourite natural _____ in Viet Nam.",
          answers: ["wonder"],
          explanation: "Nga nói: 'Ha Long Bay is my favourite natural wonder in Viet Nam'."
        },
        {
          id: "g6-u5-g2",
          prompt: "The _____ there is amazing with green mountains and blue water.",
          answers: ["landscape"],
          explanation: "Kiên nói: 'The landscape there is amazing'."
        },
        {
          id: "g6-u5-g3",
          prompt: "They should put suncream, a hat, and water in their _____.",
          answers: ["backpacks", "backpack"],
          explanation: "Nga hỏi: 'What should we bring in our backpacks?'."
        },
        {
          id: "g6-u5-g4",
          prompt: "They must meet at the school bus at _____ thirty tomorrow morning.",
          answers: ["6", "six"],
          explanation: "Nga nhắc: 'meet at the school bus at six thirty tomorrow morning'."
        }
      ]
    },

    "g6-u6": {
      unitId: "g6-u6",
      title: "Unit 6: Our Tet Holiday",
      subtitle: "Chuẩn bị đón Tết cùng gia đình",
      audioUrl: "audio/listening/g6-u6.mp3",
      transcript: [
        {
          speaker: "Huy",
          voice: "en-GB-RyanNeural",
          en: "Tet is coming next week! How do you and your family prepare for Tet, Vy?",
          vi: "Tuần sau là đến Tết rồi! Cậu và gia đình chuẩn bị đón Tết thế nào vậy Vy?"
        },
        {
          speaker: "Vy",
          voice: "en-GB-SoniaNeural",
          en: "First, we clean the house together. Then we decorate the living room with pink peach flowers.",
          vi: "Đầu tiên, cả nhà tớ cùng nhau dọn dẹp nhà cửa. Sau đó tụi tớ trang trí phòng khách bằng hoa đào hồng."
        },
        {
          speaker: "Huy",
          voice: "en-GB-RyanNeural",
          en: "What special food does your family make for Tet?",
          vi: "Gia đình cậu làm món ăn đặc biệt gì cho dịp Tết?"
        },
        {
          speaker: "Vy",
          voice: "en-GB-SoniaNeural",
          en: "My grandmother makes traditional square rice cakes, banh chung. We have a big family gathering on New Year's Eve.",
          vi: "Bà tớ gói bánh chưng vuông truyền thống. Cả nhà có một buổi sum họp lớn vào đêm Giao thừa."
        },
        {
          speaker: "Huy",
          voice: "en-GB-RyanNeural",
          en: "Do you watch fireworks at midnight?",
          vi: "Cậu có xem pháo hoa lúc nửa đêm không?"
        },
        {
          speaker: "Vy",
          voice: "en-GB-SoniaNeural",
          en: "Yes! Watching fireworks with my cousins is so exciting. Then we make a wish for a happy new year.",
          vi: "Có chứ! Xem pháo hoa cùng các anh chị em họ vui lắm. Sau đó bọn tớ ước một điều cho năm mới hạnh phúc."
        },
        {
          speaker: "Huy",
          voice: "en-GB-RyanNeural",
          en: "What do you do on the first day of Tet?",
          vi: "Vào mùng Một Tết cậu thường làm gì?"
        },
        {
          speaker: "Vy",
          voice: "en-GB-SoniaNeural",
          en: "We wear new clothes and visit our relatives. Children get lucky money in red envelopes!",
          vi: "Tụi tớ mặc quần áo mới và đi thăm họ hàng. Trẻ con còn được nhận tiền lì xì trong bao lì xì đỏ nữa!"
        }
      ],
      mcq: [
        {
          id: "g6-u6-m1",
          question: "What does Vy's family do first to prepare for Tet?",
          options: ["Buy lucky money", "Clean the house", "Watch fireworks", "Visit relatives"],
          correctIndex: 1,
          explanation: "Vy nói: 'First, we clean the house together'."
        },
        {
          id: "g6-u6-m2",
          question: "Who makes traditional rice cakes (banh chung) in Vy's family?",
          options: ["Her mother", "Her father", "Her grandmother", "Her sister"],
          correctIndex: 2,
          explanation: "Vy nói: 'My grandmother makes traditional square rice cakes, banh chung'."
        },
        {
          id: "g6-u6-m3",
          question: "Vy watches fireworks with her cousins on New Year's Eve.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Vy nói xem pháo hoa cùng các anh chị em họ rất vui vào đêm Giao thừa."
        },
        {
          id: "g6-u6-m4",
          question: "Where is children's lucky money put?",
          options: ["In a school bag", "In red envelopes", "In a cupboard", "Under a tree"],
          correctIndex: 1,
          explanation: "Vy nói: 'Children get lucky money in red envelopes!'."
        }
      ],
      gapfill: [
        {
          id: "g6-u6-g1",
          prompt: "Vy's family decorates the living room with pink peach _____.",
          answers: ["flowers", "flower"],
          explanation: "Vy nói: 'decorate the living room with pink peach flowers'."
        },
        {
          id: "g6-u6-g2",
          prompt: "They have a big family _____ on New Year's Eve.",
          answers: ["gathering"],
          explanation: "Vy nói: 'We have a big family gathering on New Year's Eve'."
        },
        {
          id: "g6-u6-g3",
          prompt: "After watching fireworks, they make a _____ for a happy new year.",
          answers: ["wish"],
          explanation: "Vy nói: 'Then we make a wish for a happy new year'."
        },
        {
          id: "g6-u6-g4",
          prompt: "On the first day of Tet, they wear new clothes and visit their _____.",
          answers: ["relatives"],
          explanation: "Vy nói: 'We wear new clothes and visit our relatives'."
        }
      ]
    },

    "g6-u7": {
      unitId: "g6-u7",
      title: "Unit 7: Television",
      subtitle: "Các chương trình truyền hình yêu thích",
      audioUrl: "audio/listening/g6-u7.mp3",
      transcript: [
        {
          speaker: "Phong",
          voice: "en-GB-RyanNeural",
          en: "What are you watching on television tonight, Linda?",
          vi: "Tối nay cậu xem gì trên ti vi thế Linda?"
        },
        {
          speaker: "Linda",
          voice: "en-GB-SoniaNeural",
          en: "I'm watching a funny animated film on Channel 3. The main character is a clever dog.",
          vi: "Tớ đang xem một bộ phim hoạt hình vui nhộn trên Kênh 3. Nhân vật chính là một chú chó thông minh."
        },
        {
          speaker: "Phong",
          voice: "en-GB-RyanNeural",
          en: "Oh, I love cartoons too! Which channel has the best science programmes?",
          vi: "Ồ, tớ cũng thích phim hoạt hình! Kênh nào có các chương trình khoa học hay nhất nhỉ?"
        },
        {
          speaker: "Linda",
          voice: "en-GB-SoniaNeural",
          en: "Try Channel 7. Every Friday at eight o'clock, there is an interesting wildlife programme.",
          vi: "Thử Kênh 7 xem. Mỗi tối thứ Sáu lúc tám giờ có một chương trình thế giới động vật rất thú vị."
        },
        {
          speaker: "Phong",
          voice: "en-GB-RyanNeural",
          en: "That sounds great! Do you watch game shows or talent shows?",
          vi: "Nghe hay đấy! Cậu có xem trò chơi truyền hình hay chương trình tìm kiếm tài năng không?"
        },
        {
          speaker: "Linda",
          voice: "en-GB-SoniaNeural",
          en: "I really like talent shows because viewers can see amazing singers and dancers.",
          vi: "Tớ rất thích các chương trình tài năng vì khán giả được xem những ca sĩ và vũ công tuyệt vời."
        },
        {
          speaker: "Phong",
          voice: "en-GB-RyanNeural",
          en: "What about comedies? My brother laughs out loud whenever he watches one.",
          vi: "Còn phim hài thì sao? Anh trai tớ cười phá lên mỗi khi xem phim hài đấy."
        },
        {
          speaker: "Linda",
          voice: "en-GB-SoniaNeural",
          en: "Me too, but remember not to watch TV for more than two hours a day!",
          vi: "Tớ cũng vậy, nhưng nhớ đừng xem ti vi quá hai tiếng mỗi ngày nhé!"
        }
      ],
      mcq: [
        {
          id: "g6-u7-m1",
          question: "What is Linda watching on Channel 3 tonight?",
          options: ["A game show", "A comedy", "An animated film", "A wildlife programme"],
          correctIndex: 2,
          explanation: "Linda nói: 'I'm watching a funny animated film on Channel 3'."
        },
        {
          id: "g6-u7-m2",
          question: "When is the wildlife programme on Channel 7?",
          options: ["Every Friday at 8:00", "Every Saturday at 7:00", "Every Sunday at 8:00", "Every Monday at 9:00"],
          correctIndex: 0,
          explanation: "Linda nói: 'Every Friday at eight o'clock, there is an interesting wildlife programme'."
        },
        {
          id: "g6-u7-m3",
          question: "Why does Linda like talent shows?",
          options: [
            "Because they have funny animals",
            "Because viewers can see amazing singers and dancers",
            "Because they are very short",
            "Because her brother is on the show"
          ],
          correctIndex: 1,
          explanation: "Linda nói: 'because viewers can see amazing singers and dancers'."
        },
        {
          id: "g6-u7-m4",
          question: "Linda advises Phong to watch TV for at least three hours a day.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Linda dặn không nên xem ti vi quá hai tiếng mỗi ngày ('not to watch TV for more than two hours')."
        }
      ],
      gapfill: [
        {
          id: "g6-u7-g1",
          prompt: "The main character in the animated film is a clever _____.",
          answers: ["dog"],
          explanation: "Linda nói: 'The main character is a clever dog'."
        },
        {
          id: "g6-u7-g2",
          prompt: "The wildlife programme is on Channel _____.",
          answers: ["7", "seven"],
          explanation: "Linda giới thiệu: 'Try Channel 7'."
        },
        {
          id: "g6-u7-g3",
          prompt: "Phong's brother laughs out loud when watching _____.",
          answers: ["comedies", "comedy"],
          explanation: "Phong nói về phim hài ('comedies')."
        },
        {
          id: "g6-u7-g4",
          prompt: "They should not watch TV for more than _____ hours a day.",
          answers: ["2", "two"],
          explanation: "Linda nhắc: 'more than two hours a day'."
        }
      ]
    },

    "g6-u8": {
      unitId: "g6-u8",
      title: "Unit 8: Sports and Games",
      subtitle: "Hoạt động thể thao ở câu lạc bộ",
      audioUrl: "audio/listening/g6-u8.mp3",
      transcript: [
        {
          speaker: "Khang",
          voice: "en-GB-RyanNeural",
          en: "You look very fit and sporty, Mi! Do you often go to the sports gym?",
          vi: "Trông cậu rất khỏe khoắn và năng động đấy Mi! Cậu có thường đến phòng tập thể thao không?"
        },
        {
          speaker: "Mi",
          voice: "en-GB-SoniaNeural",
          en: "Yes, I go there three times a week to do aerobics and play table tennis.",
          vi: "Có chứ, tớ đến đó ba lần một tuần để tập thể dục nhịp điệu và chơi bóng bàn."
        },
        {
          speaker: "Khang",
          voice: "en-GB-RyanNeural",
          en: "Wow, table tennis is fantastic! Do you need expensive equipment to play it?",
          vi: "Ồ, bóng bàn tuyệt lắm! Cậu có cần dụng cụ đắt tiền để chơi môn đó không?"
        },
        {
          speaker: "Mi",
          voice: "en-GB-SoniaNeural",
          en: "Not at all! You just need a small ball and two paddles. What sport do you play, Khang?",
          vi: "Không hề! Chỉ cần một quả bóng nhỏ và hai chiếc vợt thôi. Còn cậu chơi môn gì thế Khang?"
        },
        {
          speaker: "Khang",
          voice: "en-GB-RyanNeural",
          en: "I do karate on Tuesday evenings and play football with my cousins on Sundays.",
          vi: "Tớ tập võ karate vào tối thứ Ba và đá bóng với anh chị em họ vào Chủ nhật."
        },
        {
          speaker: "Mi",
          voice: "en-GB-SoniaNeural",
          en: "Did you win your football match last Sunday?",
          vi: "Chủ nhật vừa rồi đội cậu có thắng trận bóng đá không?"
        },
        {
          speaker: "Khang",
          voice: "en-GB-RyanNeural",
          en: "Yes! Our team scored four goals, though I felt exhausted after the match.",
          vi: "Có! Đội tớ ghi được bốn bàn thắng, dù sau trận đấu tớ thấy kiệt sức luôn."
        },
        {
          speaker: "Mi",
          voice: "en-GB-SoniaNeural",
          en: "Congrats! Next time, let's play chess together when we want to relax.",
          vi: "Chúc mừng nhé! Lần tới chúng mình cùng chơi cờ vua khi muốn thư giãn đi."
        }
      ],
      mcq: [
        {
          id: "g6-u8-m1",
          question: "How often does Mi go to the sports gym?",
          options: ["Once a week", "Twice a week", "Three times a week", "Every day"],
          correctIndex: 2,
          explanation: "Mi nói: 'I go there three times a week'."
        },
        {
          id: "g6-u8-m2",
          question: "What does Khang do on Tuesday evenings?",
          options: ["Plays table tennis", "Does karate", "Does aerobics", "Plays chess"],
          correctIndex: 1,
          explanation: "Khang nói: 'I do karate on Tuesday evenings'."
        },
        {
          id: "g6-u8-m3",
          question: "Khang's team lost the football match last Sunday.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Khang nói 'Yes!' khi Mi hỏi có thắng không, và đội ghi được bốn bàn."
        },
        {
          id: "g6-u8-m4",
          question: "What game does Mi suggest playing to relax?",
          options: ["Badminton", "Volleyball", "Chess", "Swimming"],
          correctIndex: 2,
          explanation: "Mi rủ: 'let's play chess together when we want to relax'."
        }
      ],
      gapfill: [
        {
          id: "g6-u8-g1",
          prompt: "Mi does _____ and plays table tennis at the gym.",
          answers: ["aerobics"],
          explanation: "Mi nói: 'do aerobics and play table tennis'."
        },
        {
          id: "g6-u8-g2",
          prompt: "To play table tennis, you need a small ball and two _____.",
          answers: ["paddles"],
          explanation: "Mi nói: 'a small ball and two paddles'."
        },
        {
          id: "g6-u8-g3",
          prompt: "Khang's football team scored _____ goals last Sunday.",
          answers: ["4", "four"],
          explanation: "Khang nói: 'Our team scored four goals'."
        },
        {
          id: "g6-u8-g4",
          prompt: "Khang felt _____ after the football match.",
          answers: ["exhausted"],
          explanation: "Khang nói: 'though I felt exhausted after the match'."
        }
      ]
    },

    "g6-u9": {
      unitId: "g6-u9",
      title: "Unit 9: Cities of the World",
      subtitle: "Khám phá thành phố và món ăn đường phố",
      audioUrl: "audio/listening/g6-u9.mp3",
      transcript: [
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "Look at these photos from my family holiday in Bangkok and London, Trang!",
          vi: "Nhìn những bức ảnh kỳ nghỉ gia đình tớ ở Bangkok và London này Trang ơi!"
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "They look amazing! What famous landmark did you visit in London?",
          vi: "Đẹp quá! Ở London cậu đã tham quan địa danh nổi tiếng nào thế?"
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "We visited Tower Bridge and an old royal palace near the river bank.",
          vi: "Bọn tớ đã thăm Cầu Tháp và một cung điện hoàng gia cổ kính gần bờ sông."
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "What was the weather like there?",
          vi: "Thời tiết ở đó thế nào?"
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "It was cool and rainy, so we carried umbrellas everywhere. Bangkok was much sunnier!",
          vi: "Trời mát và có mưa, nên đi đâu bọn tớ cũng mang ô. Ở Bangkok thì nắng hơn nhiều!"
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "Did you go to a floating market in Bangkok?",
          vi: "Cậu có đi chợ nổi ở Bangkok không?"
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "Yes! Boats were full of fresh fruit, and the street food at the night stalls was delicious.",
          vi: "Có chứ! Các con thuyền đầy ắp trái cây tươi, và đồ ăn đường phố ở các quầy hàng đêm rất ngon."
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "I hope I can visit a busy harbour city like Sydney one day!",
          vi: "Tớ hy vọng một ngày nào đó được đến thăm một thành phố cảng nhộn nhịp như Sydney!"
        }
      ],
      mcq: [
        {
          id: "g6-u9-m1",
          question: "Which two cities did Nick visit on his family holiday?",
          options: ["Paris and Tokyo", "Bangkok and London", "Sydney and London", "Bangkok and Singapore"],
          correctIndex: 1,
          explanation: "Nick nói về chuyến đi tới 'Bangkok and London'."
        },
        {
          id: "g6-u9-m2",
          question: "What was the weather like in London?",
          options: ["Hot and sunny", "Cool and rainy", "Windy and snowy", "Warm and dry"],
          correctIndex: 1,
          explanation: "Nick nói thời tiết ở London 'cool and rainy' (mát và có mưa)."
        },
        {
          id: "g6-u9-m3",
          question: "In Bangkok, the boats at the floating market were full of fresh fruit.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Nick nói: 'Boats were full of fresh fruit'."
        },
        {
          id: "g6-u9-m4",
          question: "Which city does Trang hope to visit one day?",
          options: ["London", "Bangkok", "Sydney", "New York"],
          correctIndex: 2,
          explanation: "Trang nói: 'I hope I can visit a busy harbour city like Sydney one day!'."
        }
      ],
      gapfill: [
        {
          id: "g6-u9-g1",
          prompt: "In London, Nick visited Tower _____ and a royal palace.",
          answers: ["bridge"],
          explanation: "Nick nói: 'We visited Tower Bridge and an old royal palace'."
        },
        {
          id: "g6-u9-g2",
          prompt: "Nick's family carried _____ everywhere in London because of the rain.",
          answers: ["umbrellas", "umbrella"],
          explanation: "Nick nói: 'so we carried umbrellas everywhere'."
        },
        {
          id: "g6-u9-g3",
          prompt: "The _____ food at the night stalls in Bangkok was delicious.",
          answers: ["street"],
          explanation: "Nick khen: 'the street food at the night stalls was delicious'."
        },
        {
          id: "g6-u9-g4",
          prompt: "Trang wants to visit a busy _____ city like Sydney.",
          answers: ["harbour", "harbor"],
          explanation: "Trang nói: 'a busy harbour city like Sydney'."
        }
      ]
    },

    "g6-u10": {
      unitId: "g6-u10",
      title: "Unit 10: Our Houses in the Future",
      subtitle: "Ngôi nhà thông minh trong tương lai",
      audioUrl: "audio/listening/g6-u10.mp3",
      transcript: [
        {
          speaker: "An",
          voice: "en-GB-SoniaNeural",
          en: "What type of house will you live in in the future, Binh?",
          vi: "Trong tương lai cậu sẽ sống trong kiểu nhà nào thế Bình?"
        },
        {
          speaker: "Binh",
          voice: "en-GB-RyanNeural",
          en: "I think I will live in a hi-tech solar-powered villa near the sea.",
          vi: "Tớ nghĩ tớ sẽ sống trong một căn biệt thự công nghệ cao dùng năng lượng mặt trời gần biển."
        },
        {
          speaker: "An",
          voice: "en-GB-SoniaNeural",
          en: "Cool! What smart appliances will your villa have?",
          vi: "Ngầu quá! Biệt thự của cậu sẽ có những thiết bị thông minh gì?"
        },
        {
          speaker: "Binh",
          voice: "en-GB-RyanNeural",
          en: "It will have a super smart fridge that orders food online, and a wireless TV on every wall.",
          vi: "Nó sẽ có tủ lạnh siêu thông minh tự đặt đồ ăn trực tuyến, và ti vi không dây trên mỗi bức tường."
        },
        {
          speaker: "An",
          voice: "en-GB-SoniaNeural",
          en: "Will you have a robot to help with housework?",
          vi: "Cậu có rô bốt giúp làm việc nhà không?"
        },
        {
          speaker: "Binh",
          voice: "en-GB-RyanNeural",
          en: "Yes, a friendly home robot will clean the floors and water the garden.",
          vi: "Có chứ, một rô bốt gia đình thân thiện sẽ lau sàn và tưới cây ngoài vườn."
        },
        {
          speaker: "An",
          voice: "en-GB-SoniaNeural",
          en: "That sounds great! I prefer a quiet cottage on the moon or a cosy apartment in the sky.",
          vi: "Nghe tuyệt đấy! Tớ thích một ngôi nhà tranh yên tĩnh trên mặt trăng hoặc một căn hộ ấm cúng trên bầu trời hơn."
        },
        {
          speaker: "Binh",
          voice: "en-GB-RyanNeural",
          en: "Haha, maybe we will visit each other in a flying car!",
          vi: "Haha, biết đâu chúng mình sẽ đến thăm nhau bằng ô tô bay!"
        }
      ],
      mcq: [
        {
          id: "g6-u10-m1",
          question: "Where will Binh's future villa be located?",
          options: ["In the mountains", "Near the sea", "On the moon", "In a big city"],
          correctIndex: 1,
          explanation: "Bình nói: 'a hi-tech solar-powered villa near the sea'."
        },
        {
          id: "g6-u10-m2",
          question: "What can Binh's super smart fridge do?",
          options: ["Cook dinner", "Clean the floor", "Order food online", "Water the garden"],
          correctIndex: 2,
          explanation: "Bình nói: 'a super smart fridge that orders food online'."
        },
        {
          id: "g6-u10-m3",
          question: "Binh will have a home robot to clean the floors and water the garden.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Bình xác nhận rô bốt gia đình sẽ lau sàn và tưới vườn."
        },
        {
          id: "g6-u10-m4",
          question: "What kind of future house does An prefer?",
          options: [
            "A villa near the sea",
            "A cottage on the moon or an apartment in the sky",
            "A UFO under the ocean",
            "A town house in London"
          ],
          correctIndex: 1,
          explanation: "An nói: 'I prefer a quiet cottage on the moon or a cosy apartment in the sky'."
        }
      ],
      gapfill: [
        {
          id: "g6-u10-g1",
          prompt: "Binh wants a hi-tech solar-powered _____.",
          answers: ["villa"],
          explanation: "Bình nói cậu muốn sống trong một căn 'villa'."
        },
        {
          id: "g6-u10-g2",
          prompt: "There will be a _____ TV on every wall in Binh's house.",
          answers: ["wireless"],
          explanation: "Bình nói: 'and a wireless TV on every wall'."
        },
        {
          id: "g6-u10-g3",
          prompt: "An prefers a quiet _____ on the moon.",
          answers: ["cottage"],
          explanation: "An nói: 'a quiet cottage on the moon'."
        },
        {
          id: "g6-u10-g4",
          prompt: "They might visit each other in a flying _____.",
          answers: ["car"],
          explanation: "Bình đùa: 'visit each other in a flying car!'."
        }
      ]
    },

    "g6-u11": {
      unitId: "g6-u11",
      title: "Unit 11: Our Greener World",
      subtitle: "Chiến dịch 3R bảo vệ môi trường",
      audioUrl: "audio/listening/g6-u11.mp3",
      transcript: [
        {
          speaker: "Duc",
          voice: "en-GB-RyanNeural",
          en: "Hi, Chau! Why are you carrying that big green cloth bag?",
          vi: "Chào Châu! Sao cậu lại mang chiếc túi vải màu xanh to thế?"
        },
        {
          speaker: "Chau",
          voice: "en-GB-SoniaNeural",
          en: "It's a reusable bag! Our school is having a Go Green Week to protect the environment.",
          vi: "Đây là túi tái sử dụng đấy! Trường mình đang tổ chức Tuần lễ Sống Xanh để bảo vệ môi trường."
        },
        {
          speaker: "Duc",
          voice: "en-GB-RyanNeural",
          en: "That's awesome! What can students do to help?",
          vi: "Tuyệt vời! Học sinh tụi mình có thể làm gì để giúp nhỉ?"
        },
        {
          speaker: "Chau",
          voice: "en-GB-SoniaNeural",
          en: "We follow the three Rs: reduce, reuse, and recycle. First, we should reduce using single-use plastic bags.",
          vi: "Chúng mình làm theo quy tắc 3R: giảm thiểu, tái sử dụng và tái chế. Đầu tiên, nên giảm dùng túi ni lông dùng một lần."
        },
        {
          speaker: "Duc",
          voice: "en-GB-RyanNeural",
          en: "And we can reuse glass jars as flower vases or pencil containers!",
          vi: "Và tụi mình có thể tái sử dụng lọ thủy tinh làm lọ hoa hoặc hộp đựng bút!"
        },
        {
          speaker: "Chau",
          voice: "en-GB-SoniaNeural",
          en: "Exactly! Also, put old newspapers and plastic bottles into the recycling bins in the schoolyard.",
          vi: "Chính xác! Ngoài ra hãy bỏ báo cũ và chai nhựa vào thùng rác tái chế ở sân trường nhé."
        },
        {
          speaker: "Duc",
          voice: "en-GB-RyanNeural",
          en: "If we all cycle to school more often, the air will be much cleaner too.",
          vi: "Nếu tất cả chúng mình đạp xe đi học thường xuyên hơn thì không khí cũng sẽ sạch hơn nhiều."
        },
        {
          speaker: "Chau",
          voice: "en-GB-SoniaNeural",
          en: "Yes! Let's invite our whole class to join the tree-planting project this Saturday.",
          vi: "Đúng rồi! Hãy rủ cả lớp cùng tham gia dự án trồng cây vào thứ Bảy này đi."
        }
      ],
      mcq: [
        {
          id: "g6-u11-m1",
          question: "What is Chau carrying?",
          options: ["A plastic bag", "A reusable green cloth bag", "A glass jar", "A recycling bin"],
          correctIndex: 1,
          explanation: "Châu trả lời chiếc túi vải xanh là 'a reusable bag'."
        },
        {
          id: "g6-u11-m2",
          question: "What do the three Rs stand for?",
          options: [
            "Read, run, and rest",
            "Reduce, reuse, and recycle",
            "Repair, remove, and return",
            "Reuse, rewrite, and ride"
          ],
          correctIndex: 1,
          explanation: "Châu nói rõ quy tắc 3R: 'reduce, reuse, and recycle'."
        },
        {
          id: "g6-u11-m3",
          question: "Duc suggests reusing glass jars as flower vases or pencil containers.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Đức gợi ý dùng lại lọ thủy tinh làm lọ hoa hoặc hộp đựng bút."
        },
        {
          id: "g6-u11-m4",
          question: "When will their class join the tree-planting project?",
          options: ["This Friday", "This Saturday", "This Sunday", "Next Monday"],
          correctIndex: 1,
          explanation: "Châu rủ cả lớp tham gia trồng cây vào 'this Saturday'."
        }
      ],
      gapfill: [
        {
          id: "g6-u11-g1",
          prompt: "Their school is having a Go _____ Week to protect the environment.",
          answers: ["green"],
          explanation: "Châu nói: 'Our school is having a Go Green Week'."
        },
        {
          id: "g6-u11-g2",
          prompt: "Students should reduce using single-use _____ bags.",
          answers: ["plastic"],
          explanation: "Châu nói: 'reduce using single-use plastic bags'."
        },
        {
          id: "g6-u11-g3",
          prompt: "Put old newspapers and bottles into the _____ bins in the schoolyard.",
          answers: ["recycling"],
          explanation: "Châu nhắc bỏ vào 'the recycling bins in the schoolyard'."
        },
        {
          id: "g6-u11-g4",
          prompt: "If students _____ to school more often, the air will be cleaner.",
          answers: ["cycle"],
          explanation: "Đức nói: 'If we all cycle to school more often...'."
        }
      ]
    },

    "g6-u12": {
      unitId: "g6-u12",
      title: "Unit 12: Robots",
      subtitle: "Triển lãm rô bốt quốc tế",
      audioUrl: "audio/listening/g6-u12.mp3",
      transcript: [
        {
          speaker: "Quang",
          voice: "en-GB-RyanNeural",
          en: "Welcome to the International Robot Show, May! Which robot do you like best?",
          vi: "Chào mừng đến Triển lãm Rô bốt Quốc tế, May! Cậu thích chú rô bốt nào nhất?"
        },
        {
          speaker: "May",
          voice: "en-GB-SoniaNeural",
          en: "I really like the home robot! It can do the dishes, iron clothes, and make delicious meals.",
          vi: "Tớ rất thích rô bốt gia đình! Nó có thể rửa bát, là quần áo và nấu những bữa ăn ngon."
        },
        {
          speaker: "Quang",
          voice: "en-GB-RyanNeural",
          en: "That's super useful for busy parents! Look over there—that's a worker robot.",
          vi: "Siêu hữu ích cho các bố mẹ bận rộn luôn! Nhìn đằng kia kìa—đó là rô bốt công nhân."
        },
        {
          speaker: "May",
          voice: "en-GB-SoniaNeural",
          en: "Wow, it is very strong! It can lift heavy boxes and build tall houses.",
          vi: "Ồ, nó khỏe thật đấy! Nó có thể nâng thùng nặng và xây những ngôi nhà cao tầng."
        },
        {
          speaker: "Quang",
          voice: "en-GB-RyanNeural",
          en: "And my favourite is the doctor robot because it can help sick people in hospitals.",
          vi: "Còn rô bốt yêu thích của tớ là rô bốt bác sĩ vì nó có thể giúp người bệnh ở bệnh viện."
        },
        {
          speaker: "May",
          voice: "en-GB-SoniaNeural",
          en: "Can any robot here work on a space station?",
          vi: "Ở đây có rô bốt nào làm việc được trên trạm vũ trụ không?"
        },
        {
          speaker: "Quang",
          voice: "en-GB-RyanNeural",
          en: "Yes, space robots can repair satellites! And teacher robots can teach English and Maths.",
          vi: "Có chứ, rô bốt vũ trụ có thể sửa vệ tinh! Còn rô bốt giáo viên dạy được Tiếng Anh và Toán."
        },
        {
          speaker: "May",
          voice: "en-GB-SoniaNeural",
          en: "Robots are smart, but humans are still needed to programme and control them!",
          vi: "Rô bốt thông minh thật, nhưng vẫn cần con người lập trình và điều khiển chúng!"
        }
      ],
      mcq: [
        {
          id: "g6-u12-m1",
          question: "Which robot does May like best?",
          options: ["The worker robot", "The home robot", "The doctor robot", "The space robot"],
          correctIndex: 1,
          explanation: "May nói: 'I really like the home robot!'."
        },
        {
          id: "g6-u12-m2",
          question: "What can the worker robot do?",
          options: [
            "Help sick people in hospitals",
            "Lift heavy boxes and build tall houses",
            "Teach English and Maths",
            "Iron clothes and make meals"
          ],
          correctIndex: 1,
          explanation: "May mô tả rô bốt công nhân: 'It can lift heavy boxes and build tall houses'."
        },
        {
          id: "g6-u12-m3",
          question: "Quang's favourite robot is the doctor robot.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Quang nói: 'my favourite is the doctor robot'."
        },
        {
          id: "g6-u12-m4",
          question: "According to May, why are humans still needed?",
          options: [
            "To wash the dishes",
            "To programme and control robots",
            "To lift heavy boxes",
            "To repair satellites"
          ],
          correctIndex: 1,
          explanation: "May kết luận: 'humans are still needed to programme and control them!'."
        }
      ],
      gapfill: [
        {
          id: "g6-u12-g1",
          prompt: "The home robot can do the dishes, _____ clothes, and make meals.",
          answers: ["iron"],
          explanation: "May nói: 'do the dishes, iron clothes, and make delicious meals'."
        },
        {
          id: "g6-u12-g2",
          prompt: "The doctor robot helps sick people in _____.",
          answers: ["hospitals", "hospital"],
          explanation: "Quang nói: 'help sick people in hospitals'."
        },
        {
          id: "g6-u12-g3",
          prompt: "Space robots can work on a space _____ and repair satellites.",
          answers: ["station"],
          explanation: "May hỏi về 'a space station' và Quang xác nhận rô bốt vũ trụ sửa được vệ tinh."
        },
        {
          id: "g6-u12-g4",
          prompt: "Teacher robots can teach _____ and Maths.",
          answers: ["english"],
          explanation: "Quang nói: 'teacher robots can teach English and Maths'."
        }
      ]
    }
  };

  const PART2_DATA = {
    "g6-u1": {
      title: "Bài nghe 2: Thông báo đầu tuần của trường",
      audioUrl: "audio/listening/g6-u1-p2.mp3",
      transcript: [
        { speaker: "Principal", voice: "en-GB-RyanNeural", en: "Good morning, Grade 6 students! Welcome to Sunrise Secondary School.", vi: "Chào buổi sáng các em học sinh Khối 6! Chào mừng các em đến với Trường THCS Sunrise." },
        { speaker: "Principal", voice: "en-GB-RyanNeural", en: "Classes begin at 7:15 every morning, so please arrive ten minutes early.", vi: "Các tiết học bắt đầu lúc 7 giờ 15 mỗi sáng, vì vậy các em hãy đến sớm mười phút nhé." },
        { speaker: "Principal", voice: "en-GB-RyanNeural", en: "Remember to wear your school uniform and bring your textbooks, compass, and calculator.", vi: "Hãy nhớ mặc đồng phục trường và mang theo sách giáo khoa, compa và máy tính cầm tay." },
        { speaker: "Principal", voice: "en-GB-RyanNeural", en: "Our new library on the second floor is open until 4:30 in the afternoon.", vi: "Thư viện mới ở tầng hai mở cửa đến 4 giờ 30 chiều." },
        { speaker: "Principal", voice: "en-GB-RyanNeural", en: "We hope you have a happy and successful school year!", vi: "Thầy chúc các em có một năm học vui vẻ và thành công!" }
      ],
      mcq: [
        { id: "g6-u1-p2-m1", question: "What time do classes begin every morning?", options: ["At 7:05", "At 7:15", "At 7:30", "At 8:00"], correctIndex: 1, explanation: "Thầy hiệu trưởng nói: 'Classes begin at 7:15 every morning'." },
        { id: "g6-u1-p2-m2", question: "Where is the new school library?", options: ["On the first floor", "On the second floor", "Behind the playground", "Next to the gate"], correctIndex: 1, explanation: "Thầy nói: 'Our new library on the second floor'." },
        { id: "g6-u1-p2-m3", question: "When does the library close?", options: ["At 3:30 p.m.", "At 4:00 p.m.", "At 4:30 p.m.", "At 5:00 p.m."], correctIndex: 2, explanation: "Thư viện mở cửa đến 4:30 chiều ('until 4:30 in the afternoon')." }
      ],
      gapfill: [
        { id: "g6-u1-p2-g1", prompt: "Students should arrive _____ minutes early.", answers: ["ten", "10"], explanation: "'please arrive ten minutes early'." },
        { id: "g6-u1-p2-g2", prompt: "Students must wear their school _____.", answers: ["uniform"], explanation: "'Remember to wear your school uniform'." },
        { id: "g6-u1-p2-g3", prompt: "They should bring textbooks, a compass, and a _____.", answers: ["calculator"], explanation: "'bring your textbooks, compass, and calculator'." }
      ]
    },
    "g6-u2": {
      title: "Bài nghe 2: Giới thiệu ngôi nhà mới của Vy",
      audioUrl: "audio/listening/g6-u2-p2.mp3",
      transcript: [
        { speaker: "Vy", voice: "en-GB-SoniaNeural", en: "Hello everyone! Today I want to tell you about my family's new town house.", vi: "Xin chào mọi người! Hôm nay mình muốn kể về ngôi nhà phố mới của gia đình mình." },
        { speaker: "Vy", voice: "en-GB-SoniaNeural", en: "It has five rooms: a living room, a kitchen, two bedrooms, and a bathroom.", vi: "Nhà có năm phòng: một phòng khách, một nhà bếp, hai phòng ngủ và một phòng tắm." },
        { speaker: "Vy", voice: "en-GB-SoniaNeural", en: "In the living room, there is a soft grey sofa in front of the television.", vi: "Trong phòng khách có một chiếc ghế sofa màu xám êm ái ở phía trước ti vi." },
        { speaker: "Vy", voice: "en-GB-SoniaNeural", en: "My favourite room is my bedroom because there is a big window next to my desk.", vi: "Phòng yêu thích của mình là phòng ngủ vì có một cửa sổ lớn cạnh bàn học." },
        { speaker: "Vy", voice: "en-GB-SoniaNeural", en: "I always keep my room tidy and put my books on the wooden shelf.", vi: "Mình luôn giữ phòng gọn gàng và xếp sách lên chiếc kệ gỗ." }
      ],
      mcq: [
        { id: "g6-u2-p2-m1", question: "What type of house does Vy's family live in?", options: ["A country house", "A stilt house", "A town house", "A flat"], correctIndex: 2, explanation: "Vy nói: 'my family's new town house'." },
        { id: "g6-u2-p2-m2", question: "How many rooms are there in Vy's house?", options: ["Four", "Five", "Six", "Seven"], correctIndex: 1, explanation: "Vy kể: 'It has five rooms'." },
        { id: "g6-u2-p2-m3", question: "What is next to Vy's desk?", options: ["A wardrobe", "A big window", "A grey sofa", "A television"], correctIndex: 1, explanation: "'there is a big window next to my desk'." }
      ],
      gapfill: [
        { id: "g6-u2-p2-g1", prompt: "There is a soft _____ sofa in the living room.", answers: ["grey", "gray"], explanation: "'a soft grey sofa in front of the television'." },
        { id: "g6-u2-p2-g2", prompt: "Vy's favourite room is her _____.", answers: ["bedroom"], explanation: "'My favourite room is my bedroom'." },
        { id: "g6-u2-p2-g3", prompt: "She puts her books on the wooden _____.", answers: ["shelf"], explanation: "'put my books on the wooden shelf'." }
      ]
    },
    "g6-u3": {
      title: "Bài nghe 2: Thông báo trại hè Tiếng Anh",
      audioUrl: "audio/listening/g6-u3-p2.mp3",
      transcript: [
        { speaker: "Coach", voice: "en-GB-RyanNeural", en: "Attention, campers! Here is our plan for Saturday morning at the English summer camp.", vi: "Các bạn trại sinh chú ý! Đây là kế hoạch sáng thứ Bảy tại trại hè Tiếng Anh." },
        { speaker: "Coach", voice: "en-GB-RyanNeural", en: "At 8 o'clock, Group A is playing team games on the grass near the lake.", vi: "Lúc 8 giờ, Nhóm A sẽ chơi các trò chơi đồng đội trên bãi cỏ gần hồ." },
        { speaker: "Coach", voice: "en-GB-RyanNeural", en: "At 9:30, our creative leader, Miss Anna, is teaching a drawing and poster workshop.", vi: "Lúc 9 giờ 30, cô hướng dẫn sáng tạo Anna sẽ dạy lớp vẽ và làm áp phích." },
        { speaker: "Coach", voice: "en-GB-RyanNeural", en: "Please wear comfortable sports shoes and bring a bottle of water.", vi: "Các bạn hãy đi giày thể thao thoải mái và mang theo một chai nước." },
        { speaker: "Coach", voice: "en-GB-RyanNeural", en: "Everyone is working together and making lots of new friends today!", vi: "Hôm nay mọi người sẽ cùng làm việc nhóm và kết thật nhiều bạn mới!" }
      ],
      mcq: [
        { id: "g6-u3-p2-m1", question: "When are the camp activities taking place?", options: ["Friday afternoon", "Saturday morning", "Sunday morning", "Monday morning"], correctIndex: 1, explanation: "'our plan for Saturday morning at the English summer camp'." },
        { id: "g6-u3-p2-m2", question: "What is Miss Anna teaching at 9:30?", options: ["A swimming class", "A cooking lesson", "A drawing and poster workshop", "A chess game"], correctIndex: 2, explanation: "'teaching a drawing and poster workshop'." },
        { id: "g6-u3-p2-m3", question: "Which adjective describes Miss Anna?", options: ["Shy", "Creative", "Strict", "Quiet"], correctIndex: 1, explanation: "Người thông báo gọi cô là 'our creative leader, Miss Anna'." }
      ],
      gapfill: [
        { id: "g6-u3-p2-g1", prompt: "Group A is playing team games near the _____.", answers: ["lake"], explanation: "'on the grass near the lake'." },
        { id: "g6-u3-p2-g2", prompt: "Campers should wear comfortable sports _____.", answers: ["shoes"], explanation: "'wear comfortable sports shoes'." },
        { id: "g6-u3-p2-g3", prompt: "They also need to bring a bottle of _____.", answers: ["water"], explanation: "'bring a bottle of water'." }
      ]
    },
    "g6-u4": {
      title: "Bài nghe 2: Hướng dẫn đường đến bảo tàng khu phố",
      audioUrl: "audio/listening/g6-u4-p2.mp3",
      transcript: [
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "Welcome to Green Park Neighbourhood! Let me tell you how to get to our local museum.", vi: "Chào mừng đến với Khu phố Công viên Xanh! Để tôi chỉ bạn cách đi đến bảo tàng địa phương nhé." },
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "From the bus stop, go straight along Flower Street for about two hundred metres.", vi: "Từ trạm xe buýt, hãy đi thẳng dọc đường Flower khoảng hai trăm mét." },
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "Then turn right at the traffic lights next to the bakery.", vi: "Sau đó rẽ phải ở đèn giao thông cạnh tiệm bánh." },
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "Walk past the post office, and you will see the museum on your left.", vi: "Đi qua bưu điện, bạn sẽ thấy bảo tàng ở phía bên trái." },
        { speaker: "Guide", voice: "en-GB-SoniaNeural", en: "Our neighbourhood is quieter and greener than the city centre, so it is lovely for walking.", vi: "Khu phố của chúng tôi yên tĩnh và xanh mát hơn trung tâm thành phố nên rất tuyệt để đi bộ." }
      ],
      mcq: [
        { id: "g6-u4-p2-m1", question: "Where does the route start?", options: ["At the post office", "At the bus stop", "At the bakery", "At the square"], correctIndex: 1, explanation: "'From the bus stop, go straight along Flower Street'." },
        { id: "g6-u4-p2-m2", question: "What should you do at the traffic lights?", options: ["Turn left", "Turn right", "Go back", "Cross the bridge"], correctIndex: 1, explanation: "'turn right at the traffic lights next to the bakery'." },
        { id: "g6-u4-p2-m3", question: "Which side is the museum on?", options: ["On the right", "On the left", "Opposite the bus stop", "Behind the bakery"], correctIndex: 1, explanation: "'you will see the museum on your left'." }
      ],
      gapfill: [
        { id: "g6-u4-p2-g1", prompt: "Go straight along _____ Street for 200 metres.", answers: ["flower"], explanation: "'go straight along Flower Street'." },
        { id: "g6-u4-p2-g2", prompt: "The traffic lights are next to the _____.", answers: ["bakery"], explanation: "'at the traffic lights next to the bakery'." },
        { id: "g6-u4-p2-g3", prompt: "The neighbourhood is quieter and _____ than the city centre.", answers: ["greener"], explanation: "'quieter and greener than the city centre'." }
      ]
    },
    "g6-u5": {
      title: "Bài nghe 2: Nội quy tham quan Vườn Quốc gia",
      audioUrl: "audio/listening/g6-u5-p2.mp3",
      transcript: [
        { speaker: "Ranger", voice: "en-GB-RyanNeural", en: "Welcome to Cuc Phuong National Park! Before we start our hike, please listen to these rules.", vi: "Chào mừng đến với Vườn Quốc gia Cúc Phương! Trước khi bắt đầu chuyến đi bộ, vui lòng nghe các nội quy sau." },
        { speaker: "Ranger", voice: "en-GB-RyanNeural", en: "First, you must stay on the marked paths and follow your guide.", vi: "Đầu tiên, các bạn phải đi đúng lối mòn đã đánh dấu và đi theo hướng dẫn viên." },
        { speaker: "Ranger", voice: "en-GB-RyanNeural", en: "Second, you mustn't pick wild flowers or feed any animals in the forest.", vi: "Thứ hai, các bạn không được hái hoa dại hay cho bất kỳ động vật nào trong rừng ăn." },
        { speaker: "Ranger", voice: "en-GB-RyanNeural", en: "Please put all your rubbish in your backpack until we return to the gate.", vi: "Hãy bỏ toàn bộ rác vào ba lô cho đến khi chúng ta quay lại cổng." },
        { speaker: "Ranger", voice: "en-GB-RyanNeural", en: "Don't forget to put on suncream and carry plenty of drinking water.", vi: "Đừng quên bôi kem chống nắng và mang theo thật nhiều nước uống nhé." }
      ],
      mcq: [
        { id: "g6-u5-p2-m1", question: "Where is this announcement given?", options: ["At Ha Long Bay", "At Cuc Phuong National Park", "On Phu Quoc Island", "At Mui Ne"], correctIndex: 1, explanation: "'Welcome to Cuc Phuong National Park!'." },
        { id: "g6-u5-p2-m2", question: "What mustn't visitors do?", options: ["Take photos", "Drink water", "Feed animals", "Wear hats"], correctIndex: 2, explanation: "'you mustn't pick wild flowers or feed any animals'." },
        { id: "g6-u5-p2-m3", question: "Where should visitors keep their rubbish during the hike?", options: ["Under a tree", "In their backpack", "On the path", "At the river"], correctIndex: 1, explanation: "'put all your rubbish in your backpack'." }
      ],
      gapfill: [
        { id: "g6-u5-p2-g1", prompt: "Visitors must stay on the marked _____.", answers: ["paths"], explanation: "'stay on the marked paths'." },
        { id: "g6-u5-p2-g2", prompt: "Visitors mustn't pick wild _____.", answers: ["flowers"], explanation: "'mustn't pick wild flowers'." },
        { id: "g6-u5-p2-g3", prompt: "Don't forget to put on _____.", answers: ["suncream", "sun cream"], explanation: "'put on suncream'." }
      ]
    },
    "g6-u6": {
      title: "Bài nghe 2: Chia sẻ về phong tục ngày Tết",
      audioUrl: "audio/listening/g6-u6-p2.mp3",
      transcript: [
        { speaker: "Mai", voice: "en-GB-SoniaNeural", en: "Tet is my favourite time of the year in Viet Nam.", vi: "Tết là khoảng thời gian yêu thích nhất trong năm của mình ở Việt Nam." },
        { speaker: "Mai", voice: "en-GB-SoniaNeural", en: "A week before Tet, my parents clean the house and buy yellow apricot blossoms.", vi: "Một tuần trước Tết, bố mẹ mình dọn dẹp nhà cửa và mua hoa mai vàng." },
        { speaker: "Mai", voice: "en-GB-SoniaNeural", en: "On New Year's Eve, we eat a big dinner together and watch fireworks at midnight.", vi: "Vào đêm Giao thừa, cả nhà ăn một bữa tối thịnh soạn cùng nhau và xem pháo hoa lúc nửa đêm." },
        { speaker: "Mai", voice: "en-GB-SoniaNeural", en: "On the first day of Tet, children wear new clothes and receive lucky money from adults.", vi: "Vào mùng một Tết, trẻ em mặc quần áo mới và nhận tiền lì xì từ người lớn." },
        { speaker: "Mai", voice: "en-GB-SoniaNeural", en: "People should smile and say nice wishes, and they shouldn't argue or break anything.", vi: "Mọi người nên mỉm cười và nói những lời chúc tốt đẹp, không nên cãi nhau hay làm vỡ đồ." }
      ],
      mcq: [
        { id: "g6-u6-p2-m1", question: "What flowers do Mai's parents buy before Tet?", options: ["Red roses", "Yellow apricot blossoms", "White lilies", "Sunflowers"], correctIndex: 1, explanation: "'buy yellow apricot blossoms'." },
        { id: "g6-u6-p2-m2", question: "When does Mai's family watch fireworks?", options: ["At 7 p.m.", "At 9 p.m.", "At midnight", "In the morning"], correctIndex: 2, explanation: "'watch fireworks at midnight'." },
        { id: "g6-u6-p2-m3", question: "What shouldn't people do at Tet?", options: ["Smile", "Wear new clothes", "Visit grandparents", "Argue or break things"], correctIndex: 3, explanation: "'they shouldn't argue or break anything'." }
      ],
      gapfill: [
        { id: "g6-u6-p2-g1", prompt: "Mai's parents clean the house a _____ before Tet.", answers: ["week"], explanation: "'A week before Tet, my parents clean the house'." },
        { id: "g6-u6-p2-g2", prompt: "Children receive _____ money from adults.", answers: ["lucky"], explanation: "'receive lucky money from adults'." },
        { id: "g6-u6-p2-g3", prompt: "People should say nice _____ at Tet.", answers: ["wishes"], explanation: "'smile and say nice wishes'." }
      ]
    },
    "g6-u7": {
      title: "Bài nghe 2: Lịch phát sóng TV cuối tuần",
      audioUrl: "audio/listening/g6-u7-p2.mp3",
      transcript: [
        { speaker: "Announcer", voice: "en-GB-RyanNeural", en: "Good evening, viewers! Here are the best programmes on Channel 3 this Sunday.", vi: "Chào buổi tối quý khán giả! Sau đây là các chương trình hay nhất trên Kênh 3 Chủ nhật này." },
        { speaker: "Announcer", voice: "en-GB-RyanNeural", en: "At 9 a.m., young viewers can enjoy a funny cartoon called Happy Panda.", vi: "Lúc 9 giờ sáng, các khán giả nhỏ tuổi có thể thưởng thức bộ phim hoạt hình vui nhộn mang tên Gấu Trúc Vui Vẻ." },
        { speaker: "Announcer", voice: "en-GB-RyanNeural", en: "At 2 p.m., don't miss our educational wildlife documentary about dolphins in the Pacific Ocean.", vi: "Lúc 2 giờ chiều, đừng bỏ lỡ phim tài liệu động vật hoang dã bổ ích về cá heo ở Thái Bình Dương." },
        { speaker: "Announcer", voice: "en-GB-RyanNeural", en: "At 7:30 p.m., the whole family can watch our live music talent show.", vi: "Lúc 7 giờ 30 tối, cả gia đình có thể xem chương trình tài năng âm nhạc trực tiếp." },
        { speaker: "Announcer", voice: "en-GB-RyanNeural", en: "Remember to take short breaks so your eyes stay healthy!", vi: "Hãy nhớ nghỉ giải lao ngắn để đôi mắt luôn khỏe mạnh nhé!" }
      ],
      mcq: [
        { id: "g6-u7-p2-m1", question: "Which TV channel is being announced?", options: ["Channel 1", "Channel 2", "Channel 3", "Channel 5"], correctIndex: 2, explanation: "'best programmes on Channel 3 this Sunday'." },
        { id: "g6-u7-p2-m2", question: "What is the 2 p.m. documentary about?", options: ["Pandas", "Dolphins", "Elephants", "Birds"], correctIndex: 1, explanation: "'wildlife documentary about dolphins in the Pacific Ocean'." },
        { id: "g6-u7-p2-m3", question: "When is the live music talent show?", options: ["At 9 a.m.", "At 2 p.m.", "At 7:00 p.m.", "At 7:30 p.m."], correctIndex: 3, explanation: "'At 7:30 p.m., the whole family can watch our live music talent show'." }
      ],
      gapfill: [
        { id: "g6-u7-p2-g1", prompt: "Happy Panda is a funny _____ at 9 a.m.", answers: ["cartoon"], explanation: "'a funny cartoon called Happy Panda'." },
        { id: "g6-u7-p2-g2", prompt: "The wildlife documentary is very _____.", answers: ["educational"], explanation: "'our educational wildlife documentary'." },
        { id: "g6-u7-p2-g3", prompt: "Viewers should take short _____ to protect their eyes.", answers: ["breaks"], explanation: "'take short breaks so your eyes stay healthy'." }
      ]
    },
    "g6-u8": {
      title: "Bài nghe 2: Bản tin Ngày hội Thể thao trường",
      audioUrl: "audio/listening/g6-u8-p2.mp3",
      transcript: [
        { speaker: "Reporter", voice: "en-GB-SoniaNeural", en: "Hello from Sunrise School! Yesterday was our annual Sports Day, and it was amazing.", vi: "Xin chào từ Trường Sunrise! Hôm qua là Ngày hội Thể thao thường niên của chúng tôi và thật tuyệt vời." },
        { speaker: "Reporter", voice: "en-GB-SoniaNeural", en: "More than two hundred students joined races, badminton, and table tennis matches.", vi: "Hơn hai trăm học sinh đã tham gia các cuộc chạy đua, cầu lông và bóng bàn." },
        { speaker: "Reporter", voice: "en-GB-SoniaNeural", en: "Class 6A won the football final by scoring two goals in the second half.", vi: "Lớp 6A đã giành chiến thắng trận chung kết bóng đá nhờ ghi hai bàn trong hiệp hai." },
        { speaker: "Reporter", voice: "en-GB-SoniaNeural", en: "Minh from Class 6B came first in the 100-metre running race.", vi: "Bạn Minh lớp 6B đã về nhất ở đường chạy 100 mét." },
        { speaker: "Reporter", voice: "en-GB-SoniaNeural", en: "Everyone felt tired at the end of the day, but we all had huge smiles.", vi: "Cuối ngày ai cũng thấy mệt nhưng tất cả đều nở nụ cười thật tươi." }
      ],
      mcq: [
        { id: "g6-u8-p2-m1", question: "When was the school's Sports Day?", options: ["Today", "Yesterday", "Last month", "Tomorrow"], correctIndex: 1, explanation: "'Yesterday was our annual Sports Day'." },
        { id: "g6-u8-p2-m2", question: "Which class won the football final?", options: ["Class 6A", "Class 6B", "Class 6C", "Class 7A"], correctIndex: 0, explanation: "'Class 6A won the football final'." },
        { id: "g6-u8-p2-m3", question: "What event did Minh win?", options: ["Badminton", "Table tennis", "Swimming", "100-metre running race"], correctIndex: 3, explanation: "'Minh from Class 6B came first in the 100-metre running race'." }
      ],
      gapfill: [
        { id: "g6-u8-p2-g1", prompt: "Over _____ hundred students joined the events.", answers: ["two", "2"], explanation: "'More than two hundred students joined'." },
        { id: "g6-u8-p2-g2", prompt: "Class 6A scored two _____ in the second half.", answers: ["goals"], explanation: "'scoring two goals in the second half'." },
        { id: "g6-u8-p2-g3", prompt: "Everyone felt _____ at the end of the day.", answers: ["tired"], explanation: "'Everyone felt tired at the end of the day'." }
      ]
    },
    "g6-u9": {
      title: "Bài nghe 2: Bưu thiếp âm thanh từ Singapore",
      audioUrl: "audio/listening/g6-u9-p2.mp3",
      transcript: [
        { speaker: "Linh", voice: "en-GB-SoniaNeural", en: "Hi everyone! I am sending this voice postcard from sunny Singapore.", vi: "Chào mọi người! Mình đang gửi bưu thiếp âm thanh này từ Singapore đầy nắng." },
        { speaker: "Linh", voice: "en-GB-SoniaNeural", en: "This morning, my family visited Merlion Park and took lots of photos by the water.", vi: "Sáng nay, gia đình mình đã thăm Công viên Merlion và chụp rất nhiều ảnh bên bờ nước." },
        { speaker: "Linh", voice: "en-GB-SoniaNeural", en: "The streets here are super clean, and the public buses are very modern.", vi: "Đường phố ở đây siêu sạch sẽ và xe buýt công cộng rất hiện đại." },
        { speaker: "Linh", voice: "en-GB-SoniaNeural", en: "For lunch, we tried chicken rice at a local food centre, and it was delicious.", vi: "Bữa trưa chúng mình đã thử cơm gà ở khu ẩm thực địa phương và nó rất ngon." },
        { speaker: "Linh", voice: "en-GB-SoniaNeural", en: "What an exciting city! I can't wait to show you my souvenirs.", vi: "Thật là một thành phố thú vị! Mình nóng lòng muốn khoe quà lưu niệm với các bạn." }
      ],
      mcq: [
        { id: "g6-u9-p2-m1", question: "Which city is Linh visiting?", options: ["London", "Sydney", "Singapore", "Tokyo"], correctIndex: 2, explanation: "'sending this voice postcard from sunny Singapore'." },
        { id: "g6-u9-p2-m2", question: "What did Linh's family eat for lunch?", options: ["Noodles", "Chicken rice", "Pizza", "Seafood soup"], correctIndex: 1, explanation: "'For lunch, we tried chicken rice'." },
        { id: "g6-u9-p2-m3", question: "How does Linh describe the streets?", options: ["Narrow", "Noisy", "Super clean", "Old"], correctIndex: 2, explanation: "'The streets here are super clean'." }
      ],
      gapfill: [
        { id: "g6-u9-p2-g1", prompt: "Linh visited _____ Park this morning.", answers: ["merlion"], explanation: "'my family visited Merlion Park'." },
        { id: "g6-u9-p2-g2", prompt: "The public buses are very _____.", answers: ["modern"], explanation: "'the public buses are very modern'." },
        { id: "g6-u9-p2-g3", prompt: "Linh wants to show her friends her _____.", answers: ["souvenirs"], explanation: "'show you my souvenirs'." }
      ]
    },
    "g6-u10": {
      title: "Bài nghe 2: Ngôi nhà mơ ước năm 2050",
      audioUrl: "audio/listening/g6-u10-p2.mp3",
      transcript: [
        { speaker: "Khang", voice: "en-GB-RyanNeural", en: "In 2050, I think I will live in a smart solar house by the sea.", vi: "Vào năm 2050, mình nghĩ mình sẽ sống trong một ngôi nhà năng lượng mặt trời thông minh bên bờ biển." },
        { speaker: "Khang", voice: "en-GB-RyanNeural", en: "There will be solar panels on the roof to produce clean electricity all day.", vi: "Sẽ có các tấm pin mặt trời trên mái để tạo ra điện sạch suốt cả ngày." },
        { speaker: "Khang", voice: "en-GB-RyanNeural", en: "Inside, a smart fridge will order fresh fruit automatically when it is empty.", vi: "Bên trong, một chiếc tủ lạnh thông minh sẽ tự động đặt trái cây tươi khi hết." },
        { speaker: "Khang", voice: "en-GB-RyanNeural", en: "I might also have a super smart TV that connects to friends around the world.", vi: "Mình cũng có thể có một chiếc ti vi siêu thông minh kết nối với bạn bè khắp thế giới." },
        { speaker: "Khang", voice: "en-GB-RyanNeural", en: "Outside, there will be a green garden where I can grow vegetables.", vi: "Bên ngoài sẽ có một khu vườn xanh nơi mình có thể trồng rau." }
      ],
      mcq: [
        { id: "g6-u10-p2-m1", question: "Where will Khang's future house be?", options: ["In the mountains", "By the sea", "On the Moon", "Underground"], correctIndex: 1, explanation: "'live in a smart solar house by the sea'." },
        { id: "g6-u10-p2-m2", question: "What will produce clean electricity?", options: ["Windmills", "Solar panels on the roof", "A robot", "Ocean waves"], correctIndex: 1, explanation: "'solar panels on the roof to produce clean electricity'." },
        { id: "g6-u10-p2-m3", question: "What will the smart fridge do automatically?", options: ["Cook dinner", "Wash dishes", "Order fresh fruit", "Play music"], correctIndex: 2, explanation: "'a smart fridge will order fresh fruit automatically'." }
      ],
      gapfill: [
        { id: "g6-u10-p2-g1", prompt: "Khang is talking about his house in _____.", answers: ["2050"], explanation: "'In 2050, I think I will live...'." },
        { id: "g6-u10-p2-g2", prompt: "His super smart _____ will connect to friends worldwide.", answers: ["tv", "television"], explanation: "'a super smart TV that connects to friends around the world'." },
        { id: "g6-u10-p2-g3", prompt: "He will grow _____ in his green garden.", answers: ["vegetables"], explanation: "'where I can grow vegetables'." }
      ]
    },
    "g6-u11": {
      title: "Bài nghe 2: Thông báo Ngày Thứ Bảy Xanh",
      audioUrl: "audio/listening/g6-u11-p2.mp3",
      transcript: [
        { speaker: "Club Leader", voice: "en-GB-SoniaNeural", en: "Hello Green Club members! This Saturday is our school's Green Day.", vi: "Xin chào các thành viên Câu lạc bộ Xanh! Thứ Bảy này là Ngày Xanh của trường mình." },
        { speaker: "Club Leader", voice: "en-GB-SoniaNeural", en: "At 8 a.m., we will collect old newspapers, glass bottles, and plastic cans in the school yard.", vi: "Lúc 8 giờ sáng, chúng ta sẽ thu gom báo cũ, chai thủy tinh và lon nhựa ở sân trường." },
        { speaker: "Club Leader", voice: "en-GB-SoniaNeural", en: "If you bring ten plastic bottles, you will receive a small green plant for your desk.", vi: "Nếu bạn mang mười chai nhựa, bạn sẽ nhận được một chậu cây xanh nhỏ để bàn." },
        { speaker: "Club Leader", voice: "en-GB-SoniaNeural", en: "We will also swap old storybooks and school bags so nothing goes to waste.", vi: "Chúng ta cũng sẽ trao đổi truyện cũ và cặp sách để không có gì bị lãng phí." },
        { speaker: "Club Leader", voice: "en-GB-SoniaNeural", en: "Remember to bring your reusable water bottle instead of buying plastic ones!", vi: "Hãy nhớ mang theo bình nước tái sử dụng thay vì mua chai nhựa nhé!" }
      ],
      mcq: [
        { id: "g6-u11-p2-m1", question: "What time does Green Day start on Saturday?", options: ["At 7 a.m.", "At 8 a.m.", "At 9 a.m.", "At 10 a.m."], correctIndex: 1, explanation: "'At 8 a.m., we will collect old newspapers...'." },
        { id: "g6-u11-p2-m2", question: "What will you get if you bring ten plastic bottles?", options: ["A new book", "A cloth bag", "A small green plant", "A pen"], correctIndex: 2, explanation: "'you will receive a small green plant for your desk'." },
        { id: "g6-u11-p2-m3", question: "What will students swap?", options: ["Old phones", "Old storybooks and school bags", "Bicycles", "Shoes"], correctIndex: 1, explanation: "'swap old storybooks and school bags'." }
      ],
      gapfill: [
        { id: "g6-u11-p2-g1", prompt: "They will collect items in the school _____.", answers: ["yard"], explanation: "'in the school yard'." },
        { id: "g6-u11-p2-g2", prompt: "Bring _____ plastic bottles to get a plant.", answers: ["ten", "10"], explanation: "'If you bring ten plastic bottles'." },
        { id: "g6-u11-p2-g3", prompt: "Members should bring a _____ water bottle.", answers: ["reusable"], explanation: "'bring your reusable water bottle'." }
      ]
    },
    "g6-u12": {
      title: "Bài nghe 2: Giới thiệu triển lãm Rô bốt Quốc tế",
      audioUrl: "audio/listening/g6-u12-p2.mp3",
      transcript: [
        { speaker: "Host", voice: "en-GB-RyanNeural", en: "Welcome to the International Robot Show! Let me introduce our three star robots today.", vi: "Chào mừng đến với Triển lãm Rô bốt Quốc tế! Hãy để tôi giới thiệu ba rô bốt ngôi sao hôm nay." },
        { speaker: "Host", voice: "en-GB-RyanNeural", en: "First is Maxi, the strongest worker robot; it can lift heavy boxes up to 100 kilograms.", vi: "Đầu tiên là Maxi, rô bốt công nhân khỏe nhất; nó có thể nâng những thùng hàng nặng tới 100 ki-lô-gam." },
        { speaker: "Host", voice: "en-GB-RyanNeural", en: "Next is Bella, the smartest home robot; it can cook meals, iron clothes, and speak five languages.", vi: "Tiếp theo là Bella, rô bốt gia đình thông minh nhất; nó có thể nấu ăn, là quần áo và nói năm thứ tiếng." },
        { speaker: "Host", voice: "en-GB-RyanNeural", en: "Finally, meet Pico, the smallest doctor robot that helps check patients' temperatures.", vi: "Cuối cùng, hãy gặp Pico, rô bốt bác sĩ nhỏ nhất giúp kiểm tra nhiệt độ bệnh nhân." },
        { speaker: "Host", voice: "en-GB-RyanNeural", en: "You can test all three robots in Hall B from 10 a.m. to 4 p.m.", vi: "Các bạn có thể trải nghiệm cả ba rô bốt tại Sảnh B từ 10 giờ sáng đến 4 giờ chiều." }
      ],
      mcq: [
        { id: "g6-u12-p2-m1", question: "Which robot is the strongest?", options: ["Maxi", "Bella", "Pico", "Robo-X"], correctIndex: 0, explanation: "'Maxi, the strongest worker robot'." },
        { id: "g6-u12-p2-m2", question: "How many languages can Bella speak?", options: ["Three", "Four", "Five", "Six"], correctIndex: 2, explanation: "'Bella ... can cook meals, iron clothes, and speak five languages'." },
        { id: "g6-u12-p2-m3", question: "Where can visitors test the robots?", options: ["In Hall A", "In Hall B", "In Hall C", "In the garden"], correctIndex: 1, explanation: "'test all three robots in Hall B'." }
      ],
      gapfill: [
        { id: "g6-u12-p2-g1", prompt: "Maxi can lift boxes up to _____ kilograms.", answers: ["100", "one hundred", "a hundred"], explanation: "'up to 100 kilograms'." },
        { id: "g6-u12-p2-g2", prompt: "Pico is the _____ doctor robot.", answers: ["smallest"], explanation: "'Pico, the smallest doctor robot'." },
        { id: "g6-u12-p2-g3", prompt: "Visitors can test the robots from 10 a.m. to _____ p.m.", answers: ["4", "four"], explanation: "'from 10 a.m. to 4 p.m.'." }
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
