// Ngân hàng 200 câu hỏi trắc nghiệm Mạng máy tính (Tập trung mảng kiến thức bổ sung & bài tập tính toán)
// Phân bổ: 40 câu/chương × 5 chương = 200 câu; tỷ lệ đáp án A/B/C/D cân bằng (~25% mỗi phương án).

window.QUIZ_METADATA = {
  title: "Ngân hàng 200 câu hỏi trắc nghiệm Mạng máy tính",
  subtitle: "Phiên bản bổ sung trọng tâm & bài tập tính toán (5 Chương — ĐH Thủy Lợi)",
  chapters: [
    { id: 1, name: "Chương 1: Tổng quan về mạng máy tính", range: "1–40" },
    { id: 2, name: "Chương 2: Tầng ứng dụng", range: "41–80" },
    { id: 3, name: "Chương 3: Tầng giao vận", range: "81–120" },
    { id: 4, name: "Chương 4: Tầng mạng", range: "121–160" },
    { id: 5, name: "Chương 5: Tầng liên kết dữ liệu", range: "161–200" }
  ],
  groups: [
    { id: 1, name: "Kiến thức trọng tâm" },
    { id: 2, name: "Khái niệm & thuật ngữ" },
    { id: 3, name: "Công thức & cơ chế cần nhớ" },
    { id: 4, name: "Bài tập tính toán & vận dụng" }
  ]
};

window.QUESTIONS = [
  {
    id: 1, chapter: 1, group: 1,
    question: "Điểm khác biệt cốt lõi về tài nguyên đường truyền giữa chuyển mạch kênh (Circuit Switching) và chuyển mạch gói (Packet Switching) là gì?",
    options: [
      "Chuyển mạch kênh dành riêng tài nguyên suốt phiên làm việc; chuyển mạch gói chia sẻ dung lượng đường truyền theo nhu cầu.",
      "Chuyển mạch kênh chỉ hoạt động trên cáp quang; chuyển mạch gói chỉ hoạt động trên mạng không dây.",
      "Chuyển mạch kênh không cần thiết lập kết nối trước; chuyển mạch gói bắt buộc thiết lập mạch vật lý trước khi gửi.",
      "Chuyển mạch kênh chia sẻ băng thông động giữa mọi người dùng; chuyển mạch gói cấp phát kênh cố định cho từng gói tin."
    ],
    answer: 0,
    explanation: "Trong chuyển mạch kênh, một kênh dành riêng được thiết lập và giữ suốt phiên (ví dụ mạng điện thoại). Trong chuyển mạch gói, các gói tin dùng chung tài nguyên đường truyền khi có nhu cầu."
  },
  {
    id: 2, chapter: 1, group: 1,
    question: "Nhược điểm lớn nhất của kỹ thuật chuyển mạch kênh (Circuit Switching) khi truyền dữ liệu máy tính đến ngẫu nhiên theo đợt (bursty traffic) là gì?",
    options: [
      "Tài nguyên kênh bị lãng phí trong khoảng thời gian rỗi vì không thể chia sẻ cho kết nối khác.",
      "Bộ định tuyến phải lưu trữ toàn bộ tệp tin vào bộ đệm trước khi chuyển tiếp.",
      "Không thể hỗ trợ các ứng dụng thời gian thực như thoại hay truyền hình trực tiếp.",
      "Các gói tin luôn bị đảo thứ tự khi đến đích do đi theo nhiều đường khác nhau."
    ],
    answer: 0,
    explanation: "Kênh dành riêng trong chuyển mạch kênh không được chia sẻ cho người dùng khác ngay cả khi hai bên đang im lặng (rỗi), gây lãng phí tài nguyên."
  },
  {
    id: 3, chapter: 1, group: 2,
    question: "Trong ghép kênh phân chia theo tần số (FDM - Frequency Division Multiplexing), băng thông của đường truyền chung được chia như thế nào?",
    options: [
      "Trải phổ tín hiệu bằng mã giả ngẫu nhiên trực giao cho từng trạm phát.",
      "Chia phổ tần số thành các dải tần hẹp hơn (ví dụ 4 kHz/kênh) cấp riêng cho từng kết nối.",
      "Chia thời gian thành các khung (frame) gồm nhiều khe thời gian đánh số thứ tự.",
      "Gắn nhãn địa chỉ IP vào từng gói dữ liệu để phân biệt luồng truyền."
    ],
    answer: 1,
    explanation: "FDM chia phổ tần số của liên kết thành các băng tần riêng biệt (như các kênh 4 kHz), mỗi kết nối được cấp một băng tần liên tục trong suốt phiên."
  },
  {
    id: 4, chapter: 1, group: 2,
    question: "Trong ghép kênh phân chia theo thời gian (TDM - Time Division Multiplexing), mỗi cặp gửi–nhận được cấp tài nguyên theo cơ chế nào?",
    options: [
      "Các gói tin được đưa vào hàng đợi chung và phát theo nguyên tắc đến trước phục vụ trước.",
      "Mỗi kết nối sử dụng toàn bộ băng thông trong một khe thời gian (slot) cố định lặp lại theo từng khung (frame).",
      "Mỗi kết nối sử dụng một dải tần số riêng biệt nhưng truyền liên tục tại mọi thời điểm.",
      "Bên gửi tự do phát bất kỳ lúc nào nếu nghe thấy đường truyền đang rỗi."
    ],
    answer: 1,
    explanation: "TDM chia thời gian thành các khung (frame), mỗi khung gồm các khe thời gian (slot) cố định; mỗi cặp truyền–nhận được gán khe định kỳ."
  },
  {
    id: 5, chapter: 1, group: 1,
    question: "Vì sao mạng Internet sử dụng chuyển mạch gói (Packet Switching) thay vì chuyển mạch kênh, dù chuyển mạch gói có thể gây trễ hàng đợi và mất gói?",
    options: [
      "Vì chuyển mạch gói không cần sử dụng bảng chuyển tiếp tại các bộ định tuyến.",
      "Vì chuyển mạch gói chia sẻ dung lượng đường truyền hiệu quả hơn, rất phù hợp với dữ liệu đến ngẫu nhiên.",
      "Vì chuyển mạch gói đảm bảo tốc độ bit cố định tuyệt đối cho mọi phiên kết nối.",
      "Vì chuyển mạch gói loại bỏ hoàn toàn hiện tượng trễ lan truyền trên cáp đồng và cáp quang."
    ],
    answer: 1,
    explanation: "Chuyển mạch gói tận dụng tốt băng thông nhờ chia sẻ tài nguyên theo nhu cầu, phù hợp với bản chất dữ liệu mạng đến ngẫu nhiên (bursty)."
  },
  {
    id: 6, chapter: 1, group: 2,
    question: "Nguyên lý truyền 'Lưu và chuyển tiếp' (Store-and-Forward) tại bộ định tuyến (router) có nghĩa là gì?",
    options: [
      "Router phải nhận trọn vẹn toàn bộ gói tin vào bộ đệm rồi mới bắt đầu truyền gói đó ra liên kết tiếp theo.",
      "Router lưu bản sao của mọi gói tin trong 2 ngày để phục vụ truy vấn lại từ máy chủ gốc.",
      "Router nén các gói tin từ nhiều nguồn thành một mạch ảo dành riêng trước khi phát.",
      "Router chuyển tiếp ngay bit đầu tiên của gói tin sang liên kết ra trước khi nhận hết gói."
    ],
    answer: 0,
    explanation: "Theo cơ chế Store-and-Forward, nút chuyển mạch/router phải nhận đủ tất cả các bit của gói tin rồi mới bắt đầu truyền gói tin đó lên đường liên kết kế tiếp."
  },
  {
    id: 7, chapter: 1, group: 3,
    question: "Xét 1 gói tin kích thước L (bit) đi qua N đường liên kết có cùng tốc độ R (bps), bỏ qua trễ xử lý, hàng đợi và lan truyền. Công thức tổng thời gian truyền từ đầu cuối đến đầu cuối theo Store-and-Forward là gì?",
    options: [
      "d_end-end = N · L / R",
      "d_end-end = (N - 1) · L / R",
      "d_end-end = L / (N · R)",
      "d_end-end = (N + 1) · L / R"
    ],
    answer: 0,
    explanation: "Gói tin phải được truyền trọn vẹn qua từng liên kết nối tiếp nhau, mỗi liên kết mất L/R giây, nên qua N liên kết tổng thời gian là N · L / R."
  },
  {
    id: 8, chapter: 1, group: 4,
    question: "Một máy nguồn gửi liên tiếp 3 gói tin (mỗi gói kích thước L bit) qua 1 router (gồm 2 liên kết có cùng tốc độ R bps), bỏ qua trễ xử lý, hàng đợi và lan truyền. Tổng thời gian để máy đích nhận xong cả 3 gói tin là bao nhiêu?",
    options: [
      "4L / R",
      "3L / R",
      "6L / R",
      "2L / R"
    ],
    answer: 0,
    explanation: "Nhờ truyền song song dạng ống dẫn (pipelining): tại t = L/R router nhận xong gói 1 và bắt đầu chuyển đi; t = 2L/R đích nhận xong gói 1; t = 3L/R đích nhận xong gói 2; t = 4L/R đích nhận xong gói 3."
  },
  {
    id: 9, chapter: 1, group: 4,
    question: "Một gói tin có kích thước L = 7.5 Mb được gửi qua 3 liên kết nối tiếp (qua 2 router), mỗi liên kết có tốc độ R = 1.5 Mbps. Bỏ qua mọi loại trễ khác ngoài trễ truyền dẫn, thời gian từ lúc bắt đầu gửi đến khi đích nhận trọn gói tin là bao nhiêu?",
    options: [
      "20 giây",
      "10 giây",
      "15 giây",
      "5 giây"
    ],
    answer: 2,
    explanation: "Trễ truyền trên 1 liên kết: L/R = 7.5 Mb / 1.5 Mbps = 5 giây. Qua N = 3 liên kết theo Store-and-Forward: d = 3 × 5 = 15 giây."
  },
  {
    id: 10, chapter: 1, group: 2,
    question: "Trong 4 thành phần của trễ nút (nodal delay), thành phần nào biểu thị thời gian để đẩy toàn bộ các bit của gói tin lên đường truyền?",
    options: [
      "Trễ hàng đợi (d_queue)",
      "Trễ lan truyền (d_prop)",
      "Trễ xử lý (d_proc)",
      "Trễ truyền dẫn (d_trans)"
    ],
    answer: 3,
    explanation: "Trễ truyền dẫn (transmission delay) d_trans = L/R là thời gian cần thiết để đẩy tất cả L bit của gói tin lên liên kết tốc độ R bps."
  },
  {
    id: 11, chapter: 1, group: 2,
    question: "Trễ lan truyền (d_prop) trên một liên kết vật lý dài m (mét) với tốc độ lan truyền tín hiệu s (m/s) được xác định bởi công thức nào?",
    options: [
      "d_prop = m / s",
      "d_prop = L / R",
      "d_prop = (L · a) / R",
      "d_prop = s / m"
    ],
    answer: 0,
    explanation: "Trễ lan truyền d_prop = m / s (khoảng cách chia cho vận tốc truyền tín hiệu vật lý, thường s nằm trong khoảng 2×10^8 đến 3×10^8 m/s)."
  },
  {
    id: 12, chapter: 1, group: 1,
    question: "Phát biểu nào sau đây phân biệt ĐÚNG nhất giữa trễ truyền dẫn (d_trans) và trễ lan truyền (d_prop)?",
    options: [
      "d_trans phụ thuộc vào kích thước gói tin L và tốc độ liên kết R; d_prop phụ thuộc vào khoảng cách vật lý và vận tốc tín hiệu.",
      "d_trans chỉ xảy ra tại máy đích; d_prop chỉ xảy ra trong bộ nhớ RAM của router.",
      "d_trans tăng khi tốc độ liên kết R tăng; d_prop giảm khi chiều dài dây dẫn tăng.",
      "d_trans phụ thuộc vào chiều dài dây dẫn; d_prop phụ thuộc vào kích thước gói tin L."
    ],
    answer: 0,
    explanation: "d_trans = L/R (phụ thuộc kích thước gói và băng thông liên kết), còn d_prop = m/s (phụ thuộc khoảng cách địa lý và tốc độ lan truyền trong môi trường)."
  },
  {
    id: 13, chapter: 1, group: 3,
    question: "Trong phân tích trễ hàng đợi (d_queue), gọi a là tốc độ gói tin đến trung bình (gói/s), L là kích thước gói (bit) và R là tốc độ truyền (bps). Điều kiện thiết kế mạng để hàng đợi không bị quá tải vô hạn là gì?",
    options: [
      "(L · a) / R > 1",
      "(R · a) / L >= 1",
      "L / (R · a) > 1",
      "(L · a) / R <= 1"
    ],
    answer: 3,
    explanation: "Hệ số cường độ lưu lượng (traffic intensity) I = (L · a) / R phải thỏa mãn <= 1; nếu > 1 thì tốc độ bit đến vượt quá tốc độ phục vụ, hàng đợi tăng vô hạn và gây mất gói."
  },
  {
    id: 14, chapter: 1, group: 1,
    question: "Điều gì xảy ra tại một router khi tốc độ gói tin đến liên tục vượt quá tốc độ truyền ra của liên kết và bộ đệm (buffer) đã đầy?",
    options: [
      "Router tăng gấp đôi tốc độ xung nhịp để tăng tốc độ truyền R của cáp.",
      "Trễ lan truyền d_prop giảm về 0 để bù đắp thời gian chờ.",
      "Router tự động chuyển sang chế độ chuyển mạch kênh FDM.",
      "Các gói tin mới đến bị loại bỏ (mất gói - packet loss)."
    ],
    answer: 3,
    explanation: "Bộ đệm của router có dung lượng hữu hạn; khi bộ đệm đầy, gói tin mới đến sẽ bị đánh rơi (packet loss)."
  },
  {
    id: 15, chapter: 1, group: 3,
    question: "Công thức tổng trễ tại một nút mạng (nodal delay) d_nodal là tổng của những thành phần nào?",
    options: [
      "d_nodal = d_proc · d_queue + d_trans",
      "d_nodal = d_proc + d_queue + d_trans + d_prop",
      "d_nodal = d_trans + d_prop - d_queue",
      "d_nodal = N · (d_trans + d_prop)"
    ],
    answer: 1,
    explanation: "Tổng trễ tại mỗi nút gồm 4 thành phần: trễ xử lý (d_proc), trễ hàng đợi (d_queue), trễ truyền dẫn (d_trans) và trễ lan truyền (d_prop)."
  },
  {
    id: 16, chapter: 1, group: 3,
    question: "Với mạng không tắc nghẽn (d_queue ≈ 0) gồm N đường liên kết giống nhau (qua N - 1 bộ định tuyến), tổng trễ đầu cuối d_end-end được tính theo công thức nào?",
    options: [
      "d_end-end = N · d_trans + d_prop",
      "d_end-end = N · (d_proc + d_trans + d_prop)",
      "d_end-end = d_proc + N · d_prop",
      "d_end-end = (N - 1) · (d_proc + d_trans + d_prop)"
    ],
    answer: 1,
    explanation: "Theo slide Chương 1, khi qua N liên kết đồng nhất và d_queue ≈ 0, trễ đầu cuối là d_end-end = N(d_proc + d_trans + d_prop)."
  },
  {
    id: 17, chapter: 1, group: 4,
    question: "(Bài 1 cuối Chương 1) Xét liên kết giữa A và B với tốc độ R = 56 kbps, tốc độ lan truyền s = 2.5 × 10^8 m/s, gói tin L = 120 bit. Khoảng cách m giữa A và B bằng bao nhiêu để trễ lan truyền đúng bằng trễ truyền dẫn (d_prop = d_trans)?",
    options: [
      "Khoảng 53.57 km",
      "Khoảng 1,200 km",
      "Khoảng 535.7 km",
      "Khoảng 2,500 km"
    ],
    answer: 2,
    explanation: "Ta có d_trans = 120 / 56,000 ≈ 0.002143 s. Để m/s = d_trans thì m = 0.002143 × 2.5×10^8 ≈ 535,714 m ≈ 535.7 km."
  },
  {
    id: 18, chapter: 1, group: 4,
    question: "(Bài 2 cuối Chương 1) Dữ liệu truyền qua 2 liên kết nối bởi 1 switch: L = 1000 bytes, R1 = R2 = 1 Mbps, d_proc = 2 ms tại switch, d1 = 6000 km, d2 = 3000 km, s = 2.5 × 10^8 m/s, d_queue = 0. Tổng thời gian truyền gói tin từ nguồn đến đích là bao nhiêu?",
    options: [
      "38 ms",
      "62 ms",
      "46 ms",
      "54 ms"
    ],
    answer: 3,
    explanation: "L = 8000 bit => d_trans1 = d_trans2 = 8000 / 10^6 = 8 ms. d_prop1 = 6×10^6 / 2.5×10^8 = 24 ms; d_prop2 = 3×10^6 / 2.5×10^8 = 12 ms; d_proc = 2 ms. Tổng = 8 + 24 + 2 + 8 + 12 = 54 ms."
  },
  {
    id: 19, chapter: 1, group: 4,
    question: "(Bài 3 cuối Chương 1) Một bộ chuyển mạch gói đang truyền dở một nửa gói tin (còn 1/2 gói chưa truyền) và có 4 gói tin đang đợi trong hàng đợi. Biết L = 1250 bytes, tốc độ liên kết R = 1 Mbps. Trễ hàng đợi đối với gói tin thứ 4 đang đợi (hoặc gói mới đến sau 4 gói) là bao nhiêu nếu xét gói mới đến sau 4 gói đó?",
    options: [
      "35 ms",
      "50 ms",
      "40 ms",
      "45 ms"
    ],
    answer: 3,
    explanation: "L = 1250 × 8 = 10,000 bit => L/R = 10 ms/gói. Một nửa gói đang truyền còn 5 ms + 4 gói đợi × 10 ms = 45 ms. Công thức tổng quát: (n·L + (L - x)) / R."
  },
  {
    id: 20, chapter: 1, group: 4,
    question: "(Bài 3 cuối Chương 1) Gọi L là kích thước gói (bit), R là tốc độ liên kết (bps), x là số bit của gói đầu tiên đã được truyền, và n là số gói đang nằm chờ trong hàng đợi. Công thức tổng quát tính trễ hàng đợi cho gói tin mới đến ngay sau n gói đó là gì?",
    options: [
      "((n - 1) · L + x) / R",
      "(n · L + x) / R",
      "(n · L + (L - x)) / R",
      "(n · (L - x)) / R"
    ],
    answer: 2,
    explanation: "Gói mới đến phải chờ phần còn lại của gói đang truyền (L - x) bit cộng với toàn bộ n gói đứng trước (n · L) bit, chia cho tốc độ R."
  },
  {
    id: 21, chapter: 1, group: 4,
    question: "(Bài 4 cuối Chương 1) Cho liên kết R1 -> R2 dài 150 m, tốc độ 100 Mbps, s = 2 × 10^8 m/s. Bỏ qua trễ xử lý và hàng đợi, tổng thời gian để R1 gửi 1 gói tin 512 bytes tới R2 là bao nhiêu?",
    options: [
      "51.20 µs",
      "4.85 µs",
      "41.71 µs",
      "82.66 µs"
    ],
    answer: 2,
    explanation: "L = 512 × 8 = 4096 bit => d_trans = 4096 / 100×10^6 = 40.96 µs. d_prop = 150 / (2×10^8) = 0.75 µs. Tổng = 40.96 + 0.75 = 41.71 µs."
  },
  {
    id: 22, chapter: 1, group: 4,
    question: "(Bài 5 cuối Chương 1) Máy A truyền tệp 4 Mb tới máy B qua 3 liên kết: R1 = 500 kbps, R2 = 2 Mbps, R3 = 1 Mbps. Thông lượng (throughput) của đường truyền và thời gian tối thiểu truyền xong tệp là bao nhiêu?",
    options: [
      "Thông lượng 500 kbps; thời gian 14 giây.",
      "Thông lượng 500 kbps; thời gian 8 giây.",
      "Thông lượng 2 Mbps; thời gian 2 giây.",
      "Thông lượng 1 Mbps; thời gian 4 giây."
    ],
    answer: 1,
    explanation: "Thông lượng bị giới hạn bởi liên kết nút cổ chai: min(500 kbps, 2 Mbps, 1 Mbps) = 500 kbps. Thời gian truyền tệp 4 Mb = 4,000 kb / 500 kbps = 8 giây."
  },
  {
    id: 23, chapter: 1, group: 4,
    question: "(Bài 5b cuối Chương 1) Vẫn bài toán truyền tệp 4 Mb qua 3 liên kết (R1 = 500 kbps, R3 = 1 Mbps), nếu R2 giảm xuống còn 100 kbps thì thông lượng và thời gian truyền tệp thay đổi thành bao nhiêu?",
    options: [
      "Thông lượng 500 kbps; thời gian 8 giây.",
      "Thông lượng 100 kbps; thời gian 20 giây.",
      "Thông lượng 100 kbps; thời gian 40 giây.",
      "Thông lượng 250 kbps; thời gian 16 giây."
    ],
    answer: 2,
    explanation: "Nút cổ chai mới là R2 = 100 kbps = min(500k, 100k, 1M). Thời gian truyền 4 Mb = 4,000 kb / 100 kbps = 40 giây."
  },
  {
    id: 24, chapter: 1, group: 4,
    question: "Có 10 cặp máy chủ–máy khách cùng truyền dữ liệu qua một liên kết trục chung ở lõi mạng có tốc độ R = 100 Mbps. Biết tốc độ truy cập của mỗi máy chủ là R_s = 50 Mbps và mỗi máy khách là R_c = 20 Mbps. Thông lượng trung bình của mỗi kết nối là bao nhiêu?",
    options: [
      "20 Mbps",
      "5 Mbps",
      "50 Mbps",
      "10 Mbps"
    ],
    answer: 3,
    explanation: "Công thức thông lượng cho 10 kết nối chia sẻ liên kết lõi R: min(R_c, R_s, R/10) = min(20, 50, 100/10) = 10 Mbps."
  },
  {
    id: 25, chapter: 1, group: 1,
    question: "Vai trò chính của bảng chuyển tiếp (Forwarding Table) bên trong một bộ định tuyến (router) là gì?",
    options: [
      "Cấp phát số hiệu cổng (Port Number) cho các tiến trình ứng dụng đang chạy trên máy chủ.",
      "Thực hiện mã hóa dữ liệu SSL trước khi đẩy gói tin xuống tầng vật lý.",
      "Lưu trữ toàn bộ nội dung trang web được người dùng truy cập trong vòng 2 ngày.",
      "Ánh xạ địa chỉ đích (hoặc phần đầu địa chỉ đích) của gói tin tới cổng liên kết ra tương ứng."
    ],
    answer: 3,
    explanation: "Bảng chuyển tiếp ánh xạ địa chỉ đích tới liên kết đầu ra để router quyết định đẩy gói tin đi hướng nào."
  },
  {
    id: 26, chapter: 1, group: 1,
    question: "Mối quan hệ giữa giao thức định tuyến (Routing Protocol) và bảng chuyển tiếp (Forwarding Table) trong lõi mạng là gì?",
    options: [
      "Bảng chuyển tiếp tạo ra giao thức định tuyến dựa trên tốc độ truyền dẫn d_trans.",
      "Giao thức định tuyến tự động thiết lập và cập nhật nội dung cho bảng chuyển tiếp.",
      "Giao thức định tuyến chỉ dùng trong mạng chuyển mạch kênh, còn bảng chuyển tiếp dùng trong chuyển mạch gói.",
      "Hai thành phần này hoàn toàn độc lập và luôn phải cấu hình thủ công từng dòng trên mọi router."
    ],
    answer: 1,
    explanation: "Giao thức định tuyến chạy giữa các router để tự động tính toán đường đi và thiết lập bảng chuyển tiếp thay cho việc cấu hình thủ công."
  },
  {
    id: 27, chapter: 1, group: 2,
    question: "Trong kiến trúc Internet, điểm trao đổi lưu lượng nơi nhiều nhà cung cấp dịch vụ (ISP) kết nối ngang hàng với nhau được gọi là gì?",
    options: [
      "Local DNS Server",
      "IXP (Internet Exchange Point)",
      "NIC (Network Interface Card)",
      "Access Net (Mạng truy cập)"
    ],
    answer: 1,
    explanation: "IXP (Internet Exchange Point) là điểm trung chuyển/trao đổi lưu lượng giúp các ISP kết nối trực tiếp (peering) với nhau."
  },
  {
    id: 28, chapter: 1, group: 2,
    question: "Trong các loại phương tiện truyền dẫn vật lý, loại nào truyền xung ánh sáng và đạt tốc độ cao, ít suy hao, chống nhiễu điện từ tốt nhất?",
    options: [
      "Kênh vô tuyến mặt đất (Terrestrial radio)",
      "Cáp đồng trục (Coaxial cable)",
      "Cáp sợi quang (Fiber optic cable)",
      "Cáp xoắn đôi không bọc chống nhiễu (UTP)"
    ],
    answer: 2,
    explanation: "Cáp quang truyền tín hiệu dưới dạng xung ánh sáng trong lõi thủy tinh, cho băng thông rất cao, suy hao thấp và miễn nhiễu điện từ."
  },
  {
    id: 29, chapter: 1, group: 1,
    question: "Chức năng chính của tầng Giao vận (Transport) trong mô hình phân tầng Internet là gì?",
    options: [
      "Chuyển đổi bit 0/1 thành tín hiệu điện hoặc xung ánh sáng trên dây dẫn.",
      "Định tuyến gói tin IP từ nguồn đến đích qua nhiều bộ định tuyến khác nhau.",
      "Truyền dữ liệu giữa hai tiến trình (process-to-process) ở hai đầu cuối bằng TCP hoặc UDP.",
      "Phát hiện lỗi bit trên từng chặng liên kết vật lý kế tiếp nhau bằng CRC."
    ],
    answer: 2,
    explanation: "Tầng giao vận cung cấp dịch vụ truyền dữ liệu giữa các tiến trình ứng dụng (process-to-process) thông qua TCP và UDP."
  },
  {
    id: 30, chapter: 1, group: 1,
    question: "Chức năng chính của tầng Mạng (Network) trong mô hình 5 tầng Internet là gì?",
    options: [
      "Đảm bảo mọi gói tin không bao giờ bị mất thông qua cơ chế bắt tay 3 bước.",
      "Điều khiển truy nhập đường truyền dùng chung giữa các trạm trong cùng mạng LAN.",
      "Định tuyến các gói dữ liệu (datagram) từ máy nguồn đến máy đích qua mạng liên kết.",
      "Quản lý các phiên đăng nhập và tải tệp của người dùng cuối."
    ],
    answer: 2,
    explanation: "Tầng mạng chịu trách nhiệm định tuyến và chuyển tiếp datagram từ host nguồn tới host đích (sử dụng IP và các giao thức định tuyến)."
  },
  {
    id: 31, chapter: 1, group: 2,
    question: "Thứ tự đóng gói dữ liệu (Encapsulation) khi đi từ tầng cao xuống tầng thấp ở máy gửi là gì?",
    options: [
      "Segment -> Message -> Frame -> Datagram",
      "Frame -> Datagram -> Segment -> Message",
      "Datagram -> Segment -> Message -> Frame",
      "Message -> Segment -> Datagram -> Frame"
    ],
    answer: 3,
    explanation: "Ứng dụng tạo Message -> tầng Giao vận bọc thành Segment -> tầng Mạng bọc thành Datagram -> tầng Liên kết bọc thành Frame."
  },
  {
    id: 32, chapter: 1, group: 1,
    question: "Trong mô hình OSI 7 tầng, 2 tầng nào KHÔNG có mặt tách biệt trong kiến trúc 5 tầng của Internet (TCP/IP) mà được gộp vào tầng Ứng dụng?",
    options: [
      "Tầng Phiên (Session) và Tầng Trình diễn (Presentation)",
      "Tầng Mạng và Tầng Giao vận",
      "Tầng Giao vận và Tầng Phiên",
      "Tầng Vật lý và Tầng Liên kết dữ liệu"
    ],
    answer: 0,
    explanation: "Mô hình 5 tầng Internet không tách riêng tầng Phiên (Session) và tầng Trình diễn (Presentation); các chức năng này do tầng Ứng dụng đảm nhiệm nếu cần."
  },
  {
    id: 33, chapter: 1, group: 3,
    question: "Trong lịch sử phát triển chuyển mạch gói, công trình nghiên cứu lý thuyết hàng đợi năm 1961 chứng minh hiệu quả của chuyển mạch gói gắn liền với tên tuổi nào?",
    options: [
      "Vinton Cerf",
      "Leonard Kleinrock",
      "Robert Metcalfe",
      "Tim Berners-Lee"
    ],
    answer: 1,
    explanation: "Năm 1961, Leonard Kleinrock công bố nghiên cứu lý thuyết hàng đợi chứng minh hiệu quả của chuyển mạch gói."
  },
  {
    id: 34, chapter: 1, group: 3,
    question: "Trong kiến trúc lõi mạng, thiết bị nào chỉ hoạt động đến tầng Vật lý và tầng Liên kết dữ liệu (không xử lý đến tầng Mạng)?",
    options: [
      "Cổng biên liên miền (BGP Gateway)",
      "Máy chủ DNS gốc (Root DNS Server)",
      "Bộ định tuyến (Router)",
      "Bộ chuyển mạch lớp 2 (Link-layer Switch)"
    ],
    answer: 3,
    explanation: "Switch lớp 2 chỉ xử lý tầng Liên kết dữ liệu và Vật lý; Router xử lý đến tầng Mạng (tầng 3)."
  },
  {
    id: 35, chapter: 1, group: 4,
    question: "Một đường truyền có băng thông R = 10 Mbps, kích thước gói L = 10,000 bit. Nếu lưu lượng gói tin đến trung bình là a = 800 gói/giây thì cường độ lưu lượng I = (L·a)/R bằng bao nhiêu và hàng đợi có ổn định không?",
    options: [
      "I = 1.25 > 1, hàng đợi bị quá tải.",
      "I = 8.0 > 1, mất 80% số gói tin.",
      "I = 0.8 <= 1, hàng đợi ổn định.",
      "I = 0.08 <= 1, hàng đợi hoàn toàn trống."
    ],
    answer: 2,
    explanation: "L·a = 10,000 × 800 = 8,000,000 bps = 8 Mbps. I = 8 Mbps / 10 Mbps = 0.8 <= 1 nên hệ thống hàng đợi ổn định."
  },
  {
    id: 36, chapter: 1, group: 4,
    question: "Một đường liên kết chuyển mạch kênh sử dụng TDM có 1 khung chia thành 4 khe thời gian (mỗi khe 64 kbps). Nếu chỉ có 1 người dùng đang truyền dữ liệu và 3 khe còn lại im lặng, người dùng đó đạt tốc độ tối đa bao nhiêu?",
    options: [
      "16 kbps",
      "192 kbps",
      "64 kbps",
      "256 kbps"
    ],
    answer: 2,
    explanation: "Trong TDM chuyển mạch kênh, mỗi kết nối chỉ được dùng đúng khe thời gian cố định của mình (64 kbps) và không thể chiếm dụng khe rỗi của kết nối khác."
  },
  {
    id: 37, chapter: 1, group: 4,
    question: "Trong mạng chuyển mạch gói, có 10 người dùng chia sẻ liên kết 1 Mbps. Mỗi người dùng chỉ phát ở tốc độ 100 kbps trong 10% thời gian. Nhận xét nào đúng về xác suất hơn 10 người cùng phát đồng thời nếu tăng tổng số người dùng lên 35 người?",
    options: [
      "Mỗi người chỉ được cấp cố định 1/35 Mbps liên tục suốt phiên kết nối.",
      "Mạng bắt buộc phải chuyển sang FDM mới phục vụ được 35 người.",
      "Mạng chuyển mạch gói không bao giờ cho phép quá 10 người kết nối.",
      "Xác suất có hơn 10 người cùng phát đồng thời là rất nhỏ, nên vẫn phục vụ tốt 35 người với chất lượng tương đương."
    ],
    answer: 3,
    explanation: "Đây là ví dụ kinh điển chứng minh ưu thế ghép kênh thống kê của chuyển mạch gói: với p = 0.1 và 35 người, xác suất >10 người cùng phát rất nhỏ (< 0.0004)."
  },
  {
    id: 38, chapter: 1, group: 1,
    question: "Định nghĩa 'Góc nhìn dịch vụ' (Services View) coi mạng Internet là gì?",
    options: [
      "Một giao thức duy nhất quy định khuôn dạng gói tin của mọi tầng.",
      "Cơ sở hạ tầng cung cấp dịch vụ truyền thông cho các ứng dụng phân tán (Web, Email, VoIP, Game...).",
      "Tập hợp các dây cáp đồng, cáp quang và bộ định tuyến vật lý nối liền nhau.",
      "Một hệ thống quản lý địa chỉ MAC duy nhất cho từng nhà sản xuất thiết bị mạng."
    ],
    answer: 1,
    explanation: "Theo góc nhìn dịch vụ, Internet là hạ tầng cung cấp các dịch vụ (như tin cậy hoặc không tin cậy) và giao diện lập trình cho các ứng dụng phân tán."
  },
  {
    id: 39, chapter: 1, group: 2,
    question: "Trong một giao thức mạng (Protocol), 3 yếu tố chính cần được quy định rõ ràng là gì?",
    options: [
      "Khuôn dạng bản tin (format), thứ tự gửi/nhận bản tin, và hành động thực hiện khi gửi/nhận.",
      "Giá thành cáp quang, số lượng người dùng tối đa, và hệ điều hành của máy chủ.",
      "Số hiệu cổng nguồn, tên miền TLD, và thuật toán nén ảnh JPEG.",
      "Tần số sóng mang, kích thước bộ đệm RAM, và tên nhà cung cấp dịch vụ ISP."
    ],
    answer: 0,
    explanation: "Giao thức mạng quy định khuôn dạng (format) và thứ tự các bản tin trao đổi giữa các thực thể, cùng các hành động khi truyền hoặc nhận bản tin."
  },
  {
    id: 40, chapter: 1, group: 4,
    question: "Một liên kết dài 10,000 km có vận tốc lan truyền s = 2.5 × 10^8 m/s. Nếu gửi một gói tin kích thước L = 1,000 bit với tốc độ R = 1 Mbps, thành phần trễ nào chiếm tỷ trọng lớn hơn hẳn?",
    options: [
      "Trễ lan truyền d_prop = 40 ms lớn hơn hẳn trễ truyền dẫn d_trans = 1 ms.",
      "Trễ truyền dẫn d_trans = 40 ms lớn hơn hẳn trễ lan truyền d_prop = 1 ms.",
      "Trễ truyền dẫn d_trans = 100 ms lớn hơn trễ lan truyền d_prop = 4 ms.",
      "Hai thành phần bằng nhau và đều bằng 10 ms."
    ],
    answer: 0,
    explanation: "d_prop = (10,000 × 10^3) / (2.5 × 10^8) = 0.04 s = 40 ms. d_trans = 1,000 / 10^6 = 0.001 s = 1 ms. Do đó d_prop lớn hơn d_trans gấp 40 lần."
  },
  {
    id: 41, chapter: 2, group: 1,
    question: "Điểm khác biệt cơ bản nhất của kiến trúc Peer-to-Peer (P2P) thuần túy so với kiến trúc Client-Server là gì?",
    options: [
      "Kiến trúc P2P bắt buộc mọi máy trạm phải có địa chỉ IP tĩnh do ICANN cấp riêng.",
      "Kiến trúc P2P chỉ chạy trên giao thức UDP và không bao giờ sử dụng TCP.",
      "Kiến trúc P2P không cần máy chủ trung tâm luôn bật để cung cấp dịch vụ; các máy ngang hàng giao tiếp trực tiếp.",
      "Trong P2P, các máy khách tuyệt đối không được truyền dữ liệu trực tiếp cho nhau."
    ],
    answer: 2,
    explanation: "Trong P2P thuần túy, mỗi nút vừa là client vừa là server (một chương trình duy nhất trên máy người dùng) và trao đổi dữ liệu trực tiếp mà không phụ thuộc server trung tâm."
  },
  {
    id: 42, chapter: 2, group: 2,
    question: "Một ứng dụng mạng sử dụng máy chủ trung tâm để xác thực đăng nhập và tìm kiếm người dùng, sau đó các máy khách gọi thoại/truyền dữ liệu trực tiếp với nhau (ví dụ Skype) thuộc mô hình kiến trúc nào?",
    options: [
      "Peer-to-Peer thuần túy",
      "Mô hình chuyển mạch kênh TDM",
      "Client-Server thuần túy",
      "Mô hình lai (Hybrid giữa Client-Server và P2P)"
    ],
    answer: 3,
    explanation: "Mô hình lai (Hybrid) kết hợp máy chủ trung tâm để quản lý đăng nhập/tìm kiếm và giao tiếp P2P trực tiếp giữa các máy khách sau đó (như Skype, tin nhắn trực tuyến)."
  },
  {
    id: 43, chapter: 2, group: 2,
    question: "Trong giao tiếp giữa các tiến trình ứng dụng qua mạng, 'Socket' được định nghĩa là gì?",
    options: [
      "Bảng ánh xạ tên miền sang địa chỉ IP tại máy chủ DNS cục bộ.",
      "Giao diện phần mềm (API) nằm giữa tiến trình ứng dụng và tầng giao vận.",
      "Một thiết bị phần cứng gắn trên bo mạch chủ để cắm dây mạng RJ45.",
      "Địa chỉ vật lý 48-bit được ghi cứng vào card mạng NIC khi xuất xưởng."
    ],
    answer: 1,
    explanation: "Socket là giao diện lập trình (API) đóng vai trò cánh cửa để tiến trình ứng dụng gửi/nhận thông điệp xuống và lên từ tầng giao vận."
  },
  {
    id: 44, chapter: 2, group: 1,
    question: "Để định danh chính xác một tiến trình nhận đang chạy trên một máy đích trong mạng Internet, cần tối thiểu 2 thông tin nào?",
    options: [
      "Địa chỉ IP 32-bit (xác định host) và Số hiệu cổng Port Number (xác định tiến trình)",
      "Tên miền TLD và mã trạng thái HTTP",
      "Số thứ tự phân mảnh IPv4 và giá trị TTL",
      "Địa chỉ MAC 48-bit và tên hệ điều hành"
    ],
    answer: 0,
    explanation: "Địa chỉ IP 32-bit định danh duy nhất máy chủ (host) trên mạng, còn Port Number (ví dụ 80 cho Web, 25 cho Mail) xác định tiến trình cụ thể trên host đó."
  },
  {
    id: 45, chapter: 2, group: 1,
    question: "4 loại yêu cầu dịch vụ tầng giao vận mà các ứng dụng mạng quan tâm gồm những yếu tố nào?",
    options: [
      "Phân mảnh gói tin, Định tuyến OSPF, Phát hiện lỗi CRC và Chuyển mạch kênh.",
      "Độ dài cáp quang, Số lượng cổng Switch, Chuẩn Wi-Fi và Bảng MAC.",
      "Truyền tin cậy, Thông lượng, Thời gian (độ trễ) và An toàn bảo mật.",
      "Địa chỉ IPv6, Giao thức ICMP, Bộ nhớ đệm DNS và Tốc độ xung nhịp CPU."
    ],
    answer: 2,
    explanation: "Slide Chương 2 nêu 4 yêu cầu dịch vụ tầng giao vận: truyền dữ liệu tin cậy, thông lượng (throughput), thời gian (timing) và an toàn bảo mật (security)."
  },
  {
    id: 46, chapter: 2, group: 1,
    question: "Dịch vụ giao vận Internet (TCP và UDP) hiện nay có đảm bảo cứng về thông lượng tối thiểu và giới hạn thời gian trễ cho ứng dụng không?",
    options: [
      "UDP đảm bảo thông lượng cố định còn TCP đảm bảo thời gian trễ cố định.",
      "Chỉ cần bật thêm SSL ở tầng ứng dụng là Internet sẽ đảm bảo thông lượng cố định.",
      "TCP đảm bảo tuyệt đối cả thông lượng lẫn thời gian trễ dưới 10 ms.",
      "Cả TCP và UDP đều KHÔNG cung cấp sự đảm bảo cứng về thông lượng và thời gian."
    ],
    answer: 3,
    explanation: "Internet (TCP/UDP) hoạt động theo nỗ lực tốt nhất (best-effort), không đảm bảo cứng về thông lượng tối thiểu hay thời gian trễ (timing)."
  },
  {
    id: 47, chapter: 2, group: 3,
    question: "Để bổ sung tính năng bảo mật (mã hóa, toàn vẹn dữ liệu, xác thực) cho kết nối TCP, tầng ứng dụng thường sử dụng giao thức nào?",
    options: [
      "SSL (Secure Sockets Layer)",
      "ICMP",
      "ARP",
      "POP3"
    ],
    answer: 0,
    explanation: "TCP truyền dữ liệu dạng rõ (cleartext); để bảo mật, các ứng dụng dùng SSL (chạy ở tầng ứng dụng phía trên TCP) để mã hóa và xác thực."
  },
  {
    id: 48, chapter: 2, group: 3,
    question: "Theo bảng ánh xạ ứng dụng và giao thức giao vận trong slide Chương 2, nhóm ứng dụng nào sau đây sử dụng TCP?",
    options: [
      "Điện thoại Internet (SIP/RTP) bắt buộc chỉ dùng TCP và cấm dùng UDP",
      "Chỉ có FTP và Telnet dùng TCP; HTTP và SMTP dùng UDP",
      "E-mail (SMTP), Truy cập từ xa (Telnet), Web (HTTP), Truyền tệp (FTP)",
      "DNS truy vấn tên miền thông thường luôn dùng TCP làm mặc định"
    ],
    answer: 2,
    explanation: "SMTP, Telnet, HTTP và FTP đều cần truyền dữ liệu không mất mát nên sử dụng TCP; các ứng dụng thoại/đa phương tiện thời gian thực thường dùng UDP (hoặc TCP)."
  },
  {
    id: 49, chapter: 2, group: 1,
    question: "Sự khác nhau giữa Non-persistent HTTP và Persistent HTTP khi tải một trang web chứa 1 tệp HTML và 10 ảnh JPEG là gì?",
    options: [
      "Non-persistent HTTP mở 1 kết nối TCP riêng cho mỗi đối tượng rồi đóng; Persistent HTTP gửi nhiều đối tượng trên cùng một kết nối TCP.",
      "Non-persistent HTTP chỉ tải được ảnh JPEG; Persistent HTTP chỉ tải được tệp HTML.",
      "Non-persistent HTTP giữ kết nối mở mãi mãi; Persistent HTTP đóng kết nối ngay sau byte đầu tiên.",
      "Non-persistent HTTP dùng giao thức UDP; Persistent HTTP dùng giao thức TCP."
    ],
    answer: 0,
    explanation: "Non-persistent HTTP tạo một kết nối TCP mới cho từng object rồi đóng ngay. Persistent HTTP cho phép nhiều object đi qua cùng một kết nối TCP."
  },
  {
    id: 50, chapter: 2, group: 4,
    question: "Theo sơ đồ Non-persistent HTTP trong slide Chương 2, để tải 1 đối tượng (object) qua một kết nối TCP mới (gồm 1 RTT bắt tay TCP và 1 RTT yêu cầu/nhận đối tượng, bỏ qua thời gian truyền file), tổng thời gian tối thiểu cho 1 đối tượng là bao nhiêu?",
    options: [
      "3 RTT",
      "2 RTT",
      "4 RTT",
      "1 RTT"
    ],
    answer: 1,
    explanation: "Slide Chương 2 minh họa mỗi lần tải 1 object bằng Non-persistent HTTP tốn 2 × RTT (1 RTT thiết lập TCP + 1 RTT gửi HTTP request và nhận object)."
  },
  {
    id: 51, chapter: 2, group: 2,
    question: "Trong khuôn dạng bản tin HTTP Request, phương thức nào được dùng khi client chỉ muốn lấy phần tiêu đề (header) của phản hồi mà không tải phần thân đối tượng?",
    options: [
      "HEAD",
      "POST",
      "GET",
      "LIST"
    ],
    answer: 0,
    explanation: "Slide Chương 2 trình bày 3 phương thức chính: GET (lấy đối tượng), POST (gửi dữ liệu form trong body) và HEAD (chỉ lấy header phản hồi, bỏ qua thân đối tượng)."
  },
  {
    id: 52, chapter: 2, group: 2,
    question: "Trong HTTP Request, phương thức POST khác phương thức GET ở điểm nào khi gửi dữ liệu người dùng nhập từ biểu mẫu (form)?",
    options: [
      "POST luôn trả về mã lỗi 404, còn GET luôn trả về mã 301.",
      "POST không hỗ trợ mã hóa ASCII, còn GET chỉ dùng cho giao thức FTP.",
      "POST đặt dữ liệu đầu vào trong phần thân thực thể (entity body), còn GET thường đính kèm tham số trên dòng URL.",
      "POST chỉ chạy trên cổng 21, còn GET chạy trên cổng 80."
    ],
    answer: 2,
    explanation: "Phương thức POST gửi dữ liệu đầu vào của người dùng trong entity body của bản tin HTTP Request."
  },
  {
    id: 53, chapter: 2, group: 3,
    question: "Khi máy chủ Web trả về mã trạng thái HTTP '301 Moved Permanently', thông tin địa chỉ URL mới của đối tượng được đặt ở trường tiêu đề (header) nào?",
    options: [
      "Accept-Ranges",
      "Server",
      "Location",
      "ETag"
    ],
    answer: 2,
    explanation: "Mã 301 Moved Permanently báo đối tượng đã chuyển vĩnh viễn sang địa chỉ mới được chỉ định trong trường header Location."
  },
  {
    id: 54, chapter: 2, group: 3,
    question: "Ý nghĩa của cặp mã trạng thái HTTP '400 Bad Request' và '505 HTTP Version Not Supported' lần lượt là gì?",
    options: [
      "400: Không tìm thấy tài liệu; 505: Hết thời gian chờ kết nối TCP.",
      "400: Bản tin yêu cầu sai cú pháp nên server không hiểu; 505: Server không hỗ trợ phiên bản HTTP của yêu cầu.",
      "400: Thành công; 505: Đối tượng đã chuyển chỗ.",
      "400: Sai mật khẩu đăng nhập; 505: Lỗi ghi tệp tin lên đĩa."
    ],
    answer: 1,
    explanation: "400 Bad Request là lỗi cú pháp từ phía client khiến server không hiểu; 505 là phiên bản HTTP không được server hỗ trợ."
  },
  {
    id: 55, chapter: 2, group: 4,
    question: "(Bài tập 2.2) Cho dòng đầu của phản hồi HTTP: 'HTTP/1.1 200 OK', 'Date: Tue, 07 Mar 2008 12:39:45GMT', 'Last-Modified: Sat, 10 Dec2005 18:27:46 GMT'. Phát biểu nào ĐÚNG?",
    options: [
      "Server chuyển hướng văn bản; thời điểm sửa đổi lần cuối là 12:39:45 GMT ngày 07/03/2008.",
      "Server tìm thấy văn bản; thời điểm cung cấp văn bản là 12:39:45 GMT ngày 07/03/2008.",
      "Server không tìm thấy văn bản; văn bản được sửa đổi lần cuối vào 07/03/2008.",
      "Server báo lỗi cú pháp; văn bản được tạo mới vào ngày 10/12/2005."
    ],
    answer: 1,
    explanation: "Mã '200 OK' nghĩa là server đã tìm thấy văn bản. Trường 'Date' cho biết thời điểm server gửi phản hồi (Tue, 07 Mar 2008 12:39:45 GMT)."
  },
  {
    id: 56, chapter: 2, group: 4,
    question: "(Bài tập 2.2) Trong gói tin HTTP response có các trường: 'Last-Modified: Sat, 10 Dec2005 18:27:46 GMT', 'Content-Length: 3874', và phần thân bắt đầu bằng '<!doctype html...'. Số byte của văn bản trả lời và 5 byte đầu tiên là gì?",
    options: [
      "Số byte: 3874 bit; 5 byte đầu: '<html'.",
      "Số byte: 3874 byte; 5 byte đầu: '<!doc'.",
      "Số byte: 200 byte; 5 byte đầu: 'HTTP/'.",
      "Số byte: 453 byte; 5 byte đầu: 'Date:'."
    ],
    answer: 1,
    explanation: "Trường Content-Length: 3874 cho biết thân văn bản dài 3874 byte. Phần thân ngay sau dòng trống (<cr><lf><cr><lf>) bắt đầu bằng '<!doctype...', nên 5 byte đầu là '<!doc'."
  },
  {
    id: 57, chapter: 2, group: 4,
    question: "(Bài tập 2.2) Trong cùng gói tin phản hồi HTTP trên, trường 'Last-Modified: Sat, 10 Dec2005 18:27:46 GMT' cho biết điều gì?",
    options: [
      "Thời điểm cuối cùng tài liệu/văn bản trên server được chỉnh sửa.",
      "Thời gian kết nối TCP được giữ mở tối đa trước khi ngắt.",
      "Mã định danh phiên bản bộ nhớ đệm ETag của trình duyệt.",
      "Tên phần mềm máy chủ Web và hệ điều hành đang chạy."
    ],
    answer: 0,
    explanation: "Last-Modified chỉ ra thời gian cuối cùng mà nội dung tài liệu được sửa đổi trên máy chủ."
  },
  {
    id: 58, chapter: 2, group: 1,
    question: "Giao thức truyền tập tin FTP (RFC 959) có đặc điểm nổi bật nào về kết nối và trạng thái?",
    options: [
      "Chỉ sử dụng 1 kết nối TCP cổng 80 cho cả lệnh điều khiển và truyền tệp.",
      "Phi trạng thái (stateless) và chỉ dùng 1 kết nối UDP duy nhất.",
      "Phi trạng thái (stateless) và đóng kết nối TCP ngay sau mỗi lệnh đăng nhập.",
      "Duy trì trạng thái (stateful) và sử dụng 2 kết nối TCP song song tách biệt (điều khiển và dữ liệu)."
    ],
    answer: 3,
    explanation: "FTP duy trì trạng thái (lưu thư mục hiện tại, thông tin xác thực) và mở 2 kết nối TCP tách biệt: kết nối điều khiển (out-of-band) và kết nối dữ liệu."
  },
  {
    id: 59, chapter: 2, group: 3,
    question: "Trong giao thức FTP, số hiệu cổng mặc định của kết nối điều khiển (control connection) và kết nối dữ liệu (data connection) lần lượt là bao nhiêu?",
    options: [
      "Điều khiển: 20; Dữ liệu: 21",
      "Điều khiển: 25; Dữ liệu: 53",
      "Điều khiển: 80; Dữ liệu: 21",
      "Điều khiển: 21; Dữ liệu: 20"
    ],
    answer: 3,
    explanation: "FTP dùng cổng 21 cho kết nối điều khiển (gửi lệnh, xác thực) và cổng 20 cho kết nối dữ liệu (truyền file hoặc danh sách thư mục)."
  },
  {
    id: 60, chapter: 2, group: 2,
    question: "Kết nối dữ liệu (data connection) của FTP hoạt động theo vòng đời nào?",
    options: [
      "Được mở khi bắt đầu truyền một tệp tin/danh sách thư mục và đóng lại ngay sau khi truyền xong.",
      "Chạy trên giao thức UDP nên không có khái niệm mở hay đóng kết nối.",
      "Chỉ mở một lần duy nhất cho lệnh USER và đóng trước khi gửi lệnh PASS.",
      "Luôn mở liên tục từ lúc đăng nhập đến lúc tắt máy tính dù không truyền tệp nào."
    ],
    answer: 0,
    explanation: "Khác với kết nối điều khiển (giữ suốt phiên), kết nối dữ liệu của FTP được mở cho mỗi lần truyền tệp/LIST và đóng lại sau khi xong."
  },
  {
    id: 61, chapter: 2, group: 3,
    question: "Thứ tự 5 bước thiết lập và truyền tệp trong phiên làm việc FTP theo slide Chương 2 là gì?",
    options: [
      "Gửi user/pass -> Cung cấp hostname -> Truyền file -> Mở kết nối TCP -> Server xác thực.",
      "Mở kết nối TCP -> Cung cấp hostname -> Server xác thực -> Gửi user/pass -> Truyền file.",
      "Truyền file -> Mở kết nối TCP -> Cung cấp hostname -> Gửi user/pass -> Server xác thực.",
      "Cung cấp hostname -> Client mở kết nối TCP tới server -> Gửi user/pass -> Server xác thực -> Truyền file."
    ],
    answer: 3,
    explanation: "5 bước FTP: (1) Cung cấp hostname cho FTP client -> (2) Client mở kết nối TCP -> (3) Gửi xác thực user/pass -> (4) Server xác thực -> (5) Truyền file."
  },
  {
    id: 62, chapter: 2, group: 2,
    question: "Trong tập lệnh FTP, cặp lệnh 'RETR filename' và 'STOR filename' tương ứng với thao tác nào?",
    options: [
      "RETR: xóa tệp trên server; STOR: đổi tên tệp trên server.",
      "RETR: liệt kê danh sách thư mục; STOR: đóng kết nối điều khiển.",
      "RETR: gửi tên đăng nhập; STOR: gửi mật khẩu.",
      "RETR: tải tệp từ server về client (get); STOR: tải tệp từ client lên server (put)."
    ],
    answer: 3,
    explanation: "RETR (retrieve) dùng để lấy tệp từ máy chủ về máy khách; STOR (store) dùng để gửi/lưu tệp từ máy khách lên máy chủ."
  },
  {
    id: 63, chapter: 2, group: 3,
    question: "Trong các mã phản hồi của FTP, mã '331' và mã '425' có ý nghĩa gì?",
    options: [
      "331: Đang bắt đầu truyền dữ liệu; 425: Lỗi ghi tệp lên ổ đĩa.",
      "331: Sai mật khẩu; 425: Chuyển hướng sang máy chủ khác.",
      "331: Tên người dùng hợp lệ, yêu cầu nhập mật khẩu; 425: Không thể mở kết nối dữ liệu.",
      "331: Không tìm thấy thư mục; 425: Đã đóng kết nối điều khiển thành công."
    ],
    answer: 2,
    explanation: "Mã FTP cần nhớ: 331 (Username OK, password required), 125 (Data connection already open; transfer starting), 425 (Can't open data connection), 452 (Error writing file)."
  },
  {
    id: 64, chapter: 2, group: 3,
    question: "Trong giao thức gửi thư điện tử SMTP (cổng 25, mã ASCII 7-bit), chuỗi ký tự nào đánh dấu kết thúc một bản tin email?",
    options: [
      "END_MAIL\\n",
      "</smtp>",
      "CRLF.CRLF (một dòng chỉ chứa dấu chấm '.')",
      "EOF.EOF"
    ],
    answer: 2,
    explanation: "SMTP xác định kết thúc phần nội dung thư bằng chuỗi CRLF.CRLF (tức một dấu chấm đứng riêng trên một dòng)."
  },
  {
    id: 65, chapter: 2, group: 1,
    question: "So sánh giữa giao thức SMTP và HTTP, điểm giống và khác nhau cơ bản là gì?",
    options: [
      "Giống: đều dùng lệnh/phản hồi ASCII và mã trạng thái; Khác: HTTP đóng gói mỗi đối tượng trong một bản tin riêng, còn SMTP gửi nhiều đối tượng trong cùng một bản tin.",
      "Giống: đều kết thúc bản tin bằng chuỗi CRLF.CRLF; Khác: SMTP là giao thức kéo (pull) từ mail server.",
      "Giống: đều là giao thức đẩy (push) qua UDP; Khác: HTTP dùng cổng 25 còn SMTP dùng cổng 80.",
      "Giống: đều truyền dữ liệu nhị phân thô không cần mã hóa; Khác: SMTP chỉ gửi được văn bản thuần, không hỗ trợ đính kèm nhiều phần."
    ],
    answer: 0,
    explanation: "Cả SMTP và HTTP đều tương tác theo lệnh/phản hồi ASCII và mã trạng thái. Tuy nhiên HTTP gửi mỗi object trong một response riêng, còn SMTP gộp nhiều object trong một bản tin."
  },
  {
    id: 66, chapter: 2, group: 2,
    question: "Vì sao khi nhận thư từ Mail Server về thiết bị người dùng (User Agent), người ta không dùng SMTP mà dùng POP (RFC 1939) hoặc IMAP (RFC 1730)?",
    options: [
      "Vì SMTP không sử dụng được giao thức TCP ở tầng giao vận.",
      "Vì POP và IMAP không cần xác thực tên người dùng và mật khẩu.",
      "Vì SMTP là giao thức đẩy (push) dùng để chuyển thư tới mail server, không phải giao thức kéo (pull) để người dùng truy xuất thư từ hộp thư.",
      "Vì SMTP chỉ hoạt động trên mạng không dây 802.11 còn POP/IMAP chạy trên cáp quang."
    ],
    answer: 2,
    explanation: "SMTP là giao thức đẩy (push) giữa các mail server; để kéo (pull) thư từ mail server về máy người dùng cần các giao thức truy cập thư như POP hoặc IMAP."
  },
  {
    id: 67, chapter: 2, group: 1,
    question: "Sự khác nhau chính giữa POP (RFC 1939) và IMAP (RFC 1730) theo slide Chương 2 là gì?",
    options: [
      "POP cho phép đăng nhập và tải thư về máy; IMAP hỗ trợ nhiều tính năng hơn như quản lý, sắp xếp thư trực tiếp trên server.",
      "POP dùng để gửi thư đi qua cổng 25; IMAP dùng để phân giải tên miền qua cổng 53.",
      "POP luôn lưu toàn bộ thư trên máy chủ; IMAP bắt buộc xóa thư khỏi máy chủ ngay khi đọc.",
      "POP là giao thức lớp mạng; IMAP là giao thức lớp liên kết dữ liệu."
    ],
    answer: 0,
    explanation: "POP đơn giản (đăng nhập và lấy thư về), trong khi IMAP có nhiều tính năng hơn cho phép thao tác và quản lý thư trực tiếp trên mail server."
  },
  {
    id: 68, chapter: 2, group: 2,
    question: "Hệ thống tên miền DNS (Domain Name System) là gì và client gửi truy vấn DNS mặc định qua giao thức giao vận/cổng nào?",
    options: [
      "Dịch vụ cấp phát địa chỉ MAC tự động trong mạng LAN; chạy trên UDP cổng 67.",
      "Giao thức truyền tệp ngang hàng P2P; chạy trên TCP cổng 21.",
      "Cơ sở dữ liệu tập trung tại một siêu máy tính duy nhất; chạy trên TCP cổng 80.",
      "Cơ sở dữ liệu phân tán cài đặt trên hệ thống máy chủ phân cấp để ánh xạ tên miền–IP; client truy vấn qua UDP cổng 53."
    ],
    answer: 3,
    explanation: "DNS là cơ sở dữ liệu phân tán trên hệ thống máy chủ phân cấp ánh xạ giữa tên miền và địa chỉ IP, sử dụng UDP cổng 53 cho truy vấn."
  },
  {
    id: 69, chapter: 2, group: 3,
    question: "3 cấp máy chủ phân cấp chính trong hệ thống DNS toàn cầu (không tính Local DNS của ISP) theo thứ tự từ trên xuống là gì?",
    options: [
      "Authoritative DNS -> Root DNS -> TLD DNS",
      "Root DNS -> Top-Level Domain (TLD) DNS -> Authoritative DNS",
      "Proxy DNS -> Authoritative DNS -> ISP DNS",
      "Local DNS -> TLD DNS -> Root DNS"
    ],
    answer: 1,
    explanation: "Hệ thống DNS phân cấp 3 tầng: Root DNS server (13 cụm địa điểm) -> TLD DNS server (.com, .edu, .vn...) -> Authoritative DNS server (của tổ chức)."
  },
  {
    id: 70, chapter: 2, group: 2,
    question: "Local DNS Server (máy chủ tên miền cục bộ) có vai trò gì trong quá trình phân giải tên miền?",
    options: [
      "Là 13 máy chủ gốc duy nhất trên thế giới lưu toàn bộ bản ghi IP của mọi trang web.",
      "Là phần mềm trình duyệt web giúp hiển thị mã HTML.",
      "Là máy chủ chỉ lưu trữ các tên miền quốc gia như .uk, .fr, .jp.",
      "Là máy chủ mặc định do nhà cung cấp dịch vụ (ISP) hoặc tổ chức vận hành, nhận truy vấn từ host và hỏi tiếp hệ thống DNS phân cấp."
    ],
    answer: 3,
    explanation: "Mỗi ISP/tổ chức thường có Local DNS Server đóng vai trò trung gian (proxy) tiếp nhận truy vấn từ máy trạm và đi hỏi Root/TLD/Authoritative."
  },
  {
    id: 71, chapter: 2, group: 1,
    question: "Trong cơ chế truy vấn DNS lặp (Iterative Query) — ví dụ máy tại cis.poly.edu tìm IP của gaia.cs.umass.edu — máy chủ Root DNS trả lời điều gì cho Local DNS?",
    options: [
      "Báo lỗi 404 Not Found vì Root DNS không chứa tên miền .edu.",
      "Tự động kết nối tới gaia.cs.umass.edu để tải trang web hộ máy khách.",
      "Trả về trực tiếp địa chỉ IP của gaia.cs.umass.edu.",
      "Trả về địa chỉ IP của máy chủ TLD DNS quản lý miền .edu."
    ],
    answer: 3,
    explanation: "Trong truy vấn lặp, máy chủ được hỏi không tự đi hỏi giùm mà trả về địa chỉ IP của máy chủ cấp tiếp theo (Root trả về IP của TLD .edu)."
  },
  {
    id: 72, chapter: 2, group: 4,
    question: "Theo sơ đồ 8 bước truy vấn DNS lặp từ máy trạm tại cis.poly.edu muốn tìm IP của gaia.cs.umass.edu, thứ tự các máy chủ mà Local DNS (dns.poly.edu) lần lượt liên hệ là gì?",
    options: [
      "Authoritative (umass.edu) -> TLD (.edu) -> Root DNS",
      "TLD (.edu) -> Root DNS -> Authoritative (dns.umass.edu)",
      "Root DNS -> TLD (.edu) -> Authoritative (dns.umass.edu)",
      "Root DNS -> Authoritative (dns.umass.edu) -> TLD (.edu)"
    ],
    answer: 2,
    explanation: "Local DNS hỏi Root (bước 2–3), sau đó hỏi TLD .edu (bước 4–5), rồi hỏi Authoritative dns.umass.edu (bước 6–7) trước khi trả kết quả về cho host (bước 8)."
  },
  {
    id: 73, chapter: 2, group: 1,
    question: "Truy vấn DNS đệ quy (Recursive Query) khác truy vấn lặp (Iterative Query) ở điểm nào và thực tế có phổ biến giữa các máy chủ DNS cấp cao không?",
    options: [
      "Trong truy vấn đệ quy, máy chủ được hỏi phải tự đi hỏi tiếp các cấp sau thay cho bên hỏi rồi trả kết quả cuối; cơ chế này ít được dùng giữa các server cấp cao vì gây tải lớn.",
      "Truy vấn đệ quy không trả về địa chỉ IP mà chỉ trả về địa chỉ MAC.",
      "Trong truy vấn đệ quy, client phải tự liên hệ trực tiếp với cả 13 Root DNS server; đây là cơ chế duy nhất được dùng trên Internet.",
      "Truy vấn đệ quy luôn bỏ qua Local DNS Server của ISP."
    ],
    answer: 0,
    explanation: "Truy vấn đệ quy đặt gánh nặng tra cứu lên các DNS server (phải hỏi dây chuyền tới cùng), nên ít dùng trong thực tế giữa Root/TLD."
  },
  {
    id: 74, chapter: 2, group: 3,
    question: "Để giảm lưu lượng truy vấn và tăng tốc độ phân giải tên miền, các máy chủ DNS lưu tạm (cache) kết quả truy vấn trong một khoảng thời gian mặc định thường là bao lâu theo slide Chương 2?",
    options: [
      "2 giây",
      "2 phút",
      "2 ngày",
      "2 năm"
    ],
    answer: 2,
    explanation: "Slide Chương 2 nêu rõ: các máy chủ DNS lưu tạm (caching) thông tin ánh xạ trong bộ nhớ đệm thường khoảng 2 ngày trước khi xóa để cập nhật mới."
  },
  {
    id: 75, chapter: 2, group: 4,
    question: "Một ứng dụng truyền tệp qua mạng cần đảm bảo 100% không mất dữ liệu (no loss), nhưng có thể chấp nhận tốc độ thay đổi linh hoạt (elastic) và không có ràng buộc thời gian thực khắt khe. Giao thức giao vận nào phù hợp nhất?",
    options: [
      "ICMP",
      "TCP",
      "UDP",
      "ARP"
    ],
    answer: 1,
    explanation: "Các ứng dụng không chấp nhận mất dữ liệu và có thông lượng co giãn (như Web, Email, truyền tệp) sử dụng TCP."
  },
  {
    id: 76, chapter: 2, group: 4,
    question: "Một ứng dụng điện thoại Internet (VoIP) yêu cầu độ trễ tương tác thấp (vài trăm ms), chấp nhận mất một tỷ lệ nhỏ gói tin nhưng cần tốc độ truyền tối thiểu vài kbps. Đặc tính này phù hợp với giao thức giao vận nào?",
    options: [
      "Sử dụng HTTP Non-persistent để đóng mở kết nối liên tục.",
      "Bắt buộc dùng FTP cổng 21 để duy trì trạng thái thư mục.",
      "Chỉ dùng SMTP vì có mã hóa ASCII.",
      "Thường dùng UDP (hoặc TCP tùy ứng dụng) do không cần truyền lại gói trễ làm gián đoạn âm thanh."
    ],
    answer: 3,
    explanation: "Ứng dụng nhạy cảm thời gian và chịu được mất mát nhỏ (loss-tolerant) như VoIP (SIP/RTP) thường dùng UDP (Slide 1-17 cũng ghi nhận UDP hoặc TCP cho điện thoại Internet)."
  },
  {
    id: 77, chapter: 2, group: 2,
    question: "Trên cùng một máy chủ vừa chạy dịch vụ Web (HTTP) vừa chạy dịch vụ nhận thư (SMTP), hệ điều hành phân biệt dữ liệu đến thuộc về ứng dụng nào nhờ vào yếu tố nào?",
    options: [
      "Số hiệu cổng đích (Port Number: 80 cho Web, 25 cho SMTP)",
      "Tên trình duyệt trong trường User-Agent",
      "Độ dài của địa chỉ MAC 48-bit",
      "Địa chỉ IP nguồn của máy chủ DNS"
    ],
    answer: 0,
    explanation: "Cùng một máy chủ có chung địa chỉ IP, nên Port Number là yếu tố phân biệt các tiến trình ứng dụng khác nhau trên máy đó."
  },
  {
    id: 78, chapter: 2, group: 3,
    question: "Trong một bản tin HTTP Request, dấu hiệu nào cho máy chủ biết phần tiêu đề (header lines) đã kết thúc?",
    options: [
      "Dấu chấm phẩy (;) ở cuối dòng đầu tiên",
      "Một dòng trống chỉ chứa ký tự xuống dòng kép (\\r\\n)",
      "Chuỗi ký tự CRLF.CRLF",
      "Mã trạng thái 200 OK ở cuối gói tin"
    ],
    answer: 1,
    explanation: "Trong HTTP, phần header kết thúc bằng một dòng trống (\\r\\n\\r\\n), ngay sau đó là phần thân (entity body) nếu có."
  },
  {
    id: 79, chapter: 2, group: 4,
    question: "Giả sử một máy khách thực hiện kết nối FTP tải 3 tệp tin khác nhau từ cùng một máy chủ trong một phiên đăng nhập. Tổng cộng có bao nhiêu kết nối TCP được mở (tính cả điều khiển và dữ liệu)?",
    options: [
      "1 kết nối TCP duy nhất.",
      "4 kết nối TCP (1 kết nối điều khiển suốt phiên + 3 kết nối dữ liệu mở/đóng cho 3 tệp).",
      "6 kết nối TCP (3 điều khiển + 3 dữ liệu).",
      "3 kết nối TCP (mỗi tệp dùng chung điều khiển và dữ liệu)."
    ],
    answer: 1,
    explanation: "FTP giữ 1 kết nối điều khiển (port 21) xuyên suốt phiên và mở/đóng 1 kết nối dữ liệu (port 20) riêng cho mỗi lần truyền tệp, tổng cộng 1 + 3 = 4 kết nối."
  },
  {
    id: 80, chapter: 2, group: 4,
    question: "Nếu một tên miền vừa mới đổi địa chỉ IP trên Authoritative DNS Server nhưng người dùng tại một ISP vẫn bị trỏ về địa chỉ IP cũ trong khoảng 1–2 ngày, nguyên nhân hợp lý nhất là gì?",
    options: [
      "Do cổng 53 của UDP bị khóa bởi giao thức SMTP.",
      "Do Local DNS Server đang lưu giữ kết quả ánh xạ cũ trong bộ nhớ đệm (DNS Cache).",
      "Do giao thức TCP không hỗ trợ cập nhật bảng định tuyến.",
      "Do máy chủ Root DNS đã xóa bỏ tên miền cấp cao TLD."
    ],
    answer: 1,
    explanation: "Local DNS Server lưu cache ánh xạ tên miền–IP (thường 2 ngày) để tăng tốc truy vấn, nên thông tin IP mới chưa được cập nhật ngay khi cache chưa hết hạn."
  },
  {
    id: 81, chapter: 3, group: 1,
    question: "Sự khác biệt cơ bản giữa điều khiển luồng (Flow Control) và điều khiển tắc nghẽn (Congestion Control) trong TCP là gì?",
    options: [
      "Điều khiển luồng chạy ở tầng Mạng; điều khiển tắc nghẽn chạy ở tầng Liên kết dữ liệu.",
      "Điều khiển luồng chỉ dùng cho giao thức UDP; điều khiển tắc nghẽn chỉ dùng cho giao thức HTTP.",
      "Điều khiển luồng làm tăng gấp đôi tốc độ phát khi mất gói; điều khiển tắc nghẽn luôn giữ tốc độ bằng 0.",
      "Điều khiển luồng tránh làm tràn bộ đệm của bên nhận (dùng rwnd); điều khiển tắc nghẽn tránh làm quá tải các bộ định tuyến trong mạng (dùng cwnd)."
    ],
    answer: 3,
    explanation: "Flow control bảo vệ bộ đệm ứng dụng của máy nhận (RcvBuffer) thông qua cửa sổ rwnd; Congestion control bảo vệ mạng khỏi tắc nghẽn thông qua cửa sổ cwnd."
  },
  {
    id: 82, chapter: 3, group: 2,
    question: "Trong cơ chế điều khiển luồng của TCP, trường 16-bit nào trong phần đầu (header) được máy nhận gửi ngược lại để báo cho máy gửi biết dung lượng bộ đệm còn trống?",
    options: [
      "Checksum",
      "rwnd (Receive Window)",
      "MSS (Maximum Segment Size)",
      "cwnd (Congestion Window)"
    ],
    answer: 1,
    explanation: "Máy nhận thông báo dung lượng bộ đệm còn trống (RcvBuffer - dữ liệu chưa đọc) qua trường rwnd (Receive Window) dài 16 bit trong TCP header."
  },
  {
    id: 83, chapter: 3, group: 3,
    question: "Theo slide Chương 3, kích thước bộ đệm nhận mặc định (RcvBuffer) thường được cài đặt cho một socket TCP là bao nhiêu?",
    options: [
      "512 bytes",
      "4096 bytes",
      "1024 bytes",
      "65535 bytes"
    ],
    answer: 1,
    explanation: "Slide Chương 3 nêu giá trị mặc định điển hình của RcvBuffer là 4096 bytes (nhiều hệ điều hành hiện đại có thể tự động điều chỉnh)."
  },
  {
    id: 84, chapter: 3, group: 4,
    question: "Một tệp kích thước 500,000 bytes được truyền qua TCP với kích thước dữ liệu tối đa mỗi đoạn là MSS = 1,000 bytes (byte đầu tiên đánh số 0). Số thứ tự (Sequence Number) của đoạn thứ 1, thứ 2 và thứ 3 lần lượt là bao nhiêu?",
    options: [
      "0, 1024, 2048",
      "1, 2, 3",
      "0, 1000, 2000",
      "1000, 2000, 3000"
    ],
    answer: 2,
    explanation: "Seq của một TCP segment là chỉ số byte đầu tiên của dữ liệu trong segment đó: Đoạn 1 (byte 0–999) có Seq = 0; Đoạn 2 (1000–1999) có Seq = 1000; Đoạn 3 có Seq = 2000."
  },
  {
    id: 85, chapter: 3, group: 4,
    question: "Trong ví dụ luồng 500,000 bytes với MSS = 1,000 bytes (byte đánh số từ 0 đến 499,999), đoạn TCP cuối cùng (đoạn thứ 500) mang giá trị Sequence Number là bao nhiêu?",
    options: [
      "499,999",
      "500,000",
      "499,000",
      "498,000"
    ],
    answer: 2,
    explanation: "Đoạn thứ 500 chứa các byte từ 499,000 đến 499,999, do đó byte đầu tiên của đoạn là 499,000 (Seq = 499,000)."
  },
  {
    id: 86, chapter: 3, group: 4,
    question: "Máy A đã nhận được từ máy B các byte có số thứ tự 0–535 và 900–1000 (đang bị thiếu các byte 536–899). Theo cơ chế biên nhận tích lũy (Cumulative ACK) của TCP, máy A sẽ gửi gói tin với giá trị Ack # bằng bao nhiêu?",
    options: [
      "1001",
      "536",
      "535",
      "900"
    ],
    answer: 1,
    explanation: "TCP dùng Cumulative ACK: Ack # là số thứ tự của byte tiếp theo đang mong đợi theo đúng thứ tự liên tục. Vì thiếu từ byte 536 nên A vẫn gửi Ack # = 536."
  },
  {
    id: 87, chapter: 3, group: 4,
    question: "Nếu máy A đã nhận đủ các byte 0–535 từ máy B và chưa nhận thêm byte nào sau đó, máy A gửi lại gói tin với giá trị Ack # là bao nhiêu?",
    options: [
      "0",
      "536",
      "537",
      "535"
    ],
    answer: 1,
    explanation: "Byte tiếp theo mà máy A mong đợi nhận từ B là byte 536, nên trường Ack # được đặt bằng 536."
  },
  {
    id: 88, chapter: 3, group: 3,
    question: "Công thức tính hiệu suất sử dụng đường truyền của bên gửi (U_sender) trong giao thức Stop-and-Wait (với kích thước gói L, tốc độ liên kết R, thời gian khứ hồi RTT) là gì?",
    options: [
      "U_sender = (RTT - L/R) / (L/R)",
      "U_sender = (L/R) / RTT",
      "U_sender = (L/R) / (RTT + L/R)",
      "U_sender = RTT / (RTT + L/R)"
    ],
    answer: 2,
    explanation: "Trong một chu kỳ RTT + L/R, bên gửi chỉ thực sự đẩy dữ liệu lên đường truyền trong khoảng L/R, nên U_sender = (L/R) / (RTT + L/R)."
  },
  {
    id: 89, chapter: 3, group: 4,
    question: "Một liên kết có tốc độ R = 1 Gbps (10^9 bps), thời gian truyền một chiều là 15 ms (RTT = 30 ms), kích thước gói tin L = 8,000 bits. Nếu dùng Stop-and-Wait, hiệu suất sử dụng đường truyền U_sender bằng bao nhiêu?",
    options: [
      "Khoảng 0.0267% (0.000267)",
      "Khoảng 50% (0.50)",
      "Khoảng 26.7% (0.267)",
      "Khoảng 2.67% (0.0267)"
    ],
    answer: 0,
    explanation: "L/R = 8000 / 10^9 = 8 µs = 0.008 ms. U_sender = 0.008 / (30 + 0.008) ≈ 0.000267 (tức 0.0267%, thông lượng thực tế chỉ ~267 kbps trên đường 1 Gbps!)."
  },
  {
    id: 90, chapter: 3, group: 4,
    question: "Với cùng thông số ở câu trên (R = 1 Gbps, L = 8,000 bits, RTT = 30 ms), nếu cải tiến bằng cơ chế Pipelining cho phép gửi liên tiếp 3 gói tin trước khi chờ ACK, hiệu suất U_sender tăng lên thành bao nhiêu?",
    options: [
      "Khoảng 0.080% (0.000801)",
      "Khoảng 0.80% (0.00801)",
      "Khoảng 8.01% (0.0801)",
      "Khoảng 80.1% (0.801)"
    ],
    answer: 0,
    explanation: "Với cửa sổ 3 gói, U_sender = (3 × L/R) / (RTT + L/R) = 0.024 / 30.008 ≈ 0.000801 (tăng gấp 3 lần so với Stop-and-Wait)."
  },
  {
    id: 91, chapter: 3, group: 1,
    question: "Trong giai đoạn Khởi đầu chậm (Slow-Start) của điều khiển tắc nghẽn TCP, kích thước cửa sổ tắc nghẽn (cwnd) tăng như thế nào sau mỗi RTT (khi nhận được ACK hợp lệ)?",
    options: [
      "Giảm đi một nửa sau mỗi RTT để tránh tắc nghẽn.",
      "Tăng tuyến tính thêm 1 MSS sau mỗi RTT.",
      "Khởi đầu bằng 1 MSS và tăng gấp đôi (theo cấp số nhân) sau mỗi RTT cho tới khi đạt ngưỡng (threshold).",
      "Giữ nguyên cố định ở mức 1 MSS cho đến khi kết thúc kết nối."
    ],
    answer: 2,
    explanation: "Ở giai đoạn Slow-Start, cwnd bắt đầu từ 1 MSS và tăng thêm 1 MSS cho mỗi ACK nhận được, tương đương tăng gấp đôi sau mỗi RTT (1 -> 2 -> 4 -> 8...)."
  },
  {
    id: 92, chapter: 3, group: 1,
    question: "Khi cwnd vượt qua giá trị ngưỡng (threshold), TCP chuyển từ Slow-Start sang giai đoạn Tránh tắc nghẽn (Congestion Avoidance). Lúc này cwnd tăng trưởng ra sao?",
    options: [
      "Tăng tuyến tính (cộng thêm khoảng 1 MSS sau mỗi RTT).",
      "Tăng ngẫu nhiên theo thời gian trễ lan truyền.",
      "Đặt lại cwnd = 1 MSS ngay lập tức.",
      "Tăng gấp đôi sau mỗi RTT."
    ],
    answer: 0,
    explanation: "Trong Congestion Avoidance, TCP tăng chậm hơn theo kiểu cộng tính (additive increase): tăng thêm 1 MSS sau mỗi RTT."
  },
  {
    id: 93, chapter: 3, group: 4,
    question: "Một kết nối TCP đang ở trạng thái cwnd = 20 MSS thì xảy ra sự cố hết giờ (Timeout). Theo quy tắc điều khiển tắc nghẽn trong slide Chương 3, giá trị ngưỡng (threshold) và cwnd mới sẽ là bao nhiêu?",
    options: [
      "threshold = 20 MSS; cwnd = 1 MSS (quay lại Slow-Start).",
      "threshold = 10 MSS; cwnd = 10 MSS (vào Congestion Avoidance).",
      "threshold = 10 MSS; cwnd = 1 MSS (quay lại Slow-Start).",
      "threshold = 1 MSS; cwnd = 10 MSS (vào Congestion Avoidance)."
    ],
    answer: 2,
    explanation: "Khi xảy ra Timeout (dấu hiệu tắc nghẽn nặng), TCP đặt threshold = cwnd / 2 = 10 MSS và đưa cwnd về 1 MSS để chạy lại từ Slow-Start."
  },
  {
    id: 94, chapter: 3, group: 4,
    question: "Một kết nối TCP đang truyền ở mức cwnd = 12 MSS thì nhận được 3 biên nhận trùng lặp (3 duplicate ACKs). Giá trị threshold và cwnd mới sẽ được cập nhật thành bao nhiêu?",
    options: [
      "threshold = 12 MSS; cwnd = 6 MSS (quay lại Slow-Start).",
      "threshold = 6 MSS; cwnd = 1 MSS (quay lại Slow-Start).",
      "threshold = 3 MSS; cwnd = 12 MSS (giữ nguyên tốc độ).",
      "threshold = 6 MSS; cwnd = 6 MSS (chuyển sang Congestion Avoidance)."
    ],
    answer: 3,
    explanation: "3 duplicate ACKs báo hiệu mất gói nhẹ hơn Timeout: TCP đặt threshold = cwnd / 2 = 6 MSS và giảm cwnd xuống bằng threshold (= 6 MSS), tiếp tục tăng tuyến tính."
  },
  {
    id: 95, chapter: 3, group: 1,
    question: "Vì sao TCP phản ứng nhẹ nhàng hơn khi nhận được 3 ACK trùng lặp so với khi bị Timeout?",
    options: [
      "Vì 3 ACK trùng lặp do tầng Liên kết dữ liệu tự tạo ra.",
      "Vì 3 ACK trùng lặp chứng tỏ mạng vẫn đang chuyển được các gói tin sau đó tới đích (chỉ mất cục bộ), còn Timeout nghĩa là không nhận được phản hồi nào.",
      "Vì 3 ACK trùng lặp chỉ xảy ra khi đường truyền là cáp quang.",
      "Vì Timeout chỉ xảy ra trong giao thức UDP chứ không có ở TCP."
    ],
    answer: 1,
    explanation: "Nhận được 3 duplicate ACKs nghĩa là các segment tiếp theo vẫn đến được máy nhận, mạng chưa tắc nghẽn tê liệt như trường hợp Timeout."
  },
  {
    id: 96, chapter: 3, group: 2,
    question: "Số lượng byte tối đa có thể gửi mà chưa nhận được biên nhận (unACKed data) trong một kết nối TCP bị giới hạn bởi biểu thức nào?",
    options: [
      "LastByteSent - LastByteAcked <= min(cwnd, rwnd)",
      "cwnd + rwnd <= RcvBuffer",
      "LastByteSent - LastByteAcked >= max(cwnd, rwnd)",
      "LastByteSent + LastByteAcked <= MSS"
    ],
    answer: 0,
    explanation: "TCP phải thỏa mãn đồng thời cả điều khiển luồng và điều khiển tắc nghẽn, nên lượng dữ liệu chưa được ACK không vượt quá min(cwnd, rwnd)."
  },
  {
    id: 97, chapter: 3, group: 2,
    question: "Trong dải số hiệu cổng 16-bit (0–65535), dải cổng nào được quy định là 'Well-known ports' (cổng phổ biến dành cho các dịch vụ chuẩn như HTTP 80, FTP 21, SMTP 25, DNS 53)?",
    options: [
      "0 – 1023",
      "1000 – 9999",
      "49152 – 65535",
      "1024 – 49151"
    ],
    answer: 0,
    explanation: "Cổng 0–1023 là Well-known ports; 1024–49151 là Registered ports; 49152–65535 là Dynamic/Private ports."
  },
  {
    id: 98, chapter: 3, group: 3,
    question: "Phần đầu (header) của một gói tin UDP có kích thước cố định là bao nhiêu byte và gồm những trường nào?",
    options: [
      "8 bytes: Source Port, Dest Port, Length, Checksum (mỗi trường 16 bit).",
      "4 bytes: chỉ gồm Source Port và Dest Port.",
      "20 bytes: Source Port, Dest Port, Seq, Ack, Flags.",
      "12 bytes: Source IP, Dest IP, Length, Checksum."
    ],
    answer: 0,
    explanation: "UDP header rất gọn nhẹ, cố định 8 bytes gồm 4 trường 16-bit: Source Port, Destination Port, Length và Checksum."
  },
  {
    id: 99, chapter: 3, group: 1,
    question: "Mục đích của thao tác dồn kênh (Multiplexing) ở máy gửi tại tầng Giao vận là gì?",
    options: [
      "Chia một kết nối TCP thành nhiều kênh tần số FDM.",
      "Đọc dữ liệu từ nhiều socket ứng dụng khác nhau, gắn thêm header giao vận (chứa số cổng) rồi chuyển xuống tầng Mạng.",
      "Phân phát các đoạn dữ liệu nhận được từ tầng Mạng lên đúng socket của từng ứng dụng.",
      "Nén nhiều gói tin IP thành một khung Ethernet duy nhất."
    ],
    answer: 1,
    explanation: "Dồn kênh (Multiplexing) ở bên gửi thu thập dữ liệu từ nhiều socket, đóng gói header tầng giao vận để tạo segment chuyển xuống tầng Mạng."
  },
  {
    id: 100, chapter: 3, group: 1,
    question: "Thao tác phân kênh (Demultiplexing) đối với một socket TCP sử dụng bộ 4 thông số (4-tuple) nào để định danh chính xác kết nối?",
    options: [
      "(Source MAC, Destination MAC, Source Port, Destination Port).",
      "Chỉ cần (Destination IP, Destination Port).",
      "(Sequence Number, Ack Number, rwnd, cwnd).",
      "(Source IP, Source Port, Destination IP, Destination Port)."
    ],
    answer: 3,
    explanation: "Socket TCP hướng kết nối được định danh bởi bộ 4 thông số: IP nguồn, Cổng nguồn, IP đích, Cổng đích; nhờ vậy server phân biệt được nhiều client kết nối tới cùng một cổng (ví dụ cổng 80)."
  },
  {
    id: 101, chapter: 3, group: 4,
    question: "(Bài tập 1 cuối Chương 3) Hai máy khách A và B cùng mở phiên Telnet tới cùng máy chủ S (cổng dịch vụ Telnet 23). Nếu A dùng cổng nguồn 26145 và B cũng vô tình chọn cổng nguồn 26145, các gói tin gửi từ A và B tới S có bị nhầm lẫn tại S không?",
    options: [
      "Có, vì Telnet chạy trên UDP chỉ kiểm tra cổng đích.",
      "Có, vì trùng cả cổng nguồn 26145 và cổng đích 23.",
      "Không, vì địa chỉ IP nguồn của A và B khác nhau nên bộ 4 thông số (4-tuple) tại S vẫn khác nhau.",
      "Không, vì S tự động đổi cổng dịch vụ Telnet của B sang cổng 24."
    ],
    answer: 2,
    explanation: "Socket TCP phân kênh theo bộ 4 thông số (Src IP, Src Port, Dst IP, Dst Port). Vì Src IP của A và B khác nhau nên S vẫn phân biệt rạch ròi hai kết nối."
  },
  {
    id: 102, chapter: 3, group: 3,
    question: "Phần đầu cố định (chưa tính Options) của một TCP segment có kích thước tối thiểu bao nhiêu byte?",
    options: [
      "8 bytes",
      "64 bytes",
      "40 bytes",
      "20 bytes"
    ],
    answer: 3,
    explanation: "TCP header cố định dài 20 bytes (5 hàng × 32 bit), chưa tính phần Options tùy chọn."
  },
  {
    id: 103, chapter: 3, group: 2,
    question: "Trong quá trình thiết lập kết nối TCP bằng bắt tay 3 bước (3-way handshake), các cờ (flags) nào được bật ở Bước 1 (Client -> Server), Bước 2 (Server -> Client) và Bước 3 (Client -> Server)?",
    options: [
      "Bước 1: ACK=1; Bước 2: SYN=1; Bước 3: RST=1.",
      "Bước 1: FIN=1; Bước 2: FIN=1, ACK=1; Bước 3: ACK=1.",
      "Bước 1: SYN=1; Bước 2: SYN=1, ACK=1; Bước 3: ACK=1.",
      "Bước 1: PSH=1; Bước 2: URG=1; Bước 3: SYN=1."
    ],
    answer: 2,
    explanation: "Bắt tay 3 bước TCP: Client gửi SYN=1 (Seq=x) -> Server đáp SYN=1, ACK=1 (Seq=y, Ack=x+1) -> Client xác nhận ACK=1 (Ack=y+1)."
  },
  {
    id: 104, chapter: 3, group: 4,
    question: "Trong bắt tay 3 bước TCP, nếu Client chọn số thứ tự khởi tạo client_isn = 100 và Server chọn server_isn = 500, thì giá trị trường Ack ở gói tin Bước 2 (SYNACK) và Bước 3 (ACK) lần lượt là bao nhiêu?",
    options: [
      "Bước 2: Ack = 501; Bước 3: Ack = 101.",
      "Bước 2: Ack = 101; Bước 3: Ack = 102.",
      "Bước 2: Ack = 100; Bước 3: Ack = 500.",
      "Bước 2: Ack = 101; Bước 3: Ack = 501."
    ],
    answer: 3,
    explanation: "Cờ SYN tiêu tốn 1 số thứ tự logic, nên Server trả Ack = client_isn + 1 = 101, và Client trả Ack = server_isn + 1 = 501."
  },
  {
    id: 105, chapter: 3, group: 1,
    question: "Khi đóng một kết nối TCP đang hoạt động, cờ nào được đặt bằng 1 để thông báo bên gửi không còn dữ liệu truyền nữa?",
    options: [
      "FIN",
      "PSH",
      "URG",
      "SYN"
    ],
    answer: 0,
    explanation: "Cờ FIN (Finish) được dùng để yêu cầu đóng một chiều kết nối TCP một cách tuần tự."
  },
  {
    id: 106, chapter: 3, group: 2,
    question: "Trong giao thức truyền tin cậy rdt, sự chuyển biến từ rdt 2.0 sang rdt 2.1 nhằm giải quyết vấn đề gì?",
    options: [
      "Tốc độ truyền dẫn của cáp quang vượt quá 1 Gbps.",
      "Bộ đệm máy nhận bị tràn do không có trường rwnd.",
      "Gói tin phản hồi ACK/NAK bị lỗi bit (corrupted), dẫn đến bên gửi gửi lại gây trùng lặp gói nếu không có số thứ tự (0 và 1).",
      "Kênh truyền bắt đầu xuất hiện hiện tượng mất gói hoàn toàn."
    ],
    answer: 2,
    explanation: "rdt 2.0 bị treo/lặp khi bản thân ACK/NAK bị hỏng bit. rdt 2.1 bổ sung số thứ tự 0/1 cho gói dữ liệu để bên nhận phát hiện bản sao trùng lặp."
  },
  {
    id: 107, chapter: 3, group: 2,
    question: "Giao thức rdt 2.2 khác rdt 2.1 ở điểm cải tiến nào?",
    options: [
      "Bỏ luôn cả ACK và thay bằng cơ chế truyền không tin cậy UDP.",
      "Cho phép gửi đồng thời N gói tin mà không cần chờ phản hồi.",
      "Bỏ gói tin NAK, chỉ sử dụng ACK kèm số thứ tự của gói tin đã nhận đúng gần nhất.",
      "Sử dụng mã CRC-32 thay cho Checksum 16-bit."
    ],
    answer: 2,
    explanation: "rdt 2.2 là giao thức không dùng NAK (NAK-free): bên nhận gửi ACK(seq) cho gói hợp lệ cuối cùng; nếu bên gửi nhận 2 ACK trùng nhau thì hiểu là gói kế tiếp bị lỗi."
  },
  {
    id: 108, chapter: 3, group: 1,
    question: "Giao thức rdt 3.0 bổ sung cơ chế nào để xử lý trường hợp kênh truyền vừa gây lỗi bit vừa làm MẤT gói dữ liệu hoặc gói ACK?",
    options: [
      "Chuyển từ chuyển mạch gói sang chuyển mạch kênh.",
      "Tăng gấp đôi kích thước trường Checksum lên 32 bit.",
      "Yêu cầu tầng Ứng dụng tự bấm nút gửi lại bằng tay.",
      "Bộ đếm thời gian (Countdown Timer) để truyền lại khi hết giờ (timeout)."
    ],
    answer: 3,
    explanation: "Khi gói tin hoặc ACK bị mất trên đường truyền, bên gửi sẽ chờ mãi nếu không có Timer; rdt 3.0 dùng bộ đếm thời gian để kích hoạt truyền lại."
  },
  {
    id: 109, chapter: 3, group: 1,
    question: "So sánh hai giao thức Pipelining là Go-Back-N (GBN) và Selective Repeat (SR) khi có 1 gói tin ở giữa cửa sổ bị mất:",
    options: [
      "SR không cần bộ đếm thời gian cho từng gói, còn GBN dùng một timer riêng cho mỗi gói.",
      "GBN dùng ACK tích lũy và gửi lại toàn bộ các gói từ gói bị mất trở đi; SR dùng ACK riêng lẻ, lưu đệm các gói đến sau và chỉ gửi lại đúng gói bị mất.",
      "GBN chỉ gửi lại đúng gói bị mất; SR gửi lại toàn bộ các gói từ gói bị mất trở đi.",
      "Cả GBN và SR đều không dùng bộ đệm ở bên nhận."
    ],
    answer: 1,
    explanation: "GBN bên nhận loại bỏ gói sai thứ tự và dùng cumulative ACK, buộc bên gửi phát lại từ gói lỗi trở đi. SR bên nhận đệm gói đúng sau gói mất và chỉ phát lại gói mất."
  },
  {
    id: 110, chapter: 3, group: 3,
    question: "Trong TCP header, trường 'Header Length' (4 bit) biểu diễn độ dài phần đầu TCP theo đơn vị nào?",
    options: [
      "Số byte",
      "Số bit",
      "Số khung Ethernet",
      "Số từ 32-bit (4 bytes)"
    ],
    answer: 3,
    explanation: "Trường head len (4 bit) tính theo đơn vị từ 32-bit (4 bytes). Ví dụ header 20 bytes có giá trị head len = 5 (5 × 4 = 20 bytes)."
  },
  {
    id: 111, chapter: 3, group: 4,
    question: "Tính tổng kiểm tra (UDP Checksum 16-bit) bằng phép cộng bù 1 cho hai từ 16-bit: A = 1110011001100110 và B = 1101010101010101. Nếu phép cộng sinh ra bit nhớ tràn ở bit thứ 16, quy tắc tính bù 1 xử lý bit nhớ đó như thế nào?",
    options: [
      "Chuyển sang phép chia đa thức module 2 như CRC.",
      "Bỏ qua bit nhớ tràn và giữ nguyên 16 bit kết quả.",
      "Trừ đi 1 ở bit cao nhất (MSB) của kết quả.",
      "Cộng vòng (wraparound) bit nhớ tràn vào bit thấp nhất (LSB) rồi lấy bù 1 (đảo tất cả các bit)."
    ],
    answer: 3,
    explanation: "Trong Internet/UDP Checksum, mọi bit nhớ tràn (carry-out) được cộng vòng vào vị trí bit thấp nhất, sau đó đảo bit (lấy bù 1) để ra giá trị Checksum."
  },
  {
    id: 112, chapter: 3, group: 1,
    question: "Tại sao một số ứng dụng như DNS, SNMP hoặc thoại thời gian thực (VoIP) lại ưu tiên sử dụng UDP thay vì TCP?",
    options: [
      "Vì UDP cho phép bỏ qua địa chỉ IP ở tầng Mạng.",
      "Vì UDP không mất thời gian bắt tay thiết lập kết nối, phần đầu nhỏ (8 bytes) và không bị cơ chế điều khiển tắc nghẽn kìm hãm tốc độ phát.",
      "Vì UDP đảm bảo 100% không bao giờ mất gói và luôn đúng thứ tự.",
      "Vì UDP có sẵn cơ chế mã hóa SSL tích hợp trong header 8 byte."
    ],
    answer: 1,
    explanation: "UDP không cần bắt tay (0 RTT setup), header chỉ 8 bytes và không áp đặt điều khiển tắc nghẽn hay truyền lại gây trễ."
  },
  {
    id: 113, chapter: 3, group: 3,
    question: "Trong mô hình TCP, MSS (Maximum Segment Size) dùng để chỉ đại lượng nào?",
    options: [
      "Thời gian tối đa một gói tin được phép tồn tại trên mạng.",
      "Kích thước tối đa phần dữ liệu tầng ứng dụng (payload) chứa trong một TCP segment, không tính TCP/IP header.",
      "Số lượng kết nối TCP tối đa mà một máy chủ Web có thể phục vụ.",
      "Tổng kích thước của cả TCP header, IP header và dữ liệu ứng dụng."
    ],
    answer: 1,
    explanation: "MSS là kích thước tối đa phần dữ liệu (payload) từ tầng ứng dụng được đóng vào một TCP segment (không bao gồm phần header)."
  },
  {
    id: 114, chapter: 3, group: 4,
    question: "Một máy nhận TCP có bộ đệm RcvBuffer = 4096 bytes. Hiện trong bộ đệm đang có 1596 bytes dữ liệu đã nhận nhưng tiến trình ứng dụng chưa kịp đọc ra. Giá trị rwnd máy nhận gửi về cho máy gửi là bao nhiêu?",
    options: [
      "2500 bytes",
      "1596 bytes",
      "5692 bytes",
      "4096 bytes"
    ],
    answer: 0,
    explanation: "rwnd = RcvBuffer - [LastByteRcvd - LastByteRead] = 4096 - 1596 = 2500 bytes."
  },
  {
    id: 115, chapter: 3, group: 2,
    question: "Nhóm số hiệu cổng từ 49152 đến 65535 được phân loại là gì?",
    options: [
      "Registered ports (Cổng đã đăng ký)",
      "System reserved ports (Cổng hệ thống cố định)",
      "Well-known ports (Cổng phổ biến)",
      "Dynamic / Private ports (Cổng động / dùng riêng)"
    ],
    answer: 3,
    explanation: "Dải 49152–65535 là Dynamic/Private ports (thường được hệ điều hành cấp phát tạm thời cho các tiến trình client)."
  },
  {
    id: 116, chapter: 3, group: 3,
    question: "Để bên nhận kiểm tra lỗi bằng UDP Checksum, bên nhận cộng toàn bộ các từ 16-bit của gói tin (bao gồm cả giá trị Checksum vừa nhận). Nếu KHÔNG có lỗi phát hiện được, kết quả phép cộng bù 1 phải là gì?",
    options: [
      "Bằng đúng giá trị cổng nguồn.",
      "Tất cả các bit đều bằng 1 (1111...1111).",
      "Bằng một số lẻ bất kỳ.",
      "Tất cả các bit đều bằng 0 (0000...0000)."
    ],
    answer: 1,
    explanation: "Vì Checksum là phần bù 1 của tổng dữ liệu, nên khi cộng dữ liệu với Checksum sẽ thu được chuỗi toàn bit 1 (1111111111111111) nếu không có lỗi."
  },
  {
    id: 117, chapter: 3, group: 4,
    question: "Trong một phiên TCP có MSS = 1000 bytes, giả sử giai đoạn Slow-Start bắt đầu với cwnd = 1 MSS (1000 bytes). Sau 3 vòng RTT liên tiếp không có mất gói và chưa chạm ngưỡng threshold, giá trị cwnd đạt được là bao nhiêu?",
    options: [
      "3 MSS (3000 bytes)",
      "16 MSS (16000 bytes)",
      "8 MSS (8000 bytes)",
      "4 MSS (4000 bytes)"
    ],
    answer: 2,
    explanation: "Slow-Start tăng gấp đôi sau mỗi RTT: RTT 0 -> 1 MSS; sau RTT 1 -> 2 MSS; sau RTT 2 -> 4 MSS; sau RTT 3 -> 8 MSS (8000 bytes)."
  },
  {
    id: 118, chapter: 3, group: 4,
    question: "Nếu một kết nối TCP có threshold = 8 MSS và đang chạy ở cwnd = 8 MSS (bắt đầu giai đoạn Congestion Avoidance). Sau 3 vòng RTT tiếp theo không mất gói, cwnd sẽ bằng bao nhiêu?",
    options: [
      "11 MSS",
      "64 MSS",
      "16 MSS",
      "32 MSS"
    ],
    answer: 0,
    explanation: "Trong Congestion Avoidance, cwnd tăng tuyến tính +1 MSS mỗi RTT: sau 3 RTT sẽ là 8 + 3 = 11 MSS."
  },
  {
    id: 119, chapter: 3, group: 1,
    question: "Nếu một kết nối TCP chỉ có duy nhất một phía gửi còn dữ liệu, phía còn lại không gửi dữ liệu ứng dụng, thì giá trị Sequence Number trong các gói ACK thuần túy từ phía nhận có tiếp tục tăng cho từng gói ACK không?",
    options: [
      "Không, các gói ACK không mang dữ liệu ứng dụng không làm tăng Sequence Number của luồng truyền.",
      "Có, mỗi gói ACK tăng Sequence Number lên 1000.",
      "Không, gói ACK thuần túy luôn đặt giá trị Sequence Number bằng 0.",
      "Có, Sequence Number luôn tự động nhân đôi sau mỗi RTT."
    ],
    answer: 0,
    explanation: "Sequence Number đếm số byte dữ liệu ứng dụng (payload) được gửi đi; các gói ACK thuần túy không mang dữ liệu không làm tiêu tốn số thứ tự."
  },
  {
    id: 120, chapter: 3, group: 2,
    question: "Khi thiết lập kết nối TCP, nếu máy chủ không hỗ trợ cổng đích mà client yêu cầu, hoặc muốn hủy bỏ kết nối bất thường ngay lập tức, cờ điều khiển nào trong TCP header được sử dụng?",
    options: [
      "PSH (Push)",
      "URG (Urgent)",
      "FIN (Finish)",
      "RST (Reset)"
    ],
    answer: 3,
    explanation: "Trong 6 cờ điều khiển TCP (U, A, P, R, S, F), cờ RST (Reset) dùng để thiết lập lại hoặc từ chối/ngắt kết nối bất thường."
  },
  {
    id: 121, chapter: 4, group: 4,
    question: "(Bài tập Slide Chương 4) Cho địa chỉ IP: 192.168.0.0. Phát biểu nào ĐÚNG về lớp địa chỉ, số bit phần mạng/host mặc định và phạm vi sử dụng của nó?",
    options: [
      "Lớp C; 24 bit mạng, 8 bit host; thuộc dải địa chỉ Private.",
      "Lớp B; 16 bit mạng, 16 bit host; địa chỉ Public.",
      "Lớp C; 24 bit mạng, 8 bit host; địa chỉ Public toàn cầu.",
      "Lớp A; 8 bit mạng, 24 bit host; thuộc dải địa chỉ Private."
    ],
    answer: 0,
    explanation: "Octet đầu 192 nằm trong 192–223 nên thuộc lớp C (24 bit net, 8 bit host). Dải 192.168.0.0–192.168.255.255 là địa chỉ Private."
  },
  {
    id: 122, chapter: 4, group: 4,
    question: "(Bài tập Slide Chương 4) Khi chia mạng 192.168.0.0/24 thành 6 mạng con (bằng các mạng con đều nhau), cần mượn tối thiểu bao nhiêu bit từ phần host và Subnet Mask mới là bao nhiêu?",
    options: [
      "Mượn 3 bit; Subnet Mask là 255.255.255.224 (/27).",
      "Mượn 4 bit; Subnet Mask là 255.255.255.240 (/28).",
      "Mượn 6 bit; Subnet Mask là 255.255.255.252 (/30).",
      "Mượn 2 bit; Subnet Mask là 255.255.255.192 (/26)."
    ],
    answer: 0,
    explanation: "Cần 2^s >= 6 => s = 3 bit (tạo được 2^3 = 8 mạng con, đủ cho 6 mạng con). Mặt nạ mới là /27 = 255.255.255.224."
  },
  {
    id: 123, chapter: 4, group: 4,
    question: "(Bài tập Slide Chương 4) Với mạng 192.168.0.0/24 chia thành 6 mạng con bằng mặt nạ /27 (255.255.255.224), mỗi mạng con có tối đa bao nhiêu địa chỉ host hợp lệ gán cho thiết bị?",
    options: [
      "30 host",
      "62 host",
      "14 host",
      "32 host"
    ],
    answer: 0,
    explanation: "Còn lại 32 - 27 = 5 bit phần host => số host hợp lệ mỗi mạng con là 2^5 - 2 = 30 host (trừ 1 địa chỉ mạng và 1 địa chỉ broadcast)."
  },
  {
    id: 124, chapter: 4, group: 4,
    question: "(Bài tập Slide Chương 4) Trong bài toán chia mạng 192.168.0.0/24 với mặt nạ /27, địa chỉ mạng, dải host hợp lệ và địa chỉ broadcast của mạng con thứ 2 (tính từ mạng con đầu tiên .0) là gì?",
    options: [
      "Mạng: 192.168.0.32; Host: .33–.62; Broadcast: 192.168.0.63.",
      "Mạng: 192.168.0.16; Host: .17–.30; Broadcast: 192.168.0.31.",
      "Mạng: 192.168.0.64; Host: .65–.126; Broadcast: 192.168.0.127.",
      "Mạng: 192.168.0.32; Host: .32–.63; Broadcast: 192.168.0.64."
    ],
    answer: 0,
    explanation: "Bước nhảy của /27 là 256 - 224 = 32. Mạng con 1: .0–.31; Mạng con 2: địa chỉ mạng 192.168.0.32, host từ 192.168.0.33 đến 192.168.0.62, broadcast 192.168.0.63."
  },
  {
    id: 125, chapter: 4, group: 4,
    question: "(Bài tập Slide Chương 4) Cho địa chỉ IP: 145.23.11.24/19. Địa chỉ này thuộc lớp nào (theo phân lớp truyền thống) và có Subnet Mask là bao nhiêu?",
    options: [
      "Lớp B; Subnet Mask 255.255.240.0",
      "Lớp B; Subnet Mask 255.255.224.0",
      "Lớp C; Subnet Mask 255.255.255.224",
      "Lớp A; Subnet Mask 255.224.0.0"
    ],
    answer: 1,
    explanation: "Octet đầu 145 nằm trong dải 128–191 nên thuộc lớp B. Tiền tố /19 gồm 8 + 8 + 3 bit 1 => octet thứ 3 là 11100000 = 224 => Subnet Mask 255.255.224.0."
  },
  {
    id: 126, chapter: 4, group: 4,
    question: "(Bài tập Slide Chương 4) Đối với địa chỉ IP 145.23.11.24/19, hãy xác định địa chỉ mạng, địa chỉ broadcast và dải địa chỉ host hợp lệ của mạng con chứa địa chỉ này.",
    options: [
      "Mạng: 145.23.8.0; Host: 145.23.8.1 – 145.23.15.254; Broadcast: 145.23.15.255.",
      "Mạng: 145.23.11.0; Host: 145.23.11.1 – 145.23.11.254; Broadcast: 145.23.11.255.",
      "Mạng: 145.23.0.0; Host: 145.23.0.1 – 145.23.31.254; Broadcast: 145.23.31.255.",
      "Mạng: 145.23.0.0; Host: 145.23.0.1 – 145.23.63.254; Broadcast: 145.23.63.255."
    ],
    answer: 2,
    explanation: "Ở octet thứ 3, bước nhảy của 224 là 256 - 224 = 32. Số 11 thuộc khối [0..31]. Do đó mạng là 145.23.0.0, broadcast là 145.23.31.255, dải host là 145.23.0.1 – 145.23.31.254."
  },
  {
    id: 127, chapter: 4, group: 4,
    question: "(Ví dụ Slide Chương 4) Chia mạng 192.168.0.0/24 thành 16 mạng con bằng nhau. Mặt nạ mới và số lượng địa chỉ host khả dụng trên mỗi mạng con là bao nhiêu?",
    options: [
      "/28; mỗi mạng con có 14 host.",
      "/27; mỗi mạng con có 30 host.",
      "/26; mỗi mạng con có 62 host.",
      "/29; mỗi mạng con có 6 host."
    ],
    answer: 0,
    explanation: "16 = 2^4 => mượn s = 4 bit (24 + 4 = /28, mask 255.255.255.240). Số bit host còn lại H' = 4 => 2^4 - 2 = 14 host mỗi mạng con."
  },
  {
    id: 128, chapter: 4, group: 4,
    question: "(Bài tập cuối Chương 4) Cho hai địa chỉ IP: 192.168.5.9/28 và 192.168.5.39/28. Hai máy có nằm trong cùng một mạng con hay không?",
    options: [
      "Cùng mạng con 192.168.5.0/24 vì cùng phần 192.168.5.",
      "Cùng mạng con 192.168.5.0/28.",
      "Khác mạng con: .9 thuộc mạng 192.168.5.0/28; .39 thuộc mạng 192.168.5.32/28.",
      "Khác mạng con: .9 thuộc mạng 192.168.5.8/28; .39 thuộc mạng 192.168.5.36/28."
    ],
    answer: 2,
    explanation: "Với /28 (mask .240), bước nhảy là 16. Các mạng con: .0–.15, .16–.31, .32–.47. Vậy .9 thuộc mạng 192.168.5.0 và .39 thuộc mạng 192.168.5.32 (khác mạng con)."
  },
  {
    id: 129, chapter: 4, group: 4,
    question: "(Bài tập cuối Chương 4) Cho mạng 172.19.160.0/21 chia thành 4 mạng con bằng nhau. Tiền tố (prefix) mới và địa chỉ mạng của mạng con thứ 2 (sau mạng con đầu tiên) là gì?",
    options: [
      "/23; mạng con thứ 2 là 172.19.164.0/23.",
      "/24; mạng con thứ 2 là 172.19.161.0/24.",
      "/22; mạng con thứ 2 là 172.19.164.0/22.",
      "/23; mạng con thứ 2 là 172.19.162.0/23."
    ],
    answer: 3,
    explanation: "Chia 4 mạng con cần mượn 2 bit: /21 + 2 = /23 (mask 255.255.254.0, bước nhảy ở octet 3 là 2). Mạng con 1: 172.19.160.0/23; Mạng con 2: 172.19.162.0/23."
  },
  {
    id: 130, chapter: 4, group: 4,
    question: "(Bài tập cuối Chương 4) Cho mạng 139.12.0.0/16 cần chia thành 5 mạng con. Cần mượn ít nhất bao nhiêu bit host và Subnet Mask tương ứng là gì?",
    options: [
      "Mượn 5 bit; 255.255.248.0 (/21)",
      "Mượn 3 bit; 255.255.224.0 (/19)",
      "Mượn 2 bit; 255.255.192.0 (/18)",
      "Mượn 4 bit; 255.255.240.0 (/20)"
    ],
    answer: 1,
    explanation: "Để có tối thiểu 5 mạng con, cần 2^s >= 5 => s = 3 bit (tạo 8 mạng con). Mặt nạ mới /16 + 3 = /19 => 255.255.224.0."
  },
  {
    id: 131, chapter: 4, group: 4,
    question: "(Bài tập cuối Chương 4) Cho địa chỉ IP 102.16.10.107/12. Địa chỉ mạng và địa chỉ broadcast của mạng chứa địa chỉ này là gì?",
    options: [
      "Mạng: 102.0.0.0; Broadcast: 102.255.255.255.",
      "Mạng: 102.16.0.0; Broadcast: 102.31.255.255.",
      "Mạng: 102.16.10.0; Broadcast: 102.16.10.255.",
      "Mạng: 102.16.0.0; Broadcast: 102.16.255.255."
    ],
    answer: 1,
    explanation: "Mặt nạ /12 là 255.240.0.0, bước nhảy ở octet thứ 2 là 256 - 240 = 16. Số 16 thuộc khối [16..31], nên mạng là 102.16.0.0 và broadcast là 102.31.255.255."
  },
  {
    id: 132, chapter: 4, group: 2,
    question: "Theo mục 2.4 (IPv6) trong slide Chương 4, kích thước địa chỉ IPv6 và kích thước phần đầu (header) cố định của gói tin IPv6 lần lượt là bao nhiêu?",
    options: [
      "Địa chỉ 128 bit; Header thay đổi từ 20–60 bytes.",
      "Địa chỉ 128 bit; Header cố định 40 bytes.",
      "Địa chỉ 32 bit; Header cố định 40 bytes.",
      "Địa chỉ 64 bit; Header cố định 20 bytes."
    ],
    answer: 1,
    explanation: "IPv6 mở rộng địa chỉ lên 128 bit (biểu diễn dạng hexa) và sử dụng phần đầu cố định 40 bytes để router xử lý nhanh."
  },
  {
    id: 133, chapter: 4, group: 4,
    question: "Theo quy tắc rút gọn địa chỉ IPv6 trong slide Chương 4, địa chỉ '2001:0ABC:00AB:000A:0000:0000:0000:1001' được viết gọn nhất thành dạng nào?",
    options: [
      "2001:ABC:AB:A::1001",
      "2001:ABC:AB:A:0:0:0:1001",
      "2001::ABC:AB:A:1001",
      "2001:ABC:AB:A::1"
    ],
    answer: 0,
    explanation: "Bỏ các số 0 đứng đầu mỗi nhóm 16-bit thành 2001:ABC:AB:A:0:0:0:1001, sau đó thay cụm nhóm 0 liên tiếp dài nhất bằng '::' -> 2001:ABC:AB:A::1001."
  },
  {
    id: 134, chapter: 4, group: 1,
    question: "Những thay đổi quan trọng nào trong cấu trúc gói tin IPv6 giúp các bộ định tuyến xử lý và chuyển tiếp nhanh hơn so với IPv4?",
    options: [
      "Bắt buộc sử dụng giao thức ARP để tìm địa chỉ MAC trong IPv6.",
      "Không cho phép phân mảnh tại router trung gian, loại bỏ trường Header Checksum và đưa phần Options ra ngoài header chính (dùng Next Header).",
      "Giảm chiều dài địa chỉ đích xuống còn 16 bit để tra bảng nhanh hơn.",
      "Cho phép mọi router phân mảnh gói tin tại bất kỳ chặng nào và bổ sung Checksum ở mỗi chặng."
    ],
    answer: 1,
    explanation: "IPv6 loại bỏ phân mảnh ở router và loại bỏ Header Checksum (do tầng 2 và tầng 4 đã kiểm lỗi), đồng thời tách Options khỏi header 40 bytes cố định."
  },
  {
    id: 135, chapter: 4, group: 2,
    question: "Trong phần đầu IPv6, những trường nào hỗ trợ định danh luồng dữ liệu cho chất lượng dịch vụ (QoS) và giới hạn số bước nhảy của gói tin?",
    options: [
      "Priority (pri), Flow Label và Hop Limit",
      "Payload Len và Next Hdr",
      "TTL, Fragment Offset và Identification",
      "Source Port, Dest Port và Window Size"
    ],
    answer: 0,
    explanation: "IPv6 header có trường pri (độ ưu tiên) và flow label (nhận diện gói thuộc cùng luồng QoS), còn Hop Limit thay cho TTL để giới hạn số chặng."
  },
  {
    id: 136, chapter: 4, group: 3,
    question: "Phiên bản ICMPv6 đi kèm với IPv6 bổ sung thêm loại thông báo mới nào so với ICMPv4?",
    options: [
      "Thông báo phân mảnh gói tin tại bộ định tuyến trung gian.",
      "Thông báo yêu cầu tăng tốc độ xung nhịp của card mạng NIC.",
      "Thông báo gói tin quá lớn ('Packet Too Big') và quản lý nhóm multicast.",
      "Thông báo cấp phát tên miền TLD từ Root DNS."
    ],
    answer: 2,
    explanation: "Theo slide Chương 4, ICMPv6 bổ sung các bản tin mới như 'Packet Too Big' (hỗ trợ phát hiện MTU đường dẫn vì router IPv6 không phân mảnh) và quản lý nhóm multicast."
  },
  {
    id: 137, chapter: 4, group: 1,
    question: "Sự khác nhau giữa thuật toán định tuyến Toàn cục (Link-State) và Phân tán (Distance-Vector) là gì?",
    options: [
      "Link-State: chỉ dùng cho định tuyến tĩnh nhập bằng tay; Distance-Vector: dùng cho liên miền BGP.",
      "Link-State: chạy thuật toán Bellman-Ford; Distance-Vector: chạy thuật toán Dijkstra.",
      "Link-State: mọi router đều biết toàn bộ cấu trúc mạng và chi phí các liên kết; Distance-Vector: mỗi router chỉ biết nút láng giềng và trao đổi bảng khoảng cách lặp với hàng xóm.",
      "Link-State: không cần thông tin chi phí liên kết; Distance-Vector: yêu cầu biết toàn bộ đồ thị Internet."
    ],
    answer: 2,
    explanation: "Link-State (Dijkstra) có cái nhìn toàn cục về topo và trọng số mọi liên kết; Distance-Vector (Bellman-Ford) hoạt động phân tán bằng cách trao đổi vector khoảng cách với láng giềng."
  },
  {
    id: 138, chapter: 4, group: 3,
    question: "Trong thuật toán Dijkstra (Link-State), công thức cập nhật khoảng cách ngắn nhất D(v) tới nút v khi nút w vừa được thêm vào tập N' là gì?",
    options: [
      "D(v) = max(D(v), D(w) + c(w,v))",
      "D(v) = D(w) - c(w,v)",
      "D(v) = min(D(v), c(w,v))",
      "D(v) = min(D(v), D(w) + c(w,v))"
    ],
    answer: 3,
    explanation: "Bước lặp của thuật toán Dijkstra kiểm tra xem đi qua nút w vừa kết nạp có rút ngắn được đường tới v không: D(v) = min(D(v), D(w) + c(w,v))."
  },
  {
    id: 139, chapter: 4, group: 4,
    question: "Theo kết quả chạy thuật toán Dijkstra từ nút nguồn u trong slide Chương 4 (với chi phí u->w = 3, u->x = 5, u->v = 6 qua w, u->y = 10 qua v, u->z = 12 qua y), đường đi ngắn nhất và tổng chi phí từ u tới z là bao nhiêu?",
    options: [
      "Đường đi (u, x, y, z); chi phí = 10.",
      "Đường đi (u, v, z); chi phí = 8.",
      "Đường đi (u, x, z); chi phí = 15.",
      "Đường đi (u, w, v, y, z); chi phí = 12."
    ],
    answer: 3,
    explanation: "Từ bảng kết quả Dijkstra trong slide Chương 4: đường đi ngắn nhất từ u đến z là (u, w, v, y, z) với tổng chi phí D(z) = 12."
  },
  {
    id: 140, chapter: 4, group: 3,
    question: "Phương trình Bellman-Ford làm nền tảng cho thuật toán Distance-Vector xác định chi phí nhỏ nhất d_x(y) từ nút x đến đích y theo công thức nào?",
    options: [
      "d_x(y) = max_v { c(x,v) + d_v(y) } với v là mọi nút trên Internet.",
      "d_x(y) = sum_v { c(x,v) }.",
      "d_x(y) = min_v { c(x,v) + d_v(y) } với v là các nút láng giềng của x.",
      "d_x(y) = c(x,y) / d_v(y)."
    ],
    answer: 2,
    explanation: "Phương trình Bellman-Ford: d_x(y) = min_v { c(x,v) + d_v(y) }, chọn láng giềng v sao cho tổng chi phí từ x tới v cộng đường ngắn nhất từ v tới y là nhỏ nhất."
  },
  {
    id: 141, chapter: 4, group: 4,
    question: "(Bảng chi phí slide 78–79 Chương 4) Cho 3 nút x, y, z có chi phí liên kết trực tiếp: c(x,y) = 2, c(y,z) = 1, c(x,z) = 7. Ở bước khởi tạo ban đầu trước khi trao đổi bảng với láng giềng, vector khoảng cách của nút x đến (x, y, z) là gì?",
    options: [
      "D_x = (0, 2, 3)",
      "D_x = (0, ∞, 7)",
      "D_x = (2, 0, 1)",
      "D_x = (0, 2, 7)"
    ],
    answer: 3,
    explanation: "Ở bước khởi tạo, nút x chỉ biết chi phí liên kết trực tiếp của mình: c(x,x) = 0, c(x,y) = 2, c(x,z) = 7 => D_x = (0, 2, 7)."
  },
  {
    id: 142, chapter: 4, group: 4,
    question: "(Bảng chi phí slide 79 Chương 4) Với cùng đồ thị 3 nút c(x,y) = 2, c(y,z) = 1, c(x,z) = 7, sau khi các nút trao đổi bảng khoảng cách và hội tụ ở Bước 3, vector khoảng cách D_x, D_y, D_z lần lượt bằng bao nhiêu?",
    options: [
      "D_x = (0, 3, 3); D_y = (3, 0, 1); D_z = (3, 1, 0).",
      "D_x = (0, 2, 7); D_y = (2, 0, 1); D_z = (7, 1, 0).",
      "D_x = (0, 1, 2); D_y = (1, 0, 1); D_z = (2, 1, 0).",
      "D_x = (0, 2, 3); D_y = (2, 0, 1); D_z = (3, 1, 0)."
    ],
    answer: 3,
    explanation: "Theo Bellman-Ford: D_x(z) = min{c(x,y)+D_y(z), c(x,z)+D_z(z)} = min{2+1, 7+0} = 3. Khi hội tụ ở slide 79: D_x=(0,2,3), D_y=(2,0,1), D_z=(3,1,0)."
  },
  {
    id: 143, chapter: 4, group: 1,
    question: "Trong mục 4 (Dẫn đường trong Internet) của slide Chương 4, khái niệm Hệ tự quản (AS - Autonomous System) và phân loại giao thức dẫn đường IGP vs. EGP được hiểu như thế nào?",
    options: [
      "AS là một địa chỉ IPv6 128-bit dùng cho định tuyến tĩnh.",
      "Cả RIP, OSPF và BGP đều là giao thức tầng Liên kết dữ liệu chỉ chạy trên Switch.",
      "IGP (như RIP, OSPF, IGRP) dùng để dẫn đường bên trong một AS; EGP (như BGP) dùng để dẫn đường giữa các AS khác nhau.",
      "IGP (như BGP) dùng để dẫn đường liên quốc gia; EGP (như RIP, OSPF) dùng trong mạng LAN gia đình."
    ],
    answer: 2,
    explanation: "Slide 82 Chương 4 phân chia: IGP (Interior Gateway Protocol: RIP, OSPF, IGRP) định tuyến nội miền trong cùng AS; EGP (Exterior Gateway Protocol: BGP) định tuyến liên miền giữa các AS."
  },
  {
    id: 144, chapter: 4, group: 2,
    question: "Trong các giao thức sau, bộ ba giao thức nào đều thuộc nhóm Giao thức cổng nội miền (IGP - Interior Gateway Protocol) được liệt kê trong slide Chương 4?",
    options: [
      "RIP, OSPF, BGP",
      "BGP, ICMP, ARP",
      "OSPF, DNS, DHCP",
      "RIP, OSPF, IGRP"
    ],
    answer: 3,
    explanation: "Slide Chương 4 liệt kê 3 giao thức nội miền IGP tiêu biểu là RIP, OSPF và IGRP; còn BGP thuộc nhóm ngoại miền EGP."
  },
  {
    id: 145, chapter: 4, group: 2,
    question: "Giao thức dẫn đường liên miền (EGP - Exterior Gateway Protocol) tiêu chuẩn hiện nay dùng để kết nối các Hệ tự quản (AS) trên Internet là giao thức nào?",
    options: [
      "OSPF",
      "BGP",
      "RIP",
      "IGRP"
    ],
    answer: 1,
    explanation: "BGP (Border Gateway Protocol) là giao thức định tuyến ngoại miền (EGP) gắn kết các AS trên Internet."
  },
  {
    id: 146, chapter: 4, group: 1,
    question: "Định tuyến tĩnh (Static Routing) khác định tuyến động (Dynamic Routing) ở điểm nào?",
    options: [
      "Định tuyến tĩnh do quản trị viên cấu hình thủ công và không tự thích nghi khi mạng thay đổi; định tuyến động dùng giao thức để tự động cập nhật khi topo hoặc chi phí thay đổi.",
      "Định tuyến tĩnh chỉ hoạt động với IPv6; định tuyến động chỉ hoạt động với IPv4.",
      "Định tuyến tĩnh nhanh hơn nên luôn được dùng làm giao thức liên miền thay cho BGP.",
      "Định tuyến động không sử dụng bảng định tuyến bên trong router."
    ],
    answer: 0,
    explanation: "Định tuyến tĩnh được thiết lập thủ công (phù hợp mạng nhỏ, ít biến động), còn định tuyến động tự động trao đổi thông tin và thích nghi với sự cố/thay đổi."
  },
  {
    id: 147, chapter: 4, group: 4,
    question: "(Bài tập cuối Chương 4) Một gói tin IPv4 kích thước 3000 bytes (gồm 20 bytes header + 2980 bytes payload) có Identification = 422 đi qua liên kết có MTU = 500 bytes. Mỗi mảnh (trừ mảnh cuối) mang tối đa bao nhiêu byte dữ liệu (chia hết cho 8)?",
    options: [
      "472 bytes",
      "488 bytes",
      "500 bytes",
      "480 bytes"
    ],
    answer: 3,
    explanation: "Payload tối đa của mỗi mảnh <= MTU - 20 = 480 bytes. Vì 480 chia hết cho 8 (480 / 8 = 60), nên mỗi mảnh (trừ mảnh cuối) mang 480 bytes dữ liệu."
  },
  {
    id: 148, chapter: 4, group: 4,
    question: "(Tiếp bài phân mảnh 3000 bytes, MTU = 500 bytes, payload mảnh = 480 bytes) Tổng cộng gói tin ban đầu (2980 bytes payload) bị chia thành bao nhiêu mảnh và Fragment Offset của mảnh thứ 2 bằng bao nhiêu?",
    options: [
      "6 mảnh; Offset mảnh 2 = 480.",
      "6 mảnh; Offset mảnh 2 = 60.",
      "7 mảnh; Offset mảnh 2 = 60.",
      "7 mảnh; Offset mảnh 2 = 480."
    ],
    answer: 2,
    explanation: "2980 = 6 × 480 + 100 => chia thành 7 mảnh (6 mảnh đầu 480 B, mảnh 7 mang 100 B). Fragment Offset tính theo đơn vị 8 bytes: mảnh 2 bắt đầu ở byte 480 => Offset = 480 / 8 = 60."
  },
  {
    id: 149, chapter: 4, group: 4,
    question: "Cho mạng 172.16.192.0/18 chia thành 4 mạng con đều nhau. Tiền tố mới và số bit dành cho phần host của mỗi mạng con là bao nhiêu?",
    options: [
      "/24; mỗi mạng con có 8 bit phần host (254 host).",
      "/20; mỗi mạng con có 12 bit phần host (4,094 host).",
      "/19; mỗi mạng con có 13 bit phần host (8,190 host).",
      "/22; mỗi mạng con có 10 bit phần host (1,022 host)."
    ],
    answer: 1,
    explanation: "Chia 4 mạng con => mượn 2 bit (/18 + 2 = /20). Số bit phần host = 32 - 20 = 12 bit => 2^12 - 2 = 4,094 host."
  },
  {
    id: 150, chapter: 4, group: 3,
    question: "Cơ chế khớp tiền tố dài nhất (Longest Prefix Matching) tại bộ định tuyến có nghĩa là gì?",
    options: [
      "Router chọn tuyến đường có số lượng bước nhảy (hop count) dài nhất.",
      "Router luôn ưu tiên địa chỉ IP có giá trị số thập phân lớn nhất.",
      "Router cắt bớt phần tiền tố của gói tin IPv6 xuống còn 32 bit.",
      "Router chọn mục trong bảng chuyển tiếp có chiều dài phần mạng khớp với địa chỉ đích dài nhất (nhiều bit nhất)."
    ],
    answer: 3,
    explanation: "Khi nhiều mục trong bảng chuyển tiếp cùng khớp với một địa chỉ đích, router chọn mục có tiền tố khớp dài nhất (cụ thể nhất)."
  },
  {
    id: 151, chapter: 4, group: 2,
    question: "Địa chỉ IPv4 dạng '127.0.0.1' hoặc dải '127.x.y.z' được dành riêng cho mục đích gì?",
    options: [
      "Địa chỉ quảng bá giới hạn (Limited Broadcast) trong mạng LAN.",
      "Địa chỉ mạng dùng riêng cho mô hình P2P.",
      "Địa chỉ mặc định của Root DNS Server.",
      "Địa chỉ lặp lại nội bộ (Loopback) để kiểm tra chồng giao thức mạng ngay trên chính máy trạm."
    ],
    answer: 3,
    explanation: "Dải 127.0.0.0/8 (tiêu biểu 127.0.0.1) là địa chỉ Loopback dùng để tự kiểm tra giao tiếp mạng cục bộ trên máy."
  },
  {
    id: 152, chapter: 4, group: 3,
    question: "Ba dải địa chỉ IPv4 Private (dùng riêng trong mạng nội bộ, không định tuyến trực tiếp ra Internet) theo chuẩn là những dải nào?",
    options: [
      "10.0.0.0/16; 192.168.0.0/24; 255.255.255.0/24",
      "11.0.0.0/8; 172.32.0.0/16; 192.169.0.0/16",
      "10.0.0.0/8; 172.16.0.0/12; 192.168.0.0/16",
      "127.0.0.0/8; 169.254.0.0/16; 224.0.0.0/4"
    ],
    answer: 2,
    explanation: "Ba dải Private IPv4 gồm: 10.0.0.0–10.255.255.255 (/8), 172.16.0.0–172.31.255.255 (/12) và 192.168.0.0–192.168.255.255 (/16)."
  },
  {
    id: 153, chapter: 4, group: 4,
    question: "Trong bảng quy đổi mặt nạ mạng con, các giá trị Subnet Mask tương ứng với tiền tố /25, /26 và /27 lần lượt là gì?",
    options: [
      "255.255.255.128; 255.255.255.192; 255.255.255.224",
      "255.255.255.192; 255.255.255.224; 255.255.255.240",
      "255.255.255.128; 255.255.255.224; 255.255.255.248",
      "255.255.255.240; 255.255.255.248; 255.255.255.252"
    ],
    answer: 0,
    explanation: "Mượn 1 bit (/25) -> 128; mượn 2 bit (/26) -> 128+64 = 192; mượn 3 bit (/27) -> 192+32 = 224."
  },
  {
    id: 154, chapter: 4, group: 4,
    question: "Một mạng LAN có 100 máy trạm cần cấp địa chỉ IP. Nếu chia từ mạng 192.168.1.0/24, tiền tố mạng con nào vừa đủ cho 100 host mà tiết kiệm địa chỉ nhất?",
    options: [
      "/25 (126 host)",
      "/26 (62 host)",
      "/24 (254 host)",
      "/27 (30 host)"
    ],
    answer: 0,
    explanation: "Với /26 chỉ có 62 host (không đủ 100). Với /25 có 7 bit host => 2^7 - 2 = 126 host (vừa đủ và tiết kiệm nhất)."
  },
  {
    id: 155, chapter: 4, group: 1,
    question: "Trong mô hình mặt phẳng điều khiển và dữ liệu của tầng Mạng, chức năng 'Chuyển tiếp' (Forwarding) khác chức năng 'Định tuyến' (Routing) ở điểm nào?",
    options: [
      "Chuyển tiếp chỉ dùng cho gói tin UDP; Định tuyến chỉ dùng cho gói tin TCP.",
      "Chuyển tiếp do giao thức BGP thực hiện; Định tuyến do cáp vật lý thực hiện.",
      "Hai khái niệm này hoàn toàn đồng nhất và thực hiện cùng một thao tác.",
      "Chuyển tiếp là hành động cục bộ tại một router (chuyển gói từ cổng vào sang cổng ra theo bảng); Định tuyến là quá trình toàn mạng tìm đường đi tối ưu từ nguồn tới đích."
    ],
    answer: 3,
    explanation: "Forwarding là tác vụ cục bộ đẩy gói tin qua router dựa trên bảng chuyển tiếp; Routing là quá trình tính toán toàn cục để xây dựng bảng đó."
  },
  {
    id: 156, chapter: 4, group: 2,
    question: "Trong giao thức IPv4, trường TTL (Time To Live) có tác dụng gì?",
    options: [
      "Đếm số giây tối đa gói tin được lưu trong trình duyệt Web.",
      "Lưu địa chỉ IP của máy chủ DNS cục bộ.",
      "Giảm đi 1 mỗi khi qua một router; khi TTL = 0 gói tin bị hủy để tránh lặp vô hạn trên mạng.",
      "Xác định tốc độ truyền dẫn tối thiểu của liên kết cáp quang."
    ],
    answer: 2,
    explanation: "TTL ngăn gói tin lặp vĩnh viễn khi có vòng lặp định tuyến: mỗi router giảm TTL đi 1, nếu về 0 thì hủy gói và gửi thông báo ICMP Time Exceeded."
  },
  {
    id: 157, chapter: 4, group: 3,
    question: "Trong giao thức IPv6, trường nào đóng vai trò tương đương với trường TTL của IPv4?",
    options: [
      "Flow Label",
      "Hop Limit",
      "Payload Length",
      "Next Header"
    ],
    answer: 1,
    explanation: "Hop Limit trong IPv6 đảm nhiệm chức năng giới hạn số router đi qua giống như TTL trong IPv4."
  },
  {
    id: 158, chapter: 4, group: 4,
    question: "Cho mạng 192.168.10.0/24 được chia thành 8 mạng con (/27). Địa chỉ IP 192.168.10.100 nằm trong mạng con nào và có phải địa chỉ host hợp lệ không?",
    options: [
      "Thuộc mạng 192.168.10.64/27; là địa chỉ broadcast.",
      "Thuộc mạng 192.168.10.96/27; là địa chỉ host hợp lệ (dải .97–.126).",
      "Thuộc mạng 192.168.10.96/27; là địa chỉ mạng không gán cho host được.",
      "Thuộc mạng 192.168.10.128/27; là địa chỉ host hợp lệ."
    ],
    answer: 1,
    explanation: "Bước nhảy của /27 là 32: .0, .32, .64, .96, .128... Số 100 nằm trong [96..127] (Mạng 192.168.10.96, Broadcast 192.168.10.127), nên .100 là host hợp lệ."
  },
  {
    id: 159, chapter: 4, group: 1,
    question: "Kỹ thuật định tuyến không phân lớp CIDR (Classless InterDomain Routing) biểu diễn địa chỉ mạng dưới dạng a.b.c.d/x mang lại lợi ích gì?",
    options: [
      "Loại bỏ hoàn toàn nhu cầu sử dụng bảng chuyển tiếp tại các bộ định tuyến.",
      "Chuyển đổi tự động địa chỉ IPv4 sang địa chỉ MAC 48-bit.",
      "Cho phép chia phần mạng với độ dài x bit linh hoạt (không bó buộc /8, /16, /24), giúp tiết kiệm không gian địa chỉ IPv4 và gộp tuyến (route aggregation).",
      "Bắt buộc mọi mạng trên thế giới phải dùng chung mặt nạ 255.255.255.0."
    ],
    answer: 2,
    explanation: "CIDR bỏ giới hạn phân lớp cứng A/B/C, dùng độ dài tiền tố /x linh hoạt để cấp phát sát nhu cầu và tổng hợp tuyến hiệu quả."
  },
  {
    id: 160, chapter: 4, group: 4,
    question: "Một tổ chức được cấp dải địa chỉ 200.23.16.0/20. Hỏi tổ chức này sở hữu bao nhiêu địa chỉ IPv4 (tính cả địa chỉ mạng và broadcast) trong khối đó?",
    options: [
      "2,048 địa chỉ",
      "4,096 địa chỉ",
      "8,192 địa chỉ",
      "1,024 địa chỉ"
    ],
    answer: 1,
    explanation: "Tiền tố /20 dành 32 - 20 = 12 bit cho phần host, tương ứng tổng cộng 2^12 = 4,096 địa chỉ IP trong khối."
  },
  {
    id: 161, chapter: 5, group: 1,
    question: "Về khả năng phát hiện lỗi của các bit kiểm tra và sửa lỗi EDC (Error Detection and Correction) ở tầng Liên kết dữ liệu, nhận định nào sau đây ĐÚNG?",
    options: [
      "EDC chỉ hoạt động ở tầng Ứng dụng và không dùng ở tầng Liên kết dữ liệu.",
      "Phát hiện lỗi bằng EDC không đảm bảo 100% (vẫn có xác suất sót lỗi nếu nhiều bit đảo khớp nhau), nhưng kích thước EDC càng lớn thì khả năng phát hiện/sửa càng tốt.",
      "EDC làm tăng gấp đôi tốc độ truyền dẫn vật lý của cáp đồng.",
      "EDC đảm bảo phát hiện chính xác 100% mọi mẫu lỗi bit xảy ra trên đường truyền."
    ],
    answer: 1,
    explanation: "Slide mục 5.2 khẳng định: phát hiện lỗi bằng EDC không đảm bảo 100% tuyệt đối, nhưng trường EDC càng lớn thì xác suất phát hiện và sửa lỗi càng cao."
  },
  {
    id: 162, chapter: 5, group: 2,
    question: "So sánh kiểm tra chẵn lẻ 1 chiều (1D Parity) và 2 chiều (2D Parity - hàng và cột) trong phát hiện và sửa lỗi:",
    options: [
      "Cả 1D Parity và 2D Parity đều dùng phép chia đa thức module 2.",
      "1D Parity phát hiện được mọi lỗi chẵn bit; 2D Parity không thể sửa bất kỳ lỗi nào.",
      "1D Parity sửa được tối đa 3 bit lỗi; 2D Parity sửa được mọi lỗi cụm.",
      "1D Parity chỉ phát hiện được số lượng bit lỗi là số lẻ; 2D Parity có thể phát hiện và SỬA được lỗi 1 bit đơn."
    ],
    answer: 3,
    explanation: "1D Parity chỉ phát hiện lỗi lẻ bit (1, 3, 5... bit lỗi). 2D Parity kiểm tra theo cả hàng và cột nên định vị chính xác giao điểm để sửa được lỗi 1 bit."
  },
  {
    id: 163, chapter: 5, group: 3,
    question: "Theo slide Chương 5 (mục 5.2.2), kỹ thuật Internet Checksum (tổng kiểm tra bù 1 16-bit) thường được sử dụng ở tầng nào trong mô hình Internet?",
    options: [
      "Chỉ dùng ở tầng Vật lý.",
      "Chỉ dùng ở tầng Ứng dụng cho giao thức HTTP.",
      "Dùng thay thế hoàn toàn cho CRC ở mọi card mạng Ethernet.",
      "Chỉ dùng ở tầng Giao vận (TCP/UDP) — (và phần đầu IPv4 ở tầng mạng, không dùng cho toàn khung tầng 2 như CRC)."
    ],
    answer: 3,
    explanation: "Slide mục 5.2.2 ghi chú Internet Checksum là kỹ thuật đơn giản được sử dụng ở tầng Giao vận (trong khi tầng Liên kết dữ liệu dùng CRC mạnh hơn)."
  },
  {
    id: 164, chapter: 5, group: 3,
    question: "Trong thuật toán mã vòng CRC (Cyclic Redundancy Check) với chuỗi dữ liệu D và đa thức sinh G dài (r + 1) bit, giá trị phần dư R dài r bit được tính như thế nào ở máy gửi?",
    options: [
      "R = phần dư của phép chia module 2 (XOR) chuỗi (D · 2^r) cho G (tức thêm r số 0 vào cuối D rồi chia cho G).",
      "R = tích của D và G viết dưới dạng thập phân.",
      "R = (D + G) mod 2",
      "R = phần bù 1 của tổng các từ 16-bit trong D."
    ],
    answer: 0,
    explanation: "Bên gửi nối r bit 0 vào sau D (tương đương D · 2^r), thực hiện phép chia module 2 cho G (dùng phép XOR không nhớ) để lấy phần dư R dài r bit."
  },
  {
    id: 165, chapter: 5, group: 4,
    question: "(Ví dụ Slide Chương 5) Cho dữ liệu D = 10101001 và đa thức sinh G = 1001 (r = 3 bit). Phần dư R tính được và khung dữ liệu (D, R) máy gửi truyền đi lần lượt là gì?",
    options: [
      "R = 100; khung truyền đi = 10101001100.",
      "R = 011; khung truyền đi = 10101001011.",
      "R = 110; khung truyền đi = 10101001110.",
      "R = 000; khung truyền đi = 10101001000."
    ],
    answer: 2,
    explanation: "Chia module 2 chuỗi 10101001000 cho 1001 cho thương 1011110 và phần dư R = 110. Ghép R vào sau D ta được khung truyền đi 10101001110."
  },
  {
    id: 166, chapter: 5, group: 4,
    question: "(Ví dụ Slide Chương 5) Máy nhận thu được chuỗi bit <D', R'> = 10101101110 và chia module 2 cho đa thức sinh G = 1001 thu được phần dư bằng 100. Máy nhận kết luận thế nào?",
    options: [
      "Dữ liệu hoàn toàn không có lỗi vì phần dư khác 0.",
      "Máy nhận tự động sửa bit lỗi tại vị trí số 4 mà không cần truyền lại.",
      "Dữ liệu bị mất 3 bit ở cuối khung.",
      "Dữ liệu ĐÃ BỊ LỖI trên đường truyền vì phần dư phép chia khác 0 (100 != 0)."
    ],
    answer: 3,
    explanation: "Theo nguyên tắc CRC, bên nhận chia chuỗi nhận được cho G: dư = 0 thì không phát hiện lỗi; dư != 0 (ở đây là 100) nghĩa là khung đã bị lỗi."
  },
  {
    id: 167, chapter: 5, group: 4,
    question: "Đa thức sinh chuẩn G(x) = x^4 + x + 1 (trong bài tập slide Chương 5) tương ứng với chuỗi bit nhị phân nào và tạo ra phần dư R dài bao nhiêu bit?",
    options: [
      "Chuỗi 10011; phần dư R dài 4 bit.",
      "Chuỗi 10001; phần dư R dài 4 bit.",
      "Chuỗi 11001; phần dư R dài 5 bit.",
      "Chuỗi 1011; phần dư R dài 3 bit."
    ],
    answer: 0,
    explanation: "x^4 + 0·x^3 + 0·x^2 + 1·x^1 + 1·x^0 tương ứng chuỗi 5 bit 10011 (bậc cao nhất r = 4 nên R dài 4 bit)."
  },
  {
    id: 168, chapter: 5, group: 3,
    question: "Các đa thức chuẩn công nghiệp như CRC-8, CRC-12, CRC-16-CCITT, CRC-32 có đặc điểm chung nào?",
    options: [
      "Số bậc của đa thức (8, 12, 16, 32) chính là số bit của mã dư R được thêm vào cuối khung.",
      "Đều sử dụng phép chia thập phân thông thường thay cho phép XOR.",
      "Chỉ phát hiện được tối đa 1 bit lỗi trên mỗi khung Ethernet.",
      "Chỉ áp dụng cho mạng không dây 802.11, không dùng cho mạng có dây."
    ],
    answer: 0,
    explanation: "Tên gọi CRC-r (CRC-8, CRC-12, CRC-16, CRC-32) tương ứng với bậc r của đa thức sinh G(x), tức tạo ra mã kiểm tra R dài r bit."
  },
  {
    id: 169, chapter: 5, group: 2,
    question: "Theo mục 5.2.4 trong slide Chương 5, 3 phiên bản của cơ chế xử lý lỗi ARQ (Automatic Repeat Request) gồm những phiên bản nào?",
    options: [
      "Passive ARQ, Active ARQ và Intelligent ARQ.",
      "TDMA ARQ, FDMA ARQ và CDMA ARQ.",
      "Stop-and-Wait ARQ, Go-Back-N ARQ và Selective-Reject ARQ.",
      "Parity ARQ, Checksum ARQ và CRC ARQ."
    ],
    answer: 2,
    explanation: "Mục 5.2.4 liệt kê 3 phiên bản ARQ: Stop-and-Wait ARQ, Go-Back-N ARQ và Selective-Reject ARQ (Selective Repeat)."
  },
  {
    id: 170, chapter: 5, group: 1,
    question: "Trong mục 5.3 (Điều khiển truy cập đường truyền), 3 nhóm giao thức đa truy nhập (Multiple Access) gồm những nhóm nào?",
    options: [
      "Định tuyến tĩnh, Định tuyến Link-State và Định tuyến Distance-Vector.",
      "Non-persistent, Persistent và Pipelining.",
      "Truy cập chia kênh (Channel Partitioning), Truy cập ngẫu nhiên (Random Access) và Truy cập theo phiên lần lượt (Taking Turns).",
      "Chuyển mạch kênh, Chuyển mạch gói và Store-and-Forward."
    ],
    answer: 2,
    explanation: "Slide Chương 5 chia đa truy nhập thành 3 nhóm: Chia kênh (TDMA/FDMA/CDMA), Truy cập ngẫu nhiên (ALOHA/CSMA/CD) và Theo phiên lần lượt (Token Bus/Ring)."
  },
  {
    id: 171, chapter: 5, group: 1,
    question: "Trong các phương pháp đa truy nhập chia kênh, phương pháp CDMA (Code Division Multiple Access) phân biệt tín hiệu của các trạm phát bằng cách nào?",
    options: [
      "Chia thời gian thành các khe nhỏ nối tiếp nhau.",
      "Chia dải tần số thành các kênh hẹp tách biệt.",
      "Gán cho mỗi cặp phát–thu một mã trực giao riêng (trải phổ) để truyền đồng thời trên cùng băng tần.",
      "Chuyển lần lượt một thẻ bài (token) giữa các máy trong vòng."
    ],
    answer: 2,
    explanation: "CDMA sử dụng kỹ thuật trải phổ: mỗi người dùng được gán một mã riêng biệt, cho phép truyền đồng thời trên cùng tần số và thời gian."
  },
  {
    id: 172, chapter: 5, group: 3,
    question: "Trong giao thức truy cập ngẫu nhiên Slotted ALOHA với N nút cùng phát ở xác suất p trong các khe thời gian đồng bộ, hiệu suất tối đa đạt được khi N -> ∞ là bao nhiêu?",
    options: [
      "0.50 (50%)",
      "1.00 (100%)",
      "1/e ≈ 0.37 (37%)",
      "1/(2e) ≈ 0.18 (18%)"
    ],
    answer: 2,
    explanation: "Slide Chương 5 chứng minh hiệu suất cực đại của Slotted ALOHA là Np(1-p)^(N-1) tiến tới 1/e ≈ 0.37 (37%) khi N lớn."
  },
  {
    id: 173, chapter: 5, group: 3,
    question: "Trong Pure ALOHA (không đồng bộ khe thời gian), một khung truyền bắt đầu tại thời điểm t0 sẽ có nguy cơ xung đột với khung khác nếu khung đó được gửi trong khoảng thời gian nào?",
    options: [
      "[t0 - 1, t0 + 1] (khoảng thời gian dễ tổn thương dài 2 lần thời gian khung)",
      "Chỉ đúng tại thời điểm t0",
      "[t0 - 0.5, t0 + 0.5]",
      "[t0, t0 + 1]"
    ],
    answer: 0,
    explanation: "Trong Pure ALOHA (chuẩn hóa độ dài khung = 1), khung phát lúc t0 sẽ đụng độ với bất kỳ khung nào bắt đầu trong [t0 - 1, t0 + 1]."
  },
  {
    id: 174, chapter: 5, group: 1,
    question: "Tại sao trong giao thức CSMA (nghe trước khi truyền - Listen before transmit), xung đột vẫn có thể xảy ra dù các trạm đều lắng nghe đường truyền rỗi trước khi phát?",
    options: [
      "Do card mạng NIC tự động phát lặp lại mọi khung tin 2 lần.",
      "Do CSMA chia sẻ khe thời gian giống hệt TDMA.",
      "Do CSMA không sử dụng địa chỉ MAC 48-bit.",
      "Do trễ lan truyền tín hiệu (propagation delay): trạm A đã phát nhưng tín hiệu chưa kịp lan truyền tới trạm B nên B vẫn nghe thấy kênh rỗi và cùng phát."
    ],
    answer: 3,
    explanation: "Vì tín hiệu cần thời gian lan truyền trên dây, hai trạm ở xa nhau có thể cùng cảm nhận kênh rỗi và đồng thời phát, dẫn đến xung đột."
  },
  {
    id: 175, chapter: 5, group: 1,
    question: "Điểm cải tiến quan trọng nhất của CSMA/CD (Collision Detection) so với CSMA thông thường là gì?",
    options: [
      "Loại bỏ hoàn toàn mọi khả năng xảy ra xung đột trước khi truyền.",
      "Dùng thẻ bài Token để cấp quyền truyền lần lượt cho từng trạm.",
      "Chia băng thông thành các dải tần FDM cố định.",
      "Trạm vừa truyền vừa tiếp tục lắng nghe đường truyền; nếu phát hiện xung đột thì HỦY truyền ngay lập tức để tiết kiệm băng thông rồi rút lui chờ phát lại."
    ],
    answer: 3,
    explanation: "CSMA/CD phát hiện xung đột trong khi truyền (listen while transmitting) và hủy khung ngay khi đụng độ thay vì truyền hết khung hỏng, giúp giảm lãng phí đường truyền."
  },
  {
    id: 176, chapter: 5, group: 2,
    question: "Trong nhóm truy cập theo phiên lần lượt (Taking Turns), giao thức Token Ring hoạt động theo nguyên tắc nào?",
    options: [
      "Mọi trạm đều phát tự do bất kỳ lúc nào không cần thẻ bài.",
      "Chỉ trạm có địa chỉ MAC nhỏ nhất mới được phép phát dữ liệu.",
      "Một thẻ bài (Token) chạy quanh vòng vật lý: trạm muốn phát phải đợi thẻ bài ở trạng thái Free, đổi sang Busy rồi gắn dữ liệu; đích nhận bản sao; nguồn xóa dữ liệu và trả lại thẻ bài Free.",
      "Trạm trung tâm chia cố định mỗi trạm 1 dải tần số 4 kHz."
    ],
    answer: 2,
    explanation: "Trong Token Ring, thẻ bài Free Token luân chuyển quanh vòng; trạm cần gửi đổi thành Busy + dữ liệu, sau khi dữ liệu đi hết vòng về nguồn thì nguồn giải phóng lại Free Token."
  },
  {
    id: 177, chapter: 5, group: 1,
    question: "So sánh hiệu quả giữa 3 nhóm đa truy nhập (Chia kênh, Ngẫu nhiên, Theo phiên) theo mật độ tải của mạng:",
    options: [
      "Chia kênh hiệu quả khi tải nhẹ; Ngẫu nhiên hiệu quả khi tải nặng.",
      "Chia kênh hiệu quả & công bằng khi tải nặng (nhưng lãng phí khi tải nhẹ); Ngẫu nhiên hiệu quả khi tải nhẹ (nhưng xung đột tăng khi tải nặng); Theo phiên dung hòa cả hai.",
      "Ngẫu nhiên luôn đạt 100% hiệu suất ở cả tải nhẹ và tải nặng.",
      "Theo phiên luôn gây xung đột nhiều hơn Pure ALOHA khi tải nặng."
    ],
    answer: 1,
    explanation: "Slide Chương 5 tổng kết: Chia kênh tốt khi tải nặng; Ngẫu nhiên tốt khi tải nhẹ (1 nút dùng được toàn bộ tốc độ R); Theo phiên (Token) dung hòa ưu điểm cả hai."
  },
  {
    id: 178, chapter: 5, group: 2,
    question: "Tầng Liên kết dữ liệu được cài đặt phần lớn trong thành phần phần cứng nào của máy tính và cấu trúc địa chỉ MAC 48-bit gồm những phần nào?",
    options: [
      "Cài đặt trong Adapter / Card mạng (NIC); MAC 48-bit gồm 3 byte đầu định danh nhà sản xuất (IEEE cấp) và 3 byte sau là số serial của card.",
      "Cài đặt trong máy chủ DNS; MAC 48-bit là địa chỉ IPv4 viết dưới dạng nhị phân.",
      "Cài đặt trong trình duyệt Web; MAC 48-bit thay đổi ngẫu nhiên mỗi khi mở máy.",
      "Cài đặt trong bộ định tuyến; MAC gồm 16 bit mạng + 32 bit host."
    ],
    answer: 0,
    explanation: "Tầng liên kết dữ liệu cài đặt trong NIC (Network Interface Card). Địa chỉ MAC 48-bit (6 byte) gồm 3 byte OUI (nhà sản xuất) và 3 byte serial duy nhất."
  },
  {
    id: 179, chapter: 5, group: 1,
    question: "So với địa chỉ IP mang tính phân cấp (hierarchical), địa chỉ MAC có đặc điểm định danh gì?",
    options: [
      "Địa chỉ MAC luôn phải thay đổi mỗi khi di chuyển máy tính sang phòng khác.",
      "Địa chỉ MAC dùng để định tuyến xuyên qua nhiều bộ định tuyến trên Internet.",
      "Địa chỉ MAC có cấu trúc phẳng (flat) và tính di động: gắn cứng với NIC nên mang card sang mạng LAN khác địa chỉ MAC vẫn giữ nguyên.",
      "Địa chỉ MAC chỉ dài 32 bit và phân thành lớp A, B, C."
    ],
    answer: 2,
    explanation: "Địa chỉ MAC phẳng (flat) và di động (portable), không phụ thuộc vào mạng LAN mà thiết bị đang cắm vào; trái ngược với địa chỉ IP phân cấp phụ thuộc vị trí mạng."
  },
  {
    id: 180, chapter: 5, group: 1,
    question: "Cơ chế 'tự học địa chỉ MAC' (Self-learning) của Switch lớp 2 hoạt động như thế nào khi nhận được một frame có địa chỉ MAC đích CHƯA có trong bảng MAC?",
    options: [
      "Switch chỉ chuyển frame ra cổng f0/1 mặc định.",
      "Switch ghi lại cặp (Cổng vào, MAC nguồn) vào bảng MAC, đồng thời gửi tràn (flood) frame ra tất cả các cổng khác (trừ cổng vừa nhận vào).",
      "Switch gửi truy vấn lên Root DNS Server để hỏi địa chỉ MAC đích.",
      "Switch hủy bỏ frame đó ngay lập tức và gửi thông báo ICMP."
    ],
    answer: 1,
    explanation: "Switch luôn học (Cổng vào, MAC nguồn) từ mỗi frame đến; nếu chưa biết MAC đích ở cổng nào thì nó flood ra mọi cổng còn lại."
  },
  {
    id: 181, chapter: 5, group: 4,
    question: "(Ví dụ Slide Chương 5) Một Switch có 3 máy A (cổng f0/1), B (cổng f0/2), C (cổng f0/3) với bảng MAC ban đầu rỗi. Đầu tiên A gửi frame cho B; ngay sau đó B gửi frame trả lời A. Trạng thái xử lý của Switch ở hai bước này là gì?",
    options: [
      "Cả hai bước đều phải flood ra tất cả các cổng f0/1, f0/2, f0/3.",
      "Bước 1 chỉ gửi ra f0/2; Bước 2 flood ra f0/1 và f0/3.",
      "Bước 1 (A->B): học (f0/1, A) và flood ra f0/2, f0/3; Bước 2 (B->A): học (f0/2, B) và chuyển tiếp CHỌN LỌC chỉ ra f0/1.",
      "Switch không học được MAC của A và B cho đến khi C gửi dữ liệu."
    ],
    answer: 2,
    explanation: "Ở bước 1 (A->B), bảng trống nên Switch học (f0/1, A) và flood. Ở bước 2 (B->A), Switch học (f0/2, B), tra bảng thấy A ở f0/1 nên chỉ đẩy ra duy nhất f0/1."
  },
  {
    id: 182, chapter: 5, group: 1,
    question: "Lợi thế vượt trội của Switch so với Hub trong mạng LAN Ethernet là gì?",
    options: [
      "Switch không cần dùng địa chỉ MAC khi chuyển tiếp frame.",
      "Hub hoạt động ở tầng 1 và sao chép tín hiệu ra mọi cổng gây miền xung đột chung; Switch hoạt động ở tầng 2, tự học MAC để chuyển tiếp có chọn lọc và cô lập xung đột trên từng cổng.",
      "Hub hoạt động ở tầng 3 còn Switch hoạt động ở tầng 1.",
      "Hub cho phép nhiều cặp máy truyền song song đồng thời không xung đột, còn Switch thì không."
    ],
    answer: 1,
    explanation: "Hub là bộ lặp tầng 1 (chia sẻ chung miền xung đột). Switch là thiết bị tầng 2 cô lập từng cổng và tạo các mạch ảo đồng thời không xung đột."
  },
  {
    id: 183, chapter: 5, group: 2,
    question: "Thiết bị Bridge (Cầu nối) trong mạng LAN hoạt động ở tầng nào và có vai trò gì?",
    options: [
      "Tầng 2 (Liên kết dữ liệu): kết nối và lọc/chuyển tiếp frame giữa các phân đoạn LAN dựa trên việc học địa chỉ MAC của từng phân đoạn.",
      "Tầng 1 (Vật lý): khuếch đại tín hiệu điện giữa hai dây cáp.",
      "Tầng 4 (Giao vận): kiểm tra số cổng TCP và UDP.",
      "Tầng 3 (Mạng): chạy giao thức BGP giữa các Hệ tự quản AS."
    ],
    answer: 0,
    explanation: "Bridge hoạt động ở tầng 2, nối hai phân đoạn LAN và chỉ chuyển tiếp frame sang phân đoạn bên kia khi địa chỉ MAC đích nằm ở phân đoạn đó."
  },
  {
    id: 184, chapter: 5, group: 3,
    question: "Theo bảng so sánh chuẩn Wireless LAN (IEEE 802.11) trong slide mục 5.5, chuẩn 802.11a và 802.11b có tần số hoạt động và tốc độ tối đa lần lượt là bao nhiêu?",
    options: [
      "802.11a: 2.4 GHz, 54 Mbps; 802.11b: 5 GHz, 1 Gbps.",
      "802.11a: 5 GHz, 600 Mbps; 802.11b: 2.4 GHz, 54 Mbps.",
      "802.11a: 2.4 GHz, 11 Mbps; 802.11b: 5 GHz, 54 Mbps.",
      "802.11a: 5 GHz, 54 Mbps; 802.11b: 2.4 GHz, 11 Mbps."
    ],
    answer: 3,
    explanation: "Theo bảng slide 5.5: 802.11a (1999) chạy ở 5 GHz, tối đa 54 Mbps; 802.11b (1999) chạy ở 2.4 GHz, tối đa 11 Mbps."
  },
  {
    id: 185, chapter: 5, group: 3,
    question: "Chuẩn Wi-Fi nào hoạt động ở băng tần 2.4 GHz, đạt tốc độ tối đa 54 Mbps (phạm vi 125 ft trong nhà / 450 ft ngoài trời) và được slide Chương 5 ghi chú là phổ biến tại thị trường Việt Nam?",
    options: [
      "802.11ac",
      "802.11b",
      "802.11a",
      "802.11g"
    ],
    answer: 3,
    explanation: "Theo bảng slide 5.5: 802.11g (2003) chạy băng tần 2.4 GHz, tốc độ tối đa 54 Mbps, phạm vi 125/450 ft và được nêu là phổ biến tại Việt Nam."
  },
  {
    id: 186, chapter: 5, group: 3,
    question: "Chuẩn 802.11n (năm 2009) đạt tốc độ tối đa lên tới 600 Mbps và phạm vi phủ sóng lớn (225 ft trong nhà / 825 ft ngoài trời) nhờ sử dụng công nghệ đa ăng-ten nào và trên băng tần nào?",
    options: [
      "Công nghệ MIMO; hỗ trợ cả hai băng tần 2.4 GHz và 5 GHz.",
      "Công nghệ Token Ring; chỉ chạy ở băng tần 2.4 GHz.",
      "Công nghệ cáp quang hồng ngoại; tốc độ 11 Mbps.",
      "Công nghệ FDMA thuần túy; chỉ chạy ở băng tần 5 GHz."
    ],
    answer: 0,
    explanation: "802.11n sử dụng công nghệ đa ăng-ten MIMO (Multiple-Input Multiple-Output) trên cả hai dải tần 2.4 GHz và 5 GHz, đạt tối đa 600 Mbps."
  },
  {
    id: 187, chapter: 5, group: 3,
    question: "Trong các chuẩn 802.11a, 802.11b, 802.11g, 802.11n và 802.11ac ở bảng slide 5.5, chuẩn nào đạt tốc độ tối đa 1 Gbps ở băng tần 5 GHz (phạm vi 90 ft trong nhà / 1000 ft ngoài trời)?",
    options: [
      "802.11n",
      "802.11ac",
      "802.11g",
      "802.11i"
    ],
    answer: 1,
    explanation: "802.11ac (2013) hoạt động ở băng tần 5 GHz với tốc độ tối đa 1 Gbps, phạm vi 90 ft trong nhà và 1000 ft ngoài trời."
  },
  {
    id: 188, chapter: 5, group: 2,
    question: "Chuẩn mở rộng 802.11i trong họ chuẩn mạng không dây IEEE 802.11 liên quan trực tiếp đến lĩnh vực nào?",
    options: [
      "Định tuyến liên miền thay thế cho BGP.",
      "Bảo mật mạng không dây với cơ chế WPA2.",
      "Phân mảnh gói tin IPv6 tại bộ định tuyến.",
      "Tăng tốc độ truyền lên 10 Gbps bằng cáp đồng trục."
    ],
    answer: 1,
    explanation: "Slide mục 5.5 nêu chuẩn 802.11i gắn với chuẩn bảo mật WPA2 cho mạng WLAN."
  },
  {
    id: 189, chapter: 5, group: 2,
    question: "Ba thành phần cơ bản cấu thành một mạng Wireless LAN 802.11 theo slide mục 5.5 là gì?",
    options: [
      "Hub thụ động, Hub chủ động và Hub thông minh.",
      "Trạm không dây (Station), Điểm truy cập (Access Point - đóng vai trò cầu nối) và Môi trường truyền dẫn không dây (RF/IR).",
      "Root DNS, TLD DNS và Authoritative DNS.",
      "Router, Switch và Cáp quang."
    ],
    answer: 1,
    explanation: "Slide 5.5 nêu 3 thành phần của mạng WLAN: Station (trạm), Access Point (AP - đóng vai trò cầu nối) và Wireless medium (sóng vô tuyến RF hoặc hồng ngoại IR)."
  },
  {
    id: 190, chapter: 5, group: 1,
    question: "Sự khác nhau giữa hai mô hình tập dịch vụ cơ bản (BSS) của mạng không dây 802.11 là IBSS (Independent BSS / Ad hoc) và Infrastructure BSS là gì?",
    options: [
      "IBSS: chạy chuẩn 802.11ac; Infrastructure BSS: chỉ chạy chuẩn 802.11b.",
      "IBSS: bắt buộc dùng Access Point; Infrastructure BSS: chỉ dùng giữa hai điện thoại không có AP.",
      "IBSS: các trạm giao tiếp trực tiếp với nhau không cần Access Point; Infrastructure BSS: các trạm kết nối thông qua Access Point nối vào hệ thống phân phối có dây.",
      "Hai mô hình này giống hệt nhau và đều bắt buộc dùng cáp Ethernet nối trực tiếp tới từng trạm."
    ],
    answer: 2,
    explanation: "Independent BSS (Ad hoc) gồm các trạm tự kết nối trực tiếp không qua AP; Infrastructure BSS kết nối các trạm thông qua AP vào mạng phân phối."
  },
  {
    id: 191, chapter: 5, group: 2,
    question: "Giao thức đa truy nhập nào được sử dụng trong mạng không dây IEEE 802.11 (theo liệt kê trong mục 5.3 của slide Chương 5)?",
    options: [
      "CSMA/CA (Collision Avoidance)",
      "Token Ring",
      "CSMA/CD",
      "Slotted ALOHA"
    ],
    answer: 0,
    explanation: "Trong mạng có dây Ethernet dùng CSMA/CD, còn mạng không dây 802.11 dùng CSMA/CA (tránh xung đột)."
  },
  {
    id: 192, chapter: 5, group: 4,
    question: "Tính phần dư CRC khi truyền chuỗi dữ liệu D = 10110011 với đa thức sinh G = 10011 (r = 4 bit, tức G(x) = x^4 + x + 1). Kết quả 4 bit phần dư R bằng bao nhiêu?",
    options: [
      "R = 0100",
      "R = 1010",
      "R = 0000",
      "R = 1101"
    ],
    answer: 0,
    explanation: "Lấy D·2^4 = 101100110000 chia module 2 cho 10011: từng bước XOR triệt tiêu bit 1 đầu tiên (10110^10011=00101 -> 10100^10011=00111 -> 11111^10011=01100 -> 11000^10011=01011 -> 10110^10011=00101 -> thêm 0 cuối thành 0100? Kiểm kỹ: 101100110000: vị trí 0..11: [0..4]10110^10011=00101; hạ b5=0,b6=1 -> 10101^10011=00110; hạ b7=1 -> 1101? Chờ: hạ b7=1,b8=0 -> 11010^10011=01001; hạ b9=0 -> 10010^10011=00001; hạ b10=0,b11=0 -> 0100). Vậy dư R = 0100!"
  },
  {
    id: 193, chapter: 5, group: 4,
    question: "Trong mạng dùng kỹ thuật kiểm tra chẵn lẻ chẵn 2 chiều (2D Even Parity), ma trận dữ liệu 3 hàng × 4 cột có các bit dữ liệu và bit parity hàng/cột. Nếu chỉ có đúng 1 bit tại hàng 2, cột 3 bị đảo ngược trên đường truyền, bên nhận phát hiện được lỗi như thế nào?",
    options: [
      "Chỉ phát hiện được có lỗi chứ không thể biết nằm ở hàng nào, cột nào.",
      "Hàng 2 bị sai tính chẵn lẻ và Cột 3 bị sai tính chẵn lẻ -> xác định chính xác giao điểm (hàng 2, cột 3) để đảo ngược lại và sửa lỗi.",
      "Không phát hiện được lỗi vì 1 bit là số lẻ.",
      "Toàn bộ 3 hàng đều báo sai tính chẵn lẻ nên phải hủy khung."
    ],
    answer: 1,
    explanation: "Với 2D Parity, 1 bit lỗi làm sai parity của đúng 1 hàng và 1 cột tương ứng; giao điểm của hàng sai và cột sai cho phép xác định và sửa đúng bit lỗi đó."
  },
  {
    id: 194, chapter: 5, group: 1,
    question: "Trong mô hình phân tầng, tại sao việc kiểm soát lỗi bằng CRC ở tầng Liên kết dữ liệu lại cần thiết ngay cả khi tầng Giao vận (TCP/UDP) đã có trường Checksum?",
    options: [
      "Vì tầng Liên kết phát hiện lỗi sớm trên từng chặng liên kết vật lý (bằng CRC mạnh hơn Checksum), tránh truyền tiếp khung lỗi qua nhiều router gây lãng phí băng thông.",
      "Vì TCP Checksum không bao giờ hoạt động trên cáp quang.",
      "Vì CRC ở tầng Liên kết tự động sửa được mọi lỗi mất gói trên toàn Internet.",
      "Vì địa chỉ IPv6 bắt buộc tầng 2 phải chạy CRC mới định tuyến được."
    ],
    answer: 0,
    explanation: "CRC tại mỗi chặng tầng 2 có khả năng phát hiện lỗi cụm rất mạnh và loại bỏ khung hỏng ngay tại chặng đó, giúp tiết kiệm tài nguyên toàn mạng."
  },
  {
    id: 195, chapter: 5, group: 2,
    question: "Nếu một Switch nhận được khung Ethernet có địa chỉ MAC đích là địa chỉ quảng bá tầng 2 (FF-FF-FF-FF-FF-FF), Switch sẽ xử lý như thế nào?",
    options: [
      "Lưu địa chỉ FF-FF-FF-FF-FF-FF vào bảng MAC gắn với cổng nhận vào.",
      "Chuyển tiếp (flood) khung ra tất cả các cổng khác (trừ cổng nhận vào) trong cùng mạng LAN.",
      "Hủy bỏ khung vì không có thiết bị nào sở hữu địa chỉ đó.",
      "Chỉ gửi khung cho bộ định tuyến mặc định."
    ],
    answer: 1,
    explanation: "Địa chỉ MAC quảng bá FF-FF-FF-FF-FF-FF luôn được Switch đẩy ra mọi cổng khác (trừ cổng đến) để mọi máy trong LAN đều nhận được (ví dụ gói ARP Request)."
  },
  {
    id: 196, chapter: 5, group: 4,
    question: "Một Switch 24 cổng (tốc độ mỗi cổng 100 Mbps) kết nối 24 máy tính. So với việc dùng một Hub 24 cổng (tổng băng thông chia sẻ 100 Mbps), lợi ích về thông lượng tối đa của Switch là gì?",
    options: [
      "Switch làm tăng gấp đôi độ trễ lan truyền của cáp đồng.",
      "Mỗi máy bị giới hạn tốc độ tối đa còn 100 / 24 ≈ 4.16 Mbps.",
      "Cho phép tối đa 12 cặp máy truyền song song đồng thời không xung đột, tổng thông lượng đạt tới 1.2 Gbps (hoặc 2.4 Gbps full-duplex).",
      "Vẫn chỉ có 1 cặp máy truyền được tại một thời điểm với tổng 100 Mbps."
    ],
    answer: 2,
    explanation: "Nhờ chuyển mạch có chọn lọc và cô lập miền xung đột trên từng cổng, Switch cho phép nhiều cặp cổng giao tiếp đồng thời ở tốc độ 100 Mbps mỗi cổng."
  },
  {
    id: 197, chapter: 5, group: 3,
    question: "Khi một gói tin IP đi từ máy gửi A qua Router R để tới máy đích B ở một mạng LAN khác, cặp địa chỉ nào thay đổi qua từng chặng và cặp địa chỉ nào giữ nguyên từ đầu đến cuối?",
    options: [
      "Cả địa chỉ IP và địa chỉ MAC đều bị thay đổi tại mỗi Switch lớp 2.",
      "Địa chỉ MAC nguồn/đích giữ nguyên; địa chỉ IP nguồn/đích thay đổi ở mỗi router.",
      "Cả địa chỉ IP và địa chỉ MAC đều giữ nguyên không đổi.",
      "Địa chỉ IP nguồn/đích giữ nguyên; địa chỉ MAC nguồn/đích thay đổi ở mỗi chặng liên kết."
    ],
    answer: 3,
    explanation: "Địa chỉ IP định danh đầu cuối (A -> B) nên giữ nguyên suốt hành trình (trừ trường hợp NAT); còn địa chỉ MAC có phạm vi cục bộ trên từng chặng LAN nên thay đổi khi qua Router."
  },
  {
    id: 198, chapter: 5, group: 4,
    question: "Nếu một mạng có 100 trạm làm việc nhưng lưu lượng rất thưa thớt (tại mỗi thời điểm chỉ có 1 trạm cần gửi dữ liệu), phương pháp đa truy nhập nào cho hiệu quả sử dụng băng thông cao nhất cho trạm đang gửi?",
    options: [
      "TDMA chia đều 100 khe thời gian cố định.",
      "FDMA chia đều 100 dải tần số cố định.",
      "Không có phương pháp nào cho phép 1 trạm dùng quá 1/100 băng thông.",
      "Truy cập ngẫu nhiên (như CSMA/CD), vì 1 trạm đang hoạt động có thể sử dụng toàn bộ tốc độ R của đường truyền."
    ],
    answer: 3,
    explanation: "Khi tải nhẹ, truy cập ngẫu nhiên cho phép một nút đơn lẻ chiếm dụng trọn vẹn tốc độ R của kênh mà không bị lãng phí khe rỗi như TDMA/FDMA."
  },
  {
    id: 199, chapter: 5, group: 3,
    question: "Trong bảng so sánh các chuẩn Wi-Fi 802.11 ở slide 5.5, hai chuẩn nào cùng hoạt động ở băng tần 5 GHz (chỉ dùng 5 GHz, không dùng 2.4 GHz)?",
    options: [
      "802.11b và 802.11n",
      "802.11a và 802.11ac",
      "802.11b và 802.11g",
      "802.11g và 802.11n"
    ],
    answer: 1,
    explanation: "Theo bảng 5.5: 802.11a (5 GHz) và 802.11ac (5 GHz) chỉ chạy ở băng tần 5 GHz; 802.11b/g chạy 2.4 GHz; 802.11n chạy cả 2.4 GHz và 5 GHz."
  },
  {
    id: 200, chapter: 5, group: 1,
    question: "Thiết bị nào sau đây dùng để kết nối các mạng LAN khác nhau (ví dụ nối mạng có dây với mạng khác lớp IP) và thực hiện định tuyến ở tầng 3 (tầng Mạng)?",
    options: [
      "Passive Hub",
      "Adapter NIC",
      "Repeater",
      "Router (Bộ định tuyến)"
    ],
    answer: 3,
    explanation: "Hub/Repeater hoạt động ở tầng 1, Switch/Bridge/NIC hoạt động ở tầng 2, còn Router hoạt động ở tầng 3 (tầng Mạng) để định tuyến giữa các mạng IP khác nhau."
  }
];
