(function (global) {
  "use strict";

  const READING_DATA = {
    "g7-u1": {
      unitId: "g7-u1",
      title: "Unit 1: Hobbies",
      subtitle: "Đọc điền từ & Đọc hiểu về sở thích của học sinh",
      cloze: {
        title: "Part 1: Cloze Test — Gardening as a Hobby",
        passage: "Many students enjoy indoor hobbies, (1) _____ I love gardening in my free time. Gardening belongs to the group of doing things and teaches us to be (2) _____. Every morning, I water the flowers and check for insects on the leaves. My grandfather taught me how to plant tomatoes and herbs (3) _____ small pots on our balcony. Watching a tiny seed grow into a green plant makes me feel very (4) _____. Besides, my family gets fresh vegetables to cook dinner every week. I think gardening is a wonderful hobby (5) _____ brings both joy and health.",
        questions: [
          { id: "g7u1-c1", blank: 1, options: ["but", "so", "or", "because"], correctIndex: 0, explanation: "Hai vế tương phản (nhiều bạn thích sở thích trong nhà — nhưng tôi thích làm vườn) dùng 'but'." },
          { id: "g7u1-c2", blank: 2, options: ["patient", "noisy", "angry", "bored"], correctIndex: 0, explanation: "Làm vườn dạy tính kiên nhẫn: 'patient'." },
          { id: "g7u1-c3", blank: 3, options: ["at", "in", "on", "under"], correctIndex: 1, explanation: "Trồng cây trong chậu nhỏ: 'in small pots'." },
          { id: "g7u1-c4", blank: 4, options: ["tired", "sad", "proud", "nervous"], correctIndex: 2, explanation: "Nhìn hạt giống lớn lên khiến tôi thấy rất tự hào: 'proud'." },
          { id: "g7u1-c5", blank: 5, options: ["who", "where", "when", "that"], correctIndex: 3, explanation: "Đại từ quan hệ thay cho vật 'hobby' dùng 'that'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Building Dollhouses",
        paragraphs: [
          "Trang is a seventh-grade student in Da Nang, and she has an unusual hobby: building miniature dollhouses. She started this hobby two years ago after watching a short craft video online.",
          "To make a dollhouse, Trang uses cardboard, glue, coloured paper, and small pieces of wood. She spends about an hour every evening designing tiny beds, tables, and curtains. Her father helps her cut the thick wood safely.",
          "Trang says the hobby improves her creativity and helps her relax after studying hard. Last month, she won first prize at her school's Creative Club exhibition with a traditional Vietnamese stilt house model. In the future, she wants to become an architect."
        ],
        questions: [
          { id: "g7u1-q1", question: "What is Trang's unusual hobby?", options: ["Collecting stamps", "Building miniature dollhouses", "Painting landscapes", "Making origami birds"], correctIndex: 1, evidence: "she has an unusual hobby: building miniature dollhouses.", explanation: "Đoạn 1 nêu rõ sở thích của Trang là làm nhà búp bê thu nhỏ." },
          { id: "g7u1-q2", question: "When did Trang start her hobby?", options: ["Last month", "One year ago", "Two years ago", "Five years ago"], correctIndex: 2, evidence: "She started this hobby two years ago after watching a short craft video online.", explanation: "Cô bé bắt đầu từ hai năm trước." },
          { id: "g7u1-q3", question: "Who helps Trang cut the thick wood?", options: ["Her mother", "Her teacher", "Her brother", "Her father"], correctIndex: 3, evidence: "Her father helps her cut the thick wood safely.", explanation: "Bố cô bé giúp cắt gỗ dày an toàn." },
          { id: "g7u1-q4", question: "What model helped Trang win first prize?", options: ["A modern flat", "A traditional Vietnamese stilt house", "A tree house", "A school library"], correctIndex: 1, evidence: "she won first prize at her school's Creative Club exhibition with a traditional Vietnamese stilt house model.", explanation: "Mô hình nhà sàn truyền thống Việt Nam giúp cô bé đoạt giải nhất." },
          { id: "g7u1-q5", question: "What job does Trang want to do in the future?", options: ["A craft teacher", "A painter", "An architect", "A doctor"], correctIndex: 2, evidence: "In the future, she wants to become an architect.", explanation: "Câu cuối: cô bé muốn trở thành kiến trúc sư." }
        ]
      }
    },
    "g7-u2": {
      unitId: "g7-u2",
      title: "Unit 2: Healthy Living",
      subtitle: "Đọc điền từ & Đọc hiểu về lối sống lành mạnh",
      cloze: {
        title: "Part 1: Cloze Test — Simple Habits for Good Health",
        passage: "Staying healthy is not difficult if you build good daily habits. First, you should eat plenty (1) _____ fresh fruit and colourful vegetables because they give you vitamins. Try to avoid fast food and sweetened drinks, (2) _____ they contain too much fat and sugar. Second, drink enough water every day and (3) _____ at least eight hours of sleep each night. When you sleep well, your brain works better at school. Finally, spend at least thirty minutes doing outdoor (4) _____ such as cycling or jogging. Remember to wear suncream when it is sunny to protect your (5) _____.",
        questions: [
          { id: "g7u2-c1", blank: 1, options: ["of", "in", "for", "with"], correctIndex: 0, explanation: "Cụm từ 'plenty of' (nhiều)." },
          { id: "g7u2-c2", blank: 2, options: ["so", "but", "because", "or"], correctIndex: 2, explanation: "Giải thích lý do tránh đồ ăn nhanh dùng 'because'." },
          { id: "g7u2-c3", blank: 3, options: ["get", "do", "make", "play"], correctIndex: 0, explanation: "Cụm cố định 'get enough/eight hours of sleep'." },
          { id: "g7u2-c4", blank: 4, options: ["subjects", "activities", "meals", "lessons"], correctIndex: 1, explanation: "Đạp xe và chạy bộ là các hoạt động ngoài trời: 'outdoor activities'." },
          { id: "g7u2-c5", blank: 5, options: ["teeth", "skin", "hair", "ears"], correctIndex: 1, explanation: "Kem chống nắng bảo vệ làn da: 'skin'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — The Japanese Diet",
        paragraphs: [
          "Japanese people are famous for living long and healthy lives. One of the main reasons is their balanced diet, which includes a lot of fish, tofu, rice, and green vegetables.",
          "Unlike many Western meals that use heavy cream or butter, Japanese dishes are often steamed or boiled. People also eat small portions and stop eating when they feel about eighty percent full. This habit prevents them from gaining extra weight.",
          "In addition, Japanese people walk or cycle to work and school every day. Drinking unsweetened green tea instead of sugary soda also helps protect their hearts."
        ],
        questions: [
          { id: "g7u2-q1", question: "What is one main reason Japanese people live long lives?", options: ["They eat lots of fast food", "Their balanced diet", "They sleep ten hours a day", "They never drink tea"], correctIndex: 1, evidence: "One of the main reasons is their balanced diet, which includes a lot of fish, tofu, rice, and green vegetables.", explanation: "Chế độ ăn cân bằng là một lý do chính." },
          { id: "g7u2-q2", question: "How are Japanese dishes often cooked?", options: ["Deep-fried in oil", "Covered in butter", "Steamed or boiled", "Baked with sugar"], correctIndex: 2, evidence: "Japanese dishes are often steamed or boiled.", explanation: "Món ăn Nhật thường được hấp hoặc luộc." },
          { id: "g7u2-q3", question: "When do Japanese people usually stop eating?", options: ["When the plate is empty", "When they feel 50% full", "When they feel about 80% full", "When they feel completely full"], correctIndex: 2, evidence: "People also eat small portions and stop eating when they feel about eighty percent full.", explanation: "Họ dừng ăn khi thấy no khoảng 80%." },
          { id: "g7u2-q4", question: "How do many Japanese people travel to work and school?", options: ["By motorbike", "By walking or cycling", "By taxi", "By plane"], correctIndex: 1, evidence: "In addition, Japanese people walk or cycle to work and school every day.", explanation: "Họ đi bộ hoặc đạp xe hằng ngày." },
          { id: "g7u2-q5", question: "What drink helps protect their hearts?", options: ["Sugary soda", "Sweet milk tea", "Unsweetened green tea", "Cold coffee"], correctIndex: 2, evidence: "Drinking unsweetened green tea instead of sugary soda also helps protect their hearts.", explanation: "Trà xanh không đường giúp bảo vệ tim mạch." }
        ]
      }
    },
    "g7-u3": {
      unitId: "g7-u3",
      title: "Unit 3: Community Service",
      subtitle: "Đọc điền từ & Đọc hiểu về hoạt động thiện nguyện",
      cloze: {
        title: "Part 1: Cloze Test — Our School Volunteer Club",
        passage: "Last month, our school started a volunteer club to help people in our local (1) _____. Every Saturday morning, twenty students meet at the school gate to pick (2) _____ plastic litter around the neighbourhood park. We also collect old textbooks, notebooks, and warm clothes to (3) _____ to children in mountainous areas. Some older students visit a nearby nursing home to read newspapers and talk to the (4) _____ people there. Doing volunteer work makes us feel happy because we can make a positive (5) _____ to society.",
        questions: [
          { id: "g7u3-c1", blank: 1, options: ["community", "holiday", "classroom", "festival"], correctIndex: 0, explanation: "'local community' nghĩa là cộng đồng địa phương." },
          { id: "g7u3-c2", blank: 2, options: ["on", "up", "at", "in"], correctIndex: 1, explanation: "Cụm động từ 'pick up' (nhặt lên)." },
          { id: "g7u3-c3", blank: 3, options: ["buy", "sell", "donate", "borrow"], correctIndex: 2, explanation: "Quyên góp cho trẻ em vùng cao dùng 'donate'." },
          { id: "g7u3-c4", blank: 4, options: ["elderly", "tiny", "busy", "noisy"], correctIndex: 0, explanation: "Người cao tuổi ở viện dưỡng lão là 'elderly people'." },
          { id: "g7u3-c5", blank: 5, options: ["mistake", "difference", "problem", "noise"], correctIndex: 1, explanation: "Cụm cố định 'make a positive difference' (tạo ra sự khác biệt tích cực)." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Green Summer in Binh Thuan",
        paragraphs: [
          "Every summer, a group of high school and secondary students in Binh Thuan joins the Green Summer campaign. Last July, they spent five days helping a small coastal village.",
          "In the mornings, the volunteers cleaned two kilometres of beach and planted more than three hundred young trees along the sandy road. In the afternoons, they tutored primary school children in English and Maths for free.",
          "At the end of the week, the villagers cooked a simple seafood meal to thank the students. Minh, one of the volunteers, said that although the work was tiring under the hot sun, it was the most meaningful week of his summer holiday."
        ],
        questions: [
          { id: "g7u3-q1", question: "How long did the volunteers stay in the coastal village?", options: ["Two days", "Three days", "Five days", "Two weeks"], correctIndex: 2, evidence: "Last July, they spent five days helping a small coastal village.", explanation: "Họ đã dành năm ngày giúp ngôi làng ven biển." },
          { id: "g7u3-q2", question: "How many trees did they plant?", options: ["Over 200", "More than 300", "About 50", "Exactly 100"], correctIndex: 1, evidence: "planted more than three hundred young trees along the sandy road.", explanation: "Họ trồng hơn 300 cây non." },
          { id: "g7u3-q3", question: "What did the volunteers do in the afternoons?", options: ["Cleaned the beach", "Cooked seafood", "Tutored primary children in English and Maths", "Built houses"], correctIndex: 2, evidence: "In the afternoons, they tutored primary school children in English and Maths for free.", explanation: "Buổi chiều họ dạy kèm Tiếng Anh và Toán miễn phí cho trẻ tiểu học." },
          { id: "g7u3-q4", question: "How did the villagers thank the students?", options: ["By giving them money", "By cooking a simple seafood meal", "By buying them books", "By singing songs"], correctIndex: 1, evidence: "the villagers cooked a simple seafood meal to thank the students.", explanation: "Người dân làng nấu một bữa hải sản giản dị để cảm ơn." },
          { id: "g7u3-q5", question: "How did Minh feel about the week?", options: ["Bored", "Angry", "It was the most meaningful week of his summer", "He wanted to go home early"], correctIndex: 2, evidence: "it was the most meaningful week of his summer holiday.", explanation: "Minh thấy đây là tuần lễ ý nghĩa nhất kỳ nghỉ hè." }
        ]
      }
    },
    "g7-u4": {
      unitId: "g7-u4",
      title: "Unit 4: Music and Arts",
      subtitle: "Đọc điền từ & Đọc hiểu về âm nhạc và nghệ thuật",
      cloze: {
        title: "Part 1: Cloze Test — Water Puppetry",
        passage: "Water puppetry is a unique traditional art (1) _____ of Viet Nam. It began in the 11th century in the villages of the Red River Delta. The puppets are made (2) _____ light wood and painted in bright colours. During a show, the stage is a large pool of water, and the puppeteers stand (3) _____ a bamboo screen to control the puppets with long rods. The stories are usually about rural life, farming, and folk tales, accompanied (4) _____ traditional Vietnamese music. Today, tourists from all over the world enjoy watching this (5) _____ performance in Ha Noi.",
        questions: [
          { id: "g7u4-c1", blank: 1, options: ["form", "book", "game", "sport"], correctIndex: 0, explanation: "'art form' nghĩa là loại hình nghệ thuật." },
          { id: "g7u4-c2", blank: 2, options: ["in", "of", "at", "for"], correctIndex: 1, explanation: "Cấu trúc 'be made of' (được làm từ chất liệu gì)." },
          { id: "g7u4-c3", blank: 3, options: ["behind", "above", "under", "between"], correctIndex: 0, explanation: "Nghệ nhân đứng sau màn tre: 'behind a bamboo screen'." },
          { id: "g7u4-c4", blank: 4, options: ["to", "with", "by", "on"], correctIndex: 2, explanation: "Cụm bị động 'accompanied by' (đi kèm với âm nhạc)." },
          { id: "g7u4-c5", blank: 5, options: ["boring", "amazing", "noisy", "heavy"], correctIndex: 1, explanation: "Màn trình diễn tuyệt vời: 'amazing performance'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Our School Music Festival",
        paragraphs: [
          "Last Friday evening, our school held its annual Music and Arts Festival in the main hall. Students from all grades prepared songs, dances, and paintings for three weeks.",
          "The highlight of the evening was a folk music performance by Class 7A. They played the bamboo flute and the monochord, which sounded just as sweet as a professional band. After that, the Art Club displayed forty watercolour paintings of Vietnamese landscapes.",
          "Everyone cheered loudly when the festival ended. Our music teacher said that arts are not as difficult as people think; they simply need passion and daily practice."
        ],
        questions: [
          { id: "g7u4-q1", question: "Where was the Music and Arts Festival held?", options: ["In the school yard", "In the main hall", "In the library", "At a theatre"], correctIndex: 1, evidence: "our school held its annual Music and Arts Festival in the main hall.", explanation: "Lễ hội được tổ chức tại hội trường chính." },
          { id: "g7u4-q2", question: "How long did students prepare for the festival?", options: ["One week", "Two weeks", "Three weeks", "One month"], correctIndex: 2, evidence: "Students from all grades prepared songs, dances, and paintings for three weeks.", explanation: "Học sinh chuẩn bị trong ba tuần." },
          { id: "g7u4-q3", question: "Which instruments did Class 7A play?", options: ["Piano and guitar", "Drums and violin", "Bamboo flute and monochord", "Saxophone and trumpet"], correctIndex: 2, evidence: "They played the bamboo flute and the monochord, which sounded just as sweet as a professional band.", explanation: "Lớp 7A chơi sáo trúc và đàn bầu." },
          { id: "g7u4-q4", question: "How many watercolour paintings did the Art Club display?", options: ["Twenty", "Thirty", "Forty", "Fifty"], correctIndex: 2, evidence: "the Art Club displayed forty watercolour paintings of Vietnamese landscapes.", explanation: "Câu lạc bộ Mỹ thuật trưng bày 40 bức tranh màu nước." },
          { id: "g7u4-q5", question: "According to the music teacher, what do arts need?", options: ["Expensive tools", "Passion and daily practice", "A big stage", "A professional band"], correctIndex: 1, evidence: "they simply need passion and daily practice.", explanation: "Cô giáo nói nghệ thuật chỉ cần đam mê và luyện tập hằng ngày." }
        ]
      }
    },
    "g7-u5": {
      unitId: "g7-u5",
      title: "Unit 5: Food and Drink",
      subtitle: "Đọc điền từ & Đọc hiểu về ẩm thực Việt Nam",
      cloze: {
        title: "Part 1: Cloze Test — A Bowl of Pho",
        passage: "Pho is one of the most popular traditional (1) _____ in Viet Nam. People can enjoy it for breakfast, lunch, or dinner. The secret to a delicious bowl of pho is the (2) _____, which is made by stewing beef or chicken bones for many hours with spices like star anise and cinnamon. Soft white rice noodles and thin slices of meat are placed in a bowl, and then hot broth is poured (3) _____ them. People usually add some chopped green onions, herbs, and a (4) _____ drops of lime juice. Would you like to (5) _____ a hot bowl of pho on a cool morning?",
        questions: [
          { id: "g7u5-c1", blank: 1, options: ["dishes", "drinks", "fruits", "desserts"], correctIndex: 0, explanation: "Phở là một trong những món ăn truyền thống: 'dishes'." },
          { id: "g7u5-c2", blank: 2, options: ["flour", "broth", "butter", "sugar"], correctIndex: 1, explanation: "Nước dùng hầm xương gọi là 'broth'." },
          { id: "g7u5-c3", blank: 3, options: ["over", "under", "behind", "between"], correctIndex: 0, explanation: "Chan nước dùng nóng lên trên bánh phở và thịt: 'poured over them'." },
          { id: "g7u5-c4", blank: 4, options: ["little", "much", "few", "lot"], correctIndex: 2, explanation: "'drops' là danh từ đếm được số nhiều -> 'a few drops'." },
          { id: "g7u5-c5", blank: 5, options: ["try", "trying", "tried", "tries"], correctIndex: 0, explanation: "Sau 'Would you like to' dùng động từ nguyên mẫu 'try'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Making Pancakes at Home",
        paragraphs: [
          "On Sunday mornings, Phong often helps his mother make banana pancakes for the whole family. It is an easy and healthy recipe that takes only twenty minutes.",
          "First, Phong mashes two ripe bananas in a bowl and mixes them with two eggs, a cup of flour, and half a cup of milk. He adds a pinch of salt and stirs everything until the batter is smooth.",
          "Next, his mother heats a little butter in a frying pan and pours a spoonful of batter in. After two minutes on each side, the pancakes turn golden brown. Phong serves them warm with honey and fresh strawberries."
        ],
        questions: [
          { id: "g7u5-q1", question: "When does Phong make banana pancakes?", options: ["On Saturday nights", "On Sunday mornings", "On Monday mornings", "Every afternoon"], correctIndex: 1, evidence: "On Sunday mornings, Phong often helps his mother make banana pancakes for the whole family.", explanation: "Vào các sáng Chủ nhật." },
          { id: "g7u5-q2", question: "How long does the recipe take?", options: ["Ten minutes", "Fifteen minutes", "Twenty minutes", "Thirty minutes"], correctIndex: 2, evidence: "It is an easy and healthy recipe that takes only twenty minutes.", explanation: "Công thức chỉ mất 20 phút." },
          { id: "g7u5-q3", question: "How much milk does Phong use?", options: ["A full cup", "Half a cup", "Two cups", "A litre"], correctIndex: 1, evidence: "mixes them with two eggs, a cup of flour, and half a cup of milk.", explanation: "Cậu dùng nửa cốc sữa ('half a cup of milk')." },
          { id: "g7u5-q4", question: "What does Phong's mother heat in the frying pan?", options: ["Cooking oil", "A little butter", "Honey", "Water"], correctIndex: 1, evidence: "Next, his mother heats a little butter in a frying pan", explanation: "Mẹ cậu làm nóng một chút bơ trong chảo." },
          { id: "g7u5-q5", question: "What does Phong serve with the warm pancakes?", options: ["Chocolate and ice cream", "Cheese and herbs", "Honey and fresh strawberries", "Sugar and lemon"], correctIndex: 2, evidence: "Phong serves them warm with honey and fresh strawberries.", explanation: "Cậu dọn bánh nóng với mật ong và dâu tây tươi." }
        ]
      }
    },
    "g7-u6": {
      unitId: "g7-u6",
      title: "Unit 6: A Visit to a School",
      subtitle: "Đọc điền từ & Đọc hiểu về chuyến thăm trường học",
      cloze: {
        title: "Part 1: Cloze Test — Chu Van An Lower Secondary School",
        passage: "Our class is going to visit a famous historic school (1) _____ Ha Noi next week. The school was built more than a hundred years ago and has beautiful yellow buildings surrounded (2) _____ tall green trees. During our visit, we will meet the school principal (3) _____ the main hall at 8:30 a.m. After that, student guides will show us their modern science (4) _____, computer room, and outdoor sports field. I am really looking forward to taking photos and learning about the school's rich (5) _____.",
        questions: [
          { id: "g7u6-c1", blank: 1, options: ["in", "on", "at", "under"], correctIndex: 0, explanation: "Trước tên thành phố (Ha Noi) dùng giới từ 'in'." },
          { id: "g7u6-c2", blank: 2, options: ["with", "by", "of", "for"], correctIndex: 1, explanation: "Cụm cố định 'surrounded by' (được bao quanh bởi)." },
          { id: "g7u6-c3", blank: 3, options: ["in", "on", "to", "from"], correctIndex: 0, explanation: "Ở trong hội trường chính: 'in the main hall'." },
          { id: "g7u6-c4", blank: 4, options: ["kitchen", "laboratory", "bedroom", "market"], correctIndex: 1, explanation: "Phòng thí nghiệm khoa học là 'science laboratory'." },
          { id: "g7u6-c5", blank: 5, options: ["history", "weather", "traffic", "menu"], correctIndex: 0, explanation: "Tìm hiểu lịch sử lâu đời của ngôi trường: 'rich history'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Quoc Hoc - Hue",
        paragraphs: [
          "Quoc Hoc - Hue is one of the oldest and most famous schools in Viet Nam. It is located on the bank of the Perfume River in Hue City and was founded in 1896.",
          "The school is well known for its red-brick French-style buildings and spacious green campus. Over the past century, many talented leaders, scientists, and poets studied here, including President Ho Chi Minh.",
          "Today, students at Quoc Hoc - Hue not only study hard for national exams but also join many clubs such as robotics, photography, and English debate. Visitors are always impressed by the school's peaceful beauty."
        ],
        questions: [
          { id: "g7u6-q1", question: "Where is Quoc Hoc - Hue located?", options: ["In Ha Noi", "On the bank of the Perfume River in Hue", "In Ho Chi Minh City", "In Da Nang"], correctIndex: 1, evidence: "It is located on the bank of the Perfume River in Hue City and was founded in 1896.", explanation: "Trường nằm bên bờ sông Hương ở thành phố Huế." },
          { id: "g7u6-q2", question: "When was the school founded?", options: ["In 1869", "In 1896", "In 1906", "In 1945"], correctIndex: 1, evidence: "was founded in 1896.", explanation: "Trường được thành lập năm 1896." },
          { id: "g7u6-q3", question: "What colour are the school's famous buildings?", options: ["Yellow", "White", "Red-brick", "Blue"], correctIndex: 2, evidence: "The school is well known for its red-brick French-style buildings", explanation: "Trường nổi tiếng với các tòa nhà gạch đỏ kiểu Pháp." },
          { id: "g7u6-q4", question: "Which famous leader studied at Quoc Hoc - Hue?", options: ["President Ho Chi Minh", "King Ly Thai To", "Chu Van An", "Nguyen Du"], correctIndex: 0, evidence: "many talented leaders, scientists, and poets studied here, including President Ho Chi Minh.", explanation: "Chủ tịch Hồ Chí Minh từng học tại đây." },
          { id: "g7u6-q5", question: "Which of the following clubs is mentioned in the text?", options: ["Cooking club", "Robotics club", "Swimming club", "Chess club"], correctIndex: 1, evidence: "join many clubs such as robotics, photography, and English debate.", explanation: "Câu lạc bộ robotics (rô bốt) được nhắc tới trong đoạn 3." }
        ]
      }
    },
    "g7-u7": {
      unitId: "g7-u7",
      title: "Unit 7: Traffic",
      subtitle: "Đọc điền từ & Đọc hiểu về an toàn giao thông",
      cloze: {
        title: "Part 1: Cloze Test — Staying Safe on the Road",
        passage: "Traffic safety is very important for every student. How (1) _____ is it from your house to your school? If you cycle to school, you should always ride in the cycle lane and (2) _____ a helmet. Before crossing the street, stop at the zebra crossing and look carefully both ways. You (3) _____ listen to loud music with headphones while riding because you may not hear car horns. During rush hour, roads are often crowded, so you should leave home ten minutes earlier to avoid traffic (4) _____. Obeying traffic rules helps keep everyone (5) _____.",
        questions: [
          { id: "g7u7-c1", blank: 1, options: ["far", "long", "tall", "many"], correctIndex: 0, explanation: "Hỏi khoảng cách dùng 'How far is it from... to...?'." },
          { id: "g7u7-c2", blank: 2, options: ["put", "wear", "take", "carry"], correctIndex: 1, explanation: "Đội mũ bảo hiểm: 'wear a helmet'." },
          { id: "g7u7-c3", blank: 3, options: ["should", "must", "shouldn't", "can"], correctIndex: 2, explanation: "Không nên nghe nhạc to khi lái xe -> 'shouldn't'." },
          { id: "g7u7-c4", blank: 4, options: ["signs", "lights", "jams", "rules"], correctIndex: 2, explanation: "Tắc đường là 'traffic jams'." },
          { id: "g7u7-c5", blank: 5, options: ["safe", "fast", "late", "noisy"], correctIndex: 0, explanation: "Giữ mọi người an toàn: 'keep everyone safe'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Cycling in the Netherlands",
        paragraphs: [
          "The Netherlands is famous around the world as a paradise for cyclists. In fact, there are more bicycles than people in this European country!",
          "Almost every city in the Netherlands has wide, safe bike lanes that are completely separated from cars. Traffic lights even have special green signals just for cyclists. Because the country is very flat, riding a bike to school or work is easy for people of all ages.",
          "Cycling brings huge benefits. It reduces air pollution, saves money on petrol, and helps Dutch citizens stay active and healthy every day."
        ],
        questions: [
          { id: "g7u7-q1", question: "What is surprising about bicycles in the Netherlands?", options: ["They are banned in cities", "There are more bicycles than people", "Only children ride them", "They are very expensive"], correctIndex: 1, evidence: "there are more bicycles than people in this European country!", explanation: "Số lượng xe đạp còn nhiều hơn dân số." },
          { id: "g7u7-q2", question: "How are bike lanes designed in Dutch cities?", options: ["Shared with big trucks", "Narrow and bumpy", "Wide and separated from cars", "Only inside parks"], correctIndex: 2, evidence: "has wide, safe bike lanes that are completely separated from cars.", explanation: "Làn xe đạp rộng, an toàn và tách biệt hoàn toàn với ô tô." },
          { id: "g7u7-q3", question: "Why is cycling easy for people of all ages there?", options: ["Because there is no rain", "Because the country is very flat", "Because bikes have motors", "Because roads are empty"], correctIndex: 1, evidence: "Because the country is very flat, riding a bike to school or work is easy for people of all ages.", explanation: "Vì địa hình đất nước rất bằng phẳng." },
          { id: "g7u7-q4", question: "What do traffic lights in the Netherlands have for cyclists?", options: ["Loud alarms", "Special green signals", "Free water", "Maps"], correctIndex: 1, evidence: "Traffic lights even have special green signals just for cyclists.", explanation: "Đèn giao thông có tín hiệu xanh riêng cho người đi xe đạp." },
          { id: "g7u7-q5", question: "Which benefit of cycling is NOT mentioned?", options: ["Reduces air pollution", "Saves money on petrol", "Helps people stay healthy", "Makes cars faster"], correctIndex: 3, evidence: "It reduces air pollution, saves money on petrol, and helps Dutch citizens stay active and healthy every day.", explanation: "Ba lợi ích đầu đều có trong bài, 'Makes cars faster' không được nhắc tới." }
        ]
      }
    },
    "g7-u8": {
      unitId: "g7-u8",
      title: "Unit 8: Films",
      subtitle: "Đọc điền từ & Đọc hiểu về điện ảnh và đánh giá phim",
      cloze: {
        title: "Part 1: Cloze Test — A Moving Animated Film",
        passage: "Last weekend, I went to the cinema to watch an animated film called Coco. (1) _____ it is a cartoon, both children and adults love its meaningful story. The film is about a young Mexican boy named Miguel who dreams of becoming a famous (2) _____. However, his family has banned music for generations. With bright colours and unforgettable songs, the film is both funny and (3) _____. I was so touched by the ending that I almost cried. In my opinion, Coco is a must-see film (4) _____ reminds us to treasure our family (5) _____.",
        questions: [
          { id: "g7u8-c1", blank: 1, options: ["Although", "Because", "However", "So"], correctIndex: 0, explanation: "Đầu câu nối 2 mệnh đề tương phản dùng 'Although'." },
          { id: "g7u8-c2", blank: 2, options: ["doctor", "musician", "driver", "farmer"], correctIndex: 1, explanation: "Cậu bé mơ ước trở thành nhạc sĩ: 'musician'." },
          { id: "g7u8-c3", blank: 3, options: ["moving", "frightening", "violent", "boring"], correctIndex: 0, explanation: "Bộ phim vừa hài hước vừa cảm động ('moving')." },
          { id: "g7u8-c4", blank: 4, options: ["who", "where", "that", "when"], correctIndex: 2, explanation: "Đại từ quan hệ thay cho 'film' dùng 'that'." },
          { id: "g7u8-c5", blank: 5, options: ["memories", "tickets", "cameras", "seats"], correctIndex: 0, explanation: "Trân trọng những ký ức gia đình: 'family memories'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Behind the Scenes of a Film",
        paragraphs: [
          "When we sit in a cinema for two hours, we rarely think about how much work goes into making a single movie. In fact, a major film can take more than a year to complete.",
          "First, screenwriters create the script and dialogues. Next, the director chooses the cast and filming locations. During filming, camera operators, lighting teams, and costume designers work closely together every day.",
          "After all scenes are recorded, editors spend months cutting the video and adding sound effects and background music. Although making a film is expensive and exhausting, seeing the audience smile makes all the effort worthwhile."
        ],
        questions: [
          { id: "g7u8-q1", question: "How long can a major film take to complete?", options: ["Two hours", "One week", "More than a year", "One month"], correctIndex: 2, evidence: "In fact, a major film can take more than a year to complete.", explanation: "Một bộ phim lớn có thể mất hơn một năm." },
          { id: "g7u8-q2", question: "Who writes the script and dialogues?", options: ["The director", "Screenwriters", "Editors", "Costume designers"], correctIndex: 1, evidence: "First, screenwriters create the script and dialogues.", explanation: "Biên kịch ('screenwriters') viết kịch bản và lời thoại." },
          { id: "g7u8-q3", question: "What is the director's job before filming?", options: ["Adding sound effects", "Choosing the cast and filming locations", "Selling tickets", "Designing posters"], correctIndex: 1, evidence: "Next, the director chooses the cast and filming locations.", explanation: "Đạo diễn chọn dàn diễn viên và địa điểm quay." },
          { id: "g7u8-q4", question: "What do editors do after all scenes are recorded?", options: ["Write new scripts", "Make costumes", "Cut video and add sound effects and music", "Build the stage"], correctIndex: 2, evidence: "editors spend months cutting the video and adding sound effects and background music.", explanation: "Người dựng phim cắt ghép video và thêm hiệu ứng âm thanh, nhạc nền." },
          { id: "g7u8-q5", question: "What makes all the hard work worthwhile?", options: ["Winning money", "Seeing the audience smile", "Travelling abroad", "Buying new cameras"], correctIndex: 1, evidence: "seeing the audience smile makes all the effort worthwhile.", explanation: "Thấy khán giả mỉm cười khiến mọi nỗ lực đều xứng đáng." }
        ]
      }
    },
    "g7-u9": {
      unitId: "g7-u9",
      title: "Unit 9: Festivals Around the World",
      subtitle: "Đọc điền từ & Đọc hiểu về lễ hội trên thế giới",
      cloze: {
        title: "Part 1: Cloze Test — The Mid-Autumn Festival",
        passage: "The Mid-Autumn Festival is one of the most joyful celebrations for children in Viet Nam. It takes (1) _____ on the 15th day of the eighth lunar month, when the moon is at its brightest and roundest. Before the festival, streets are filled (2) _____ colourful star-shaped lanterns and boxes of mooncakes. On the festival night, children carry their glowing lanterns in a parade and watch exciting lion (3) _____ performed to the beat of drums. Families gather outside to admire the full moon, drink green tea, and share sweet (4) _____. It is truly a wonderful occasion for family (5) _____.",
        questions: [
          { id: "g7u9-c1", blank: 1, options: ["part", "place", "care", "time"], correctIndex: 1, explanation: "Cụm động từ 'take place' nghĩa là diễn ra." },
          { id: "g7u9-c2", blank: 2, options: ["with", "in", "at", "by"], correctIndex: 0, explanation: "Cấu trúc 'be filled with' (tràn ngập cái gì)." },
          { id: "g7u9-c3", blank: 3, options: ["songs", "dances", "races", "games"], correctIndex: 1, explanation: "Múa lân là 'lion dances'." },
          { id: "g7u9-c4", blank: 4, options: ["mooncakes", "noodles", "burgers", "pancakes"], correctIndex: 0, explanation: "Bánh trung thu là 'mooncakes'." },
          { id: "g7u9-c5", blank: 5, options: ["reunion", "homework", "traffic", "pollution"], correctIndex: 0, explanation: "Dịp đoàn tụ gia đình: 'family reunion'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — La Tomatina in Spain",
        paragraphs: [
          "Every year on the last Wednesday of August, the small Spanish town of Bunol hosts one of the world's most unusual festivals: La Tomatina. Thousands of tourists travel there to join the biggest food fight on Earth.",
          "At 11 a.m., trucks loaded with more than one hundred tonnes of over-ripe tomatoes arrive in the main square. For exactly one hour, people throw squashed tomatoes at each other for fun. Everyone must crush the tomatoes before throwing them so nobody gets hurt.",
          "When the signal cannon fires at noon, the fight stops immediately. Fire trucks wash down the streets, and participants rinse off in nearby rivers. Despite the mess, everyone leaves with laughter and unforgettable memories."
        ],
        questions: [
          { id: "g7u9-q1", question: "When does La Tomatina take place?", options: ["On the first Monday of August", "On the last Wednesday of August", "On New Year's Day", "In October"], correctIndex: 1, evidence: "Every year on the last Wednesday of August, the small Spanish town of Bunol hosts one of the world's most unusual festivals: La Tomatina.", explanation: "Lễ hội diễn ra vào thứ Tư cuối cùng của tháng Tám." },
          { id: "g7u9-q2", question: "How long does the tomato fight last?", options: ["Thirty minutes", "Exactly one hour", "Two hours", "All afternoon"], correctIndex: 1, evidence: "For exactly one hour, people throw squashed tomatoes at each other for fun.", explanation: "Cuộc chiến cà chua kéo dài đúng 1 giờ (11 giờ đến 12 giờ trưa)." },
          { id: "g7u9-q3", question: "Why must people crush the tomatoes before throwing?", options: ["To make juice", "To save time", "So nobody gets hurt", "To keep streets clean"], correctIndex: 2, evidence: "Everyone must crush the tomatoes before throwing them so nobody gets hurt.", explanation: "Phải bóp mềm cà chua để không làm ai bị thương." },
          { id: "g7u9-q4", question: "What cleans the streets after the festival?", options: ["Heavy rain", "Fire trucks", "Shop owners", "Volunteers with brooms"], correctIndex: 1, evidence: "Fire trucks wash down the streets", explanation: "Xe cứu hỏa phun nước rửa sạch đường phố." },
          { id: "g7u9-q5", question: "Where is Bunol located?", options: ["In Italy", "In Brazil", "In Spain", "In France"], correctIndex: 2, evidence: "the small Spanish town of Bunol", explanation: "Bunol là một thị trấn nhỏ ở Tây Ban Nha." }
        ]
      }
    },
    "g7-u10": {
      unitId: "g7-u10",
      title: "Unit 10: Energy Sources",
      subtitle: "Đọc điền từ & Đọc hiểu về các nguồn năng lượng",
      cloze: {
        title: "Part 1: Cloze Test — Switching to Renewable Energy",
        passage: "Today, most of our electricity still comes from non-renewable sources like coal, oil, and natural (1) _____. However, these fossil fuels are running (2) _____ and cause serious air pollution. That is why many countries are investing in renewable energy such as solar and wind power. Solar panels on rooftops can (3) _____ sunlight into clean electricity without harming nature. At home, students can also help save energy by turning (4) _____ lights and fans when leaving a room. Small daily actions will protect our planet for future (5) _____.",
        questions: [
          { id: "g7u10-c1", blank: 1, options: ["gas", "water", "wind", "wood"], correctIndex: 0, explanation: "Khí đốt tự nhiên là 'natural gas'." },
          { id: "g7u10-c2", blank: 2, options: ["in", "out", "up", "on"], correctIndex: 1, explanation: "Cụm động từ 'run out' (đang cạn kiệt)." },
          { id: "g7u10-c3", blank: 3, options: ["turn", "make", "give", "take"], correctIndex: 0, explanation: "Cụm 'turn A into B' (chuyển hóa ánh nắng thành điện)." },
          { id: "g7u10-c4", blank: 4, options: ["on", "up", "off", "down"], correctIndex: 2, explanation: "Tắt đèn và quạt là 'turn off'." },
          { id: "g7u10-c5", blank: 5, options: ["generations", "stations", "festivals", "vacations"], correctIndex: 0, explanation: "Các thế hệ tương lai: 'future generations'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Wind Farms in Ninh Thuan",
        paragraphs: [
          "Ninh Thuan, a sunny and windy province in central Viet Nam, has become a leading centre for clean energy. Huge white wind turbines now spin gracefully across its dry hills and coastal plains.",
          "Wind power is a renewable source because the wind never runs out. Each giant turbine can generate enough electricity to power hundreds of local homes every day. Unlike coal power plants, wind farms do not release smoke or harmful gases into the air.",
          "In addition to producing clean power, the colourful wind fields have attracted many young tourists who come to take photos. Renewable energy is helping Ninh Thuan grow greener and richer."
        ],
        questions: [
          { id: "g7u10-q1", question: "Why is Ninh Thuan suitable for clean energy?", options: ["It rains all year", "It is sunny and windy", "It has lots of coal", "It is very cold"], correctIndex: 1, evidence: "Ninh Thuan, a sunny and windy province in central Viet Nam, has become a leading centre for clean energy.", explanation: "Ninh Thuận nhiều nắng và gió." },
          { id: "g7u10-q2", question: "Why is wind power considered renewable?", options: ["It is very cheap", "The wind never runs out", "It works only at night", "It uses water"], correctIndex: 1, evidence: "Wind power is a renewable source because the wind never runs out.", explanation: "Vì gió không bao giờ cạn kiệt." },
          { id: "g7u10-q3", question: "What is one advantage of wind farms over coal plants?", options: ["They do not release smoke or harmful gases", "They are smaller", "They need no land", "They make no sound"], correctIndex: 0, evidence: "Unlike coal power plants, wind farms do not release smoke or harmful gases into the air.", explanation: "Điện gió không thải khói hay khí độc hại." },
          { id: "g7u10-q4", question: "What else have the wind fields brought to Ninh Thuan?", options: ["Traffic jams", "Many young tourists", "Heavy snow", "Noise pollution"], correctIndex: 1, evidence: "the colourful wind fields have attracted many young tourists who come to take photos.", explanation: "Các cánh đồng điện gió thu hút nhiều du khách trẻ đến chụp ảnh." },
          { id: "g7u10-q5", question: "How many homes can one giant turbine power daily?", options: ["Only ten", "Fifty", "Hundreds of local homes", "Millions of homes"], correctIndex: 2, evidence: "Each giant turbine can generate enough electricity to power hundreds of local homes every day.", explanation: "Mỗi tua-bin khổng lồ cấp điện cho hàng trăm hộ dân địa phương mỗi ngày." }
        ]
      }
    },
    "g7-u11": {
      unitId: "g7-u11",
      title: "Unit 11: Travelling in the Future",
      subtitle: "Đọc điền từ & Đọc hiểu về phương tiện giao thông tương lai",
      cloze: {
        title: "Part 1: Cloze Test — Smart Transport in 2050",
        passage: "How will people travel around big cities in 2050? Scientists believe that driverless electric cars will become very common. These smart vehicles will use sensors to avoid accidents and will not (1) _____ the air because they run on clean batteries. For longer distances, hyperloop trains will carry passengers through special tubes at super-fast (2) _____. Some commuters might even use flying taxis to fly (3) _____ traffic jams during rush hour. Although these inventions sound like science fiction today, they will soon make our daily journeys faster, safer, and more (4) _____. I think the future of transport will be really (5) _____!",
        questions: [
          { id: "g7u11-c1", blank: 1, options: ["pollute", "clean", "protect", "build"], correctIndex: 0, explanation: "Xe điện không làm ô nhiễm không khí: 'pollute'." },
          { id: "g7u11-c2", blank: 2, options: ["prices", "speeds", "roads", "colours"], correctIndex: 1, explanation: "Tốc độ siêu nhanh: 'super-fast speeds'." },
          { id: "g7u11-c3", blank: 3, options: ["under", "over", "into", "behind"], correctIndex: 1, explanation: "Bay qua cảnh tắc đường: 'fly over traffic jams'." },
          { id: "g7u11-c4", blank: 4, options: ["dangerous", "crowded", "comfortable", "expensive"], correctIndex: 2, explanation: "Hành trình nhanh hơn, an toàn hơn và thoải mái hơn: 'comfortable'." },
          { id: "g7u11-c5", blank: 5, options: ["boring", "exciting", "tired", "slow"], correctIndex: 1, explanation: "Tương lai giao thông thật thú vị: 'exciting'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Bamboo-copters and Solowheels",
        paragraphs: [
          "In the future, personal transport will be much smaller and greener than today's cars. Two popular ideas among students are the solowheel and the bamboo-copter.",
          "A solowheel is a self-balancing electric wheel with two small pedals for your feet. It is light enough to carry onto a bus or up the stairs, and it runs on a rechargeable battery for up to twenty kilometres.",
          "Meanwhile, a bamboo-copter—inspired by a famous Japanese cartoon—would let a single person fly short distances just by wearing a tiny motor on their head. While solowheels already exist in many cities, flying bamboo-copters are still a dream waiting for future engineers to invent."
        ],
        questions: [
          { id: "g7u11-q1", question: "How will future personal transport compare to today's cars?", options: ["Bigger and louder", "Smaller and greener", "Slower and heavier", "Powered by coal"], correctIndex: 1, evidence: "personal transport will be much smaller and greener than today's cars.", explanation: "Sẽ nhỏ gọn hơn và xanh hơn ô tô ngày nay." },
          { id: "g7u11-q2", question: "How far can a solowheel travel on one charge?", options: ["Up to 5 km", "Up to 10 km", "Up to 20 km", "Up to 100 km"], correctIndex: 2, evidence: "it runs on a rechargeable battery for up to twenty kilometres.", explanation: "Đi được tới 20 ki-lô-mét mỗi lần sạc." },
          { id: "g7u11-q3", question: "Why is a solowheel convenient for commuters?", options: ["It can fly", "It seats four people", "It is light enough to carry onto a bus or up the stairs", "It never needs charging"], correctIndex: 2, evidence: "It is light enough to carry onto a bus or up the stairs", explanation: "Nó đủ nhẹ để xách lên xe buýt hoặc cầu thang." },
          { id: "g7u11-q4", question: "What inspired the idea of the bamboo-copter?", options: ["A real helicopter", "A famous Japanese cartoon", "A science textbook", "A bicycle race"], correctIndex: 1, evidence: "a bamboo-copter—inspired by a famous Japanese cartoon", explanation: "Lấy cảm hứng từ bộ phim hoạt hình Nhật Bản nổi tiếng (Doraemon)." },
          { id: "g7u11-q5", question: "Which statement is TRUE according to the passage?", options: ["Bamboo-copters are sold in shops now", "Solowheels already exist in many cities", "Solowheels use petrol", "Nobody likes green transport"], correctIndex: 1, evidence: "While solowheels already exist in many cities, flying bamboo-copters are still a dream", explanation: "Solowheel đã tồn tại ở nhiều thành phố, còn chong chóng tre vẫn là ước mơ." }
        ]
      }
    },
    "g7-u12": {
      unitId: "g7-u12",
      title: "Unit 12: English-Speaking Countries",
      subtitle: "Đọc điền từ & Đọc hiểu về các nước nói tiếng Anh",
      cloze: {
        title: "Part 1: Cloze Test — Discover Australia",
        passage: "Australia is both a huge country and an island continent in the Southern Hemisphere. Its capital city is Canberra, (1) _____ Sydney and Melbourne are much larger and more famous. Australia is well known (2) _____ its unique wildlife, including kangaroos, koalas, and penguins. Tourists love visiting the Sydney Opera House and swimming near the Great Barrier Reef, the world's largest coral reef. Most Australians speak English as their (3) _____ language and enjoy outdoor sports like surfing and cricket. With sunny beaches and friendly locals, Australia is (4) _____ amazing destination for students who want to practise English and explore a new (5) _____.",
        questions: [
          { id: "g7u12-c1", blank: 1, options: ["although", "because", "so", "and"], correctIndex: 0, explanation: "Hai vế tương phản (Canberra là thủ đô, mặc dù Sydney & Melbourne lớn hơn) -> 'although'." },
          { id: "g7u12-c2", blank: 2, options: ["at", "in", "for", "with"], correctIndex: 2, explanation: "Cụm cố định 'be well known for' (nổi tiếng về)." },
          { id: "g7u12-c3", blank: 3, options: ["native", "foreign", "ancient", "secret"], correctIndex: 0, explanation: "Tiếng mẹ đẻ/bản ngữ là 'native language'." },
          { id: "g7u12-c4", blank: 4, options: ["a", "an", "the", "some"], correctIndex: 1, explanation: "'amazing' bắt đầu bằng nguyên âm -> dùng mạo từ 'an'." },
          { id: "g7u12-c5", blank: 5, options: ["culture", "homework", "traffic", "subject"], correctIndex: 0, explanation: "Khám phá nền văn hóa mới: 'new culture'." }
        ]
      },
      comprehension: {
        title: "Part 2: Reading Comprehension — Scotland: Land of Castles",
        paragraphs: [
          "Scotland is a beautiful country in the north of the United Kingdom, and its capital city is Edinburgh. People around the world recognise Scotland for its misty green highlands, ancient stone castles, and deep blue lakes called lochs.",
          "One of the most famous traditions in Scotland is wearing the kilt, a colourful tartan skirt worn by men on special occasions. Visitors also enjoy listening to the bagpipes, a traditional musical instrument with a strong, proud sound.",
          "Besides its rich history, Scotland is famous for the mystery of Loch Ness, where legends say a friendly monster lives beneath the water. Every August, Edinburgh hosts the world's largest arts festival, welcoming performers from dozens of countries."
        ],
        questions: [
          { id: "g7u12-q1", question: "Where is Scotland located?", options: ["In the south of the UK", "In the north of the United Kingdom", "In Australia", "In Canada"], correctIndex: 1, evidence: "Scotland is a beautiful country in the north of the United Kingdom", explanation: "Scotland nằm ở phía bắc Vương quốc Anh." },
          { id: "g7u12-q2", question: "What are lakes called in Scotland?", options: ["Kilts", "Lochs", "Highlands", "Tartans"], correctIndex: 1, evidence: "deep blue lakes called lochs.", explanation: "Hồ ở Scotland được gọi là 'lochs'." },
          { id: "g7u12-q3", question: "What is a kilt?", options: ["A musical instrument", "A traditional food", "A colourful tartan skirt worn by men", "An ancient castle"], correctIndex: 2, evidence: "wearing the kilt, a colourful tartan skirt worn by men on special occasions.", explanation: "Kilt là chiếc váy kẻ sọc truyền thống của nam giới Scotland." },
          { id: "g7u12-q4", question: "Which traditional Scottish instrument is mentioned?", options: ["The guitar", "The bagpipes", "The piano", "The bamboo flute"], correctIndex: 1, evidence: "listening to the bagpipes, a traditional musical instrument", explanation: "Nhạc cụ truyền thống được nhắc tới là kèn túi ('bagpipes')." },
          { id: "g7u12-q5", question: "What happens in Edinburgh every August?", options: ["A snow festival", "A tomato fight", "The world's largest arts festival", "A boat race"], correctIndex: 2, evidence: "Every August, Edinburgh hosts the world's largest arts festival", explanation: "Tháng Tám hằng năm Edinburgh tổ chức lễ hội nghệ thuật lớn nhất thế giới." }
        ]
      }
    }
  };

  global.READING_DATA = Object.assign(global.READING_DATA || {}, READING_DATA);
})(typeof window !== "undefined" ? window : globalThis);
