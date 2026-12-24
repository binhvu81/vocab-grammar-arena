(function (global) {
  "use strict";

  const LISTENING_DATA = {
    "g9-u1": {
      unitId: "g9-u1",
      title: "Unit 1: Local Community",
      subtitle: "Làng nghề thủ công và tiện ích khu phố",
      audioUrl: "audio/listening/g9-u1.mp3",
      transcript: [
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "Welcome to my neighbourhood in the suburb, Mark! How do you find our local community?",
          vi: "Chào mừng đến khu phố ngoại ô của tớ, Mark! Cậu thấy cộng đồng địa phương bọn tớ thế nào?"
        },
        {
          speaker: "Mark",
          voice: "en-GB-RyanNeural",
          en: "It's peaceful and has great facilities, like the new sports centre and the clean community park.",
          vi: "Nơi đây thật yên bình và có cơ sở vật chất tuyệt vời, như trung tâm thể thao mới và công viên cộng đồng sạch đẹp."
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "Yes, and our neighbours are very supportive. Right down this lane is Bat Trang pottery village, a famous craft village.",
          vi: "Đúng vậy, và hàng xóm rất hay giúp đỡ nhau. Ngay cuối con đường này là làng gốm Bát Tràng, một làng nghề thủ công nổi tiếng."
        },
        {
          speaker: "Mark",
          voice: "en-GB-RyanNeural",
          en: "I'd love to see how local artisans make traditional clay vases and bowls!",
          vi: "Tớ rất muốn xem các nghệ nhân địa phương làm bình và bát đất sét truyền thống như thế nào!"
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "My uncle is a skilled artisan there. He has run a pottery workshop for over twenty-five years.",
          vi: "Chú tớ là một nghệ nhân lành nghề ở đó. Chú đã mở xưởng gốm hơn hai mươi lăm năm rồi."
        },
        {
          speaker: "Mark",
          voice: "en-GB-RyanNeural",
          en: "Do tourists often come to try making handicrafts?",
          vi: "Du khách có thường đến thử làm đồ thủ công mỹ nghệ không?"
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "Every weekend! Visitors can shape wet clay on a spinning wheel and paint their own designs.",
          vi: "Cuối tuần nào cũng đông! Du khách có thể nặn đất sét ướt trên bàn xoay và tự vẽ họa tiết của mình."
        },
        {
          speaker: "Mark",
          voice: "en-GB-RyanNeural",
          en: "Awesome! Can we also drop by the local speciality shop to buy a small ceramic mug?",
          vi: "Tuyệt quá! Chúng mình ghé cửa hàng đặc sản địa phương mua một chiếc cốc gốm nhỏ được không?"
        },
        {
          speaker: "Lan",
          voice: "en-GB-SoniaNeural",
          en: "Sure! Supporting local crafts helps preserve our heritage and creates jobs for young villagers.",
          vi: "Chắc chắn rồi! Ủng hộ nghề thủ công địa phương giúp bảo tồn di sản và tạo việc làm cho thanh niên trong làng."
        }
      ],
      mcq: [
        {
          id: "g9-u1-m1",
          question: "Where is Lan's neighbourhood located?",
          options: ["In the downtown area", "In the suburb", "Near a harbour", "On an island"],
          correctIndex: 1,
          explanation: "Lan nói: 'Welcome to my neighbourhood in the suburb, Mark!'."
        },
        {
          id: "g9-u1-m2",
          question: "How long has Lan's uncle run his pottery workshop?",
          options: ["Over 10 years", "Over 15 years", "Over 25 years", "Over 30 years"],
          correctIndex: 2,
          explanation: "Lan nói chú cô mở xưởng gốm hơn hai mươi lăm năm ('over twenty-five years')."
        },
        {
          id: "g9-u1-m3",
          question: "Tourists can shape wet clay on a spinning wheel at the craft village.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Lan xác nhận du khách có thể tự nặn đất sét trên bàn xoay và vẽ họa tiết."
        },
        {
          id: "g9-u1-m4",
          question: "Why is supporting local crafts important according to Lan?",
          options: [
            "It reduces traffic jams",
            "It helps preserve heritage and creates jobs for young villagers",
            "It builds taller apartments",
            "It makes pottery cheaper"
          ],
          correctIndex: 1,
          explanation: "Lan nói: 'helps preserve our heritage and creates jobs for young villagers'."
        }
      ],
      gapfill: [
        {
          id: "g9-u1-g1",
          prompt: "Mark likes the sports centre and the clean community _____.",
          answers: ["park"],
          explanation: "Mark nói: 'and the clean community park'."
        },
        {
          id: "g9-u1-g2",
          prompt: "Skilled _____ make traditional clay vases and bowls.",
          answers: ["artisans", "artisan"],
          explanation: "Mark nhắc tới 'local artisans' và Lan nói chú cô là 'a skilled artisan'."
        },
        {
          id: "g9-u1-g3",
          prompt: "Mark wants to buy a small ceramic _____ at the speciality shop.",
          answers: ["mug", "cup"],
          explanation: "Mark nói: 'to buy a small ceramic mug'."
        },
        {
          id: "g9-u1-g4",
          prompt: "Supporting local crafts helps preserve our _____.",
          answers: ["heritage"],
          explanation: "Lan nói: 'helps preserve our heritage'."
        }
      ]
    },

    "g9-u2": {
      unitId: "g9-u2",
      title: "Unit 2: City Life",
      subtitle: "Đô thị hiện đại, không gian xanh và kẹt xe",
      audioUrl: "audio/listening/g9-u2.mp3",
      transcript: [
        {
          speaker: "David",
          voice: "en-US-GuyNeural",
          en: "How do you feel about living downtown after moving from a small town, Linh?",
          vi: "Sau khi chuyển từ thị trấn nhỏ lên trung tâm thành phố, cậu thấy cuộc sống ở đây thế nào Linh?"
        },
        {
          speaker: "Linh",
          voice: "en-US-JennyNeural",
          en: "It's exciting at first! There are modern shopping malls, cinemas, and convenient public amenities everywhere.",
          vi: "Lúc đầu thấy rất hào hứng! Khắp nơi có trung tâm mua sắm hiện đại, rạp chiếu phim và nhiều tiện ích công cộng tiện lợi."
        },
        {
          speaker: "David",
          voice: "en-US-GuyNeural",
          en: "What's the biggest drawback of city life for you?",
          vi: "Với cậu, nhược điểm lớn nhất của cuộc sống thành thị là gì?"
        },
        {
          speaker: "Linh",
          voice: "en-US-JennyNeural",
          en: "Definitely the congested roads during rush hour! Sometimes a ten-minute bus ride takes forty minutes.",
          vi: "Chắc chắn là đường sá tắc nghẽn vào giờ cao điểm rồi! Có khi đi xe buýt mười phút mà mất tới bốn mươi phút."
        },
        {
          speaker: "David",
          voice: "en-US-GuyNeural",
          en: "I agree, and construction sites also create dust and noise pollution.",
          vi: "Tớ đồng ý, và các công trường xây dựng cũng gây ra bụi bặm và ô nhiễm tiếng ồn nữa."
        },
        {
          speaker: "Linh",
          voice: "en-US-JennyNeural",
          en: "Sometimes downtown feels like a concrete jungle, so I really appreciate every green space in the city.",
          vi: "Đôi khi khu trung tâm giống như một rừng bê tông vậy, nên tớ rất trân trọng từng mảng xanh trong thành phố."
        },
        {
          speaker: "David",
          voice: "en-US-GuyNeural",
          en: "Have you tried the new metro line yet? It's fast, air-conditioned, and helps reduce traffic jams.",
          vi: "Cậu đã đi thử tuyến tàu điện ngầm mới chưa? Nó chạy nhanh, có điều hòa và giúp giảm ùn tắc giao thông đấy."
        },
        {
          speaker: "Linh",
          voice: "en-US-JennyNeural",
          en: "Yes! I took it to the new cafeteria near the lake yesterday. Improving public transport makes the city much more liveable.",
          vi: "Rồi! Hôm qua tớ đi tàu tới quán cà phê mới gần hồ. Cải thiện giao thông công cộng giúp thành phố đáng sống hơn nhiều."
        },
        {
          speaker: "David",
          voice: "en-US-GuyNeural",
          en: "True! More parks and reliable metros will turn noisy cities into greener homes.",
          vi: "Đúng vậy! Thêm công viên và tàu điện ổn định sẽ biến những thành phố ồn ào thành nơi ở xanh hơn."
        }
      ],
      mcq: [
        {
          id: "g9-u2-m1",
          question: "What does Linh consider the biggest drawback of city life?",
          options: [
            "Expensive shopping malls",
            "Congested roads during rush hour",
            "Lack of cinemas",
            "Few cafeterias"
          ],
          correctIndex: 1,
          explanation: "Linh nói: 'Definitely the congested roads during rush hour!'."
        },
        {
          id: "g9-u2-m2",
          question: "How long can a ten-minute bus ride take in rush hour?",
          options: ["20 minutes", "30 minutes", "40 minutes", "60 minutes"],
          correctIndex: 2,
          explanation: "Linh nói: 'a ten-minute bus ride takes forty minutes'."
        },
        {
          id: "g9-u2-m3",
          question: "David says construction sites cause dust and noise pollution.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. David nói: 'construction sites also create dust and noise pollution'."
        },
        {
          id: "g9-u2-m4",
          question: "What did Linh use yesterday to visit the new cafeteria near the lake?",
          options: ["A bus", "A taxi", "The new metro line", "A bicycle"],
          correctIndex: 2,
          explanation: "David hỏi về 'the new metro line' và Linh trả lời 'Yes! I took it to the new cafeteria'."
        }
      ],
      gapfill: [
        {
          id: "g9-u2-g1",
          prompt: "City dwellers enjoy shopping malls and convenient public _____.",
          answers: ["amenities"],
          explanation: "Linh nói: 'convenient public amenities everywhere'."
        },
        {
          id: "g9-u2-g2",
          prompt: "Sometimes downtown feels like a concrete _____.",
          answers: ["jungle"],
          explanation: "Linh ví von: 'feels like a concrete jungle'."
        },
        {
          id: "g9-u2-g3",
          prompt: "The new metro line helps reduce _____ jams.",
          answers: ["traffic"],
          explanation: "David nói: 'helps reduce traffic jams'."
        },
        {
          id: "g9-u2-g4",
          prompt: "Improving public transport makes the city much more _____.",
          answers: ["liveable", "livable"],
          explanation: "Linh nói: 'makes the city much more liveable'."
        }
      ]
    },

    "g9-u3": {
      unitId: "g9-u3",
      title: "Unit 3: Healthy Living for Teens",
      subtitle: "Quản lý thời gian và giữ cân bằng sức khỏe tuổi teen",
      audioUrl: "audio/listening/g9-u3.mp3",
      transcript: [
        {
          speaker: "Counsellor",
          voice: "en-GB-SoniaNeural",
          en: "Come in, Minh. You look a bit overwhelmed. How are your Grade 9 preparations going?",
          vi: "Vào đi Minh. Trông em hơi quá tải đấy. Việc chuẩn bị cho năm lớp 9 của em thế nào rồi?"
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "Honestly, Miss, I have so many assignments and extra classes that I often stay up past midnight.",
          vi: "Thật lòng thưa cô, em có nhiều bài tập và lớp học thêm quá nên thường thức khuya qua nửa đêm."
        },
        {
          speaker: "Counsellor",
          voice: "en-GB-SoniaNeural",
          en: "Staying up late harms both your physical and mental health. Let's look at how you manage time.",
          vi: "Thức khuya ảnh hưởng xấu đến cả sức khỏe thể chất lẫn tinh thần của em. Hãy xem cách em quản lý thời gian nhé."
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "I usually try to do everything at once, and then I feel anxious when I can't accomplish my goals.",
          vi: "Em thường cố làm mọi thứ cùng lúc, rồi lại thấy lo âu khi không hoàn thành được mục tiêu."
        },
        {
          speaker: "Counsellor",
          voice: "en-GB-SoniaNeural",
          en: "That's a common mistake! First, make a weekly schedule and give priority to the most urgent tasks.",
          vi: "Đó là lỗi rất phổ biến! Trước tiên, hãy lập thời gian biểu tuần và ưu tiên những việc cấp bách nhất."
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "Should I stop playing football to focus completely on studying?",
          vi: "Em có nên ngừng đá bóng để tập trung hoàn toàn vào việc học không ạ?"
        },
        {
          speaker: "Counsellor",
          voice: "en-GB-SoniaNeural",
          en: "Not at all! Regular exercise reduces stress and keeps a well-balanced life. Just keep sports to forty-five minutes a day.",
          vi: "Không hề! Tập thể dục đều đặn giúp giảm căng thẳng và giữ cuộc sống cân bằng. Chỉ cần dành khoảng bốn mươi lăm phút mỗi ngày cho thể thao là đẹp."
        },
        {
          speaker: "Minh",
          voice: "en-GB-RyanNeural",
          en: "And what about sleep and diet?",
          vi: "Còn giấc ngủ và chế độ ăn thì sao ạ?"
        },
        {
          speaker: "Counsellor",
          voice: "en-GB-SoniaNeural",
          en: "Aim for eight hours of sleep, eat balanced meals, and take short five-minute breaks every hour while revising.",
          vi: "Hãy cố gắng ngủ đủ tám tiếng, ăn uống đủ chất và nghỉ ngắn năm phút sau mỗi giờ ôn bài nhé."
        }
      ],
      mcq: [
        {
          id: "g9-u3-m1",
          question: "Why does Minh often stay up past midnight?",
          options: [
            "He watches too many films",
            "He has many assignments and extra classes",
            "He plays football at night",
            "He chats with friends"
          ],
          correctIndex: 1,
          explanation: "Minh nói em có nhiều bài tập và lớp học thêm ('many assignments and extra classes')."
        },
        {
          id: "g9-u3-m2",
          question: "What is the counsellor's first piece of advice for managing time?",
          options: [
            "Do everything at once",
            "Stop playing sports",
            "Make a weekly schedule and set priorities",
            "Skip breakfast"
          ],
          correctIndex: 2,
          explanation: "Cô cố vấn khuyên: 'make a weekly schedule and give priority to the most urgent tasks'."
        },
        {
          id: "g9-u3-m3",
          question: "The counsellor advises Minh to stop playing football completely.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Cô nói 'Not at all!' và khuyên tập thể thao 45 phút mỗi ngày để giảm stress."
        },
        {
          id: "g9-u3-m4",
          question: "How many hours of sleep should Minh aim for?",
          options: ["Six hours", "Seven hours", "Eight hours", "Ten hours"],
          correctIndex: 2,
          explanation: "Cô cố vấn dặn: 'Aim for eight hours of sleep'."
        }
      ],
      gapfill: [
        {
          id: "g9-u3-g1",
          prompt: "Staying up late harms both physical and _____ health.",
          answers: ["mental"],
          explanation: "Cô nói: 'harms both your physical and mental health'."
        },
        {
          id: "g9-u3-g2",
          prompt: "Minh feels anxious when he cannot _____ his goals.",
          answers: ["accomplish", "achieve", "reach"],
          explanation: "Minh nói: 'when I can't accomplish my goals'."
        },
        {
          id: "g9-u3-g3",
          prompt: "Regular exercise helps maintain a well-_____ life.",
          answers: ["balanced"],
          explanation: "Cô nói: 'keeps a well-balanced life'."
        },
        {
          id: "g9-u3-g4",
          prompt: "Take short five-minute _____ every hour while revising.",
          answers: ["breaks", "break"],
          explanation: "Cô khuyên: 'take short five-minute breaks every hour'."
        }
      ]
    },

    "g9-u4": {
      unitId: "g9-u4",
      title: "Unit 4: Remembering the Past",
      subtitle: "Di sản lịch sử và bảo tồn kiến trúc cổ",
      audioUrl: "audio/listening/g9-u4.mp3",
      transcript: [
        {
          speaker: "Emily",
          voice: "en-US-JennyNeural",
          en: "Where did your history club go for the field trip last weekend, Quang?",
          vi: "Cuối tuần trước câu lạc bộ lịch sử của cậu đi dã ngoại ở đâu thế Quang?"
        },
        {
          speaker: "Quang",
          voice: "en-US-GuyNeural",
          en: "We visited the ancient temple complex and an old stone castle on the outskirts of town.",
          vi: "Bọn tớ đã tham quan quần thể đền cổ và một lâu đài đá cổ ở vùng ngoại ô thị trấn."
        },
        {
          speaker: "Emily",
          voice: "en-US-JennyNeural",
          en: "How old is that historic site?",
          vi: "Di tích lịch sử đó có tuổi đời bao lâu rồi?"
        },
        {
          speaker: "Quang",
          voice: "en-US-GuyNeural",
          en: "Our guide said it was built more than five hundred years ago and still looks magnificent today!",
          vi: "Hướng dẫn viên nói nó được xây dựng hơn năm trăm năm trước và ngày nay trông vẫn rất tráng lệ!"
        },
        {
          speaker: "Emily",
          voice: "en-US-JennyNeural",
          en: "That's incredible! What impressed you most during the visit?",
          vi: "Thật đáng kinh ngạc! Điều gì làm cậu ấn tượng nhất trong chuyến tham quan?"
        },
        {
          speaker: "Quang",
          voice: "en-US-GuyNeural",
          en: "Seeing handwritten royal letters and traditional religious monuments preserved inside the main hall.",
          vi: "Được tận mắt thấy những bức thư viết tay của hoàng gia và các tượng đài tôn giáo truyền thống được bảo quản trong sảnh chính."
        },
        {
          speaker: "Emily",
          voice: "en-US-JennyNeural",
          en: "It must take a lot of effort to protect such ancient heritage from weather and tourists.",
          vi: "Chắc phải tốn nhiều công sức lắm để bảo vệ di sản cổ xưa như vậy khỏi thời tiết và khách du lịch."
        },
        {
          speaker: "Quang",
          voice: "en-US-GuyNeural",
          en: "Yes! Visitors aren't allowed to touch the carvings or take flash photos inside the temple.",
          vi: "Đúng vậy! Du khách không được phép chạm vào các hình chạm khắc hay chụp ảnh bật đèn flash bên trong đền."
        },
        {
          speaker: "Emily",
          voice: "en-US-JennyNeural",
          en: "Learning about our ancestors' achievements helps young people appreciate the past even more.",
          vi: "Tìm hiểu về thành tựu của cha ông giúp thế hệ trẻ trân trọng quá khứ hơn nữa."
        }
      ],
      mcq: [
        {
          id: "g9-u4-m1",
          question: "What did Quang's history club visit last weekend?",
          options: [
            "A modern museum",
            "An ancient temple complex and an old stone castle",
            "A national park",
            "A floating market"
          ],
          correctIndex: 1,
          explanation: "Quang nói: 'the ancient temple complex and an old stone castle'."
        },
        {
          id: "g9-u4-m2",
          question: "How old is the historic site?",
          options: [
            "Over 100 years old",
            "Over 300 years old",
            "Over 500 years old",
            "Over 1,000 years old"
          ],
          correctIndex: 2,
          explanation: "Quang nói công trình được xây hơn năm trăm năm trước ('more than five hundred years ago')."
        },
        {
          id: "g9-u4-m3",
          question: "Visitors are allowed to take flash photos inside the ancient temple.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Quang nói du khách không được phép bật đèn flash ('aren't allowed to ... take flash photos')."
        },
        {
          id: "g9-u4-m4",
          question: "What impressed Quang most inside the main hall?",
          options: [
            "Modern paintings",
            "Handwritten royal letters and religious monuments",
            "Stone bridges",
            "Bamboo flutes"
          ],
          correctIndex: 1,
          explanation: "Quang ấn tượng với thư viết tay hoàng gia và các di tích tôn giáo truyền thống."
        }
      ],
      gapfill: [
        {
          id: "g9-u4-g1",
          prompt: "The ancient temple complex is on the _____ of town.",
          answers: ["outskirts"],
          explanation: "Quang nói: 'on the outskirts of town'."
        },
        {
          id: "g9-u4-g2",
          prompt: "The historic site still looks _____ today.",
          answers: ["magnificent"],
          explanation: "Quang mô tả: 'still looks magnificent today!'."
        },
        {
          id: "g9-u4-g3",
          prompt: "Visitors must not touch the _____ inside the temple.",
          answers: ["carvings", "carving"],
          explanation: "Quang nói: 'aren't allowed to touch the carvings'."
        },
        {
          id: "g9-u4-g4",
          prompt: "Learning about our ancestors helps us appreciate the _____.",
          answers: ["past"],
          explanation: "Emily nói: 'helps young people appreciate the past even more'."
        }
      ]
    },

    "g9-u5": {
      unitId: "g9-u5",
      title: "Unit 5: Our Experiences",
      subtitle: "Những trải nghiệm đáng nhớ tuổi học trò",
      audioUrl: "audio/listening/g9-u5.mp3",
      transcript: [
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "Have you ever had an unforgettable outdoor experience, Nick?",
          vi: "Cậu đã từng có trải nghiệm ngoài trời nào khó quên chưa Nick?"
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "Yes! Last summer I joined a three-day eco-camp in Cuc Phuong National Park.",
          vi: "Rồi! Hè năm ngoái tớ tham gia trại sinh thái ba ngày ở Vườn Quốc gia Cúc Phương."
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "What was the most thrilling part of the trip?",
          vi: "Phần hồi hộp, thú vị nhất của chuyến đi là gì?"
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "Walking through the dark jungle at night with a guide to spot fireflies! It felt exhilarating and magical.",
          vi: "Đi bộ xuyên rừng rậm ban đêm cùng hướng dẫn viên để ngắm đom đóm! Cảm giác vừa phấn khích vừa kỳ diệu."
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "Did you have any embarrassing moments too?",
          vi: "Cậu có gặp khoảnh khắc nào ngượng ngùng không?"
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "Haha, yes! I forgot to zip my tent properly, and a tiny frog jumped right onto my sleeping bag!",
          vi: "Haha, có chứ! Tớ quên kéo khóa lều cẩn thận, thế là một chú ếch nhỏ nhảy thẳng lên túi ngủ của tớ!"
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "Oh my! That's a funny memory! My most touching experience was singing by a campfire on my last primary school trip.",
          vi: "Ôi trời! Kỷ niệm buồn cười thật! Trải nghiệm xúc động nhất của tớ là hát bên lửa trại trong chuyến đi cuối cấp tiểu học."
        },
        {
          speaker: "Nick",
          voice: "en-GB-RyanNeural",
          en: "Both joyful and embarrassing experiences help us grow more confident and independent.",
          vi: "Cả những trải nghiệm vui vẻ lẫn ngượng ngùng đều giúp chúng mình trưởng thành, tự tin và tự lập hơn."
        },
        {
          speaker: "Hoa",
          voice: "en-GB-SoniaNeural",
          en: "Definitely! We should collect more brilliant memories before finishing Grade 9.",
          vi: "Chắc chắn rồi! Tụi mình nên tích lũy thêm nhiều kỷ niệm tuyệt vời trước khi tốt nghiệp lớp 9."
        }
      ],
      mcq: [
        {
          id: "g9-u5-m1",
          question: "How long was Nick's eco-camp in Cuc Phuong National Park?",
          options: ["Two days", "Three days", "Five days", "One week"],
          correctIndex: 1,
          explanation: "Nick nói: 'a three-day eco-camp in Cuc Phuong National Park'."
        },
        {
          id: "g9-u5-m2",
          question: "What did Nick see while walking through the jungle at night?",
          options: ["Wild elephants", "Fireflies", "Monkeys", "Owls"],
          correctIndex: 1,
          explanation: "Nick nói: 'to spot fireflies!'."
        },
        {
          id: "g9-u5-m3",
          question: "Nick's embarrassing moment happened when a tiny frog jumped onto his sleeping bag.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Vì quên kéo khóa lều, một chú ếch nhỏ đã nhảy lên túi ngủ của Nick."
        },
        {
          id: "g9-u5-m4",
          question: "What was Hoa's most touching experience?",
          options: [
            "Climbing a mountain",
            "Singing by a campfire on her last primary school trip",
            "Winning a swimming race",
            "Visiting an ancient castle"
          ],
          correctIndex: 1,
          explanation: "Hoa nói: 'singing by a campfire on my last primary school trip'."
        }
      ],
      gapfill: [
        {
          id: "g9-u5-g1",
          prompt: "Walking through the dark jungle at night felt _____ and magical.",
          answers: ["exhilarating", "thrilling", "exciting"],
          explanation: "Nick mô tả: 'It felt exhilarating and magical'."
        },
        {
          id: "g9-u5-g2",
          prompt: "Nick forgot to zip his _____ properly.",
          answers: ["tent"],
          explanation: "Nick nói: 'I forgot to zip my tent properly'."
        },
        {
          id: "g9-u5-g3",
          prompt: "Experiences help teenagers grow more confident and _____.",
          answers: ["independent"],
          explanation: "Nick nói: 'more confident and independent'."
        },
        {
          id: "g9-u5-g4",
          prompt: "They want to collect more brilliant memories before finishing Grade _____.",
          answers: ["9", "nine"],
          explanation: "Hoa nói: 'before finishing Grade 9'."
        }
      ]
    },

    "g9-u6": {
      unitId: "g9-u6",
      title: "Unit 6: Vietnamese Lifestyle: Then and Now",
      subtitle: "So sánh nếp sống xưa và nay qua lời kể của ông",
      audioUrl: "audio/listening/g9-u6.mp3",
      transcript: [
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "Grandpa, what were living conditions like when you were a teenager fifty years ago?",
          vi: "Ông ơi, năm mươi năm trước khi ông còn là thiếu niên thì điều kiện sống thế nào ạ?"
        },
        {
          speaker: "Grandpa",
          voice: "en-GB-RyanNeural",
          en: "Life was much simpler then, Trang. Houses were built from natural materials like wood and bamboo, and we had no electronic devices.",
          vi: "Hồi đó cuộc sống đơn giản hơn nhiều cháu ạ. Nhà cửa làm từ vật liệu tự nhiên như gỗ và tre, và chẳng có thiết bị điện tử nào cả."
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "How did you study and communicate without smartphones or the Internet?",
          vi: "Không có điện thoại thông minh hay Internet thì ông học tập và liên lạc thế nào ạ?"
        },
        {
          speaker: "Grandpa",
          voice: "en-GB-RyanNeural",
          en: "We took notes carefully in paper notebooks, read printed books, and wrote letters to relatives far away.",
          vi: "Bọn ông ghi chép cẩn thận vào vở giấy, đọc sách in và viết thư tay cho họ hàng ở xa."
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "Did teenagers have much freedom of choice back then?",
          vi: "Hồi đó thanh thiếu niên có nhiều quyền tự do lựa chọn không ông?"
        },
        {
          speaker: "Grandpa",
          voice: "en-GB-RyanNeural",
          en: "Not really. Most children followed their parents' advice closely and helped support the family on the farm.",
          vi: "Không hẳn đâu. Phần lớn con cái nghe theo lời khuyên của cha mẹ và phụ giúp gia đình làm nông."
        },
        {
          speaker: "Trang",
          voice: "en-GB-SoniaNeural",
          en: "Today we have greater learning opportunities, and young people can express their style, even dye their hair or choose creative careers.",
          vi: "Ngày nay tụi cháu có nhiều cơ hội học tập hơn, và giới trẻ có thể thể hiện phong cách riêng, thậm chí nhuộm tóc hay chọn nghề sáng tạo."
        },
        {
          speaker: "Grandpa",
          voice: "en-GB-RyanNeural",
          en: "Yes, things have changed for the better! Still, family love and respect for teachers remain the same.",
          vi: "Đúng vậy, mọi thứ đã thay đổi theo chiều hướng tốt đẹp hơn! Tuy nhiên tình cảm gia đình và sự kính trọng thầy cô vẫn vẹn nguyên."
        }
      ],
      mcq: [
        {
          id: "g9-u6-m1",
          question: "What materials were houses built from when Grandpa was a teenager?",
          options: [
            "Steel and glass",
            "Wood and bamboo",
            "Plastic and metal",
            "Concrete and brick"
          ],
          correctIndex: 1,
          explanation: "Ông kể nhà cửa làm từ vật liệu tự nhiên như gỗ và tre ('wood and bamboo')."
        },
        {
          id: "g9-u6-m2",
          question: "How did Grandpa's generation communicate with relatives far away?",
          options: [
            "By voice message",
            "By email",
            "By writing letters",
            "By video call"
          ],
          correctIndex: 2,
          explanation: "Ông nói: 'wrote letters to relatives far away'."
        },
        {
          id: "g9-u6-m3",
          question: "Grandpa says teenagers fifty years ago had complete freedom of choice.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Khi Trang hỏi có nhiều tự do lựa chọn không, ông trả lời 'Not really'."
        },
        {
          id: "g9-u6-m4",
          question: "What does Grandpa say remains the same today?",
          options: [
            "Paper letters",
            "Bamboo houses",
            "Family love and respect for teachers",
            "Farm work"
          ],
          correctIndex: 2,
          explanation: "Ông nói: 'family love and respect for teachers remain the same'."
        }
      ],
      gapfill: [
        {
          id: "g9-u6-g1",
          prompt: "Fifty years ago, people had no _____ devices.",
          answers: ["electronic"],
          explanation: "Ông nói: 'we had no electronic devices'."
        },
        {
          id: "g9-u6-g2",
          prompt: "Students took _____ carefully in paper notebooks.",
          answers: ["notes"],
          explanation: "Ông kể: 'We took notes carefully in paper notebooks'."
        },
        {
          id: "g9-u6-g3",
          prompt: "Young people today have greater learning _____.",
          answers: ["opportunities", "opportunity"],
          explanation: "Trang nói: 'Today we have greater learning opportunities'."
        },
        {
          id: "g9-u6-g4",
          prompt: "Grandpa agrees that things have changed for the _____.",
          answers: ["better"],
          explanation: "Ông nói: 'things have changed for the better!'."
        }
      ]
    },

    "g9-u7": {
      unitId: "g9-u7",
      title: "Unit 7: Natural Wonders of the World",
      subtitle: "Kỳ quan thiên nhiên thế giới và quy tắc du lịch bền vững",
      audioUrl: "audio/listening/g9-u7.mp3",
      transcript: [
        {
          speaker: "Sarah",
          voice: "en-US-JennyNeural",
          en: "Which natural wonder of the world tops your bucket list, Nam?",
          vi: "Kỳ quan thiên nhiên nào của thế giới đứng đầu danh sách muốn đến của cậu thế Nam?"
        },
        {
          speaker: "Nam",
          voice: "en-US-GuyNeural",
          en: "The Grand Canyon in the USA! Its steep red cliffs and deep valley look breathtaking in photos.",
          vi: "Hẻm núi Grand Canyon ở Mỹ! Những vách đá đỏ dựng đứng và thung lũng sâu thẳm trông ngoạn mục lắm."
        },
        {
          speaker: "Sarah",
          voice: "en-US-JennyNeural",
          en: "I visited it with my parents two years ago! Watching the sunrise over the canyon rim was unforgettable.",
          vi: "Hai năm trước tớ đi cùng bố mẹ rồi! Ngắm bình minh trên vành đai hẻm núi thật khó quên."
        },
        {
          speaker: "Nam",
          voice: "en-US-GuyNeural",
          en: "Lucky you! What about snow-covered peaks or mountain ranges?",
          vi: "Cậu may mắn thật! Thế còn những đỉnh núi tuyết phủ hay các dãy núi thì sao?"
        },
        {
          speaker: "Sarah",
          voice: "en-US-JennyNeural",
          en: "I also dream of trekking near Mount Everest in the Himalayas, though the high mountain pass requires serious fitness.",
          vi: "Tớ cũng mơ được đi bộ đường dài gần đỉnh Everest ở dãy Himalaya, dù đèo núi cao đòi hỏi thể lực rất tốt."
        },
        {
          speaker: "Nam",
          voice: "en-US-GuyNeural",
          en: "In Viet Nam, we're proud of Son Doong Cave and Ha Long Bay's limestone islands.",
          vi: "Ở Việt Nam, tụi mình tự hào về hang Sơn Đoòng và các đảo đá vôi ở Vịnh Hạ Long."
        },
        {
          speaker: "Sarah",
          voice: "en-US-JennyNeural",
          en: "Right! Why does Son Doong limit the number of visitors every year?",
          vi: "Đúng rồi! Tại sao hang Sơn Đoòng lại giới hạn số lượng du khách mỗi năm thế?"
        },
        {
          speaker: "Nam",
          voice: "en-US-GuyNeural",
          en: "To protect the fragile cave ecosystem and prevent pollution from harming rare plants and animals inside.",
          vi: "Để bảo vệ hệ sinh thái hang động mong manh và ngăn ô nhiễm gây hại cho động thực vật quý hiếm bên trong."
        },
        {
          speaker: "Sarah",
          voice: "en-US-JennyNeural",
          en: "That's smart conservation. Every traveller should leave only footprints and take only photos!",
          vi: "Đó là cách bảo tồn thông minh. Mỗi du khách chỉ nên để lại dấu chân và mang về những bức ảnh thôi!"
        }
      ],
      mcq: [
        {
          id: "g9-u7-m1",
          question: "Which natural wonder tops Nam's bucket list?",
          options: ["Mount Everest", "The Grand Canyon", "Victoria Falls", "Great Barrier Reef"],
          correctIndex: 1,
          explanation: "Nam trả lời đầu tiên: 'The Grand Canyon in the USA!'."
        },
        {
          id: "g9-u7-m2",
          question: "When did Sarah visit the Grand Canyon?",
          options: ["Last month", "Last year", "Two years ago", "Five years ago"],
          correctIndex: 2,
          explanation: "Sarah nói: 'I visited it with my parents two years ago!'."
        },
        {
          id: "g9-u7-m3",
          question: "Son Doong Cave limits visitor numbers every year to protect its fragile ecosystem.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Nam giải thích việc giới hạn khách để bảo vệ hệ sinh thái hang động và tránh ô nhiễm."
        },
        {
          id: "g9-u7-m4",
          question: "What requires serious fitness according to Sarah?",
          options: [
            "Taking photos at sunrise",
            "Boating in Ha Long Bay",
            "Trekking through high mountain passes near Mount Everest",
            "Visiting sand dunes"
          ],
          correctIndex: 2,
          explanation: "Sarah nói: 'the high mountain pass requires serious fitness'."
        }
      ],
      gapfill: [
        {
          id: "g9-u7-g1",
          prompt: "The Grand Canyon has steep red _____ and a deep valley.",
          answers: ["cliffs", "cliff"],
          explanation: "Nam nói: 'Its steep red cliffs and deep valley'."
        },
        {
          id: "g9-u7-g2",
          prompt: "Sarah dreams of trekking near Mount Everest in the _____.",
          answers: ["himalayas"],
          explanation: "Sarah nói: 'near Mount Everest in the Himalayas'."
        },
        {
          id: "g9-u7-g3",
          prompt: "Limiting visitors prevents _____ from harming rare plants inside Son Doong.",
          answers: ["pollution"],
          explanation: "Nam nói: 'prevent pollution from harming rare plants and animals'."
        },
        {
          id: "g9-u7-g4",
          prompt: "Travellers should leave only footprints and take only _____.",
          answers: ["photos", "pictures"],
          explanation: "Sarah nói: 'leave only footprints and take only photos!'."
        }
      ]
    },

    "g9-u8": {
      unitId: "g9-u8",
      title: "Unit 8: Tourism",
      subtitle: "Du lịch sinh thái, ẩm thực và lên kế hoạch tự túc",
      audioUrl: "audio/listening/g9-u8.mp3",
      transcript: [
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Are you booking a package holiday or planning a self-guided trip to Da Nang, Tom?",
          vi: "Cậu định đặt tour trọn gói hay tự lên lịch trình đi Đà Nẵng thế Tom?"
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "A self-guided trip! I love using online apps to find cosy accommodation and plan my own itinerary.",
          vi: "Tự túc chứ! Tớ thích dùng ứng dụng trực tuyến để tìm chỗ ở ấm cúng và tự lên lịch trình riêng."
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "What kind of tourism interests you most?",
          vi: "Loại hình du lịch nào khiến cậu hứng thú nhất?"
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "Food tourism and ecotourism! I want to taste local seafood and explore Son Tra Nature Reserve without disturbing wildlife.",
          vi: "Du lịch ẩm thực và du lịch sinh thái! Tớ muốn thưởng thức hải sản địa phương và khám phá Khu bảo tồn Sơn Trà mà không làm phiền động vật hoang dã."
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Da Nang is an ideal destination for both domestic and international holidaymakers.",
          vi: "Đà Nẵng là điểm đến lý tưởng cho cả du khách trong nước lẫn quốc tế đấy."
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "True! Should I book my flight tickets early?",
          vi: "Đúng thế! Tớ có nên đặt vé máy bay sớm không?"
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Definitely, especially during the summer peak season when hotel prices rise quickly.",
          vi: "Chắc chắn rồi, nhất là vào mùa cao điểm hè khi giá khách sạn tăng nhanh."
        },
        {
          speaker: "Tom",
          voice: "en-GB-RyanNeural",
          en: "Thanks! I'll also stop by Hoi An Ancient Town nearby for some shopping tourism and lantern photos.",
          vi: "Cảm ơn nhé! Tớ cũng sẽ ghé Phố cổ Hội An gần đó để mua sắm và chụp ảnh đèn lồng."
        },
        {
          speaker: "Mai",
          voice: "en-GB-SoniaNeural",
          en: "Great plan! Don't forget to try Cao Lau noodles while you're in Hoi An.",
          vi: "Kế hoạch tuyệt vời! Đừng quên thử món mì Cao Lầu khi ở Hội An nhé."
        }
      ],
      mcq: [
        {
          id: "g9-u8-m1",
          question: "How is Tom planning his trip to Da Nang?",
          options: [
            "A package holiday",
            "A self-guided trip",
            "A school field trip",
            "A business trip"
          ],
          correctIndex: 1,
          explanation: "Tom nói ngay: 'A self-guided trip!'."
        },
        {
          id: "g9-u8-m2",
          question: "What two types of tourism interest Tom most?",
          options: [
            "Sports tourism and space tourism",
            "Food tourism and ecotourism",
            "Medical tourism and winter tourism",
            "Shopping tourism and adventure tourism"
          ],
          correctIndex: 1,
          explanation: "Tom nói: 'Food tourism and ecotourism!'."
        },
        {
          id: "g9-u8-m3",
          question: "Mai advises Tom to book flight tickets early because of the summer peak season.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Mai nhắc đặt vé sớm vì mùa cao điểm hè giá khách sạn tăng nhanh."
        },
        {
          id: "g9-u8-m4",
          question: "What dish does Mai recommend trying in Hoi An?",
          options: ["Pho", "Bun bo", "Cao Lau noodles", "Banh mi"],
          correctIndex: 2,
          explanation: "Mai dặn: 'Don't forget to try Cao Lau noodles while you're in Hoi An'."
        }
      ],
      gapfill: [
        {
          id: "g9-u8-g1",
          prompt: "Tom uses online apps to find cosy _____ and plan his itinerary.",
          answers: ["accommodation", "lodging", "hotels"],
          explanation: "Tom nói: 'to find cosy accommodation'."
        },
        {
          id: "g9-u8-g2",
          prompt: "Da Nang is an ideal _____ for domestic and international holidaymakers.",
          answers: ["destination"],
          explanation: "Mai nói: 'Da Nang is an ideal destination'."
        },
        {
          id: "g9-u8-g3",
          prompt: "During the summer _____ season, hotel prices rise quickly.",
          answers: ["peak", "high"],
          explanation: "Mai nói: 'during the summer peak season'."
        },
        {
          id: "g9-u8-g4",
          prompt: "Tom will visit Hoi An Ancient Town for shopping tourism and _____ photos.",
          answers: ["lantern", "lanterns"],
          explanation: "Tom nói: 'and lantern photos'."
        }
      ]
    },

    "g9-u9": {
      unitId: "g9-u9",
      title: "Unit 9: World Englishes",
      subtitle: "Các biến thể Tiếng Anh và cách giao tiếp tự tin",
      audioUrl: "audio/listening/g9-u9.mp3",
      transcript: [
        {
          speaker: "Minh",
          voice: "en-US-GuyNeural",
          en: "Hey Chloe, as an exchange student from Australia, did you notice any differences in English words here?",
          vi: "Này Chloe, là học sinh trao đổi từ Úc, cậu có thấy sự khác biệt nào về từ vựng Tiếng Anh ở đây không?"
        },
        {
          speaker: "Chloe",
          voice: "en-US-JennyNeural",
          en: "Yes! In school textbooks you learn British words like 'biscuit' or 'lorry', while Americans say 'cookie' and 'truck'.",
          vi: "Có chứ! Trong sách giáo khoa các cậu học từ Anh-Anh như 'biscuit' hay 'lorry', còn người Mỹ nói 'cookie' và 'truck'."
        },
        {
          speaker: "Minh",
          voice: "en-US-GuyNeural",
          en: "And Australians often say 'arvo' for afternoon! Sometimes it confuses me at first.",
          vi: "Còn người Úc hay nói 'arvo' thay cho afternoon nữa! Lúc đầu tớ hơi bối rối."
        },
        {
          speaker: "Chloe",
          voice: "en-US-JennyNeural",
          en: "Haha, every English-speaking country has its own variety of English! Yet speakers from London, Sydney, or Singapore still understand each other.",
          vi: "Haha, mỗi nước nói Tiếng Anh đều có biến thể riêng! Nhưng người nói từ London, Sydney hay Singapore vẫn hiểu nhau."
        },
        {
          speaker: "Minh",
          voice: "en-US-GuyNeural",
          en: "In Singapore, English is an official language, and many people are bilingual.",
          vi: "Ở Singapore, Tiếng Anh là ngôn ngữ chính thức, và nhiều người nói thông thạo hai thứ tiếng."
        },
        {
          speaker: "Chloe",
          voice: "en-US-JennyNeural",
          en: "Here in Viet Nam, English is taught as a foreign language, and your classmates speak it very clearly!",
          vi: "Ở Việt Nam, Tiếng Anh được dạy như ngoại ngữ, mà các bạn lớp cậu nói rất rõ ràng!"
        },
        {
          speaker: "Minh",
          voice: "en-US-GuyNeural",
          en: "Thank you! My goal is to become fluent and proficient enough to study abroad after high school.",
          vi: "Cảm ơn cậu! Mục tiêu của tớ là nói trôi chảy và thành thạo đủ để đi du học sau cấp ba."
        },
        {
          speaker: "Chloe",
          voice: "en-US-JennyNeural",
          en: "Keep listening to podcasts from different countries so you get used to various accents!",
          vi: "Hãy tiếp tục nghe podcast từ nhiều nước khác nhau để quen với đa dạng giọng điệu nhé!"
        }
      ],
      mcq: [
        {
          id: "g9-u9-m1",
          question: "Where is Chloe from?",
          options: ["Britain", "America", "Australia", "Singapore"],
          correctIndex: 2,
          explanation: "Minh gọi Chloe là 'an exchange student from Australia'."
        },
        {
          id: "g9-u9-m2",
          question: "What do Americans say instead of the British word 'lorry'?",
          options: ["Biscuit", "Truck", "Arvo", "Cookie"],
          correctIndex: 1,
          explanation: "Chloe nói: 'British words like biscuit or lorry, while Americans say cookie and truck'."
        },
        {
          id: "g9-u9-m3",
          question: "In Viet Nam, English is taught as an official first language.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Chloe nói ở Việt Nam Tiếng Anh được dạy như một ngoại ngữ ('a foreign language')."
        },
        {
          id: "g9-u9-m4",
          question: "What does Chloe suggest Minh listen to in order to get used to various accents?",
          options: ["Radio news only", "Podcasts from different countries", "Grammar lectures", "Pop songs"],
          correctIndex: 1,
          explanation: "Chloe khuyên: 'Keep listening to podcasts from different countries'."
        }
      ],
      gapfill: [
        {
          id: "g9-u9-g1",
          prompt: "Australians often use the word 'arvo' to mean _____.",
          answers: ["afternoon"],
          explanation: "Minh nói: 'Australians often say arvo for afternoon!'."
        },
        {
          id: "g9-u9-g2",
          prompt: "In Singapore, English is an _____ language.",
          answers: ["official"],
          explanation: "Minh nói: 'English is an official language'."
        },
        {
          id: "g9-u9-g3",
          prompt: "Many people in Singapore are _____ and speak two languages.",
          answers: ["bilingual"],
          explanation: "Minh nói: 'and many people are bilingual'."
        },
        {
          id: "g9-u9-g4",
          prompt: "Minh wants to become _____ and proficient in English.",
          answers: ["fluent"],
          explanation: "Minh nói: 'become fluent and proficient enough'."
        }
      ]
    },

    "g9-u10": {
      unitId: "g9-u10",
      title: "Unit 10: Planet Earth",
      subtitle: "Hệ sinh thái Trái Đất và bảo vệ đại dương",
      audioUrl: "audio/listening/g9-u10.mp3",
      transcript: [
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "I'm preparing a poster on Planet Earth for our Geography project, Anna. Did you know oceans cover over seventy percent of Earth's surface?",
          vi: "Tớ đang làm áp phích về Hành tinh Trái Đất cho dự án Địa lý đây Anna. Cậu có biết đại dương bao phủ hơn bảy mươi phần trăm bề mặt Trái Đất không?"
        },
        {
          speaker: "Anna",
          voice: "en-GB-SoniaNeural",
          en: "Yes! Those huge water bodies regulate our climate and provide food and oxygen for millions of species.",
          vi: "Biết chứ! Những vùng nước khổng lồ đó điều hòa khí hậu và cung cấp thức ăn cùng ô-xy cho hàng triệu loài."
        },
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "And Earth orbits the Sun at just the right distance so water stays liquid—not too hot like Venus, not frozen everywhere.",
          vi: "Và Trái Đất quay quanh Mặt Trời ở khoảng cách vừa chuẩn để nước ở thể lỏng—không quá nóng như Sao Kim, cũng không đóng băng toàn bộ."
        },
        {
          speaker: "Anna",
          voice: "en-GB-SoniaNeural",
          en: "What landforms are you highlighting on your poster?",
          vi: "Cậu sẽ làm nổi bật những dạng địa hình nào trên áp phích thế?"
        },
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "I'm comparing tropical rainforests near the equator with icy polar regions near the North and South Poles.",
          vi: "Tớ so sánh rừng mưa nhiệt đới gần đường xích đạo với vùng cực băng giá gần Bắc Cực và Nam Cực."
        },
        {
          speaker: "Anna",
          voice: "en-GB-SoniaNeural",
          en: "Great contrast! Sadly, rising temperatures are melting polar ice and threatening animals like polar bears and penguins.",
          vi: "Sự tương phản hay đấy! Đáng buồn là nhiệt độ tăng đang làm tan băng ở hai cực và đe dọa các loài như gấu Bắc Cực và chim cánh cụt."
        },
        {
          speaker: "Kien",
          voice: "en-GB-RyanNeural",
          en: "That's why our poster ends with three clear actions: save electricity, plant trees, and cut down on plastic waste!",
          vi: "Vì thế áp phích của tớ kết thúc bằng ba hành động rõ ràng: tiết kiệm điện, trồng cây và giảm rác thải nhựa!"
        },
        {
          speaker: "Anna",
          voice: "en-GB-SoniaNeural",
          en: "Perfect! Protecting nature balances the food chain across every continent.",
          vi: "Hoàn hảo! Bảo vệ thiên nhiên giúp cân bằng chuỗi thức ăn trên mọi châu lục."
        }
      ],
      mcq: [
        {
          id: "g9-u10-m1",
          question: "How much of Earth's surface do oceans cover?",
          options: ["Over 50%", "Over 60%", "Over 70%", "Over 80%"],
          correctIndex: 2,
          explanation: "Kiên nói đại dương bao phủ hơn bảy mươi phần trăm ('over seventy percent') bề mặt Trái Đất."
        },
        {
          id: "g9-u10-m2",
          question: "Why can water stay liquid on Earth?",
          options: [
            "Because Earth has many continents",
            "Because Earth orbits the Sun at the right distance",
            "Because oceans regulate wind",
            "Because there are no volcanoes"
          ],
          correctIndex: 1,
          explanation: "Kiên nói Trái Đất quay quanh Mặt Trời ở khoảng cách vừa chuẩn ('orbits the Sun at just the right distance')."
        },
        {
          id: "g9-u10-m3",
          question: "Tropical rainforests are located near the North and South Poles.",
          options: ["True", "False"],
          correctIndex: 1,
          explanation: "Sai. Rừng mưa nhiệt đới ở gần đường xích đạo ('near the equator'), còn vùng cực băng giá mới ở gần hai cực."
        },
        {
          id: "g9-u10-m4",
          question: "Which action is included at the end of Kien's poster?",
          options: [
            "Build bigger ships",
            "Cut down on plastic waste",
            "Move to Mars",
            "Hunt polar bears"
          ],
          correctIndex: 1,
          explanation: "Kiên liệt kê: 'save electricity, plant trees, and cut down on plastic waste!'."
        }
      ],
      gapfill: [
        {
          id: "g9-u10-g1",
          prompt: "Oceans are huge water bodies that regulate our _____.",
          answers: ["climate"],
          explanation: "Anna nói: 'regulate our climate'."
        },
        {
          id: "g9-u10-g2",
          prompt: "Tropical rainforests are found near the _____.",
          answers: ["equator"],
          explanation: "Kiên nói: 'tropical rainforests near the equator'."
        },
        {
          id: "g9-u10-g3",
          prompt: "Rising temperatures are melting polar _____.",
          answers: ["ice"],
          explanation: "Anna nói: 'melting polar ice'."
        },
        {
          id: "g9-u10-g4",
          prompt: "Protecting nature balances the food _____ across every continent.",
          answers: ["chain"],
          explanation: "Anna nói: 'balances the food chain'."
        }
      ]
    },

    "g9-u11": {
      unitId: "g9-u11",
      title: "Unit 11: Electronic Devices",
      subtitle: "Thiết bị điện tử hữu ích và cách dùng điều độ",
      audioUrl: "audio/listening/g9-u11.mp3",
      transcript: [
        {
          speaker: "Vy",
          voice: "en-US-JennyNeural",
          en: "Which electronic device do you use most for studying, Alex?",
          vi: "Thiết bị điện tử nào cậu dùng nhiều nhất cho việc học thế Alex?"
        },
        {
          speaker: "Alex",
          voice: "en-US-GuyNeural",
          en: "My lightweight laptop! I use it to type essays, join online quizzes, and create slide presentations.",
          vi: "Chiếc máy tính xách tay gọn nhẹ của tớ! Tớ dùng nó để gõ bài luận, làm trắc nghiệm trực tuyến và tạo bài thuyết trình."
        },
        {
          speaker: "Vy",
          voice: "en-US-JennyNeural",
          en: "Me too, though I also love my e-reader for reading English novels without hurting my eyes.",
          vi: "Tớ cũng vậy, dù tớ còn rất thích máy đọc sách điện tử để đọc tiểu thuyết Tiếng Anh mà không bị mỏi mắt."
        },
        {
          speaker: "Alex",
          voice: "en-US-GuyNeural",
          en: "Smart choice! My parents just bought a robotic vacuum cleaner last month, and it saves us thirty minutes of chores every day.",
          vi: "Lựa chọn thông minh đấy! Tháng trước bố mẹ tớ mới mua rô bốt hút bụi, giúp cả nhà tiết kiệm ba mươi phút làm việc nhà mỗi ngày."
        },
        {
          speaker: "Vy",
          voice: "en-US-JennyNeural",
          en: "Awesome! Our school's design club even got a 3D printer to make plastic models for science projects.",
          vi: "Tuyệt quá! Câu lạc bộ thiết kế của trường mình còn có máy in 3D để tạo mô hình nhựa cho các dự án khoa học nữa."
        },
        {
          speaker: "Alex",
          voice: "en-US-GuyNeural",
          en: "That's super cool! Still, my mum insists I keep my smartphone out of my bedroom at night.",
          vi: "Siêu ngầu luôn! Tuy vậy, mẹ tớ vẫn yêu cầu tớ không mang điện thoại thông minh vào phòng ngủ ban đêm."
        },
        {
          speaker: "Vy",
          voice: "en-US-JennyNeural",
          en: "Same here! Too much screen time before sleep ruins our rest and lowers focus the next day.",
          vi: "Tớ cũng thế! Nhìn màn hình quá lâu trước khi ngủ làm hỏng giấc ngủ và giảm tập trung vào hôm sau."
        },
        {
          speaker: "Alex",
          voice: "en-US-GuyNeural",
          en: "Right! Electronic devices are great tools as long as we control them, not let them control us.",
          vi: "Đúng rồi! Thiết bị điện tử là công cụ tuyệt vời miễn là chúng ta kiểm soát chúng, chứ không để chúng kiểm soát mình."
        }
      ],
      mcq: [
        {
          id: "g9-u11-m1",
          question: "Which device does Alex use most for studying?",
          options: ["His smartwatch", "His lightweight laptop", "His e-reader", "His camcorder"],
          correctIndex: 1,
          explanation: "Alex trả lời: 'My lightweight laptop!'."
        },
        {
          id: "g9-u11-m2",
          question: "Why does Vy like her e-reader?",
          options: [
            "It can clean the floor",
            "It prints 3D models",
            "She can read English novels without hurting her eyes",
            "It records videos"
          ],
          correctIndex: 2,
          explanation: "Vy nói: 'for reading English novels without hurting my eyes'."
        },
        {
          id: "g9-u11-m3",
          question: "The robotic vacuum cleaner saves Alex's family 30 minutes of chores every day.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Alex nói rô bốt hút bụi giúp tiết kiệm ba mươi phút làm việc nhà mỗi ngày."
        },
        {
          id: "g9-u11-m4",
          question: "What rule does Alex's mum set for his smartphone at night?",
          options: [
            "Keep it under the pillow",
            "Keep it out of his bedroom",
            "Use it for 2 hours",
            "Turn up the volume"
          ],
          correctIndex: 1,
          explanation: "Alex nói mẹ yêu cầu cậu để điện thoại ngoài phòng ngủ ('keep my smartphone out of my bedroom at night')."
        }
      ],
      gapfill: [
        {
          id: "g9-u11-g1",
          prompt: "Alex uses his laptop to type essays and create slide _____.",
          answers: ["presentations", "presentation"],
          explanation: "Alex nói: 'create slide presentations'."
        },
        {
          id: "g9-u11-g2",
          prompt: "The school's design club uses a _____ printer to make plastic models.",
          answers: ["3d"],
          explanation: "Vy nói: 'got a 3D printer to make plastic models'."
        },
        {
          id: "g9-u11-g3",
          prompt: "Too much _____ time before sleep ruins our rest.",
          answers: ["screen"],
          explanation: "Vy nói: 'Too much screen time before sleep'."
        },
        {
          id: "g9-u11-g4",
          prompt: "We should control electronic _____, not let them control us.",
          answers: ["devices", "device"],
          explanation: "Alex kết luận: 'as long as we control them'."
        }
      ]
    },

    "g9-u12": {
      unitId: "g9-u12",
      title: "Unit 12: Career Choices",
      subtitle: "Định hướng nghề nghiệp sau tốt nghiệp THCS",
      audioUrl: "audio/listening/g9-u12.mp3",
      transcript: [
        {
          speaker: "Teacher",
          voice: "en-GB-SoniaNeural",
          en: "Graduation is getting closer, Duc! Have you thought about your future career path yet?",
          vi: "Ngày tốt nghiệp sắp tới gần rồi Đức ơi! Em đã nghĩ về con đường nghề nghiệp tương lai chưa?"
        },
        {
          speaker: "Duc",
          voice: "en-GB-RyanNeural",
          en: "Yes, Miss! I love coding and solving logic puzzles, so I hope to become a software engineer.",
          vi: "Rồi ạ! Em thích lập trình và giải đố logic, nên em hy vọng sẽ trở thành kỹ sư phần mềm."
        },
        {
          speaker: "Teacher",
          voice: "en-GB-SoniaNeural",
          en: "That suits your strengths in Maths and IT! Will you attend high school and then university?",
          vi: "Nghề đó rất hợp với thế mạnh Toán và Tin học của em! Em sẽ học cấp ba rồi lên đại học chứ?"
        },
        {
          speaker: "Duc",
          voice: "en-GB-RyanNeural",
          en: "That's my plan—to earn a computer science degree. What about students who prefer hands-on skills?",
          vi: "Đó là kế hoạch của em—lấy bằng khoa học máy tính. Thế còn các bạn thích kỹ năng thực hành thì sao ạ?"
        },
        {
          speaker: "Teacher",
          voice: "en-GB-SoniaNeural",
          en: "They can choose a vocational college to gain practical training and a professional certificate faster.",
          vi: "Các bạn có thể chọn trường nghề để được đào tạo thực hành và nhận chứng chỉ nghề nhanh hơn."
        },
        {
          speaker: "Duc",
          voice: "en-GB-RyanNeural",
          en: "My cousin went to a vocational college to train as a mechanic, and now he runs a busy repair shop!",
          vi: "Anh họ em đã học trường nghề để làm thợ cơ khí, và giờ anh ấy mở hẳn một tiệm sửa chữa đông khách!"
        },
        {
          speaker: "Teacher",
          voice: "en-GB-SoniaNeural",
          en: "Wonderful! Remember that a wise career choice depends on three things: your passion, your abilities, and job demand.",
          vi: "Tuyệt vời! Hãy nhớ một lựa chọn nghề nghiệp sáng suốt phụ thuộc vào ba yếu tố: đam mê, năng lực của em và nhu cầu việc làm."
        },
        {
          speaker: "Duc",
          voice: "en-GB-RyanNeural",
          en: "And strong communication skills plus English will be valuable in any job!",
          vi: "Và kỹ năng giao tiếp tốt cộng với Tiếng Anh sẽ hữu ích trong mọi công việc ạ!"
        },
        {
          speaker: "Teacher",
          voice: "en-GB-SoniaNeural",
          en: "Exactly! Keep working hard and stay curious—you have a bright future ahead.",
          vi: "Chính xác! Hãy tiếp tục chăm chỉ và luôn ham học hỏi—tương lai tươi sáng đang chờ em phía trước."
        }
      ],
      mcq: [
        {
          id: "g9-u12-m1",
          question: "What career does Duc hope to pursue?",
          options: ["A surgeon", "A mechanic", "A software engineer", "A designer"],
          correctIndex: 2,
          explanation: "Đức nói: 'I hope to become a software engineer'."
        },
        {
          id: "g9-u12-m2",
          question: "Why might some students choose a vocational college?",
          options: [
            "To avoid all exams",
            "To gain practical training and a certificate faster",
            "To study abroad immediately",
            "To become doctors"
          ],
          correctIndex: 1,
          explanation: "Cô giáo nói trường nghề giúp học sinh 'gain practical training and a professional certificate faster'."
        },
        {
          id: "g9-u12-m3",
          question: "Duc's cousin trained at a vocational college and now runs a repair shop.",
          options: ["True", "False"],
          correctIndex: 0,
          explanation: "Đúng. Anh họ Đức học thợ cơ khí ở trường nghề và giờ mở tiệm sửa chữa đông khách."
        },
        {
          id: "g9-u12-m4",
          question: "According to the teacher, a wise career choice depends on passion, abilities, and what else?",
          options: ["Salary only", "Parents' friends", "Job demand", "School location"],
          correctIndex: 2,
          explanation: "Cô giáo liệt kê 3 yếu tố: 'your passion, your abilities, and job demand'."
        }
      ],
      gapfill: [
        {
          id: "g9-u12-g1",
          prompt: "Duc loves coding and solving _____ puzzles.",
          answers: ["logic"],
          explanation: "Đức nói: 'coding and solving logic puzzles'."
        },
        {
          id: "g9-u12-g2",
          prompt: "Duc plans to go to university to earn a computer science _____.",
          answers: ["degree"],
          explanation: "Đức nói: 'to earn a computer science degree'."
        },
        {
          id: "g9-u12-g3",
          prompt: "Vocational colleges help students get a professional _____ faster.",
          answers: ["certificate"],
          explanation: "Cô nói: 'and a professional certificate faster'."
        },
        {
          id: "g9-u12-g4",
          prompt: "Strong communication skills and _____ are valuable in any job.",
          answers: ["english"],
          explanation: "Đức nói: 'strong communication skills plus English will be valuable in any job!'."
        }
      ]
    }
  };

  const PART2_DATA = {
    "g9-u1": {
      title: "Bài nghe 2: Thông báo Tham quan Làng Gốm Biên Hòa",
      audioUrl: "audio/listening/g9-u1-p2.mp3",
      transcript: [
        { speaker: "Guide", voice: "en-US-JennyNeural", en: "Welcome, Grade 9 students, to our traditional pottery workshop in Bien Hoa!", vi: "Chào mừng các em học sinh Khối 9 đến với xưởng gốm truyền thống tại Biên Hòa!" },
        { speaker: "Guide", voice: "en-US-JennyNeural", en: "Bien Hoa ceramics have been famous for over a century for their distinctive speckled green glaze.", vi: "Gốm Biên Hòa nổi tiếng hơn một thế kỷ nhờ lớp men xanh trổ bông đặc trưng." },
        { speaker: "Guide", voice: "en-US-JennyNeural", en: "This morning, master artisan Mr. Hai will demonstrate how to shape a clay vase on a spinning wheel.", vi: "Sáng nay, nghệ nhân bậc thầy chú Hai sẽ trình diễn cách vuốt bình đất sét trên bàn xoay." },
        { speaker: "Guide", voice: "en-US-JennyNeural", en: "Afterwards, each student can paint a small ceramic mug, which will be fired in the kiln and delivered to your school next Friday.", vi: "Sau đó, mỗi học sinh được vẽ một chiếc cốc gốm nhỏ, nung trong lò và gửi về trường các em thứ Sáu tuần tới." },
        { speaker: "Guide", voice: "en-US-JennyNeural", en: "Please wear the aprons provided so your uniforms stay clean while you explore this proud local heritage!", vi: "Các em hãy đeo tạp dề đã chuẩn bị sẵn để đồng phục luôn sạch sẽ khi khám phá di sản địa phương đáng tự hào này nhé!" }
      ],
      mcq: [
        { id: "g9-u1-p2-m1", question: "What are Bien Hoa ceramics famous for?", options: ["Red brick tiles", "Their distinctive speckled green glaze", "Wooden frames", "Silk patterns"], correctIndex: 1, explanation: "'famous for over a century for their distinctive speckled green glaze'." },
        { id: "g9-u1-p2-m2", question: "What will master artisan Mr. Hai demonstrate?", options: ["Painting silk lanterns", "Weaving conical hats", "Shaping a clay vase on a spinning wheel", "Carving bamboo"], correctIndex: 2, explanation: "'demonstrate how to shape a clay vase on a spinning wheel'." },
        { id: "g9-u1-p2-m3", question: "When will the painted ceramic mugs be delivered to the school?", options: ["This afternoon", "Tomorrow", "Next Friday", "Next month"], correctIndex: 2, explanation: "'delivered to your school next Friday'." }
      ],
      gapfill: [
        { id: "g9-u1-p2-g1", prompt: "Bien Hoa ceramics have been famous for over a _____.", answers: ["century"], explanation: "'famous for over a century'." },
        { id: "g9-u1-p2-g2", prompt: "The mugs will be fired in the _____.", answers: ["kiln"], explanation: "'fired in the kiln'." },
        { id: "g9-u1-p2-g3", prompt: "Students should wear _____ to keep uniforms clean.", answers: ["aprons"], explanation: "'wear the aprons provided'." }
      ]
    },
    "g9-u2": {
      title: "Bài nghe 2: Thông báo hành khách trên Tuyến Metro số 1",
      audioUrl: "audio/listening/g9-u2-p2.mp3",
      transcript: [
        { speaker: "Announcer", voice: "en-GB-SoniaNeural", en: "Welcome aboard Ho Chi Minh City Metro Line 1, heading from Ben Thanh Station to Suoi Tien Terminal.", vi: "Chào mừng quý khách lên Tuyến Metro số 1 TP.HCM, đi từ Ga Bến Thành đến Bến cuối Suối Tiên." },
        { speaker: "Announcer", voice: "en-GB-SoniaNeural", en: "Our next stop is Opera House Station, where passengers can transfer to electric city buses.", vi: "Trạm tiếp theo là Ga Nhà hát Thành phố, nơi hành khách có thể trung chuyển sang xe buýt điện nội đô." },
        { speaker: "Announcer", voice: "en-GB-SoniaNeural", en: "During peak hours from 7 to 9 a.m., trains arrive every eight minutes to help commuters avoid road congestion.", vi: "Vào giờ cao điểm từ 7 đến 9 giờ sáng, tàu chạy mỗi tám phút một chuyến giúp hành khách tránh ùn tắc đường bộ." },
        { speaker: "Announcer", voice: "en-GB-SoniaNeural", en: "Please remember not to eat or drink inside the train carriages, and offer priority seats to elderly passengers and pregnant women.", vi: "Quý khách vui lòng không ăn uống trong toa tàu và nhường ghế ưu tiên cho người cao tuổi, phụ nữ mang thai." },
        { speaker: "Announcer", voice: "en-GB-SoniaNeural", en: "Thank you for choosing clean public transport to make our city greener and more liveable!", vi: "Cảm ơn quý khách đã chọn giao thông công cộng sạch để thành phố chúng ta xanh và đáng sống hơn!" }
      ],
      mcq: [
        { id: "g9-u2-p2-m1", question: "What is the next stop announced on the train?", options: ["Ben Thanh Station", "Opera House Station", "Suoi Tien Terminal", "Airport Station"], correctIndex: 1, explanation: "'Our next stop is Opera House Station'." },
        { id: "g9-u2-p2-m2", question: "How often do trains arrive during morning peak hours?", options: ["Every 5 minutes", "Every 8 minutes", "Every 15 minutes", "Every 30 minutes"], correctIndex: 1, explanation: "'trains arrive every eight minutes'." },
        { id: "g9-u2-p2-m3", question: "What is NOT allowed inside the train carriages?", options: ["Reading books", "Listening with earphones", "Eating or drinking", "Carrying backpacks"], correctIndex: 2, explanation: "'remember not to eat or drink inside the train carriages'." }
      ],
      gapfill: [
        { id: "g9-u2-p2-g1", prompt: "Passengers can transfer to electric city _____.", answers: ["buses"], explanation: "'transfer to electric city buses'." },
        { id: "g9-u2-p2-g2", prompt: "Offer _____ seats to elderly passengers.", answers: ["priority"], explanation: "'offer priority seats to elderly passengers'." },
        { id: "g9-u2-p2-g3", prompt: "Public transport makes the city greener and more _____.", answers: ["liveable", "livable"], explanation: "'greener and more liveable'." }
      ]
    },
    "g9-u3": {
      title: "Bài nghe 2: Podcast Bí quyết Ôn thi Vào 10 Khỏe mạnh",
      audioUrl: "audio/listening/g9-u3-p2.mp3",
      transcript: [
        { speaker: "Host", voice: "en-US-GuyNeural", en: "Welcome to Teen Wellness Podcast! Today we're talking about staying healthy during Grade 9 exam season.", vi: "Chào mừng đến với Podcast Sức khỏe Tuổi teen! Hôm nay chúng ta bàn về cách giữ sức khỏe mùa thi Lớp 9." },
        { speaker: "Host", voice: "en-US-GuyNeural", en: "First, avoid cramming all night; if you revise forty-five minutes a day per subject, your memory retains far more.", vi: "Thứ nhất, tránh học nhồi nhét thâu đêm; nếu ôn 45 phút mỗi ngày cho mỗi môn, trí nhớ sẽ lưu giữ nhiều hơn hẳn." },
        { speaker: "Host", voice: "en-US-GuyNeural", en: "Second, spend twenty minutes exercising outdoors every afternoon—even a brisk walk lowers anxiety and boosts mood.", vi: "Thứ hai, dành hai mươi phút vận động ngoài trời mỗi chiều — chỉ cần đi bộ nhanh cũng giảm lo âu và cải thiện tâm trạng." },
        { speaker: "Host", voice: "en-US-GuyNeural", en: "Third, choose brain-friendly snacks like nuts, bananas, and yoghurt instead of sugary energy drinks.", vi: "Thứ ba, chọn đồ ăn nhẹ tốt cho não như các loại hạt, chuối và sữa chua thay vì nước tăng lực nhiều đường." },
        { speaker: "Host", voice: "en-US-GuyNeural", en: "Take care of both your body and your mind, and you will walk into the exam room feeling confident!", vi: "Hãy chăm sóc cả cơ thể lẫn tinh thần, và bạn sẽ bước vào phòng thi đầy tự tin!" }
      ],
      mcq: [
        { id: "g9-u3-p2-m1", question: "How long per subject each day does the host suggest revising?", options: ["20 minutes", "30 minutes", "45 minutes", "90 minutes"], correctIndex: 2, explanation: "'if you revise forty-five minutes a day per subject'." },
        { id: "g9-u3-p2-m2", question: "What benefit does a 20-minute outdoor brisk walk bring?", options: ["It replaces sleep", "It lowers anxiety and boosts mood", "It makes exams shorter", "It cures colds"], correctIndex: 1, explanation: "'even a brisk walk lowers anxiety and boosts mood'." },
        { id: "g9-u3-p2-m3", question: "What should students avoid drinking during exam prep?", options: ["Plain water", "Milk", "Sugary energy drinks", "Fresh juice"], correctIndex: 2, explanation: "'instead of sugary energy drinks'." }
      ],
      gapfill: [
        { id: "g9-u3-p2-g1", prompt: "Avoid _____ all night before an exam.", answers: ["cramming"], explanation: "'avoid cramming all night'." },
        { id: "g9-u3-p2-g2", prompt: "Brain-friendly snacks include _____, bananas, and yoghurt.", answers: ["nuts"], explanation: "'nuts, bananas, and yoghurt'." },
        { id: "g9-u3-p2-g3", prompt: "Care for body and mind to feel _____ in the exam room.", answers: ["confident"], explanation: "'walk into the exam room feeling confident'." }
      ]
    },
    "g9-u4": {
      title: "Bài nghe 2: Thuyết minh Bảo tàng Ký ức Hà Nội Xưa",
      audioUrl: "audio/listening/g9-u4-p2.mp3",
      transcript: [
        { speaker: "Curator", voice: "en-GB-RyanNeural", en: "Welcome to our special exhibition, 'Memories of Old Ha Noi', showcasing daily life from the 1960s to the 1980s.", vi: "Chào mừng quý khách đến triển lãm đặc biệt 'Ký ức Hà Nội Xưa', tái hiện đời sống thường nhật từ thập niên 1960 đến 1980." },
        { speaker: "Curator", voice: "en-GB-RyanNeural", en: "In Gallery One, you can see vintage bicycles, hand-painted movie posters, and an electric tram bell that once rang across the Old Quarter.", vi: "Tại Phòng 1, quý khách sẽ thấy xe đạp cổ, áp phích phim vẽ tay và chiếc chuông tàu điện từng vang khắp Phố Cổ." },
        { speaker: "Curator", voice: "en-GB-RyanNeural", en: "In Gallery Two, visitors can listen to audio recordings of grandparents sharing how families used to gather around one black-and-white TV.", vi: "Tại Phòng 2, khách tham quan có thể nghe bản ghi âm các ông bà kể chuyện cả xóm từng quây quần xem chung một chiếc ti vi đen trắng." },
        { speaker: "Curator", voice: "en-GB-RyanNeural", en: "Every Sunday at 10 a.m., we also host traditional folk games for teenagers in the museum courtyard.", vi: "Mỗi sáng Chủ nhật lúc 10 giờ, chúng tôi còn tổ chức trò chơi dân gian cho thanh thiếu niên tại sân bảo tàng." },
        { speaker: "Curator", voice: "en-GB-RyanNeural", en: "Admission is completely free for students showing their school ID card.", vi: "Vé vào cửa hoàn toàn miễn phí cho học sinh xuất trình thẻ học sinh." }
      ],
      mcq: [
        { id: "g9-u4-p2-m1", question: "Which decades does the exhibition cover?", options: ["1920s to 1940s", "1960s to 1980s", "1990s to 2010s", "1800s to 1900s"], correctIndex: 1, explanation: "'showcasing daily life from the 1960s to the 1980s'." },
        { id: "g9-u4-p2-m2", question: "What can visitors listen to in Gallery Two?", options: ["Rock concerts", "Audio recordings of grandparents sharing memories", "Radio weather reports", "Foreign lectures"], correctIndex: 1, explanation: "'audio recordings of grandparents sharing how families used to gather...'." },
        { id: "g9-u4-p2-m3", question: "How can students enter the exhibition for free?", options: ["By coming at night", "By showing their school ID card", "By bringing a bicycle", "By booking a year early"], correctIndex: 1, explanation: "'free for students showing their school ID card'." }
      ],
      gapfill: [
        { id: "g9-u4-p2-g1", prompt: "Gallery One displays an electric _____ bell from the Old Quarter.", answers: ["tram"], explanation: "'an electric tram bell that once rang across the Old Quarter'." },
        { id: "g9-u4-p2-g2", prompt: "Families used to watch one black-and-white _____ together.", answers: ["tv", "television"], explanation: "'one black-and-white TV'." },
        { id: "g9-u4-p2-g3", prompt: "Folk games are hosted every Sunday at _____ a.m.", answers: ["10", "ten"], explanation: "'Every Sunday at 10 a.m.'." }
      ]
    },
    "g9-u5": {
      title: "Bài nghe 2: Chia sẻ về Trại Hè Lãnh Đạo Trẻ",
      audioUrl: "audio/listening/g9-u5-p2.mp3",
      transcript: [
        { speaker: "An", voice: "en-US-JennyNeural", en: "Last July, I attended a four-day Youth Leadership Camp in Vung Tau, and it was the best experience I have ever had.", vi: "Tháng Bảy năm ngoái mình tham gia Trại Hè Lãnh Đạo Trẻ bốn ngày ở Vũng Tàu, và đó là trải nghiệm tuyệt nhất mình từng có." },
        { speaker: "An", voice: "en-US-JennyNeural", en: "On day one, we had to hand in our smartphones and work in teams of six with students we had never met before.", vi: "Ngày đầu tiên chúng mình phải nộp điện thoại và làm việc theo nhóm sáu người với những bạn chưa từng quen biết." },
        { speaker: "An", voice: "en-US-JennyNeural", en: "Our biggest challenge was building a raft from bamboo poles and ropes, then paddling it safely across a calm bay.", vi: "Thử thách lớn nhất là tự kết bè bằng tre và dây thừng, rồi chèo an toàn qua một vịnh nước êm." },
        { speaker: "An", voice: "en-US-JennyNeural", en: "Even though our raft tipped over twice during practice, nobody blamed anyone; we laughed, fixed the knots, and succeeded!", vi: "Dù bè bị lật hai lần khi tập, chẳng ai đổ lỗi cho nhau; cả nhóm cùng cười, buộc lại nút dây và đã thành công!" },
        { speaker: "An", voice: "en-US-JennyNeural", en: "Since returning home, I have stayed close friends with my teammates and felt much braver facing new challenges.", vi: "Từ khi về nhà, mình vẫn giữ tình bạn thân với cả đội và thấy dũng cảm hơn hẳn trước mọi thử thách mới." }
      ],
      mcq: [
        { id: "g9-u5-p2-m1", question: "How long was the Youth Leadership Camp in Vung Tau?", options: ["Two days", "Three days", "Four days", "One week"], correctIndex: 2, explanation: "'attended a four-day Youth Leadership Camp in Vung Tau'." },
        { id: "g9-u5-p2-m2", question: "What did students have to hand in on day one?", options: ["Their passports", "Their smartphones", "Their cameras", "Their books"], correctIndex: 1, explanation: "'we had to hand in our smartphones'." },
        { id: "g9-u5-p2-m3", question: "How did the team react when their raft tipped over twice?", options: ["They argued loudly", "They quit the challenge", "They laughed, fixed the knots, and succeeded", "They asked for a motorboat"], correctIndex: 2, explanation: "'nobody blamed anyone; we laughed, fixed the knots, and succeeded!'." }
      ],
      gapfill: [
        { id: "g9-u5-p2-g1", prompt: "Students worked in teams of _____.", answers: ["six", "6"], explanation: "'work in teams of six'." },
        { id: "g9-u5-p2-g2", prompt: "They built a raft from _____ poles and ropes.", answers: ["bamboo"], explanation: "'from bamboo poles and ropes'." },
        { id: "g9-u5-p2-g3", prompt: "An now feels much _____ facing new challenges.", answers: ["braver"], explanation: "'felt much braver facing new challenges'." }
      ]
    },
    "g9-u6": {
      title: "Bài nghe 2: Phỏng vấn ngắn về Lối sống Gia đình Xưa và Nay",
      audioUrl: "audio/listening/g9-u6-p2.mp3",
      transcript: [
        { speaker: "Grandpa", voice: "en-GB-RyanNeural", en: "When I was a boy in the 1970s, life in our village was much simpler than it is today.", vi: "Khi ông còn nhỏ vào thập niên 1970, cuộc sống ở làng giản dị hơn ngày nay rất nhiều." },
        { speaker: "Grandpa", voice: "en-GB-RyanNeural", en: "Eight of us—grandparents, parents, and four children—lived together in an extended family and shared every single meal.", vi: "Tám người chúng tôi — ông bà, bố mẹ và bốn anh em — sống chung trong một đại gia đình và dùng chung mọi bữa cơm." },
        { speaker: "Grandpa", voice: "en-GB-RyanNeural", en: "Back then, we had no smartphones or air conditioners, so neighbours sat outside on woven mats chatting under the moonlight.", vi: "Hồi đó không có điện thoại thông minh hay máy lạnh, nên hàng xóm trải chiếu ngồi ngoài sân trò chuyện dưới ánh trăng." },
        { speaker: "Grandpa", voice: "en-GB-RyanNeural", en: "Today, I admire how modern teenagers are independent and can learn languages online from anywhere in the world.", vi: "Ngày nay, ông rất khâm phục các cháu thiếu niên hiện đại tự lập và có thể học ngoại ngữ trực tuyến từ khắp thế giới." },
        { speaker: "Grandpa", voice: "en-GB-RyanNeural", en: "My only wish is that busy families still put away their phones at dinner to talk and listen to one another.", vi: "Ước muốn duy nhất của ông là các gia đình bận rộn vẫn cất điện thoại trong bữa tối để trò chuyện và lắng nghe nhau." }
      ],
      mcq: [
        { id: "g9-u6-p2-m1", question: "How many people lived in the speaker's extended family in the 1970s?", options: ["Four", "Six", "Eight", "Ten"], correctIndex: 2, explanation: "'Eight of us—grandparents, parents, and four children—lived together'." },
        { id: "g9-u6-p2-m2", question: "What does the grandfather admire about modern teenagers?", options: ["Their expensive phones", "They are independent and can learn languages online", "They stay up late", "They live in tall flats"], correctIndex: 1, explanation: "'admire how modern teenagers are independent and can learn languages online'." },
        { id: "g9-u6-p2-m3", question: "What is the grandfather's only wish for busy families today?", options: ["To move back to the village", "To put away phones at dinner to talk and listen to each other", "To buy bigger TVs", "To stop using the internet"], correctIndex: 1, explanation: "'put away their phones at dinner to talk and listen to one another'." }
      ],
      gapfill: [
        { id: "g9-u6-p2-g1", prompt: "Neighbours used to sit outside on woven _____.", answers: ["mats"], explanation: "'sat outside on woven mats'." },
        { id: "g9-u6-p2-g2", prompt: "Modern teenagers are more _____.", answers: ["independent"], explanation: "'modern teenagers are independent'." },
        { id: "g9-u6-p2-g3", prompt: "Grandpa hopes families talk and listen at _____.", answers: ["dinner"], explanation: "'put away their phones at dinner'." }
      ]
    },
    "g9-u7": {
      title: "Bài nghe 2: Hướng dẫn Bảo tồn tại Vịnh Hạ Long",
      audioUrl: "audio/listening/g9-u7-p2.mp3",
      transcript: [
        { speaker: "Captain", voice: "en-GB-SoniaNeural", en: "Good morning, passengers, and welcome aboard our eco-cruise through Ha Long Bay, a UNESCO World Natural Heritage Site!", vi: "Chào buổi sáng quý khách và chào mừng lên du thuyền sinh thái tham quan Vịnh Hạ Long — Di sản Thiên nhiên Thế giới UNESCO!" },
        { speaker: "Captain", voice: "en-GB-SoniaNeural", en: "Today we will sail past hundreds of majestic limestone islands and stop at Sung Sot Cave and Luon Cave for kayaking.", vi: "Hôm nay chúng ta sẽ đi qua hàng trăm đảo đá vôi hùng vĩ và dừng ở Hang Sửng Sốt cùng Hang Luồn để chèo kayak." },
        { speaker: "Captain", voice: "en-GB-SoniaNeural", en: "As part of the bay's green policy, single-use plastic bottles are banned on all tourist boats.", vi: "Theo chính sách xanh của vịnh, chai nhựa dùng một lần bị cấm trên tất cả các tàu du lịch." },
        { speaker: "Captain", voice: "en-GB-SoniaNeural", en: "You will find chilled filtered water in glass pitchers on every deck, and please never throw food or litter into the emerald water.", vi: "Quý khách sẽ thấy nước lọc mát trong bình thủy tinh ở mỗi boong tàu, và xin tuyệt đối không ném thức ăn hay rác xuống làn nước xanh ngọc." },
        { speaker: "Captain", voice: "en-GB-SoniaNeural", en: "Thank you for helping us protect this breathtaking natural wonder for future generations!", vi: "Cảm ơn quý khách đã chung tay bảo vệ kỳ quan thiên nhiên ngoạn mục này cho thế hệ tương lai!" }
      ],
      mcq: [
        { id: "g9-u7-p2-m1", question: "Where will passengers stop for kayaking?", options: ["Cat Ba Island", "Luon Cave", "Son Doong Cave", "Phu Quoc"], correctIndex: 1, explanation: "'stop at Sung Sot Cave and Luon Cave for kayaking'." },
        { id: "g9-u7-p2-m2", question: "What is banned on all tourist boats in Ha Long Bay?", options: ["Cameras", "Single-use plastic bottles", "Sunhats", "Glass pitchers"], correctIndex: 1, explanation: "'single-use plastic bottles are banned on all tourist boats'." },
        { id: "g9-u7-p2-m3", question: "How is drinking water provided on the eco-cruise?", options: ["In plastic cups", "In glass pitchers on every deck", "In metal cans", "Only at the harbour"], correctIndex: 1, explanation: "'chilled filtered water in glass pitchers on every deck'." }
      ],
      gapfill: [
        { id: "g9-u7-p2-g1", prompt: "The cruise sails past majestic _____ islands.", answers: ["limestone"], explanation: "'majestic limestone islands'." },
        { id: "g9-u7-p2-g2", prompt: "Never throw food or _____ into the emerald water.", answers: ["litter"], explanation: "'never throw food or litter into the emerald water'." },
        { id: "g9-u7-p2-g3", prompt: "Ha Long Bay is a UNESCO World Natural _____ Site.", answers: ["heritage"], explanation: "'a UNESCO World Natural Heritage Site'." }
      ]
    },
    "g9-u8": {
      title: "Bài nghe 2: Thông báo Khởi hành Tour Du lịch Sinh thái",
      audioUrl: "audio/listening/g9-u8-p2.mp3",
      transcript: [
        { speaker: "Tour Guide", voice: "en-US-GuyNeural", en: "Good morning, travellers! Here is the itinerary for our two-day eco-tour to Cat Tien National Park.", vi: "Chào buổi sáng quý du khách! Đây là lịch trình tour sinh thái hai ngày đến Vườn Quốc gia Cát Tiên." },
        { speaker: "Tour Guide", voice: "en-US-GuyNeural", en: "Our coach leaves Bien Hoa at 6:30 a.m. and arrives at the park ferry dock around 9:15.", vi: "Xe khách rời Biên Hòa lúc 6 giờ 30 sáng và tới bến phà vườn quốc gia khoảng 9 giờ 15." },
        { speaker: "Tour Guide", voice: "en-US-GuyNeural", en: "After checking into our eco-lodges, we will cycle five kilometres to Crocodile Lake with a local ranger who knows every bird call.", vi: "Sau khi nhận phòng nhà nghỉ sinh thái, chúng ta sẽ đạp xe năm ki-lô-mét tới Bàu Sấu cùng kiểm lâm địa phương am hiểu mọi tiếng chim." },
        { speaker: "Tour Guide", voice: "en-US-GuyNeural", en: "In the evening, join our night safari by open-top jeep to spot deer and wild civets under the stars.", vi: "Buổi tối, hãy tham gia chuyến tham quan rừng đêm bằng xe jeep mui trần để ngắm nai và cầy hoang dã dưới bầu trời sao." },
        { speaker: "Tour Guide", voice: "en-US-GuyNeural", en: "Don't forget long-sleeved clothes, sturdy walking shoes, and insect repellent!", vi: "Đừng quên quần áo dài tay, giày đi bộ chắc chắn và thuốc chống côn trùng nhé!" }
      ],
      mcq: [
        { id: "g9-u8-p2-m1", question: "How long is the eco-tour to Cat Tien National Park?", options: ["One day", "Two days", "Three days", "Five days"], correctIndex: 1, explanation: "'our two-day eco-tour to Cat Tien National Park'." },
        { id: "g9-u8-p2-m2", question: "How will the group travel to Crocodile Lake?", options: ["By boat", "By cycling five kilometres", "By helicopter", "By motorbike"], correctIndex: 1, explanation: "'we will cycle five kilometres to Crocodile Lake'." },
        { id: "g9-u8-p2-m3", question: "What vehicle is used for the evening night safari?", options: ["A bus", "A ferry", "An open-top jeep", "A train"], correctIndex: 2, explanation: "'join our night safari by open-top jeep'." }
      ],
      gapfill: [
        { id: "g9-u8-p2-g1", prompt: "The coach leaves Bien Hoa at _____ a.m.", answers: ["6:30"], explanation: "'leaves Bien Hoa at 6:30 a.m.'." },
        { id: "g9-u8-p2-g2", prompt: "Guests will stay in _____.", answers: ["eco-lodges", "eco lodges"], explanation: "'checking into our eco-lodges'." },
        { id: "g9-u8-p2-g3", prompt: "Remember to pack long-sleeved clothes and insect _____.", answers: ["repellent"], explanation: "'and insect repellent'." }
      ]
    },
    "g9-u9": {
      title: "Bài nghe 2: Chia sẻ Cách Học Tiếng Anh Toàn Cầu Hiệu Quả",
      audioUrl: "audio/listening/g9-u9-p2.mp3",
      transcript: [
        { speaker: "Mentor", voice: "en-GB-SoniaNeural", en: "Hi Grade 9 learners! Many students ask me why native speakers sound so different across countries.", vi: "Chào các bạn học sinh Khối 9! Nhiều bạn hỏi cô vì sao người bản ngữ ở các nước lại có giọng khác nhau đến vậy." },
        { speaker: "Mentor", voice: "en-GB-SoniaNeural", en: "Whether you hear British, American, Australian, or Singaporean English, they are all valid varieties of World Englishes.", vi: "Dù bạn nghe tiếng Anh-Anh, Anh-Mỹ, Anh-Úc hay Anh-Singapore, tất cả đều là những biến thể hợp lệ của Tiếng Anh toàn cầu." },
        { speaker: "Mentor", voice: "en-GB-SoniaNeural", en: "To train your ears for exams and real travel, spend ten minutes each day listening to short podcasts from different countries.", vi: "Để luyện tai cho kỳ thi và du lịch thực tế, hãy dành mười phút mỗi ngày nghe podcast ngắn từ nhiều quốc gia khác nhau." },
        { speaker: "Mentor", voice: "en-GB-SoniaNeural", en: "When you meet an unfamiliar phrase, try guessing its meaning from context before looking it up in a learner's dictionary.", vi: "Khi gặp cụm từ lạ, hãy thử đoán nghĩa qua ngữ cảnh trước khi tra từ điển dành cho người học." },
        { speaker: "Mentor", voice: "en-GB-SoniaNeural", en: "Speak clearly, stay curious, and enjoy connecting with the world through English!", vi: "Hãy nói rõ ràng, giữ sự tò mò và tận hưởng niềm vui kết nối thế giới qua Tiếng Anh!" }
      ],
      mcq: [
        { id: "g9-u9-p2-m1", question: "How many minutes a day does the mentor recommend listening to diverse podcasts?", options: ["Five minutes", "Ten minutes", "Thirty minutes", "Sixty minutes"], correctIndex: 1, explanation: "'spend ten minutes each day listening to short podcasts from different countries'." },
        { id: "g9-u9-p2-m2", question: "What should learners do FIRST when they meet an unfamiliar phrase?", options: ["Skip the whole text", "Guess its meaning from context", "Translate word by word", "Ask a friend immediately"], correctIndex: 1, explanation: "'try guessing its meaning from context before looking it up'." },
        { id: "g9-u9-p2-m3", question: "What is the mentor's attitude toward Australian or Singaporean English?", options: ["They are incorrect", "They are too hard", "They are all valid varieties of World Englishes", "Only British English matters"], correctIndex: 2, explanation: "'they are all valid varieties of World Englishes'." }
      ],
      gapfill: [
        { id: "g9-u9-p2-g1", prompt: "Different countries have valid _____ of World Englishes.", answers: ["varieties"], explanation: "'valid varieties of World Englishes'." },
        { id: "g9-u9-p2-g2", prompt: "Guess unfamiliar phrases from _____ first.", answers: ["context"], explanation: "'guessing its meaning from context'." },
        { id: "g9-u9-p2-g3", prompt: "Look up new words in a learner's _____.", answers: ["dictionary"], explanation: "'looking it up in a learner's dictionary'." }
      ]
    },
    "g9-u10": {
      title: "Bài nghe 2: Thông điệp Ngày Trái Đất tại Trường",
      audioUrl: "audio/listening/g9-u10-p2.mp3",
      transcript: [
        { speaker: "Speaker", voice: "en-GB-RyanNeural", en: "Happy Earth Day, everyone! Every April 22nd, over one billion people across 190 countries unite to protect Planet Earth.", vi: "Chúc mừng Ngày Trái Đất mọi người! Mỗi ngày 22 tháng 4, hơn một tỷ người tại 190 quốc gia cùng chung tay bảo vệ Hành tinh Trái Đất." },
        { speaker: "Speaker", voice: "en-GB-RyanNeural", en: "Our planet, which is the only known world supporting rich life, faces urgent threats from deforestation and ocean plastic.", vi: "Hành tinh của chúng ta — thế giới duy nhất được biết có sự sống phong phú — đang đối mặt mối đe dọa cấp bách từ nạn phá rừng và rác thải nhựa đại dương." },
        { speaker: "Speaker", voice: "en-GB-RyanNeural", en: "This afternoon, our school's Eco-Club is planting one hundred native trees along the sports field to create shade and absorb carbon dioxide.", vi: "Chiều nay, Câu lạc bộ Sinh thái trường ta sẽ trồng một trăm cây bản địa dọc sân thể thao để tạo bóng mát và hấp thụ CO2." },
        { speaker: "Speaker", voice: "en-GB-RyanNeural", en: "We are also collecting old textbooks and notebooks to recycle into fresh paper for the new school year.", vi: "Chúng ta cũng thu gom sách giáo khoa và vở cũ để tái chế thành giấy mới cho năm học tới." },
        { speaker: "Speaker", voice: "en-GB-RyanNeural", en: "Remember: every tree planted and every bottle recycled helps preserve Earth's delicate ecological balance!", vi: "Hãy nhớ: mỗi cây được trồng và mỗi chai được tái chế đều góp phần gìn giữ cân bằng sinh thái mong manh của Trái Đất!" }
      ],
      mcq: [
        { id: "g9-u10-p2-m1", question: "When is Earth Day celebrated every year?", options: ["March 22nd", "April 22nd", "May 22nd", "June 5th"], correctIndex: 1, explanation: "'Every April 22nd, over one billion people across 190 countries unite'." },
        { id: "g9-u10-p2-m2", question: "How many native trees is the school Eco-Club planting this afternoon?", options: ["Fifty", "One hundred", "One hundred and ninety", "Two hundred"], correctIndex: 1, explanation: "'planting one hundred native trees along the sports field'." },
        { id: "g9-u10-p2-m3", question: "What will the collected old textbooks and notebooks be used for?", options: ["Sold online", "Recycled into fresh paper", "Burned for heat", "Used for origami"], correctIndex: 1, explanation: "'to recycle into fresh paper for the new school year'." }
      ],
      gapfill: [
        { id: "g9-u10-p2-g1", prompt: "Over one billion people across _____ countries celebrate Earth Day.", answers: ["190"], explanation: "'across 190 countries'." },
        { id: "g9-u10-p2-g2", prompt: "Trees create shade and absorb carbon _____.", answers: ["dioxide"], explanation: "'absorb carbon dioxide'." },
        { id: "g9-u10-p2-g3", prompt: "Small actions help preserve Earth's ecological _____.", answers: ["balance"], explanation: "'Earth's delicate ecological balance'." }
      ]
    },
    "g9-u11": {
      title: "Bài nghe 2: Tư vấn Chọn Máy tính bảng Học tập tại Cửa hàng",
      audioUrl: "audio/listening/g9-u11-p2.mp3",
      transcript: [
        { speaker: "Advisor", voice: "en-US-JennyNeural", en: "Welcome to TechSmart Store! If you are a Grade 9 student looking for a study tablet, let me recommend our EcoTab 10.", vi: "Chào mừng đến với Cửa hàng TechSmart! Nếu bạn là học sinh Lớp 9 đang tìm máy tính bảng học tập, để tôi giới thiệu mẫu EcoTab 10 nhé." },
        { speaker: "Advisor", voice: "en-US-JennyNeural", en: "It weighs only 450 grams, making it ultra-portable to carry between home and extra classes.", vi: "Máy chỉ nặng 450 gam, cực kỳ gọn nhẹ để mang theo giữa nhà và lớp học thêm." },
        { speaker: "Advisor", voice: "en-US-JennyNeural", en: "Its anti-glare eye-care screen reduces blue light, and the battery lasts up to twelve hours on a single charge.", vi: "Màn hình chống chói bảo vệ mắt giúp giảm ánh sáng xanh, và pin dùng tới mười hai giờ chỉ sau một lần sạc." },
        { speaker: "Advisor", voice: "en-US-JennyNeural", en: "The box includes a smooth digital stylus for taking Maths notes and comes with an eighteen-month warranty.", vi: "Trong hộp có sẵn bút cảm ứng mượt để ghi chép Toán và đi kèm bảo hành mười tám tháng." },
        { speaker: "Advisor", voice: "en-US-JennyNeural", en: "We also suggest bringing in any old broken devices for our free e-waste recycling bin near the entrance!", vi: "Chúng tôi cũng khuyến khích bạn mang các thiết bị cũ hỏng bỏ vào thùng tái chế rác thải điện tử miễn phí gần cửa vào!" }
      ],
      mcq: [
        { id: "g9-u11-p2-m1", question: "How much does the EcoTab 10 weigh?", options: ["250 grams", "450 grams", "650 grams", "1 kilogram"], correctIndex: 1, explanation: "'It weighs only 450 grams'." },
        { id: "g9-u11-p2-m2", question: "How long does the battery last on a single charge?", options: ["Up to 6 hours", "Up to 8 hours", "Up to 12 hours", "Up to 18 hours"], correctIndex: 2, explanation: "'the battery lasts up to twelve hours on a single charge'." },
        { id: "g9-u11-p2-m3", question: "How long is the warranty for the EcoTab 10?", options: ["Six months", "Twelve months", "Eighteen months", "Twenty-four months"], correctIndex: 2, explanation: "'comes with an eighteen-month warranty'." }
      ],
      gapfill: [
        { id: "g9-u11-p2-g1", prompt: "Its anti-glare screen reduces _____ light.", answers: ["blue"], explanation: "'reduces blue light'." },
        { id: "g9-u11-p2-g2", prompt: "The box includes a smooth digital _____.", answers: ["stylus"], explanation: "'includes a smooth digital stylus'." },
        { id: "g9-u11-p2-g3", prompt: "There is a free _____ recycling bin near the entrance.", answers: ["e-waste", "ewaste"], explanation: "'our free e-waste recycling bin near the entrance'." }
      ]
    },
    "g9-u12": {
      title: "Bài nghe 2: Thông báo Ngày hội Tư vấn Hướng nghiệp Khối 9",
      audioUrl: "audio/listening/g9-u12-p2.mp3",
      transcript: [
        { speaker: "Counsellor", voice: "en-US-GuyNeural", en: "Attention, Grade 9 students and parents! Next Sunday morning, our school is hosting Career Orientation Day from 8 to 11:30 a.m.", vi: "Các em học sinh Khối 9 và phụ huynh chú ý! Sáng Chủ nhật tới trường ta tổ chức Ngày hội Định hướng Nghề nghiệp từ 8 đến 11 giờ 30 sáng." },
        { speaker: "Counsellor", voice: "en-US-GuyNeural", en: "In the main hall, guest speakers—including a software engineer, a pediatric nurse, and a hotel chef—will share their real career journeys.", vi: "Tại hội trường chính, các diễn giả khách mời — gồm kỹ sư phần mềm, điều dưỡng nhi và bếp trưởng khách sạn — sẽ chia sẻ hành trình nghề nghiệp thực tế." },
        { speaker: "Counsellor", voice: "en-US-GuyNeural", en: "Representatives from both public high schools and vocational colleges will answer questions about entrance exams and practical training.", vi: "Đại diện từ cả trường THPT công lập lẫn trường cao đẳng nghề sẽ giải đáp thắc mắc về kỳ thi tuyển sinh và đào tạo thực hành." },
        { speaker: "Counsellor", voice: "en-US-GuyNeural", en: "Every student can also take a free ten-minute personality quiz at Booth A to discover careers that fit their strengths.", vi: "Mỗi học sinh còn có thể làm bài trắc nghiệm tính cách mười phút miễn phí tại Gian hàng A để khám phá nghề phù hợp thế mạnh." },
        { speaker: "Counsellor", voice: "en-US-GuyNeural", en: "Come prepared with your questions so you can plan your future with confidence!", vi: "Hãy chuẩn bị sẵn câu hỏi để tự tin hoạch định tương lai của mình nhé!" }
      ],
      mcq: [
        { id: "g9-u12-p2-m1", question: "When is Career Orientation Day taking place?", options: ["Next Saturday morning", "Next Sunday morning", "Tomorrow afternoon", "Next Friday evening"], correctIndex: 1, explanation: "'Next Sunday morning, our school is hosting Career Orientation Day'." },
        { id: "g9-u12-p2-m2", question: "Which guest speaker is NOT mentioned?", options: ["A software engineer", "A pediatric nurse", "A hotel chef", "A pilot"], correctIndex: 3, explanation: "Ba khách mời gồm kỹ sư phần mềm, điều dưỡng nhi và bếp trưởng khách sạn; phi công ('pilot') không được nhắc tới." },
        { id: "g9-u12-p2-m3", question: "What can students do at Booth A?", options: ["Buy textbooks", "Take a free ten-minute personality quiz", "Apply for a job", "Watch a movie"], correctIndex: 1, explanation: "'take a free ten-minute personality quiz at Booth A'." }
      ],
      gapfill: [
        { id: "g9-u12-p2-g1", prompt: "The event runs from 8 to _____ a.m.", answers: ["11:30"], explanation: "'from 8 to 11:30 a.m.'." },
        { id: "g9-u12-p2-g2", prompt: "Both public high schools and _____ colleges will attend.", answers: ["vocational"], explanation: "'public high schools and vocational colleges'." },
        { id: "g9-u12-p2-g3", prompt: "The quiz helps students discover careers fitting their _____.", answers: ["strengths"], explanation: "'careers that fit their strengths'." }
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
