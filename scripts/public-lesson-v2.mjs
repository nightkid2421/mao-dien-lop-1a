// Public worksheets only: progression and worked examples may differ from 3D banks.
const english = { enAnswer: true };
const prompt = { enPrompt: true, enAnswer: true };
export const publicV2Tasks = {
  'tieng-anh-1-chao-hoi-lam-quen': [
    ['Em mới gặp bạn ở cửa lớp. Nói một lời chào.', 'Hello!', 'Dùng lời chào khi bắt đầu gặp bạn.', english],
    ['Em ra về và vẫy tay với bạn. Em nói gì?', 'Goodbye!', 'Đây là lời nói lúc chia tay.', english],
    ['Bạn nhặt bút giúp em. Nói lời cảm ơn.', 'Thank you!', 'Em nói lời cảm ơn sau khi được giúp.', english],
    ['Nói câu nhờ bạn đưa sách, dùng từ lịch sự ở cuối câu.', 'Pass me the book, please.', 'Từ lịch sự để nhờ giúp đứng sau dấu phẩy.', english],
    ['Hello! — ____!', 'Hello!', 'Đáp lại bằng cùng một lời chào.', prompt],
    ['Goodbye! — ____!', 'Goodbye!', 'Hai người đang chia tay.', prompt],
    ['Điền từ còn thiếu để hỏi tên: What is your ____?', 'name', 'Em đang hỏi tên, không hỏi sức khỏe.', english],
    ['Em đóng vai Mai. Nói tên bằng một câu đầy đủ.', 'My name is Mai.', 'Bắt đầu bằng “My name is…”.', english],
    ['Một bạn nói “What is your name?”. Bạn đang hỏi gì?', 'Tên của em.', 'Từ “name” cho biết điều bạn muốn biết.'],
    ['Đóng vai Nam: chào Mai rồi tự giới thiệu tên.', 'Hello! My name is Nam.', 'Nói lời chào trước rồi thêm câu giới thiệu.', english]
  ],
  'tieng-anh-2-chao-hoi-va-lam-quen': [
    ['Mai chìa bút đỏ. Em hỏi Mai đó là màu gì bằng tiếng Anh.', 'What colour is it?', 'Dùng “What colour” để hỏi màu.', english],
    ['What colour is it? (a blue pencil)', 'It is blue.', 'Trả lời về màu, không cần nhắc lại tên đồ vật.', prompt],
    ['Em cầm một quyển sách. Giới thiệu đồ vật đó bằng tiếng Anh.', 'It is a book.', 'Dùng “a” khi nói đến một quyển sách.', english],
    ['Do you like milk? (yes)', 'Yes, I do.', 'Dùng “do” trong câu đáp ngắn cho câu hỏi này.', prompt],
    ['Do you like apples? (no)', 'No, I do not.', 'Bắt đầu bằng lời phủ định rồi dùng “do not”.', prompt],
    ['Em muốn biết bạn có thích chuối không. Đặt câu hỏi.', 'Do you like bananas?', 'Bắt đầu bằng “Do you like…?”.', english],
    ['Hỏi thăm sức khỏe bạn bằng một câu ngắn.', 'How are you?', 'Câu này hỏi bạn thấy thế nào, không hỏi tên.', english],
    ['How are you? (you feel fine)', 'I am fine, thank you.', 'Nói tình trạng của mình trước, rồi cảm ơn.', prompt],
    ['Bạn hỏi tên, không hỏi sức khỏe. Đóng vai Lan để trả lời đúng ý.', 'My name is Lan.', 'Câu trả lời cần nêu tên của nhân vật.', english],
    ['Đóng vai hai người: hỏi màu một quyển sách rồi trả lời rằng nó màu xanh lá.', 'What colour is it? — It is green.', 'Hỏi màu trước, trả lời bằng “It is…”.', english]
  ],
  'tieng-anh-3-chao-hoi': [
    ['What is your name? — ____ (Linh)', 'My name is Linh.', 'Đáp lại bằng một câu giới thiệu tên.', prompt],
    ['How are you? — ____ (you feel fine; ask back)', 'I am fine, thank you. And you?', 'Tự trả lời trước, sau đó hỏi lại bạn.', prompt],
    ['Em gặp cô giáo vào buổi sáng. Viết một câu chào phù hợp.', 'Good morning, teacher!', 'Dùng lời chào theo thời điểm trong ngày.', english],
    ['Em muốn mời bạn mới cùng đọc sách. Hoàn thành lời mời: Let’s ____ a book.', 'read', 'Sau “Let’s” dùng động từ nguyên mẫu.', english],
    ['There ____ a pencil on the desk.', 'is', 'Một bút chì là danh từ số ít.', prompt],
    ['There ____ two notebooks in my bag.', 'are', 'Hai quyển vở là số nhiều.', prompt],
    ['Sửa câu: “There are a book on the table.”', 'There is a book on the table.', 'Xem số lượng ngay sau động từ.', english],
    ['Viết một câu để chỉ hai cây bút nằm trên bàn.', 'There are two pens on the desk.', 'Dùng cấu trúc nói có nhiều đồ vật.', english],
    ['Em chào bạn mới rồi nói có một quyển sách trong cặp mình.', 'Hello! There is a book in my bag.', 'Viết hai câu: lời chào và câu chỉ một vật.', english],
    ['Viết câu đáp tự nhiên: bạn cảm ơn vì em đã cho mượn bút.', 'You’re welcome.', 'Đây là lời đáp sau khi có người cảm ơn.', english]
  ],
  'toan-5-on-phan-so': [
    ['Rút gọn 18/24 đến tối giản.', '3/4', 'Tìm một ước chung lớn hơn 1 của 18 và 24.'],
    ['Viết 3/5 thành phân số có mẫu số 20.', '12/20', 'Từ 5 đến 20 là nhân với mấy? Nhân tử với cùng số đó.'],
    ['6/9 và 10/15 có bằng nhau không? Giải thích.', 'Có. Cả hai rút gọn được 2/3.', 'Rút gọn riêng từng phân số trước khi so sánh.'],
    ['Bạn An rút gọn 10/14 thành 8/12 bằng cách trừ cả hai số cho 2. Sai ở đâu?', 'Phải chia cả tử và mẫu cho cùng ước chung; kết quả đúng là 5/7.', 'Phép trừ cùng một số không giữ nguyên giá trị của phân số.'],
    ['Đổi 17/5 sang hỗn số.', '3 và 2/5', 'Chia 17 cho 5; dùng thương làm phần nguyên và số dư làm tử.'],
    ['Đổi hỗn số 2 và 3/7 sang phân số.', '17/7', 'Viết hai đơn vị thành số phần bảy rồi cộng thêm ba phần bảy.'],
    ['Chọn số lớn hơn: 9/4 hay 2 và 2/4?', '2 và 2/4', 'Đổi 9/4 sang hỗn số rồi so sánh phần lẻ.'],
    ['Viết 3 và 1/2 dưới dạng phân số có mẫu số 2.', '7/2', 'Ba đơn vị bằng sáu nửa. Em còn cần cộng bao nhiêu nửa?'],
    ['Có 14 miếng bánh, mỗi miếng bằng 1/6 chiếc bánh. Viết lượng bánh bằng hỗn số tối giản.', '2 và 1/3 chiếc bánh', 'Gom từng nhóm sáu miếng, rồi rút gọn phần còn lại.'],
    ['Một đoạn dài 2 và 1/4 mét, đoạn khác dài 10/4 mét. Đoạn nào dài hơn và hơn bao nhiêu?', 'Đoạn 10/4 mét dài hơn 1/4 mét.', 'Đổi hỗn số về mẫu 4 và lấy hiệu.']
  ],
  'tieng-anh-9-city-life': [
    ['The city centre is ____ (busy) than the neighbourhood near my school.', 'busier', 'Đổi y thành i rồi thêm -er.', prompt],
    ['How long ____ the journey take? (do/does)', 'does', 'Chủ ngữ “the journey” là số ít.', prompt],
    ['Complete with a phrasal verb: We use the metro to ____ around the city.', 'get', '“Get around” nói về việc di chuyển từ nơi này đến nơi khác.', prompt],
    ['Rewrite using “get around”: The bus helps us travel from place to place.', 'The bus helps us get around.', 'Thay cụm diễn tả việc di chuyển, giữ nguyên chủ ngữ.', prompt],
    ['Choose “get on” or “get off”: Our stop is next. We need to ____ the bus.', 'get off', 'Trạm của mình sắp tới, nên cần xuống xe.', prompt],
    ['Complete: The more buses there are, the ____ (easy) it is to travel without a car.', 'easier', 'Hai nửa đều bắt đầu bằng “the” và dùng dạng so sánh hơn.', prompt],
    ['Sửa câu: “The more closer we live to school, the less time we spend travelling.”', 'The closer we live to school, the less time we spend travelling.', '“Closer” đã là dạng so sánh hơn nên không thêm “more”.', english],
    ['Complete: The more traffic there is, the ____ (slow) the bus moves.', 'more slowly', 'Từ này bổ nghĩa cho “moves”; dùng dạng so sánh hơn của trạng từ.', prompt],
    ['Viết câu hỏi bằng tiếng Anh để hỏi chuyến tàu mất bao lâu.', 'How long does the train journey take?', 'Dùng “How long does…” để hỏi thời gian.', english],
    ['Viết một câu so sánh kép: càng có nhiều đường dành cho xe đạp, đi xe đạp càng dễ.', 'The more cycle lanes there are, the easier it is to cycle.', 'Dùng một mệnh đề cho số đường xe đạp và một mệnh đề cho mức độ dễ.', english]
  ]
};

export const publicV2Notes = {
  'tieng-anh-3-chao-hoi': {
    focus: 'Nối lời chào, câu hỏi và lời đáp; giới thiệu một hoặc nhiều đồ vật.',
    explanation: 'Mở đầu bằng lời chào hoặc hỏi thăm. Khi giới thiệu đồ vật, dùng there is với một vật và there are với nhiều vật.',
    check: 'Em có thể chào, hỏi lại bạn và chọn is hoặc are dựa vào số lượng. Lời đáp tự nhiên có thể khác mẫu.'
  },
  'toan-5-on-phan-so': {
    focus: 'Rút gọn, nhận biết phân số bằng nhau và đổi giữa phân số lớn hơn 1 với hỗn số.',
    explanation: 'Chia hoặc nhân cả tử và mẫu với cùng một số tự nhiên khác 0 khi phép biến đổi cho tử và mẫu nguyên. Khi đổi phân số lớn hơn 1 sang hỗn số, chia tử cho mẫu: thương là phần nguyên, số dư là tử của phần lẻ.',
    example: '8/12 rút gọn thành 2/3 vì cả 8 và 12 cùng chia hết cho 4. Với 11/4, chia 11 cho 4 được 2 dư 3, nên 11/4 = 2 và 3/4.',
    misconception: 'Không trừ cùng một số ở tử và mẫu. Khi đổi ngược hỗn số, nhân phần nguyên với mẫu rồi cộng tử; giữ nguyên mẫu.',
    practice: 'Đổi 13/4 thành hỗn số, rồi đổi ngược để kiểm tra. Sau đó rút gọn 12/18 theo hai cách.',
    check: '13/4 = 3 và 1/4 vì 3 × 4 + 1 = 13. Với 12/18, chia ngay cho 6 hay chia lần lượt cho 2 rồi 3 đều được 2/3.'
  },
  'tieng-anh-9-city-life': {
    focus: 'So sánh cách đi lại trong đô thị, dùng cụm động từ chỉ di chuyển và so sánh kép.',
    explanation: 'Get around là đi lại, get on là lên xe và get off là xuống xe. Mẫu “the + so sánh hơn…, the + so sánh hơn…” nối hai thay đổi có liên hệ.',
    example: 'The more traffic there is, the longer the journey takes. Đây là nhận xét về quan hệ giữa mật độ giao thông và thời gian đi, không khẳng định mọi chuyến đi đều giống nhau.',
    misconception: 'Không ghép more với dạng đã có -er như more busier. The more dùng trước một lượng hoặc trước dạng so sánh với more, không thêm lần nữa vào closer.',
    practice: 'Dùng get around để nói một cách đi lại ở nơi em sống. Sau đó viết một câu so sánh kép về quãng đường hoặc thời gian.',
    check: 'Cụm động từ phải đúng ý; hai vế so sánh kép nêu rõ hai điều thay đổi. So sánh có căn cứ cụ thể, không dựa vào định kiến.'
  }
};
