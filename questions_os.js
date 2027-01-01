// Ngân hàng 200 câu hỏi trắc nghiệm Hệ điều hành (CSE 482 - ĐH Thủy Lợi)
// Bám sát 6 chương slide gốc: Tổng quan (1-34), Tiến trình & Luồng (35-70), Bế tắc (71-102),
// Quản lý bộ nhớ (103-138), Quản lý vào/ra (139-170), Hệ thống File (171-200).

window.SUBJECTS = window.SUBJECTS || {};

window.SUBJECTS.os = {
  metadata: {
    id: "os",
    shortName: "Hệ điều hành",
    csvFilename: "ket-qua-trac-nghiem-he-dieu-hanh.csv",
    title: "Ngân hàng 200 câu hỏi trắc nghiệm Hệ điều hành",
    subtitle: "CSE 482 — 6 Chương trọng tâm & bài tập tính toán (ĐH Thủy Lợi)",
    chapters: [
      { id: 1, name: "Chương 1: Giới thiệu chung", range: "1–34" },
      { id: 2, name: "Chương 2: Tiến trình và Luồng", range: "35–70" },
      { id: 3, name: "Chương 3: Sự bế tắc (Deadlock)", range: "71–102" },
      { id: 4, name: "Chương 4: Quản lý bộ nhớ", range: "103–138" },
      { id: 5, name: "Chương 5: Quản lý vào/ra", range: "139–170" },
      { id: 6, name: "Chương 6: Hệ thống File", range: "171–200" }
    ],
    groups: [
      { id: 1, name: "Kiến thức trọng tâm" },
      { id: 2, name: "Khái niệm & thuật ngữ" },
      { id: 3, name: "Công thức & cơ chế cần nhớ" },
      { id: 4, name: "Bài tập tính toán & vận dụng" }
    ]
  },
  questions: [
    {
      id: 1, chapter: 1, group: 1,
      question: "Hai chức năng cốt lõi nhất của Hệ điều hành (Operating System) đối với một hệ thống máy tính là gì?",
      options: [
        "Quản lý tài nguyên (Resource Manager) và cung cấp giao diện máy ảo trừu tượng (Extended/Virtual Machine) dễ sử dụng cho chương trình ứng dụng.",
        "Thay thế hoàn toàn phần cứng BIOS và tự động sửa lỗi vật lý trên đĩa từ.",
        "Chỉ phục vụ việc lướt web và quản lý các gói tin mạng tầng Giao vận.",
        "Biên dịch mã nguồn C++ sang mã máy và thiết kế mạch điện tử cho CPU."
      ],
      answer: 0,
      explanation: "Hệ điều hành đóng 2 vai trò chính: (1) Quản lý và phân phối tài nguyên phần cứng (CPU, RAM, I/O) công bằng/hiệu quả; (2) Che giấu chi tiết phần cứng phức tạp bằng máy ảo trừu tượng."
    },
    {
      id: 2, chapter: 1, group: 2,
      question: "Trong chu kỳ thực hiện một lệnh (Instruction Cycle) của CPU, hai bước cơ bản lặp đi lặp lại là gì?",
      options: [
        "Phân trang bộ nhớ và Cấp phát khe thời gian TDM.",
        "Giải mã địa chỉ MAC và Định tuyến gói tin IP.",
        "Khởi động BIOS và Lưu bảng FAT lên ổ đĩa.",
        "Nạp lệnh (Fetch Instruction - FI) sử dụng thanh ghi PC/IR và Thực hiện lệnh (Execute Instruction - EI)."
      ],
      answer: 3,
      explanation: "CPU lặp chu kỳ gồm Fetch Instruction (nạp lệnh từ bộ nhớ theo bộ đếm chương trình PC vào thanh ghi lệnh IR) và Execute Instruction (giải mã và thực thi)."
    },
    {
      id: 3, chapter: 1, group: 2,
      question: "Sự khác nhau giữa Ngắt cứng (Hardware Interrupt) và Ngắt mềm (Software Interrupt / Trap / System Call) là gì?",
      options: [
        "Ngắt cứng do thiết bị phần cứng gửi tín hiệu qua bus hệ thống tới CPU; Ngắt mềm do chương trình phần mềm chủ động kích hoạt (như lời gọi hệ thống hoặc lỗi chia 0).",
        "Ngắt cứng chỉ xảy ra khi mất điện; Ngắt mềm chỉ xảy ra khi người dùng nhấn phím.",
        "Ngắt cứng chạy ở chế độ User Mode; Ngắt mềm không cần lưu ngữ cảnh CPU.",
        "Ngắt cứng không sử dụng trình phục vụ ngắt ISR; Ngắt mềm do card mạng NIC tự tạo."
      ],
      answer: 0,
      explanation: "Ngắt cứng xuất phát từ tín hiệu phần cứng bên ngoài qua bus (như đĩa xong I/O, bàn phím), còn ngắt mềm (trap/exception/syscall) phát sinh từ bên trong quá trình thực thi lệnh."
    },
    {
      id: 4, chapter: 1, group: 3,
      question: "Khi có một ngắt (Interrupt) xảy ra, CPU thực hiện trình tự xử lý nào để đảm bảo chương trình đang chạy có thể tiếp tục chính xác sau đó?",
      options: [
        "Lưu ngữ cảnh hiện tại (PC, thanh ghi trạng thái...) -> Nạp địa chỉ trình phục vụ ngắt (ISR) vào PC để xử lý -> Khôi phục ngữ cảnh cũ và chạy tiếp.",
        "Xóa sạch bộ nhớ RAM -> Chạy lại BIOS -> Khởi động lại hệ điều hành.",
        "Chuyển trực tiếp quyền điều khiển sang tiến trình khác mà không cần lưu thanh ghi PC.",
        "Tạm dừng toàn bộ đồng hồ hệ thống vĩnh viễn cho đến khi người dùng bấm Enter."
      ],
      answer: 0,
      explanation: "Cơ chế xử lý ngắt chuẩn: lưu ngữ cảnh (context save) của chương trình đang chạy, nhảy tới ISR tương ứng qua bảng vector ngắt, xử lý xong thì khôi phục ngữ cảnh."
    },
    {
      id: 5, chapter: 1, group: 1,
      question: "Thứ tự phân cấp bộ nhớ (Memory Hierarchy) từ tốc độ nhanh nhất / dung lượng nhỏ nhất đến chậm nhất / dung lượng lớn nhất là gì?",
      options: [
        "RAM -> Cache -> Thanh ghi -> Đĩa từ.",
        "Cache -> Thanh ghi -> Đĩa từ -> RAM.",
        "Thanh ghi (Registers) -> Bộ nhớ đệm (Cache) -> Bộ nhớ chính (RAM/ROM) -> Bộ nhớ ngoài (Đĩa từ/SSD).",
        "Đĩa từ -> RAM -> Cache -> Thanh ghi."
      ],
      answer: 2,
      explanation: "Tốc độ giảm dần và dung lượng tăng dần theo thứ tự: Thanh ghi CPU -> Cache (L1/L2/L3) -> RAM/ROM -> Đĩa cứng/bộ nhớ ngoài."
    },
    {
      id: 6, chapter: 1, group: 2,
      question: "Trong kiến trúc phần cứng I/O, thành phần phần cứng quản lý trực tiếp thiết bị ngoại vi và thành phần phần mềm trong hệ điều hành giao tiếp với bộ điều khiển đó lần lượt gọi là gì?",
      options: [
        "ALU (phần cứng) và Shell (phần mềm).",
        "Device Controller / Bộ điều khiển thiết bị (phần cứng) và Device Driver / Trình điều khiển (phần mềm).",
        "Device Driver (phần cứng) và Device Controller (phần mềm).",
        "MMU (phần cứng) và Bootstrap (phần mềm)."
      ],
      answer: 1,
      explanation: "Device Controller là mạch phần cứng điều khiển thiết bị, còn Device Driver là mô-đun phần mềm của hệ điều hành giao tiếp với controller đó."
    },
    {
      id: 7, chapter: 1, group: 1,
      question: "Ưu điểm nổi bật của cơ chế truy nhập bộ nhớ trực tiếp DMA (Direct Memory Access) so với I/O dùng ngắt thông thường khi truyền khối dữ liệu lớn là gì?",
      options: [
        "DMA không cần sử dụng bus hệ thống khi truyền dữ liệu.",
        "DMA cho phép chương trình người dùng truy cập trực tiếp phần cứng ở chế độ User Mode.",
        "DMA giúp đĩa cứng quay nhanh gấp 10 lần tốc độ vật lý.",
        "Bộ điều khiển DMA (DMAC) tự chuyển trực tiếp cả khối dữ liệu giữa bộ nhớ và thiết bị mà không cần CPU can thiệp từng byte, chỉ ngắt CPU một lần khi xong."
      ],
      answer: 3,
      explanation: "Với DMA, CPU chỉ cần thiết lập thông số ban đầu; DMAC tự chuyển toàn bộ khối dữ liệu vào RAM rồi mới phát 1 ngắt báo hoàn tất, giải phóng CPU."
    },
    {
      id: 8, chapter: 1, group: 1,
      question: "Cơ chế hoạt động hai chế độ (Dual-Mode Operation) của CPU dùng bit chế độ (Mode Bit) để bảo vệ hệ điều hành hoạt động như thế nào?",
      options: [
        "Bit = 1 là Kernel Mode; Bit = 0 là User Mode cho phép xóa mọi tệp hệ thống.",
        "Bit = 0 là Kernel Mode (cho phép chạy mọi lệnh đặc quyền); Bit = 1 là User Mode (cấm các lệnh đặc quyền truy cập trực tiếp phần cứng/bộ nhớ OS).",
        "Cả Kernel Mode và User Mode đều có quyền thực thi mọi lệnh phần cứng như nhau.",
        "Mode Bit chỉ tồn tại trên điện thoại di động chứ không có trên CPU máy tính."
      ],
      answer: 1,
      explanation: "Slide Chương 1 quy ước: Kernel Mode (bit = 0) có toàn quyền phần cứng; User Mode (bit = 1) bị giới hạn, muốn dùng dịch vụ hệ thống phải qua System Call."
    },
    {
      id: 9, chapter: 1, group: 2,
      question: "Quá trình khởi động máy tính (Booting) diễn ra theo trình tự chuẩn nào?",
      options: [
        "Shell -> Hệ điều hành -> BIOS -> Boot sector.",
        "BIOS (kiểm tra phần cứng POST) -> Đọc chương trình nạp (Bootstrap / OS Loader) tại Boot sector -> Nạp nhân hệ điều hành vào RAM.",
        "Nạp nhân hệ điều hành -> Chạy chương trình Word -> Kiểm tra BIOS.",
        "MMU -> DMA -> BIOS -> Hệ điều hành."
      ],
      answer: 1,
      explanation: "Khi bật nguồn, BIOS chạy kiểm tra phần cứng, tìm thiết bị khởi động và nạp Bootstrap Loader từ boot sector để tải hệ điều hành vào bộ nhớ."
    },
    {
      id: 10, chapter: 1, group: 3,
      question: "Lời gọi hệ thống (System Call) chuyển quyền điều khiển từ User Mode sang Kernel Mode thông qua cơ chế nào trên kiến trúc x86 / Linux?",
      options: [
        "Tắt nguồn máy tính và khởi động lại vào chế độ BIOS.",
        "Đọc trực tiếp từng sector vật lý bằng con trỏ C thông thường.",
        "Gửi một gói tin UDP tới cổng 80 của máy chủ DNS.",
        "Lệnh ngắt mềm (ví dụ INT 0x80 hoặc lệnh SYSCALL) thông qua các hàm API chuẩn như POSIX (open, read, write) hoặc Win32."
      ],
      answer: 3,
      explanation: "Ứng dụng gọi API (POSIX/Win32), thư viện kích hoạt lệnh trap/ngắt mềm (INT 0x80 / SYSCALL) để chuyển mode bit về 0 (Kernel Mode) thực thi dịch vụ."
    },
    {
      id: 11, chapter: 1, group: 1,
      question: "So sánh kiến trúc Hệ điều hành Nguyên khối (Monolithic) và Kiến trúc Vi nhân (Microkernel / Client-Server):",
      options: [
        "Monolithic chỉ chạy trên thiết bị nhúng thẻ thông minh.",
        "Monolithic chia OS thành 6 lớp THE rõ rệt; Microkernel không cho phép giao tiếp thông điệp.",
        "Microkernel luôn chạy nhanh hơn Monolithic vì không phải chuyển ngữ cảnh thông điệp.",
        "Monolithic đặt toàn bộ dịch vụ OS trong không gian nhân (hiệu năng cao nhưng khó bảo trì); Microkernel chỉ giữ phần tối thiểu trong nhân và đẩy các dịch vụ ra không gian người dùng."
      ],
      answer: 3,
      explanation: "Monolithic gộp tất cả vào nhân (tốc độ cao, lỗi một phần dễ sập toàn nhân). Microkernel giữ nhân cực gọn, các dịch vụ chạy như server ở User Mode và trao đổi thông điệp."
    },
    {
      id: 12, chapter: 1, group: 2,
      question: "Trong lịch sử phát triển hệ điều hành, hệ thống Đa chương (Multiprogramming) ra đời nhằm giải quyết nhược điểm lớn nhất nào của hệ thống xử lý theo lô (Batch) đơn giản?",
      options: [
        "Đĩa cứng không thể chia thành các sector 512 byte.",
        "Không có chuột máy tính để điều khiển giao diện đồ họa GUI.",
        "Màn hình máy tính chưa hỗ trợ độ phân giải 16 triệu màu.",
        "CPU phải ngồi chờ rỗi trong lúc tiến trình đang thực hiện thao tác vào/ra (I/O) chậm chạp."
      ],
      answer: 3,
      explanation: "Multiprogramming nạp nhiều chương trình cùng lúc vào RAM; khi một chương trình chờ I/O, CPU chuyển sang chạy chương trình khác để tận dụng tối đa CPU."
    },
    {
      id: 13, chapter: 1, group: 2,
      question: "Hệ điều hành Chia sẻ thời gian (Time-sharing / Multitasking) mở rộng từ đa chương ở điểm nào?",
      options: [
        "Chỉ chạy được duy nhất một tiến trình tại một thời điểm trên máy chủ lớn.",
        "CPU chuyển đổi liên tục giữa các tiến trình theo lát thời gian rất nhỏ, tạo cảm giác tương tác tức thời đồng thời cho nhiều người dùng.",
        "Loại bỏ hoàn toàn bộ nhớ RAM và chỉ chạy trực tiếp trên băng từ.",
        "Mỗi người dùng phải đợi chương trình của người trước chạy xong hoàn toàn mới được gõ phím."
      ],
      answer: 1,
      explanation: "Time-sharing (như CTSS, MULTICS, UNIX) phân chia thời gian CPU rất nhanh giữa các tác vụ để người dùng tương tác trực tiếp với hệ thống."
    },
    {
      id: 14, chapter: 1, group: 2,
      question: "Hệ điều hành Thời gian thực (Real-time OS) có yêu cầu cốt lõi nào khác với hệ điều hành máy tính cá nhân thông thường?",
      options: [
        "Không bao giờ sử dụng ngắt phần cứng.",
        "Chỉ chạy trên các máy tính Mainframe nhiều tủ rack.",
        "Phải hoàn thành tác vụ xử lý trong giới hạn thời gian ràng buộc nghiêm ngặt (deadline), nếu trễ hạn có thể gây hậu quả nghiêm trọng.",
        "Phải có giao diện đồ họa 3D đẹp mắt và hỗ trợ chơi game."
      ],
      answer: 2,
      explanation: "Hệ điều hành thời gian thực (ứng dụng trong điều khiển công nghiệp, hàng không, y tế) đặt tính đúng hạn (deadline) làm tiêu chí sống còn."
    },
    {
      id: 15, chapter: 1, group: 3,
      question: "Trên kiến trúc vi xử lý Intel 8086 có bus địa chỉ 20-bit (quản lý 1 MB bộ nhớ) nhưng thanh ghi chỉ dài 16-bit, địa chỉ vật lý (Physical Address) được tính từ cặp Segment:Offset theo công thức nào?",
      options: [
        "Physical Address = (Offset << 4 bit) + Segment",
        "Physical Address = Segment × Offset",
        "Physical Address = (Segment << 4 bit) + Offset (tức Segment × 16 + Offset)",
        "Physical Address = Segment + Offset"
      ],
      answer: 2,
      explanation: "8086 dịch trái thanh ghi đoạn (Segment) 4 bit (nhân 16, tương ứng thêm 1 chữ số 0 ở hệ hex) rồi cộng với thanh ghi lệch (Offset) để tạo địa chỉ 20-bit."
    },
    {
      id: 16, chapter: 1, group: 4,
      question: "(Ví dụ Slide Chương 1) Trên hệ thống 8086, cặp địa chỉ logic Segment:Offset là 10A2h:34B4h tương ứng với địa chỉ vật lý nào?",
      options: [
        "35BE2h",
        "13ED4h",
        "144D4h",
        "4556h"
      ],
      answer: 1,
      explanation: "Dịch trái 10A2h đi 4 bit thành 10A20h. Cộng với 34B4h: 10A20h + 34B4h = 13ED4h."
    },
    {
      id: 17, chapter: 1, group: 4,
      question: "(Bài tập Slide Chương 1) Trên hệ thống 8086, hãy tính địa chỉ vật lý tương ứng với địa chỉ logic 1A52h:27B4h.",
      options: [
        "4206h",
        "1CCD4h",
        "1CC24h",
        "29572h"
      ],
      answer: 1,
      explanation: "1A52h dịch trái 4 bit là 1A520h. Cộng Offset 27B4h: 1A520h + 27B4h = 1CCD4h (2+4=6? Chờ: 0+4=4, 2+B=D, 5+7=C, A+2=C, 1=1 -> 1CCD4h)."
    },
    {
      id: 18, chapter: 1, group: 2,
      question: "Thành phần phần cứng nào chịu trách nhiệm ánh xạ địa chỉ ảo/logic do CPU phát ra thành địa chỉ vật lý trên bộ nhớ RAM?",
      options: [
        "MMU (Memory Management Unit)",
        "DMAC (DMA Controller)",
        "ALU (Arithmetic Logic Unit)",
        "CMOS Battery"
      ],
      answer: 0,
      explanation: "MMU (Memory Management Unit) là khối phần cứng thực hiện chuyển đổi địa chỉ logic (ảo) sang địa chỉ vật lý trong quá trình truy xuất bộ nhớ."
    },
    {
      id: 19, chapter: 1, group: 2,
      question: "Trong cấu trúc phân tầng của hệ điều hành THE OS (mô hình Layered), đặc điểm của kiến trúc phân lớp là gì?",
      options: [
        "Mỗi lớp chạy trên một máy tính khác nhau qua mạng Internet.",
        "Mọi lớp đều gọi trực tiếp lẫn nhau không theo thứ tự.",
        "Chỉ có 1 lớp duy nhất chứa cả ứng dụng người dùng và trình điều khiển phần cứng.",
        "Hệ điều hành được chia thành nhiều lớp chồng lên nhau; mỗi lớp chỉ sử dụng dịch vụ của lớp ngay bên dưới và cung cấp dịch vụ cho lớp bên trên."
      ],
      answer: 3,
      explanation: "Kiến trúc phân lớp (như THE OS gồm 6 lớp 0–5) giúp đơn giản hóa gỡ lỗi và kiểm chứng vì mỗi lớp chỉ phụ thuộc vào các lớp dưới nó."
    },
    {
      id: 20, chapter: 1, group: 2,
      question: "Shell (Trình thông dịch lệnh) trong hệ điều hành đóng vai trò gì?",
      options: [
        "Là giao diện (dòng lệnh CLI hoặc đồ họa GUI) tiếp nhận lệnh từ người dùng và gọi thực thi chương trình/lời gọi hệ thống tương ứng.",
        "Là bảng phân vùng MBR nằm ở sector 0 của đĩa cứng.",
        "Là phần nhân quản lý trực tiếp ngắt cứng của ổ đĩa.",
        "Là vùng nhớ đệm nằm bên trong thanh ghi CPU."
      ],
      answer: 0,
      explanation: "Shell là lớp ngoài cùng giao tiếp với người dùng (qua dòng lệnh hoặc giao diện đồ họa) để nhận và thông dịch yêu cầu thực thi."
    },
    {
      id: 21, chapter: 1, group: 3,
      question: "Kích thước chuẩn truyền thống của một cung từ (sector) trên đĩa cứng từ được nêu trong slide Chương 1 là bao nhiêu?",
      options: [
        "512 bytes",
        "4096 bytes",
        "64 bytes",
        "65536 bytes"
      ],
      answer: 0,
      explanation: "Mỗi track trên bề mặt đĩa được chia thành nhiều sector, kích thước tiêu chuẩn truyền thống là 512 bytes/sector."
    },
    {
      id: 22, chapter: 1, group: 1,
      question: "Vì sao bộ nhớ đệm (Cache) giúp tăng đáng kể hiệu năng hệ thống dù dung lượng nhỏ hơn nhiều so với RAM?",
      options: [
        "Vì Cache thay thế hoàn toàn nhu cầu dùng thanh ghi CPU.",
        "Nhờ nguyên lý cục bộ (locality): dữ liệu và lệnh thường xuyên truy cập được giữ sẵn trong Cache tốc độ rất cao gần CPU, giảm số lần phải đợi RAM chậm.",
        "Vì Cache có dung lượng lớn hơn ổ đĩa cứng.",
        "Vì Cache tự động biên dịch lại mã nguồn thành ngôn ngữ bậc cao."
      ],
      answer: 1,
      explanation: "Cache nằm giữa CPU và RAM, lưu bản sao các dữ liệu/lệnh hay dùng với tốc độ truy xuất nhanh hơn RAM nhiều lần."
    },
    {
      id: 23, chapter: 1, group: 2,
      question: "Sự khác nhau giữa ROM và RAM trong bộ nhớ chính của máy tính là gì?",
      options: [
        "Cả RAM và ROM đều mất toàn bộ dữ liệu ngay khi tắt máy.",
        "RAM lưu dữ liệu tạm thời và mất nội dung khi tắt nguồn (volatile); ROM là bộ nhớ chỉ đọc không mất dữ liệu khi mất điện (thường chứa BIOS/firmware).",
        "RAM chỉ dùng trong chế độ Kernel Mode; ROM chỉ dùng trong User Mode.",
        "ROM có dung lượng hàng chục GB để chạy ứng dụng; RAM chỉ chứa 512 byte boot sector."
      ],
      answer: 1,
      explanation: "RAM (Random Access Memory) khả biến (mất dữ liệu khi mất điện), còn ROM (Read-Only Memory) lưu cố định mã khởi động (như BIOS)."
    },
    {
      id: 24, chapter: 1, group: 1,
      question: "Trong cơ chế vào/ra dùng ngắt (Interrupt-driven I/O), CPU làm gì trong khoảng thời gian thiết bị ngoại vi đang chuẩn bị dữ liệu?",
      options: [
        "CPU sao chép toàn bộ ổ cứng vào thanh ghi IR.",
        "CPU đứng yên kiểm tra liên tục cờ trạng thái (busy-waiting) không làm việc khác.",
        "CPU chuyển sang thực hiện các tác vụ/tiến trình khác; khi thiết bị xong sẽ phát ngắt báo CPU quay lại xử lý.",
        "CPU tắt nguồn bộ điều khiển thiết bị."
      ],
      answer: 2,
      explanation: "Khác với Programmed I/O (thăm dò liên tục gây lãng phí CPU), Interrupt-driven I/O cho phép CPU làm việc khác trong lúc chờ thiết bị."
    },
    {
      id: 25, chapter: 1, group: 2,
      question: "Thanh ghi PC (Program Counter) bên trong CPU dùng để lưu trữ thông tin gì?",
      options: [
        "Tên của hệ điều hành đang cài đặt trên đĩa.",
        "Kết quả phép toán cộng trừ vừa thực hiện trong ALU.",
        "Địa chỉ của lệnh kế tiếp sẽ được nạp từ bộ nhớ để thực thi.",
        "Số lượng người dùng đang đăng nhập vào máy chủ."
      ],
      answer: 2,
      explanation: "Program Counter (PC) luôn trỏ tới địa chỉ bộ nhớ của lệnh tiếp theo cần thực hiện."
    },
    {
      id: 26, chapter: 1, group: 2,
      question: "Thanh ghi IR (Instruction Register) bên trong CPU có nhiệm vụ gì?",
      options: [
        "Lưu mật khẩu đăng nhập của quản trị viên.",
        "Đếm số lần xảy ra lỗi trang trong bộ nhớ ảo.",
        "Lưu mã lệnh đang được thực hiện hiện tại sau khi nạp từ bộ nhớ.",
        "Lưu địa chỉ cổng vào/ra của máy in."
      ],
      answer: 2,
      explanation: "IR (Instruction Register) giữ lệnh vừa được nạp về từ bộ nhớ để bộ giải mã lệnh phân tích và thực thi."
    },
    {
      id: 27, chapter: 1, group: 4,
      question: "Nếu một chương trình ở chế độ User Mode (bit = 1) cố tình thực thi trực tiếp một lệnh đặc quyền (ví dụ tắt mọi ngắt phần cứng hoặc ghi đè vùng nhớ nhân OS), phần cứng CPU sẽ phản ứng thế nào?",
      options: [
        "Không cho phép thực thi, phát sinh ngoại lệ/bẫy (trap) chuyển quyền về hệ điều hành để xử lý (thường kết thúc tiến trình vi phạm).",
        "Tự động đổi bit chế độ thành 0 để chiều theo yêu cầu chương trình.",
        "Thực thi bình thường nhưng ghi cảnh báo vào file log.",
        "Khởi động lại bộ điều khiển DMA."
      ],
      answer: 0,
      explanation: "Bảo vệ chế độ kép ngăn User Mode chạy lệnh đặc quyền: CPU từ chối thực hiện và bẫy về Kernel để bảo vệ tính ổn định của hệ thống."
    },
    {
      id: 28, chapter: 1, group: 1,
      question: "Hệ điều hành Phân tán (Distributed OS) khác Hệ điều hành Mạng (Network OS) ở điểm cốt lõi nào?",
      options: [
        "Hệ điều hành mạng không hỗ trợ giao thức TCP/IP.",
        "Hệ điều hành phân tán tạo cảm giác nhiều máy tính liên kết hoạt động như một hệ thống thống nhất duy nhất (trong suốt với người dùng); Hệ điều hành mạng yêu cầu người dùng biết rõ và đăng nhập/truy cập từng máy riêng.",
        "Hai khái niệm này hoàn toàn giống nhau về cách hiển thị cho người dùng.",
        "Hệ điều hành phân tán không cần kết nối mạng giữa các máy."
      ],
      answer: 1,
      explanation: "Distributed OS ẩn đi sự phân tán phần cứng, cho người dùng cảm giác dùng một máy ảo thống nhất; Network OS đòi hỏi thao tác tường minh với từng máy từ xa."
    },
    {
      id: 29, chapter: 1, group: 2,
      question: "Trong các loại hệ điều hành theo mục đích sử dụng, hệ điều hành chạy trên các thiết bị chuyên dụng có tài nguyên hạn chế (như lò vi sóng, ô tô, TV thông minh) được gọi là gì?",
      options: [
        "Mainframe OS",
        "Server OS",
        "Batch Monitor",
        "Embedded OS (Hệ điều hành nhúng)"
      ],
      answer: 3,
      explanation: "Embedded OS chạy trên các thiết bị nhúng chuyên dụng với bộ nhớ và năng lực tính toán giới hạn."
    },
    {
      id: 30, chapter: 1, group: 3,
      question: "Khái niệm 'Cylinder' (Trụ từ) trên một đĩa cứng có nhiều đĩa xếp chồng (platters) là tập hợp của gì?",
      options: [
        "Phần vỏ kim loại bảo vệ bên ngoài ổ đĩa cứng.",
        "Tốc độ quay tính bằng vòng/phút (RPM) của trục mô-tơ.",
        "Tập hợp tất cả các track nằm ở cùng một bán kính (vị trí đầu đọc) trên mọi bề mặt đĩa.",
        "Tập hợp tất cả các sector trên một bề mặt đĩa duy nhất."
      ],
      answer: 2,
      explanation: "Cylinder gồm các rãnh (track) có cùng khoảng cách tới tâm trên tất cả các mặt đĩa, giúp đọc/ghi đồng thời mà không cần di chuyển cần đầu đọc."
    },
    {
      id: 31, chapter: 1, group: 4,
      question: "Một ổ đĩa cứng có 2 bề mặt đĩa sử dụng, mỗi bề mặt có 1000 track, mỗi track có 64 sector (512 bytes/sector). Tổng dung lượng lưu trữ của ổ đĩa này xấp xỉ bao nhiêu?",
      options: [
        "32 MB",
        "512 KB",
        "64 MB (65,536,000 bytes)",
        "128 MB"
      ],
      answer: 2,
      explanation: "Dung lượng = 2 × 1000 × 64 × 512 bytes = 65,536,000 bytes ≈ 62.5 MiB (hay ~65.5 MB thập phân)."
    },
    {
      id: 32, chapter: 1, group: 1,
      question: "Khi một ứng dụng C/C++ gọi hàm `printf()` hoặc `fopen()`, tại sao nó vẫn hoạt động được trên nhiều loại ổ đĩa hoặc màn hình khác nhau?",
      options: [
        "Vì mọi ổ cứng trên thế giới đều có cùng một kích thước vật lý.",
        "Vì trình biên dịch C++ tự động viết lại mạch điện tử cho từng hãng ổ cứng.",
        "Vì `printf()` gửi trực tiếp tín hiệu điện áp ra chân cắm CPU.",
        "Vì thư viện chuẩn gọi System Call của hệ điều hành, và hệ điều hành trừu tượng hóa phần cứng thông qua các Device Driver tương ứng."
      ],
      answer: 3,
      explanation: "Hệ điều hành cung cấp lớp trừu tượng đồng nhất qua System Call và Device Driver, giúp ứng dụng không phụ thuộc chi tiết phần cứng."
    },
    {
      id: 33, chapter: 1, group: 4,
      question: "Trên hệ thống 8086, một vùng nhớ phân đoạn (segment) có địa chỉ bắt đầu tại Segment = 2000h và Offset tối đa của thanh ghi 16-bit là FFFFh. Kích thước tối đa của một segment và địa chỉ vật lý cuối cùng của segment đó là gì?",
      options: [
        "Kích thước 32 KB; địa chỉ cuối = 27FFFh.",
        "Kích thước 1 MB; địa chỉ cuối = FFFFFh.",
        "Kích thước 64 KB; địa chỉ cuối = 2FFFFh.",
        "Kích thước 64 KB; địa chỉ cuối = 30000h."
      ],
      answer: 2,
      explanation: "Thanh ghi Offset 16-bit đánh địa chỉ từ 0000h đến FFFFh (65,536 byte = 64 KB). Địa chỉ vật lý cuối = 20000h + FFFFh = 2FFFFh."
    },
    {
      id: 34, chapter: 1, group: 1,
      question: "Trong số các dịch vụ cơ bản của Hệ điều hành, dịch vụ nào giúp phát hiện và ghi nhận lỗi phần cứng (CPU, bộ nhớ, thiết bị I/O) hoặc lỗi thực thi của chương trình người dùng?",
      options: [
        "Error Detection (Phát hiện và xử lý lỗi)",
        "User Interface (Giao diện người dùng)",
        "Accounting (Thống kê tài nguyên)",
        "File Manipulation (Thao tác tệp)"
      ],
      answer: 0,
      explanation: "Hệ điều hành liên tục giám sát để phát hiện lỗi phần cứng/phần mềm và đưa ra phản ứng thích hợp nhằm duy trì tính nhất quán của hệ thống."
    },
    {
      id: 35, chapter: 2, group: 1,
      question: "Sự khác biệt cơ bản giữa 'Chương trình' (Program) và 'Tiến trình' (Process) là gì?",
      options: [
        "Tiến trình là tệp văn bản mã nguồn chưa biên dịch; Chương trình là phần cứng CPU.",
        "Chương trình luôn chạy nhanh hơn tiến trình.",
        "Một chương trình chỉ có thể tạo ra tối đa đúng 1 tiến trình duy nhất.",
        "Chương trình là thực thể thụ động nằm trên đĩa (tệp thực thi); Tiến trình là thực thể chủ động đang thực thi trong bộ nhớ với đầy đủ tài nguyên (PC, stack, heap, dữ liệu...)."
      ],
      answer: 3,
      explanation: "Chương trình là thực thể tĩnh trên đĩa, còn Tiến trình là một chương trình đang chạy (thực thể động) được cấp phát không gian địa chỉ, thanh ghi, PC và tài nguyên."
    },
    {
      id: 36, chapter: 2, group: 2,
      question: "5 trạng thái cơ bản trong vòng đời của một tiến trình theo mô hình chuẩn trong slide Chương 2 gồm những trạng thái nào?",
      options: [
        "Start, Pause, Sleep, Restart, Kill.",
        "Init, Compile, Link, Load, Exit.",
        "New (Khởi tạo), Ready (Sẵn sàng), Running (Đang chạy), Waiting (Chờ đợi), Terminated (Kết thúc).",
        "Fetch, Decode, Execute, Interrupt, Halt."
      ],
      answer: 2,
      explanation: "5 trạng thái tiến trình: New -> Ready -> Running <-> Waiting (khi chờ I/O hoặc sự kiện) -> Terminated."
    },
    {
      id: 37, chapter: 2, group: 1,
      question: "Một tiến trình đang ở trạng thái 'Running' sẽ chuyển sang trạng thái 'Ready' (chứ không phải 'Waiting') trong tình huống nào?",
      options: [
        "Khi tiến trình mới được tạo ra bởi lời gọi fork().",
        "Khi hết lát thời gian (time slice / quantum) hoặc có tiến trình ưu tiên hơn chiếm quyền CPU (bị ngắt định thời).",
        "Khi tiến trình yêu cầu đọc dữ liệu từ ổ đĩa cứng.",
        "Khi tiến trình gọi lệnh Exit() để kết thúc."
      ],
      answer: 1,
      explanation: "Khi bị hết quantum hoặc bị thu hồi CPU bởi bộ điều phối, tiến trình vẫn đủ điều kiện chạy nên chuyển về Ready; chỉ khi tự chờ I/O hoặc sự kiện nó mới sang Waiting."
    },
    {
      id: 38, chapter: 2, group: 2,
      question: "Khối kiểm soát tiến trình PCB (Process Control Block) lưu trữ những thông tin cốt lõi nào của một tiến trình?",
      options: [
        "Bảng định tuyến mạng OSPF và địa chỉ MAC của card mạng.",
        "Toàn bộ mã nguồn ngôn ngữ bậc cao và hình ảnh giao diện người dùng.",
        "Chỉ lưu duy nhất tên tệp tin trên đĩa cứng.",
        "Trạng thái tiến trình, PID, Program Counter, các thanh ghi CPU, thông tin lập lịch CPU, quản lý bộ nhớ, danh sách tệp đang mở và thiết bị I/O."
      ],
      answer: 3,
      explanation: "PCB là cấu trúc dữ liệu đại diện cho tiến trình trong OS, lưu toàn bộ ngữ cảnh (PC, thanh ghi), trạng thái, thông tin lập lịch, bộ nhớ và tài nguyên I/O."
    },
    {
      id: 39, chapter: 2, group: 2,
      question: "Chuyển đổi ngữ cảnh (Context Switch) xảy ra khi CPU chuyển từ tiến trình này sang tiến trình khác. Thao tác này thực hiện việc gì?",
      options: [
        "Xóa toàn bộ dữ liệu trong RAM của tiến trình cũ.",
        "Định dạng lại phân vùng đĩa cứng trước khi chạy tiến trình mới.",
        "Lưu trạng thái hiện tại (thanh ghi, PC...) vào PCB của tiến trình cũ và nạp trạng thái từ PCB của tiến trình mới.",
        "Khởi động lại BIOS để làm sạch bộ nhớ đệm Cache."
      ],
      answer: 2,
      explanation: "Context Switch lưu ngữ cảnh tiến trình đang chạy vào PCB của nó và khôi phục ngữ cảnh từ PCB của tiến trình kế tiếp (là thời gian phụ tải thuần túy)."
    },
    {
      id: 40, chapter: 2, group: 1,
      question: "Trong UNIX/Linux và Windows, hai lời gọi hệ thống chuẩn dùng để tạo một tiến trình mới lần lượt là gì?",
      options: [
        "UNIX: CreateProcess(); Windows: fork().",
        "UNIX: exit(); Windows: kill().",
        "UNIX: malloc(); Windows: printf().",
        "UNIX: fork(); Windows: CreateProcess()."
      ],
      answer: 3,
      explanation: "UNIX dùng fork() (tạo tiến trình con sao chép tiến trình cha), còn Windows dùng hàm API CreateProcess()."
    },
    {
      id: 41, chapter: 2, group: 1,
      question: "Về mặt tài nguyên, các luồng (Threads) nằm trong CÙNG một tiến trình chia sẻ với nhau những gì và có riêng những gì?",
      options: [
        "Mỗi luồng có không gian địa chỉ ảo hoàn toàn tách biệt giống như hai tiến trình độc lập.",
        "Các luồng dùng chung một thanh ghi PC và một Stack duy nhất.",
        "Các luồng không thể truy cập vào cùng một biến toàn cục của tiến trình.",
        "Chia sẻ không gian địa chỉ (mã lệnh, dữ liệu toàn cục, heap), tệp đang mở; nhưng mỗi luồng có riêng Program Counter, tập thanh ghi và ngăn xếp (Stack)."
      ],
      answer: 3,
      explanation: "Luồng là đơn vị thực thi nhẹ trong tiến trình: dùng chung mã lệnh, dữ liệu, heap, file mở; chỉ giữ riêng PC, thanh ghi và stack cục bộ."
    },
    {
      id: 42, chapter: 2, group: 1,
      question: "Lợi ích lớn nhất của lập trình đa luồng (Multithreading) so với đa tiến trình (Multiprocessing) là gì?",
      options: [
        "Luồng không cần CPU để thực thi.",
        "Luồng không bao giờ gặp phải tranh chấp tài nguyên găng (race condition).",
        "Tạo/hủy và chuyển đổi ngữ cảnh giữa các luồng nhanh hơn nhiều, chia sẻ dữ liệu dễ dàng, tăng tính đáp ứng và tận dụng tốt nhiều nhân CPU.",
        "Nếu một luồng bị lỗi sập bộ nhớ, các luồng khác trong cùng tiến trình vẫn hoàn toàn không bị ảnh hưởng."
      ],
      answer: 2,
      explanation: "Slide Chương 2 liệt kê 5 ưu điểm đa luồng: tiết kiệm thời gian/hiệu năng, chia sẻ tài nguyên/thông tin, tăng tính đáp ứng, tận dụng đa CPU và cấu trúc chương trình tốt hơn."
    },
    {
      id: 43, chapter: 2, group: 2,
      question: "Đoạn găng (Critical Section) và tài nguyên găng (Critical Resource) trong đồng bộ hóa tiến trình phải thỏa mãn 3 yêu cầu nào?",
      options: [
        "Tất cả tiến trình phải vào đoạn găng cùng một lúc để tăng tốc.",
        "Chỉ áp dụng cho tiến trình I/O-bound, không áp dụng cho CPU-bound.",
        "Chạy theo thứ tự bảng chữ cái, không dùng biến toàn cục, và luôn dùng FIFO.",
        "Loại trừ tương hỗ (Mutual Exclusion), không ở trong đoạn găng quá lâu (tiến triển), và không có tiến trình nào phải chờ đợi vô hạn (chờ đợi hữu hạn)."
      ],
      answer: 3,
      explanation: "Slide Chương 2 nêu 3 yêu cầu của miền găng: (1) Loại trừ tương hỗ (tối đa 1 tiến trình trong đoạn găng tại 1 thời điểm); (2) Không giữ quá lâu; (3) Không chờ đợi vô hạn."
    },
    {
      id: 44, chapter: 2, group: 2,
      question: "Phân biệt điều phối Không trưng dụng (Non-preemptive) và Có trưng dụng (Preemptive):",
      options: [
        "Non-preemptive: luôn thu hồi CPU mỗi 1 ms; Preemptive: không bao giờ thu hồi CPU.",
        "Non-preemptive: chỉ chạy trên hệ thống đa nhân; Preemptive: chỉ chạy trên MS-DOS.",
        "Non-preemptive: tiến trình giữ CPU cho đến khi tự kết thúc hoặc tự chuyển sang Waiting; Preemptive: hệ điều hành có thể thu hồi CPU giữa chừng khi hết quantum hoặc có tiến trình ưu tiên hơn.",
        "Hai khái niệm này hoàn toàn giống nhau."
      ],
      answer: 2,
      explanation: "Non-preemptive (như FCFS, SJF) không ngắt ngang tiến trình đang dùng CPU; Preemptive (như RR, SRTN) có thể tạm dừng tiến trình để nhường CPU."
    },
    {
      id: 45, chapter: 2, group: 3,
      question: "Theo công thức định thời CPU trong slide Chương 2, Thời gian lưu lại hệ thống (Turnaround Time) và Thời gian chờ (Waiting Time) của một tiến trình được tính như thế nào?",
      options: [
        "Turnaround Time = Thời điểm kết thúc - Thời điểm xuất hiện; Waiting Time = Turnaround Time - Thời gian sử dụng CPU (Burst Time).",
        "Turnaround Time = Burst Time / số tiến trình; Waiting Time = Thời điểm kết thúc.",
        "Waiting Time = Thời điểm kết thúc - Burst Time.",
        "Turnaround Time = Thời điểm bắt đầu - Thời điểm xuất hiện; Waiting Time = Turnaround Time + Burst Time."
      ],
      answer: 0,
      explanation: "Turnaround Time = Completion Time - Arrival Time. Trong khoảng thời gian lưu lại hệ thống đó, tiến trình chỉ chạy trong Burst Time, phần còn lại là Waiting Time = Turnaround Time - Burst Time."
    },
    {
      id: 46, chapter: 2, group: 4,
      question: "(Ví dụ Slide Chương 2) Cho 3 tiến trình (Arrival Time, Burst Time): P1(0, 23), P2(1, 2), P3(2, 5). Nếu lập lịch theo FCFS (First-Come First-Served), thời gian lưu lại hệ thống (Turnaround Time) và thời gian chờ (Waiting Time) của P2 là bao nhiêu?",
      options: [
        "Turnaround = 23; Waiting = 21.",
        "Turnaround = 2; Waiting = 0.",
        "Turnaround = 25; Waiting = 23.",
        "Turnaround = 24; Waiting = 22."
      ],
      answer: 3,
      explanation: "Biểu đồ Gantt FCFS: P1[0–23], P2[23–25], P3[25–30]. P2 xuất hiện lúc 1 và xong lúc 25 => Turnaround = 25 - 1 = 24; Waiting = 24 - 2 = 22."
    },
    {
      id: 47, chapter: 2, group: 4,
      question: "(Ví dụ Slide Chương 2) Với cùng bộ dữ liệu P1(0, 23), P2(1, 2), P3(2, 5) chạy theo thuật toán Round-Robin (RR) với lượng tử thời gian q = 4, thứ tự phân phối CPU trên biểu đồ Gantt là gì?",
      options: [
        "P1[0-4], P2[4-6], P3[6-10], P1[10-14], P3[14-15], P1[15-30].",
        "P1[0-4], P3[4-8], P2[8-10], P1[10-30].",
        "P1[0-23], P2[23-25], P3[25-30].",
        "P2[0-2], P3[2-7], P1[7-30]."
      ],
      answer: 0,
      explanation: "Theo ví dụ slide: t=0 P1 chạy 4 (còn 19); t=4 chạy P2 (2 đơn vị, xong ở 6); t=6 chạy P3 (4 đơn vị, còn 1 ở 10); t=10 P1 chạy 4 (còn 15 ở 14); t=14 P3 chạy nốt 1 (xong ở 15); t=15 P1 chạy nốt 15 (xong ở 30)."
    },
    {
      id: 48, chapter: 2, group: 4,
      question: "(Ví dụ Slide Chương 2) Trong bài toán Round-Robin q = 4 ở trên cho P1(0, 23), P2(1, 2), P3(2, 5), thời gian chờ trung bình (Average Waiting Time) của 3 tiến trình bằng bao nhiêu?",
      options: [
        "6.0",
        "15.0",
        "8.33",
        "4.66"
      ],
      answer: 0,
      explanation: "Turnaround: P1=30-0=30, P2=6-1=5, P3=15-2=13. Waiting: P1=30-23=7, P2=5-2=3, P3=13-5=8. Trung bình = (7 + 3 + 8) / 3 = 6.0."
    },
    {
      id: 49, chapter: 2, group: 4,
      question: "(Bài tập Slide Chương 2) Cho 5 tiến trình: P1(0, 10), P2(1, 1), P3(2, 2), P4(3, 1), P5(4, 5). Nếu lập lịch theo FCFS, thời gian chờ trung bình của 5 tiến trình là bao nhiêu?",
      options: [
        "5.8",
        "2.2",
        "7.4",
        "7.6"
      ],
      answer: 3,
      explanation: "Gantt FCFS: P1[0-10], P2[10-11], P3[11-13], P4[13-14], P5[14-19]. Waiting: P1=0, P2=10-1=9, P3=11-2=9, P4=13-3=10, P5=14-4=10. Trung bình = (0+9+9+10+10)/5 = 38/5 = 7.6."
    },
    {
      id: 50, chapter: 2, group: 4,
      question: "(Ví dụ Slide Chương 2) Với cùng 5 tiến trình P1(0, 10), P2(1, 1), P3(2, 2), P4(3, 1), P5(4, 5), nếu lập lịch theo SJF (Shortest Job First - không trưng dụng), thứ tự thực hiện và thời gian chờ trung bình là bao nhiêu?",
      options: [
        "Thứ tự P1 -> P5 -> P3 -> P2 -> P4; Thời gian chờ trung bình = 9.0.",
        "Thứ tự P1 -> P2 -> P4 -> P3 -> P5; Thời gian chờ trung bình = 7.4.",
        "Thứ tự P1 -> P2 -> P3 -> P4 -> P5; Thời gian chờ trung bình = 7.6.",
        "Thứ tự P2 -> P4 -> P3 -> P5 -> P1; Thời gian chờ trung bình = 3.2."
      ],
      answer: 1,
      explanation: "Lúc t=0 chỉ có P1 nên P1 chạy trọn [0-10]. Lúc t=10 cả 4 tiến trình kia đều đã tới, chọn burst nhỏ nhất: P2(1) [10-11] -> P4(1) [11-12] -> P3(2) [12-14] -> P5(5) [14-19]. Avg WT = (0+9+10+8+10)/5 = 7.4."
    },
    {
      id: 51, chapter: 2, group: 4,
      question: "(Ví dụ Slide Chương 2) Với cùng 5 tiến trình P1(0, 10), P2(1, 1), P3(2, 2), P4(3, 1), P5(4, 5), nếu dùng SRTN (Shortest Remaining Time Next - có trưng dụng), thời gian chờ trung bình là bao nhiêu?",
      options: [
        "2.2",
        "4.0",
        "7.4",
        "7.6"
      ],
      answer: 0,
      explanation: "Gantt SRTN: P1[0-1] (còn 9), P2[1-2], P3[2-4], P4[4-5], P5[5-10], P1[10-19]. Waiting: P1=9, P2=0, P3=0, P4=1, P5=1. Trung bình = (9+0+0+1+1)/5 = 11/5 = 2.2."
    },
    {
      id: 52, chapter: 2, group: 4,
      question: "(Bài tập Slide Chương 2) Cho 4 tiến trình: P1(0, 6), P2(1, 3), P3(2, 4), P4(3, 2). Tính thời gian chờ trung bình theo thuật toán SJF (không trưng dụng).",
      options: [
        "3.50",
        "4.75",
        "6.00",
        "5.25"
      ],
      answer: 1,
      explanation: "t=0 chỉ có P1 -> chạy [0-6]. Tại t=6 có P2(3), P3(4), P4(2) -> chọn P4[6-8], P2[8-11], P3[11-15]. Waiting: P1=0, P2=8-1=7, P3=11-2=9, P4=6-3=3. Avg WT = (0+7+9+3)/4 = 19/4 = 4.75."
    },
    {
      id: 53, chapter: 2, group: 4,
      question: "(Bài tập Slide Chương 2) Với cùng 4 tiến trình P1(0, 6), P2(1, 3), P3(2, 4), P4(3, 2), tính thời gian chờ trung bình theo thuật toán SRTN (có trưng dụng).",
      options: [
        "5.00",
        "4.75",
        "2.75",
        "3.50"
      ],
      answer: 3,
      explanation: "Gantt SRTN: P1[0-1] (còn 5), t=1 P2(3)<5 -> P2[1-4] (xong), t=4 có P1(5), P3(4), P4(2) -> P4[4-6] (xong), P3[6-10] (xong), P1[10-15]. Waiting: P1=9, P2=0, P3=4, P4=1. Avg WT = (9+0+4+1)/4 = 3.50."
    },
    {
      id: 54, chapter: 2, group: 1,
      question: "Nhược điểm chính của thuật toán FCFS là hiệu ứng đoàn xe (Convoy Effect). Điều này có nghĩa là gì?",
      options: [
        "Bộ nhớ RAM bị phân mảnh ngoài nghiêm trọng.",
        "Hệ điều hành phải chuyển đổi ngữ cảnh quá nhiều gây quá tải.",
        "Các tiến trình ngắn (hoặc I/O-bound) phải xếp hàng chờ rất lâu phía sau một tiến trình dài (CPU-bound) đang chiếm CPU, làm thời gian chờ trung bình tăng cao.",
        "Tiến trình ngắn luôn cướp quyền CPU khiến tiến trình dài bị bỏ đói vĩnh viễn."
      ],
      answer: 2,
      explanation: "Trong FCFS, một tiến trình chiếm CPU rất lâu đến trước sẽ kéo theo hàng loạt tiến trình ngắn phía sau phải chờ đợi."
    },
    {
      id: 55, chapter: 2, group: 1,
      question: "Trong thuật toán Round-Robin (RR), việc chọn lượng tử thời gian q (time quantum) quá nhỏ hoặc quá lớn gây ra hệ quả gì?",
      options: [
        "Nếu q quá lớn thì xảy ra bế tắc Deadlock; nếu q quá nhỏ thì bị tràn phân đoạn bộ nhớ.",
        "Nếu q quá lớn thì RR trở thành FCFS; nếu q quá nhỏ thì chi phí chuyển đổi ngữ cảnh (context switch) tăng cao làm giảm hiệu suất hệ thống.",
        "q không ảnh hưởng gì đến hiệu năng của thuật toán RR.",
        "q càng nhỏ thì thời gian thực thi tổng cộng càng giảm về 0."
      ],
      answer: 1,
      explanation: "q quá lớn khiến các tiến trình chạy hết trong 1 lượt (như FCFS); q quá nhỏ làm CPU tốn nhiều thời gian cho Context Switch."
    },
    {
      id: 56, chapter: 2, group: 1,
      question: "Nhược điểm lớn nhất của thuật toán SJF / SRTN khi áp dụng trong thực tế và nguy cơ 'đói tài nguyên' (Starvation) của nó là gì?",
      options: [
        "Thời gian chờ trung bình của SJF luôn lớn hơn FCFS.",
        "SJF không thể chạy trên hệ điều hành đơn nhân.",
        "SJF bắt buộc phải biết lượng tử thời gian q.",
        "Khó biết chính xác trước thời gian sử dụng CPU (Burst Time) tiếp theo của tiến trình; tiến trình dài có thể bị bỏ đói nếu liên tục có tiến trình ngắn mới đến."
      ],
      answer: 3,
      explanation: "SJF/SRTN tối ưu về thời gian chờ trung bình nhưng khó dự đoán chính xác Burst Time tương lai và có thể khiến tiến trình dài bị trì hoãn vô hạn (starvation)."
    },
    {
      id: 57, chapter: 2, group: 2,
      question: "Phân biệt tiến trình hướng CPU (CPU-bound) và tiến trình hướng vào/ra (I/O-bound):",
      options: [
        "Hai loại tiến trình này có chu kỳ CPU–I/O burst giống hệt nhau.",
        "CPU-bound có chu kỳ sử dụng CPU dài và ít thao tác I/O; I/O-bound có chu kỳ dùng CPU ngắn nhưng thực hiện rất nhiều thao tác I/O.",
        "CPU-bound luôn chạy ở chế độ Kernel Mode; I/O-bound luôn chạy ở User Mode.",
        "CPU-bound không cần dùng bộ nhớ RAM; I/O-bound không cần dùng CPU."
      ],
      answer: 1,
      explanation: "Tiến trình thực hiện vòng lặp xen kẽ CPU burst và I/O burst: I/O-bound chủ yếu chờ vào/ra với CPU burst ngắn; CPU-bound tính toán nặng với CPU burst dài."
    },
    {
      id: 58, chapter: 2, group: 3,
      question: "5 tiêu chí đánh giá một thuật toán điều phối CPU (tối ưu theo hướng nào) gồm những gì?",
      options: [
        "Tối đa hóa: Số lần chuyển đổi ngữ cảnh; Tối thiểu hóa: Hiệu suất CPU.",
        "Tối đa hóa: Waiting Time và Response Time; Tối thiểu hóa: Throughput.",
        "Tối đa hóa: Hiệu suất sử dụng CPU, Thông lượng (Throughput); Tối thiểu hóa: Turnaround Time, Waiting Time, Response Time.",
        "Tối thiểu hóa: Số lượng tiến trình hoàn thành mỗi giây."
      ],
      answer: 2,
      explanation: "Thuật toán tốt cần tối đa hóa CPU utilization và Throughput, đồng thời tối thiểu hóa Turnaround Time, Waiting Time và Response Time."
    },
    {
      id: 59, chapter: 2, group: 2,
      question: "Trong quản lý hàng đợi tiến trình, Bảng tiến trình (Process Table) chứa gì và mối liên hệ với hàng đợi Ready/Waiting là gì?",
      options: [
        "Process Table chứa danh sách con trỏ trỏ tới các PCB của mọi tiến trình; các hàng đợi Ready/Device liên kết các PCB đang chờ tài nguyên tương ứng.",
        "Device Queue chỉ chứa các tiến trình đã kết thúc (Terminated).",
        "Process Table lưu toàn bộ dữ liệu tệp tin trên đĩa cứng.",
        "Ready Queue chứa các tiến trình đang bị khóa chờ ổ đĩa cứng."
      ],
      answer: 0,
      explanation: "OS quản lý tập hợp PCB thông qua Process Table, đồng thời móc nối các PCB vào Ready Queue (chờ CPU) hoặc Device/Waiting Queue (chờ thiết bị I/O)."
    },
    {
      id: 60, chapter: 2, group: 2,
      question: "Bộ điều phối ngắn hạn (Short-term Scheduler / CPU Scheduler) và Bộ điều phối dài hạn (Long-term Scheduler / Job Scheduler) khác nhau ở điểm nào?",
      options: [
        "Short-term chọn tiến trình từ Ready Queue cấp CPU (chạy rất thường xuyên, ms); Long-term chọn công việc từ đĩa nạp vào bộ nhớ chính (kiểm soát mức độ đa chương).",
        "Short-term chỉ chạy mỗi tuần một lần; Long-term chạy mỗi micro giây.",
        "Short-term quản lý ổ đĩa cứng; Long-term quản lý card mạng.",
        "Cả hai bộ điều phối này đều do phần cứng BIOS thực hiện."
      ],
      answer: 0,
      explanation: "Long-term scheduler điều tiết số lượng tiến trình được nạp vào RAM; Short-term scheduler quyết định tiến trình nào trong Ready Queue được chạy trên CPU tiếp theo."
    },
    {
      id: 61, chapter: 2, group: 1,
      question: "4 thời điểm có thể kích hoạt quyết định điều phối CPU xảy ra khi một tiến trình chuyển trạng thái như thế nào?",
      options: [
        "(1) New -> Ready; (2) Ready -> Terminated; (3) Waiting -> New; (4) Terminated -> Running.",
        "Chỉ xảy ra duy nhất khi người dùng nhấn tổ hợp phím Ctrl+Alt+Del.",
        "(1) Running -> Waiting; (2) Running -> Ready; (3) Waiting -> Ready; (4) Running -> Terminated.",
        "Chỉ xảy ra khi tiến trình kết thúc (Terminated)."
      ],
      answer: 2,
      explanation: "Điều phối diễn ra tại 4 tình huống: (1) Running->Waiting (non-preemptive), (4) Terminated (non-preemptive), (2) Running->Ready và (3) Waiting->Ready (preemptive)."
    },
    {
      id: 62, chapter: 2, group: 2,
      question: "Thời gian đáp ứng (Response Time) trong hệ thống tương tác được định nghĩa là gì?",
      options: [
        "Tổng thời gian từ lúc tạo tiến trình đến lúc kết thúc hoàn toàn.",
        "Khoảng thời gian từ khi gửi yêu cầu đến khi tiến trình cho ra phản hồi đầu tiên (không phải lúc hoàn thành toàn bộ).",
        "Thời gian thực hiện một phép cộng trong ALU.",
        "Tổng thời gian tiến trình nằm trong hàng đợi thiết bị ổ đĩa."
      ],
      answer: 1,
      explanation: "Response Time đo độ nhanh nhạy phản hồi lần đầu tiên từ hệ thống tương tác kể từ khi người dùng gửi yêu cầu."
    },
    {
      id: 63, chapter: 2, group: 4,
      question: "Một tiến trình có Arrival Time = 3, Burst Time = 7 và hoàn thành (Completion Time) ở thời điểm t = 18. Thời gian chờ (Waiting Time) của tiến trình này là bao nhiêu?",
      options: [
        "15",
        "10",
        "8",
        "11"
      ],
      answer: 2,
      explanation: "Turnaround Time = 18 - 3 = 15. Waiting Time = Turnaround Time - Burst Time = 15 - 7 = 8."
    },
    {
      id: 64, chapter: 2, group: 4,
      question: "Trong một hệ thống chạy thuật toán Round-Robin với q = 5, có 3 tiến trình cùng xuất hiện tại t = 0 với Burst Time lần lượt là P1 = 5, P2 = 5, P3 = 5. Thời gian chờ trung bình là bao nhiêu?",
      options: [
        "0.0",
        "5.0",
        "10.0",
        "15.0"
      ],
      answer: 1,
      explanation: "P1[0-5] (chờ 0), P2[5-10] (chờ 5), P3[10-15] (chờ 10). Trung bình = (0 + 5 + 10) / 3 = 5.0."
    },
    {
      id: 65, chapter: 2, group: 1,
      question: "Trong hệ điều hành UNIX, sau khi tiến trình cha gọi `fork()` thành công, giá trị trả về của `fork()` cho tiến trình cha và tiến trình con khác nhau thế nào?",
      options: [
        "Trả về 0 cho tiến trình con, và trả về PID (số nguyên dương) của con cho tiến trình cha.",
        "Luôn trả về chuỗi tên tệp thực thi.",
        "Trả về 0 cho tiến trình cha, và trả về -1 cho tiến trình con.",
        "Trả về cùng một giá trị PID giống hệt nhau cho cả cha và con."
      ],
      answer: 0,
      explanation: "Hàm fork() trả về 0 ở tiến trình con (để con nhận biết mình là con) và trả về PID của con cho tiến trình cha (hoặc < 0 nếu lỗi)."
    },
    {
      id: 66, chapter: 2, group: 2,
      question: "Vùng nhớ nào của một tiến trình dùng để lưu trữ các biến cục bộ, tham số hàm và địa chỉ trả về khi gọi hàm?",
      options: [
        "Text / Code segment",
        "Heap",
        "Stack (Ngăn xếp)",
        "Superblock"
      ],
      answer: 2,
      explanation: "Stack lưu dữ liệu tạm thời của lời gọi hàm (biến cục bộ, tham số, địa chỉ quay về); Heap dùng cho cấp phát động."
    },
    {
      id: 67, chapter: 2, group: 2,
      question: "Vùng nhớ nào của một tiến trình dùng để cấp phát động bộ nhớ trong quá trình chạy (ví dụ qua hàm `malloc()` hoặc toán tử `new`)?",
      options: [
        "PCB",
        "Heap",
        "Boot sector",
        "Text segment"
      ],
      answer: 1,
      explanation: "Heap là vùng nhớ được cấp phát và giải phóng động trong thời gian chạy của tiến trình."
    },
    {
      id: 68, chapter: 2, group: 4,
      question: "Giả sử hai luồng T1 và T2 trong cùng một tiến trình cùng thực hiện thao tác tăng một biến toàn cục `count = count + 1` (không có cơ chế đồng bộ). Hiện tượng gì có thể xảy ra nếu bị chuyển ngữ cảnh giữa chừng?",
      options: [
        "Điều kiện tranh chấp (Race Condition): hai luồng đọc cùng một giá trị cũ của `count` và ghi đè lên nhau, làm `count` chỉ tăng 1 thay vì 2.",
        "Không bao giờ có sai sót vì các luồng dùng chung bộ nhớ.",
        "Hệ điều hành tự động chuyển `count` thành biến hằng số.",
        "Biến `count` tự động tăng lên gấp 10 lần."
      ],
      answer: 0,
      explanation: "Không có loại trừ tương hỗ ở đoạn găng khi thao tác trên tài nguyên dùng chung (`count`) sẽ gây Race Condition làm sai lệch dữ liệu."
    },
    {
      id: 69, chapter: 2, group: 3,
      question: "Trong bài toán lập lịch RR với n tiến trình và lượng tử thời gian q, thời gian tối đa mà một tiến trình bất kỳ phải chờ để đến lượt chạy tiếp theo (khi không có tiến trình nào kết thúc/chờ I/O) xấp xỉ bao nhiêu?",
      options: [
        "(n - 1) × q",
        "n × q^2",
        "n / q",
        "q / n"
      ],
      answer: 0,
      explanation: "Mỗi tiến trình trong hàng đợi Ready chỉ phải chờ tối đa (n - 1) tiến trình còn lại, mỗi tiến trình chạy tối đa q đơn vị thời gian."
    },
    {
      id: 70, chapter: 2, group: 4,
      question: "Cho 3 tiến trình cùng tới tại t = 0: P1 (burst 2), P2 (burst 4), P3 (burst 8). Nếu chạy SJF thì thời gian chờ trung bình là bao nhiêu?",
      options: [
        "(2 + 4 + 8) / 3 = 4.67",
        "(0 + 2 + 6) / 3 = 2.67",
        "(0 + 4 + 8) / 3 = 4.00",
        "(0 + 8 + 12) / 3 = 6.67"
      ],
      answer: 1,
      explanation: "SJF chạy theo thứ tự ngắn trước: P1[0-2] (chờ 0), P2[2-6] (chờ 2), P3[6-14] (chờ 6). Avg WT = (0+2+6)/3 = 8/3 ≈ 2.67."
    },
    {
      id: 71, chapter: 3, group: 1,
      question: "Định nghĩa chính xác của hiện tượng Bế tắc (Deadlock) trong hệ điều hành là gì?",
      options: [
        "Một tiến trình chạy quá lâu chiếm hết 100% CPU.",
        "Một tập hợp các tiến trình bị khóa vĩnh viễn vì mỗi tiến trình trong tập đều đang giữ một tài nguyên và chờ đợi một tài nguyên khác đang bị tiến trình khác trong chính tập đó nắm giữ.",
        "Một tiến trình bị lỗi chia cho 0 và tự động kết thúc.",
        "Ổ đĩa cứng bị đầy không thể lưu thêm tệp tin mới."
      ],
      answer: 1,
      explanation: "Deadlock xảy ra khi các tiến trình rơi vào vòng chờ đợi lẫn nhau: mỗi tiến trình giữ ít nhất 1 tài nguyên và chờ tài nguyên đang bị tiến trình khác trong nhóm giữ."
    },
    {
      id: 72, chapter: 3, group: 1,
      question: "4 điều kiện cần (Coffman, 1971) để có thể xảy ra bế tắc Deadlock gồm những điều kiện nào?",
      options: [
        "Loại trừ tương hỗ (Mutual Exclusion), Giữ và chờ (Hold and Wait), Không trưng dụng/giải phóng (No Preemption), và Chờ đợi vòng tròn (Circular Wait).",
        "FCFS, SJF, Round-Robin và SRTN.",
        "Đa chương, Chia sẻ thời gian, Phân trang và Phân đoạn.",
        "Khởi tạo, Sẵn sàng, Đang chạy và Kết thúc."
      ],
      answer: 0,
      explanation: "Cả 4 điều kiện Coffman (1971) phải đồng thời thỏa mãn mới có thể xảy ra bế tắc: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait."
    },
    {
      id: 73, chapter: 3, group: 2,
      question: "Điều kiện 'Không giải phóng / Không trưng dụng' (No Preemption) trong 4 điều kiện Coffman có ý nghĩa gì?",
      options: [
        "Tài nguyên đã cấp phát cho một tiến trình không thể bị hệ điều hành cưỡng bức thu hồi lại, mà chỉ được giải phóng khi tiến trình đó tự nguyện trả lại sau khi dùng xong.",
        "Mọi tài nguyên đều có thể chia sẻ cho nhiều tiến trình đọc cùng lúc.",
        "Các tiến trình phải xếp thành một vòng tròn vật lý.",
        "Tiến trình không bao giờ được phép yêu cầu thêm tài nguyên mới."
      ],
      answer: 0,
      explanation: "No Preemption nghĩa là tài nguyên không thể bị tước đoạt cưỡng bức từ tiến trình đang giữ nó."
    },
    {
      id: 74, chapter: 3, group: 2,
      question: "Điều kiện 'Giữ và chờ' (Hold and Wait) trong Deadlock phát biểu điều gì?",
      options: [
        "Một tiến trình đang nắm giữ ít nhất một tài nguyên đồng thời lại yêu cầu và chờ đợi được cấp thêm tài nguyên khác đang bị tiến trình khác giữ.",
        "Tiến trình phải trả hết tài nguyên cũ trước khi xin tài nguyên mới.",
        "Tiến trình không giữ bất kỳ tài nguyên nào khi đang chờ.",
        "Tiến trình chỉ giữ tài nguyên trong 1 ms rồi tự hủy."
      ],
      answer: 0,
      explanation: "Hold and Wait: tiến trình tiếp tục giữ tài nguyên đã có trong khi chờ được cấp tài nguyên bổ sung."
    },
    {
      id: 75, chapter: 3, group: 3,
      question: "Trong mô hình Đồ thị cấp phát tài nguyên (Holt, 1972), các ký hiệu hình tròn, hình vuông, cạnh (R -> P) và cạnh (P -> R) biểu diễn điều gì?",
      options: [
        "Hình tròn = Tài nguyên; Hình vuông = Tiến trình; Cạnh R -> P = R đang chờ P.",
        "Hình tròn = Tiến trình; Hình vuông = Tài nguyên; Cạnh R -> P = Tài nguyên R đã được cấp cho P; Cạnh P -> R = Tiến trình P đang yêu cầu/chờ tài nguyên R.",
        "Đồ thị chỉ gồm các hình tròn nối với nhau không có tài nguyên.",
        "Cạnh P -> R = Tiến trình P đang nắm giữ tài nguyên R."
      ],
      answer: 1,
      explanation: "Theo mô hình Holt: Tiến trình là hình tròn, Tài nguyên là hình vuông; mũi tên từ Tài nguyên -> Tiến trình nghĩa là đang giữ, từ Tiến trình -> Tài nguyên nghĩa là đang xin/chờ."
    },
    {
      id: 76, chapter: 3, group: 1,
      question: "Đối với hệ thống mà mỗi loại tài nguyên chỉ có 1 thực thể duy nhất (single-instance), mối quan hệ giữa Chu trình (Cycle) trong đồ thị cấp phát tài nguyên và Bế tắc (Deadlock) là gì?",
      options: [
        "Có chu trình nhưng không bao giờ xảy ra bế tắc.",
        "Chu trình chỉ báo hiệu tốc độ CPU đang chạy nhanh.",
        "Có chu trình là điều kiện CẦN VÀ ĐỦ để kết luận chắc chắn có bế tắc Deadlock.",
        "Bế tắc có thể xảy ra ngay cả khi đồ thị hoàn toàn không có chu trình."
      ],
      answer: 2,
      explanation: "Khi mỗi loại tài nguyên chỉ có 1 thực thể, tồn tại chu trình trong đồ thị cấp phát tài nguyên đồng nghĩa chắc chắn có Deadlock (các tiến trình trên chu trình bị khóa)."
    },
    {
      id: 77, chapter: 3, group: 2,
      question: "4 chiến lược xử lý sự bế tắc (Deadlock Handling) được trình bày trong slide Chương 3 gồm những chiến lược nào?",
      options: [
        "(1) Contiguous; (2) Linked; (3) FAT; (4) i-node.",
        "(1) First Fit; (2) Best Fit; (3) Worst Fit; (4) Paging.",
        "(1) Bỏ qua (Thuật toán Đà điểu - Ostrich); (2) Phát hiện và khắc phục (Detection & Recovery); (3) Tránh bế tắc (Avoidance); (4) Ngăn chặn bế tắc (Prevention).",
        "(1) FCFS; (2) SJF; (3) RR; (4) SRTN."
      ],
      answer: 2,
      explanation: "4 hướng đối phó với Deadlock: Bỏ qua (Ostrich), Phát hiện & Khắc phục, Tránh (Avoidance), và Ngăn chặn (Prevention)."
    },
    {
      id: 78, chapter: 3, group: 2,
      question: "Chiến lược 'Thuật toán Đà điểu' (Ostrich Algorithm) trong xử lý Deadlock có nghĩa là gì và vì sao một số hệ điều hành (như UNIX/Windows với một số tình huống hiếm) vẫn chấp nhận nó?",
      options: [
        "Tự động khởi động lại máy tính mỗi 5 phút một lần.",
        "Cấp phát toàn bộ tài nguyên cho duy nhất một tiến trình.",
        "Xóa sạch bảng điều khiển thiết bị mỗi khi có ngắt.",
        "Coi như bế tắc không tồn tại (bỏ qua không xử lý) vì xác suất xảy ra rất hiếm trong khi chi phí kiểm soát thường trực quá đắt đỏ."
      ],
      answer: 3,
      explanation: "Giống như con đà điểu rúc đầu xuống cát, chiến lược này bỏ qua vấn đề khi bế tắc quá hiếm gặp và chi phí phòng tránh lớn hơn nhiều chi phí thỉnh thoảng khởi động lại."
    },
    {
      id: 79, chapter: 3, group: 4,
      question: "(Ví dụ Slide Chương 3) Xét 7 tiến trình A–G và 6 tài nguyên R–W: A giữ R xin S; B không giữ gì xin T; C không giữ gì xin S; D giữ U xin S và T; E giữ T xin V; F giữ W xin S; G giữ V xin U. Những tiến trình nào bị bế tắc (Deadlock)?",
      options: [
        "Các tiến trình A, C và F bị bế tắc.",
        "Không có tiến trình nào bị bế tắc.",
        "Các tiến trình D, E và G bị bế tắc (tạo thành chu trình D -> T -> E -> V -> G -> U -> D).",
        "Tất cả 7 tiến trình từ A đến G đều bị bế tắc."
      ],
      answer: 2,
      explanation: "Từ đồ thị ví dụ slide: D giữ U xin T; E giữ T xin V; G giữ V xin U -> tạo thành chu trình khép kín D-T-E-V-G-U-D. Do đó D, E, G bị bế tắc (còn A, C, F chỉ chờ S không thuộc chu trình)."
    },
    {
      id: 80, chapter: 3, group: 4,
      question: "(Bài tập Slide Chương 3) Cho 4 tiến trình A, B, C, D và 4 tài nguyên T, X, Y, Z: A giữ X xin Y; B xin X và T; C giữ Y xin Z và T; D giữ Z xin Y. Hệ thống có bị bế tắc không và các tiến trình nào nằm trong chu trình bế tắc?",
      options: [
        "Không có bế tắc vì tài nguyên T đang tự do.",
        "Có bế tắc; tất cả A, B, C, D đều nằm trên cùng một chu trình.",
        "Có bế tắc; chu trình bế tắc gồm C và D (C giữ Y xin Z, D giữ Z xin Y).",
        "Có bế tắc; chu trình bế tắc gồm A và B."
      ],
      answer: 2,
      explanation: "Ta có cạnh C -> Z -> D -> Y -> C, tạo thành chu trình khép kín giữa C và D. Tiến trình A bị kẹt theo vì xin Y (đang bị C giữ), B xin X (bị A giữ), nhưng gốc chu trình bế tắc là C và D."
    },
    {
      id: 81, chapter: 3, group: 3,
      question: "Trong thuật toán 5 bước phát hiện chu trình bế tắc (dùng danh sách L và đánh dấu cạnh trong slide Chương 3), khi gặp một nút đã có mặt trong danh sách L thì kết luận điều gì?",
      options: [
        "Đồ thị tồn tại một chu trình (bế tắc đã được phát hiện).",
        "Tất cả tài nguyên đều đang rỗi.",
        "Phải xóa nút đó khỏi bảng tiến trình.",
        "Tiến trình đó đã hoàn thành công việc."
      ],
      answer: 0,
      explanation: "Thuật toán duyệt theo các cạnh chưa đánh dấu từ mỗi nút và ghi vào danh sách L; nếu gặp lại một nút đã nằm trong L thì chứng tỏ có chu trình."
    },
    {
      id: 82, chapter: 3, group: 1,
      question: "3 phương pháp khắc phục (Recovery) sau khi đã phát hiện ra Deadlock theo slide Chương 3 là gì?",
      options: [
        "(1) Tăng tốc độ xung nhịp CPU; (2) Mua thêm RAM; (3) Cài lại Windows.",
        "(1) Đổi tên tệp tin; (2) Nén dữ liệu; (3) Phân mảnh đĩa.",
        "(1) Giải phóng/trưng dụng tài nguyên (Preemption); (2) Quay lui về điểm kiểm tra trước đó (Rollback); (3) Kết thúc/hủy bỏ tiến trình trong chu trình (Kill process).",
        "(1) Chạy thuật toán FCFS; (2) Chạy thuật toán SJF; (3) Chạy thuật toán RR."
      ],
      answer: 2,
      explanation: "Slide Chương 3 nêu 3 cách khôi phục từ Deadlock: Thu hồi tài nguyên tạm thời, Rollback về checkpoint an toàn, hoặc Hủy bỏ một hay nhiều tiến trình để phá vỡ chu trình."
    },
    {
      id: 83, chapter: 3, group: 1,
      question: "Để NGĂN CHẶN (Prevention) bế tắc bằng cách phá vỡ điều kiện 'Chờ đợi vòng tròn' (Circular Wait), hệ điều hành có thể áp dụng biện pháp nào?",
      options: [
        "Đánh số thứ tự toàn cục cho mọi loại tài nguyên và bắt buộc tiến trình chỉ được yêu cầu tài nguyên theo thứ tự số tăng dần.",
        "Bắt buộc mỗi tiến trình chỉ được chạy trong tối đa 1 ms.",
        "Cho phép mọi tiến trình xin tài nguyên theo thứ tự ngẫu nhiên.",
        "Không cho phép sử dụng bộ nhớ ảo."
      ],
      answer: 0,
      explanation: "Áp đặt thứ tự tuyến tính lên các loại tài nguyên (nếu đang giữ số i chỉ được xin số j > i) làm cho chu trình chờ đợi không thể hình thành."
    },
    {
      id: 84, chapter: 3, group: 1,
      question: "Để phá vỡ điều kiện 'Giữ và chờ' (Hold and Wait), một tiến trình phải tuân thủ quy tắc nào?",
      options: [
        "Không bao giờ được phép giải phóng tài nguyên đã xin.",
        "Phải giữ ít nhất 2 tài nguyên mọi lúc trong suốt vòng đời.",
        "Phải chia sẻ tài nguyên với mọi tiến trình khác cùng lúc.",
        "Phải yêu cầu và được cấp toàn bộ tài nguyên cần thiết ngay trước khi chạy, hoặc phải trả hết tài nguyên đang giữ trước khi xin tài nguyên mới."
      ],
      answer: 3,
      explanation: "Nếu tiến trình không được phép vừa giữ tài nguyên cũ vừa chờ tài nguyên mới thì điều kiện Hold and Wait bị loại bỏ."
    },
    {
      id: 85, chapter: 3, group: 2,
      question: "Điều kiện 'Loại trừ tương hỗ' (Mutual Exclusion) khó có thể phá vỡ cho tất cả các tài nguyên trong máy tính vì sao?",
      options: [
        "Vì mọi tệp văn bản chỉ đọc đều bắt buộc phải khóa độc quyền.",
        "Vì CPU không hỗ trợ phép tính cộng trừ.",
        "Vì hệ điều hành không có hàng đợi.",
        "Vì một số tài nguyên phần cứng (như máy in, ổ ghi đĩa) về bản chất vật lý không thể cho hai tiến trình dùng đan xen đồng thời."
      ],
      answer: 3,
      explanation: "Các tài nguyên không chia sẻ được (non-shareable) như máy in bắt buộc phải loại trừ tương hỗ để tránh in đè dữ liệu lên nhau."
    },
    {
      id: 86, chapter: 3, group: 2,
      question: "Trong đồ thị cấp phát tài nguyên Holt, nếu đồ thị KHÔNG có chu trình nào (No Cycle) thì có thể kết luận gì về trạng thái bế tắc?",
      options: [
        "Chắc chắn hệ thống KHÔNG bị bế tắc.",
        "Hệ thống đang chạy thuật toán Round-Robin.",
        "Tất cả tiến trình đã bị hủy bỏ.",
        "Hệ thống chắc chắn đang bị bế tắc."
      ],
      answer: 0,
      explanation: "Có chu trình là điều kiện cần để xảy ra Deadlock; nếu đồ thị không có chu trình thì không có tiến trình nào bị bế tắc."
    },
    {
      id: 87, chapter: 3, group: 4,
      question: "Xét 2 tiến trình P1, P2 dùng chung 2 tài nguyên không chia sẻ R1, R2 (mỗi loại 1 đơn vị). P1 giữ R1 và xin R2; P2 giữ R2 và giải phóng R2 sau khi dùng xong (không xin R1). Hệ thống có bị bế tắc không?",
      options: [
        "Bị bế tắc nếu CPU dùng thuật toán SJF.",
        "Không bị bế tắc, vì P2 không chờ R1 nên P2 sẽ chạy xong, trả R2 để P1 lấy R2 và hoàn thành.",
        "Không xác định được nếu không biết tốc độ ổ đĩa.",
        "Chắc chắn bị bế tắc vì cả hai tiến trình đều đang giữ tài nguyên."
      ],
      answer: 1,
      explanation: "Không có chu trình chờ đợi vòng tròn vì P2 không chờ tài nguyên từ P1. P2 hoàn tất và trả R2, sau đó P1 tiếp tục bình thường."
    },
    {
      id: 88, chapter: 3, group: 4,
      question: "Nếu hệ thống có 3 tiến trình, mỗi tiến trình cần tối đa 2 đơn vị của cùng một loại tài nguyên R. Số đơn vị tài nguyên R tối thiểu cần có để ĐẢM BẢO không bao giờ xảy ra bế tắc là bao nhiêu?",
      options: [
        "4 đơn vị",
        "2 đơn vị",
        "3 đơn vị",
        "6 đơn vị"
      ],
      answer: 0,
      explanation: "Trường hợp xấu nhất là mỗi tiến trình giữ 1 đơn vị (tổng 3 đơn vị) và đều xin thêm 1. Chỉ cần có 3 + 1 = 4 đơn vị thì chắc chắn có ít nhất 1 tiến trình đủ 2 đơn vị để chạy xong và trả lại."
    },
    {
      id: 89, chapter: 3, group: 1,
      question: "Sự khác nhau giữa Deadlock (Bế tắc) và Starvation (Đói tài nguyên) là gì?",
      options: [
        "Starvation nghiêm trọng hơn vì không thể giải quyết bằng cách đổi thuật toán điều phối.",
        "Hai khái niệm này hoàn toàn đồng nhất.",
        "Trong Deadlock, các tiến trình bị chặn vĩnh viễn do chờ đợi lẫn nhau; trong Starvation, tiến trình vẫn ở trạng thái Ready nhưng bị trì hoãn vô thời hạn do chính sách điều phối ưu tiên tiến trình khác.",
        "Deadlock chỉ xảy ra ở tầng Mạng; Starvation chỉ xảy ra ở tầng Liên kết."
      ],
      answer: 2,
      explanation: "Deadlock là kẹt vòng tròn không lối thoát; Starvation là bị bỏ qua liên tục khi phân phối tài nguyên (có thể khắc phục bằng cơ chế tăng dần độ ưu tiên - aging)."
    },
    {
      id: 90, chapter: 3, group: 3,
      question: "Trong kỹ thuật khôi phục Deadlock bằng cách 'Kết thúc tiến trình' (Process Termination), khi chọn hủy một tiến trình để phá chu trình, tiêu chí nào thường được cân nhắc?",
      options: [
        "Hủy ngẫu nhiên toàn bộ mọi tiến trình đang chạy trên máy.",
        "Luôn hủy tiến trình nhân hệ điều hành (Kernel) đầu tiên.",
        "Ưu tiên hủy tiến trình có mức độ ưu tiên thấp, mới chạy ít thời gian, giữ nhiều tài nguyên dễ thu hồi và ít ảnh hưởng nhất tới hệ thống.",
        "Luôn hủy tiến trình sắp hoàn thành ở 99% công việc."
      ],
      answer: 2,
      explanation: "Khi buộc phải kết thúc tiến trình để phá bế tắc, OS chọn nạn nhân gây thiệt hại ít nhất (ưu tiên thấp, ít thời gian đã chạy, dễ khôi phục)."
    },
    {
      id: 91, chapter: 3, group: 3,
      question: "Kỹ thuật khôi phục bằng 'Quay lui' (Rollback) đòi hỏi hệ điều hành phải thực hiện công việc chuẩn bị nào trước khi bế tắc xảy ra?",
      options: [
        "Chia nhỏ ổ đĩa thành các sector 64 byte.",
        "Định kỳ lưu trạng thái của tiến trình (Checkpoint) vào bộ nhớ ngoài để có thể khôi phục lại mốc trước khi tiến trình xin tài nguyên gây bế tắc.",
        "Xóa sạch toàn bộ biến toàn cục sau mỗi giây.",
        "Tắt hết mọi ngắt cứng của bàn phím và chuột."
      ],
      answer: 1,
      explanation: "Rollback yêu cầu ghi nhận định kỳ các điểm kiểm tra (checkpoint) của tiến trình để quay về trạng thái an toàn trước đó."
    },
    {
      id: 92, chapter: 3, group: 2,
      question: "Trong bài toán phát hiện bế tắc, nếu tất cả các cạnh nối với tiến trình P đều là cạnh cấp phát (R -> P) và P không có cạnh yêu cầu (P -> R) nào, thì P có thể gây bế tắc không?",
      options: [
        "Không xác định được.",
        "Không, vì P không chờ tài nguyên nào nên P sẽ thực thi xong và giải phóng tài nguyên đang giữ.",
        "Có, vì P đang giữ tài nguyên nên chắc chắn khóa các tiến trình khác.",
        "Có, nếu P có ID là số chẵn."
      ],
      answer: 1,
      explanation: "Tiến trình không yêu cầu thêm tài nguyên nào khác sẽ hoàn thành công việc và trả lại toàn bộ tài nguyên đang giữ."
    },
    {
      id: 93, chapter: 3, group: 4,
      question: "Giả sử có 2 tiến trình P1, P2 và 2 tài nguyên R1, R2 (mỗi loại 1 đơn vị). P1 đang giữ R1 và chưa xin R2; P2 đang giữ R2 và chưa xin R1. Hiện tại có bế tắc không?",
      options: [
        "Chưa có bế tắc, vì chưa hình thành chu trình chờ đợi.",
        "Hệ điều hành tự động hủy cả P1 và P2.",
        "Đã có bế tắc vì cả R1 và R2 đều đã bị chiếm.",
        "Bế tắc xảy ra ngay lập tức khi P1 được tạo."
      ],
      answer: 0,
      explanation: "Không có cạnh yêu cầu nào được vẽ nên đồ thị không có chu trình, chưa có tiến trình nào bị chặn chờ."
    },
    {
      id: 94, chapter: 3, group: 1,
      question: "Sự khác nhau giữa 'Ngăn chặn bế tắc' (Deadlock Prevention) và 'Tránh bế tắc' (Deadlock Avoidance) là gì?",
      options: [
        "Prevention luôn nhanh hơn Avoidance và không gây lãng phí tài nguyên.",
        "Avoidance chính là Thuật toán Đà điểu (bỏ qua hoàn toàn).",
        "Prevention chỉ dùng cho mạng máy tính, không dùng cho hệ điều hành.",
        "Prevention áp đặt quy tắc cứng để phá vỡ ít nhất 1 trong 4 điều kiện Coffman; Avoidance kiểm tra động từng yêu cầu cấp phát dựa trên thông tin nhu cầu tối đa để chỉ cấp khi hệ thống vẫn ở trạng thái an toàn."
      ],
      answer: 3,
      explanation: "Prevention ngăn từ thiết kế (đảm bảo 1 trong 4 điều kiện không thể xảy ra); Avoidance thẩm định động trạng thái an toàn trước mỗi lần cấp phát."
    },
    {
      id: 95, chapter: 3, group: 2,
      question: "Tài nguyên có thể phân tách/chia sẻ (Shareable) và tài nguyên không thể trưng dụng (Non-preemptable): ví dụ nào sau đây là tài nguyên có thể chia sẻ cho nhiều tiến trình đọc đồng thời mà không gây bế tắc?",
      options: [
        "Biến găng đang được ghi dữ liệu",
        "Đầu ghi đĩa CD/DVD",
        "Tệp tin chỉ đọc (Read-only file)",
        "Máy in đang in hóa đơn"
      ],
      answer: 2,
      explanation: "Nhiều tiến trình có thể đọc cùng một tệp chỉ đọc đồng thời mà không cần loại trừ tương hỗ, nên không gây tranh chấp bế tắc."
    },
    {
      id: 96, chapter: 3, group: 4,
      question: "Trong đồ thị cấp phát tài nguyên, nếu có 2 bản sao (2 thực thể) của cùng tài nguyên R1 và tồn tại một chu trình đi qua R1, liệu hệ thống có CHẮC CHẮN bị bế tắc không?",
      options: [
        "Chắc chắn 100% bị bế tắc trong mọi trường hợp.",
        "Chắc chắn 100% không bao giờ bị bế tắc.",
        "Đồ thị nhiều thực thể không thể vẽ được.",
        "Chưa chắc chắn: với tài nguyên nhiều thực thể (multi-instance), chu trình chỉ là điều kiện CẦN (có thể có 1 tiến trình ngoài chu trình trả R1 để giải thoát)."
      ],
      answer: 3,
      explanation: "Với tài nguyên nhiều thực thể, tồn tại chu trình chỉ là dấu hiệu nghi ngờ (điều kiện cần, chưa đủ), vì một tiến trình không thuộc chu trình có thể trả tài nguyên phá vỡ bế tắc."
    },
    {
      id: 97, chapter: 3, group: 3,
      question: "Trong ví dụ phát hiện chu trình 5 bước (Slide Chương 3) bắt đầu từ nút R, tại sao khi đi theo nhánh R -> A -> S hết đường đi tiếp (vì S không trỏ đi đâu hoặc đã xét xong), thuật toán quay lui lại?",
      options: [
        "Để xóa tài nguyên R khỏi hệ thống.",
        "Để kết thúc ngay thuật toán và báo không có bế tắc.",
        "Để khởi động lại tiến trình A.",
        "Để xóa nút vừa xét khỏi danh sách L (hoặc lùi lại nút trước) và thử tiếp các cạnh chưa đánh dấu khác nhằm tìm toàn bộ các chu trình có thể."
      ],
      answer: 3,
      explanation: "Thuật toán duyệt sâu (DFS) đánh dấu cạnh đã đi; nếu đi tới ngõ cụt (không có cạnh chưa đánh dấu), nó quay lui lùi lại nút trước trong L để dò nhánh khác."
    },
    {
      id: 98, chapter: 3, group: 2,
      question: "Nếu một hệ thống muốn phá vỡ điều kiện 'Không trưng dụng' (No Preemption) để ngăn ngừa bế tắc, quy tắc nào được áp dụng?",
      options: [
        "Mọi tiến trình phải xin tài nguyên theo thứ tự giảm dần.",
        "Nếu một tiến trình đang giữ tài nguyên A mà xin thêm tài nguyên B không thành công, nó phải tự động giải phóng ngay tài nguyên A đang giữ.",
        "Tiến trình được quyền giữ tài nguyên A mãi mãi.",
        "Hệ điều hành không bao giờ thu hồi bất kỳ tài nguyên nào."
      ],
      answer: 1,
      explanation: "Cho phép thu hồi tài nguyên đang giữ khi tiến trình bị chặn ở yêu cầu mới là cách phá vỡ điều kiện No Preemption."
    },
    {
      id: 99, chapter: 3, group: 4,
      question: "Một tiến trình P1 giữ khóa M1 rồi xin khóa M2; tiến trình P2 giữ khóa M2 rồi xin khóa M1. Để ngăn chặn bế tắc bằng cách phá 'Chờ đợi vòng tròn', lập trình viên cần sửa code như thế nào?",
      options: [
        "Chuyển cả P1 và P2 sang chạy bằng thuật toán FCFS.",
        "Cho P1 ngủ 10 giây trước khi khóa M1.",
        "Tăng kích thước bộ nhớ ảo lên gấp đôi.",
        "Quy định thứ tự khóa thống nhất (ví dụ M1 < M2): cả P1 và P2 đều phải khóa M1 trước rồi mới khóa M2."
      ],
      answer: 3,
      explanation: "Áp đặt thứ tự xin tài nguyên tăng dần (luôn khóa M1 trước M2) khiến hai tiến trình không bao giờ rơi vào vòng chờ M1 <-> M2."
    },
    {
      id: 100, chapter: 3, group: 1,
      question: "Khi sử dụng phương pháp 'Giải phóng tài nguyên' (Preemption) để khắc phục bế tắc, thách thức lớn nhất đối với hệ điều hành là gì?",
      options: [
        "Không thể thu hồi được CPU từ bất kỳ tiến trình nào.",
        "Tính khả thi phụ thuộc vào bản chất tài nguyên (ví dụ thu hồi CPU/RAM dễ hơn thu hồi máy in đang in dở trang giấy).",
        "Chi phí thu hồi luôn bằng 0 cho mọi thiết bị.",
        "Phải định dạng lại toàn bộ ổ đĩa cứng."
      ],
      answer: 1,
      explanation: "Không phải tài nguyên nào cũng dễ dàng tạm tước đoạt rồi trả lại mà không làm hỏng dữ liệu đang dở dang (như máy in, ổ ghi)."
    },
    {
      id: 101, chapter: 3, group: 2,
      question: "Trong tài liệu môn Hệ điều hành (Chương 3), thuật ngữ 'Livelock' khác 'Deadlock' ở điểm nào?",
      options: [
        "Livelock chỉ xảy ra trên mạng cáp quang.",
        "Trong Livelock, tất cả tiến trình đều đã kết thúc thành công.",
        "Deadlock tốn 100% CPU còn Livelock tốn 0% CPU.",
        "Trong Livelock, các tiến trình không bị chặn ngủ mà liên tục thay đổi trạng thái/nhường nhau nhưng vẫn không tiến triển công việc được."
      ],
      answer: 3,
      explanation: "Deadlock khiến tiến trình bị chặn đứng; còn Livelock các tiến trình vẫn chạy và phản ứng (ví dụ nhường nhau liên tục) nhưng không hoàn thành được việc."
    },
    {
      id: 102, chapter: 3, group: 4,
      question: "Xét hệ thống có 10 đơn vị băng từ (tape drives) giống nhau và 3 tiến trình, mỗi tiến trình cần tối đa 4 băng từ để hoàn thành. Hệ thống có thể rơi vào bế tắc nếu cấp phát không khéo không?",
      options: [
        "Bị bế tắc khi có 2 tiến trình đang giữ 4 băng từ.",
        "Có thể (nếu cấp cả 3 tiến trình mỗi tiến trình 3 băng từ, tổng 9, còn dư 1; nhưng nếu cấp 3+3+3=9 thì dư 1 đủ cho 1 tiến trình lên 4! Vậy với 10 băng từ thì KHÔNG thể bế tắc: 3×(4-1)+1 = 10).",
        "Chỉ an toàn khi có ít nhất 12 băng từ.",
        "Chắc chắn luôn bị bế tắc ngay từ đầu."
      ],
      answer: 1,
      explanation: "Áp dụng công thức cực trị: số tài nguyên tối đa gây bế tắc khi mỗi tiến trình thiếu 1 là 3 × (4 - 1) = 9. Vì hệ thống có 10 > 9 băng từ nên luôn dư ít nhất 1 băng từ cho một tiến trình hoàn thành!"
    },
    {
      id: 103, chapter: 4, group: 1,
      question: "Sự khác nhau giữa Phân mảnh trong (Internal Fragmentation) và Phân mảnh ngoài (External Fragmentation) trong quản lý bộ nhớ là gì?",
      options: [
        "Phân mảnh trong chỉ xảy ra với phân vùng động; Phân mảnh ngoài chỉ xảy ra với phân trang.",
        "Phân mảnh trong là lỗi phần cứng thanh RAM; Phân mảnh ngoài là lỗi ổ đĩa cứng.",
        "Hai khái niệm này hoàn toàn đồng nhất.",
        "Phân mảnh trong: phần bộ nhớ dư thừa bên trong một vùng nhớ đã cấp phát cho tiến trình nhưng tiến trình không dùng tới; Phân mảnh ngoài: tổng dung lượng các vùng trống rời rạc đủ lớn nhưng không liên tiếp nên không cấp được cho yêu cầu mới."
      ],
      answer: 3,
      explanation: "Phân vùng cố định dễ gây phân mảnh trong (lãng phí bên trong phân vùng đã cấp); phân vùng động dễ gây phân mảnh ngoài (trống rải rác không liền kề)."
    },
    {
      id: 104, chapter: 4, group: 2,
      question: "Trong kỹ thuật phân vùng động (Dynamic Partitioning), để giải quyết tình trạng phân mảnh ngoài, hệ điều hành có thể dùng kỹ thuật nào để dồn các vùng trống rời rạc thành một khối lớn liên tiếp?",
      options: [
        "Định thời Round-Robin",
        "Dồn bộ nhớ / Nén bộ nhớ (Memory Compaction)",
        "Ngắt mềm System Call",
        "Thuật toán Đà điểu"
      ],
      answer: 1,
      explanation: "Compaction (dồn bộ nhớ) dịch chuyển các tiến trình đang chạy về một phía để gộp các khoảng trống nhỏ thành một vùng trống lớn liên tục (tuy nhiên tốn thời gian CPU)."
    },
    {
      id: 105, chapter: 4, group: 3,
      question: "Trong cấp phát bộ nhớ liên tục dùng hai thanh ghi Base (Nền) và Limit (Giới hạn), phần cứng kiểm tra tính hợp lệ và tính địa chỉ vật lý từ địa chỉ logic `addr` như thế nào?",
      options: [
        "Kiểm tra `addr > Base + Limit`; nếu hợp lệ thì `Physical Address = addr - Base`.",
        "Nhân `addr` với 16 rồi cộng `Limit`.",
        "Không cần kiểm tra giới hạn, chỉ cộng trực tiếp `Base + addr`.",
        "Kiểm tra `0 <= addr < Limit`; nếu hợp lệ thì `Physical Address = Base + addr`, ngược lại phát sinh lỗi truy cập trái phép (trap)."
      ],
      answer: 3,
      explanation: "Thanh ghi Base chứa địa chỉ vật lý bắt đầu, thanh ghi Limit chứa kích thước vùng nhớ của tiến trình. Mọi truy cập hợp lệ phải thỏa `addr < Limit`."
    },
    {
      id: 106, chapter: 4, group: 1,
      question: "So sánh 3 chiến lược tìm vùng trống cấp phát bộ nhớ trong phân vùng động: First Fit, Best Fit và Worst Fit:",
      options: [
        "First Fit: luôn chọn vùng trống lớn nhất; Best Fit: chọn vùng cuối cùng; Worst Fit: chọn vùng nhỏ nhất.",
        "First Fit: chọn vùng trống đầu tiên đủ lớn; Best Fit: chọn vùng trống nhỏ nhất trong số các vùng đủ lớn; Worst Fit: chọn vùng trống lớn nhất.",
        "Worst Fit chỉ dùng cho bộ nhớ phân trang.",
        "Best Fit không bao giờ tạo ra phân mảnh ngoài."
      ],
      answer: 1,
      explanation: "First Fit duyệt từ đầu lấy khối đầu tiên >= yêu cầu; Best Fit tìm khối vừa khít nhất (dư ít nhất); Worst Fit lấy khối to nhất (để phần dư còn lại vẫn đủ lớn dùng tiếp)."
    },
    {
      id: 107, chapter: 4, group: 4,
      question: "(Ví dụ Slide Chương 4) Danh sách các vùng nhớ trống hiện tại theo thứ tự là: 3 MB, 8 MB, 7 MB, 10 MB. Một tiến trình yêu cầu cấp phát 6 MB. Các chiến lược First Fit, Best Fit và Worst Fit lần lượt chọn vùng nào?",
      options: [
        "First Fit: 7 MB; Best Fit: 8 MB; Worst Fit: 10 MB.",
        "First Fit: 8 MB; Best Fit: 7 MB; Worst Fit: 10 MB.",
        "First Fit: 3 MB; Best Fit: 7 MB; Worst Fit: 10 MB.",
        "First Fit: 10 MB; Best Fit: 7 MB; Worst Fit: 8 MB."
      ],
      answer: 1,
      explanation: "3 MB không đủ 6 MB. First Fit chọn vùng đủ lớn đầu tiên là 8 MB; Best Fit chọn vùng vừa khít nhất là 7 MB; Worst Fit chọn vùng lớn nhất là 10 MB."
    },
    {
      id: 108, chapter: 4, group: 2,
      question: "Trong kỹ thuật Phân trang (Paging), bộ nhớ vật lý và không gian địa chỉ logic của tiến trình được chia thành các đơn vị có kích thước bằng nhau gọi là gì?",
      options: [
        "Bộ nhớ vật lý chia thành các Trang (Pages); Không gian logic chia thành các Khung trang (Frames).",
        "Cả hai đều chia thành các Sector 512 byte.",
        "Bộ nhớ vật lý chia thành các Khung trang (Frames); Không gian logic chia thành các Trang (Pages).",
        "Bộ nhớ vật lý chia thành các Phân đoạn (Segments) kích thước khác nhau."
      ],
      answer: 2,
      explanation: "Paging chia bộ nhớ vật lý thành các Frame cố định và không gian logic tiến trình thành các Page có cùng kích thước với Frame."
    },
    {
      id: 109, chapter: 4, group: 3,
      question: "Trong hệ thống phân trang với kích thước trang là s = 2^n ô nhớ, một địa chỉ logic gồm cặp <p, o> (số hiệu trang p và độ lệch o). Công thức tính địa chỉ vật lý khi trang p ánh xạ vào khung trang f trong Bảng trang (PCB / Page Table) là gì?",
      options: [
        "Physical Address = f × s + o",
        "Physical Address = (f + o) × s",
        "Physical Address = f + p + o",
        "Physical Address = p × s + o"
      ],
      answer: 0,
      explanation: "Địa chỉ cơ sở của khung trang f là f × s. Cộng thêm độ lệch o bên trong trang ta được địa chỉ vật lý: f × s + o."
    },
    {
      id: 110, chapter: 4, group: 4,
      question: "(Ví dụ Slide Chương 4) Trong bảng ánh xạ phân trang của Tiến trình D, trang số 2 được nạp vào khung trang số 8 (kích thước mỗi trang/khung là s). Địa chỉ bắt đầu (base address) của trang 2 trong bộ nhớ vật lý là bao nhiêu?",
      options: [
        "(8 + 2) × s",
        "8 / s",
        "2 × s",
        "8 × s"
      ],
      answer: 3,
      explanation: "Trang p = 2 nằm ở khung f = 8 nên địa chỉ cơ sở vật lý là f × s = 8 × s."
    },
    {
      id: 111, chapter: 4, group: 4,
      question: "Một hệ thống dùng phân trang với kích thước trang s = 512 bytes (mỗi ô nhớ 1 byte). Nếu một địa chỉ logic là số nguyên 1200, hãy xác định số hiệu trang p và độ lệch o.",
      options: [
        "p = 1, o = 688",
        "p = 2, o = 200",
        "p = 2, o = 176",
        "p = 3, o = 176"
      ],
      answer: 2,
      explanation: "p = 1200 div 512 = 2; o = 1200 mod 512 = 1200 - 1024 = 176."
    },
    {
      id: 112, chapter: 4, group: 4,
      question: "(Bài tập Slide Chương 4) Cho hệ thống phân trang có kích thước trang = 512 bytes, kích thước 1 ô nhớ = 2 bytes. Hỏi mỗi trang gồm bao nhiêu ô nhớ (n là số bit offset theo ô nhớ) và địa chỉ logic ô nhớ thứ 205 nằm ở trang p nào, offset o bao nhiêu?",
      options: [
        "Mỗi trang 256 ô nhớ; ô nhớ 205 có p = 1, o = 51.",
        "Mỗi trang 512 ô nhớ (n = 9 bit); ô nhớ 205 có p = 0, o = 205.",
        "Mỗi trang 256 ô nhớ (n = 8 bit); ô nhớ 205 có p = 0, o = 205.",
        "Mỗi trang 1024 ô nhớ; ô nhớ 205 có p = 0, o = 205."
      ],
      answer: 2,
      explanation: "Số ô nhớ mỗi trang = 512 B / 2 B = 256 ô nhớ (= 2^8). Với địa chỉ logic 205 < 256: p = 205 div 256 = 0, o = 205."
    },
    {
      id: 113, chapter: 4, group: 4,
      question: "(Tiếp Bài tập Slide Chương 4: mỗi trang 256 ô nhớ) Với địa chỉ logic ô nhớ thứ 381, giá trị số hiệu trang p và độ lệch o lần lượt là bao nhiêu?",
      options: [
        "p = 1, o = 125",
        "p = 1, o = 256",
        "p = 2, o = 125",
        "p = 0, o = 381"
      ],
      answer: 0,
      explanation: "381 = 1 × 256 + 125 => p = 1, o = 125."
    },
    {
      id: 114, chapter: 4, group: 1,
      question: "Ưu điểm của kỹ thuật Phân trang (Paging) so với Phân vùng động là gì?",
      options: [
        "Loại bỏ hoàn toàn phân mảnh trong ở trang cuối cùng.",
        "Cho phép chạy trực tiếp chương trình trên đĩa mà không cần nạp trang nào vào RAM.",
        "Loại bỏ hoàn toàn phân mảnh ngoài (vì mọi khung trang trống đều cấp được cho bất kỳ trang nào) và không cần tiến trình chiếm vùng nhớ vật lý liên tiếp.",
        "Không cần dùng đến bảng trang hay phần cứng MMU."
      ],
      answer: 2,
      explanation: "Paging cho phép cấp phát các khung trang không liên tiếp trong RAM nên triệt tiêu phân mảnh ngoài (chỉ còn một chút phân mảnh trong ở trang cuối)."
    },
    {
      id: 115, chapter: 4, group: 2,
      question: "Trong bộ nhớ ảo với kỹ thuật Phân trang theo yêu cầu (Demand Paging), bit hiện diện M (Present/Absent bit) trong Bảng trang có giá trị M = 1 và M = 0 biểu thị điều gì?",
      options: [
        "M = 0: trang đang nằm trong RAM; M = 1: trang bị lỗi phần cứng.",
        "M = 1: tiến trình đã kết thúc.",
        "M = 1: trang đang có sẵn trong RAM; M = 0: trang hiện chưa có trong RAM (đang nằm trên đĩa), truy cập vào sẽ gây ra Lỗi trang (Page Fault).",
        "M = 1: trang chỉ đọc; M = 0: trang cho phép ghi."
      ],
      answer: 2,
      explanation: "Bit M (Present/Absent) cho MMU biết trang có đang nằm trong khung vật lý RAM (1) hay đang trên đĩa ảo (0 -> kích hoạt ngắt Page Fault)."
    },
    {
      id: 116, chapter: 4, group: 3,
      question: "Khi xảy ra Lỗi trang (Page Fault, bit M = 0), hệ điều hành xử lý theo trình tự chuẩn nào?",
      options: [
        "Chuyển tiến trình sang thuật toán FCFS.",
        "Hủy bỏ ngay lập tức tiến trình gây lỗi trang.",
        "Tìm khung trang trống trong RAM (nếu hết thì chọn 1 trang thay thế) -> Đọc trang cần thiết từ đĩa vào khung -> Cập nhật bảng trang (đặt M = 1) -> Khởi động lại lệnh vừa gây lỗi.",
        "Xóa sạch bảng phân vùng MBR của ổ đĩa."
      ],
      answer: 2,
      explanation: "Page Fault không phải lỗi chương trình mà là cơ chế nạp trang theo yêu cầu của bộ nhớ ảo: OS nạp trang từ đĩa vào RAM, cập nhật bảng trang (M=1) rồi chạy lại đúng lệnh bị ngắt."
    },
    {
      id: 117, chapter: 4, group: 1,
      question: "Khi RAM đã đầy và cần chọn một khung trang nạn nhân để thay thế, nếu khung trang đó có bit 'Đã sửa đổi' (Dirty/Modified bit = 1) thì hệ điều hành bắt buộc phải làm gì trước khi nạp trang mới vào?",
      options: [
        "Báo lỗi hệ thống và treo máy.",
        "Ghi đè trực tiếp trang mới lên ngay lập tức mà không cần lưu ra đĩa.",
        "Đổi kích thước trang từ 512 B lên 4096 B.",
        "Phải ghi nội dung khung trang đó ra đĩa cứng trước để tránh mất dữ liệu đã thay đổi, rồi mới nạp trang mới đè lên."
      ],
      answer: 3,
      explanation: "Trang chưa sửa (clean) giống bản sao trên đĩa nên có thể ghi đè ngay; trang đã sửa (dirty) bắt buộc phải ghi lại xuống đĩa (swap out) trước khi thay thế."
    },
    {
      id: 118, chapter: 4, group: 2,
      question: "3 chiến lược thay thế trang (Page Replacement) được liệt kê trong slide Chương 4 là những chiến lược nào?",
      options: [
        "Ngẫu nhiên (Random), Vào trước ra trước (FIFO), và Ít được sử dụng gần đây nhất (LRU - Least Recently Used).",
        "Contiguous, Linked-list và i-node.",
        "First Fit, Best Fit và Worst Fit.",
        "FCFS, SJF và Round-Robin."
      ],
      answer: 0,
      explanation: "Slide Chương 4 giới thiệu 3 chiến lược thay trang: Random, FIFO (thay trang nạp vào lâu nhất) và LRU (thay trang lâu nhất chưa được truy cập)."
    },
    {
      id: 119, chapter: 4, group: 1,
      question: "Sự khác nhau giữa thuật toán thay thế trang FIFO và LRU là gì?",
      options: [
        "FIFO thay thế trang được nạp vào RAM sớm nhất (bất kể nó có vừa được dùng hay không); LRU thay thế trang có thời điểm truy cập gần nhất xa hiện tại nhất.",
        "LRU chỉ dựa vào thời điểm nạp trang vào RAM, bỏ qua lịch sử truy cập.",
        "FIFO luôn gây ít lỗi trang hơn LRU trong mọi trường hợp.",
        "FIFO không cần giữ thứ tự các trang trong hàng đợi."
      ],
      answer: 0,
      explanation: "FIFO dễ cài đặt nhưng có thể đẩy nhầm trang hay dùng ra ngoài; LRU dựa trên nguyên lý cục bộ thời gian (trang lâu không dùng ít khả năng dùng lại ngay)."
    },
    {
      id: 120, chapter: 4, group: 2,
      question: "Trong kỹ thuật Phân đoạn (Segmentation), mỗi mục trong Bảng quản lý đoạn SCB (Segment Control Block) chứa 3 trường thông tin chính nào?",
      options: [
        "Track, Cylinder và Sector.",
        "PID, Priority và Burst Time.",
        "Source IP, Dest IP và TTL.",
        "Mark (0/1 - đánh dấu có mặt trong RAM), Address (địa chỉ cơ sở vật lý của đoạn) và Length (chiều dài/giới hạn của đoạn)."
      ],
      answer: 3,
      explanation: "SCB lưu các mô tả đoạn gồm bit Mark (0/1), địa chỉ bắt đầu (Base/Address) và độ dài đoạn (Limit/Length)."
    },
    {
      id: 121, chapter: 4, group: 3,
      question: "Trong phân đoạn bộ nhớ, địa chỉ logic có dạng <s, o> (số hiệu đoạn s, độ lệch o). Điều kiện kiểm tra hợp lệ và công thức tính địa chỉ vật lý là gì?",
      options: [
        "Kiểm tra `0 <= o < Length[s]`; nếu đúng thì `Physical Address = Address[s] + o`, ngược lại báo lỗi vượt quá giới hạn đoạn.",
        "Không cần kiểm tra `Length[s]` vì mọi đoạn có kích thước bằng nhau.",
        "Kiểm tra `o > Address[s]`; nếu đúng thì `Physical Address = Length[s] + o`.",
        "Tính `Physical Address = s × Length[s] + o`."
      ],
      answer: 0,
      explanation: "Mỗi đoạn có độ dài khác nhau nên phần cứng phải kiểm tra độ lệch o có nhỏ hơn Length[s] không trước khi cộng với Address[s]."
    },
    {
      id: 122, chapter: 4, group: 4,
      question: "(Bài tập Slide Chương 4) Cho bảng đoạn SCB gồm: Đoạn 0 (Base=219, Len=600); Đoạn 1 (Base=2300, Len=14); Đoạn 2 (Base=90, Len=100); Đoạn 3 (Base=1327, Len=580); Đoạn 4 (Base=1952, Len=96). Địa chỉ vật lý của các địa chỉ logic a) (0, 430) và b) (1, 10) lần lượt là bao nhiêu?",
      options: [
        "a) 649; b) 2310",
        "a) 819; b) 24",
        "a) 430; b) 2300",
        "a) Lỗi tràn đoạn; b) 2310"
      ],
      answer: 0,
      explanation: "a) Đoạn 0: 430 < 600 (hợp lệ) => 219 + 430 = 649. b) Đoạn 1: 10 < 14 (hợp lệ) => 2300 + 10 = 2310."
    },
    {
      id: 123, chapter: 4, group: 4,
      question: "(Bài tập Slide Chương 4) Với cùng bảng đoạn trên (Đoạn 2 có Base=90, Length=100), khi tiến trình truy cập địa chỉ logic c) (2, 500), hệ thống sẽ xử lý thế nào?",
      options: [
        "Báo lỗi truy cập bộ nhớ không hợp lệ (Trap / Vượt quá giới hạn đoạn) vì offset 500 >= Length 100.",
        "Tự động cộng sang Đoạn 3 thành 1827.",
        "Trả về địa chỉ vật lý 590.",
        "Trả về địa chỉ vật lý 190."
      ],
      answer: 0,
      explanation: "Đoạn 2 chỉ dài 100 (offset hợp lệ từ 0 đến 99). Truy cập offset 500 >= 100 vi phạm giới hạn đoạn nên phần cứng phát sinh ngắt lỗi."
    },
    {
      id: 124, chapter: 4, group: 1,
      question: "Kỹ thuật 'Phân đoạn kết hợp Phân trang' (Paged Segmentation) khắc phục nhược điểm phân mảnh ngoài của phân đoạn thuần túy bằng cách nào?",
      options: [
        "Chỉ cho phép mỗi tiến trình có tối đa 1 đoạn.",
        "Gộp tất cả các đoạn thành một trang khổng lồ duy nhất.",
        "Mỗi đoạn trong bảng SCB không chiếm một khối vật lý liên tiếp nữa mà được chia nhỏ thành các trang (trỏ tới một bảng trang PCB riêng cho đoạn đó).",
        "Xóa bỏ hoàn toàn bảng SCB."
      ],
      answer: 2,
      explanation: "Paged Segmentation kết hợp ưu điểm logic của phân đoạn (chia theo code, data, stack) và ưu điểm cấp phát không liên tiếp của phân trang (mỗi đoạn có 1 Page Table riêng)."
    },
    {
      id: 125, chapter: 4, group: 2,
      question: "Trong quá trình chuẩn bị một chương trình để chạy (Biên dịch -> Liên kết -> Nạp), bước Liên kết (Linking) thực hiện nhiệm vụ gì?",
      options: [
        "Tạo phân vùng MBR trên ổ đĩa.",
        "Chuyển đổi mã nguồn ngôn ngữ C sang mã hợp ngữ.",
        "Ghép các mô-đun đối tượng (object files) và thư viện lại thành một tệp thực thi hoàn chỉnh thống nhất.",
        "Thực thi từng lệnh trong CPU."
      ],
      answer: 2,
      explanation: "Trình biên dịch (Compiler) tạo các object file, Trình liên kết (Linker) gắn kết chúng cùng thư viện thành tệp thực thi, sau đó Trình nạp (Loader) đưa vào RAM."
    },
    {
      id: 126, chapter: 4, group: 2,
      question: "Phân biệt Địa chỉ logic (tương đối) và Địa chỉ vật lý (tuyệt đối):",
      options: [
        "Hai loại địa chỉ này luôn có giá trị số bằng nhau trong mọi hệ thống phân trang.",
        "Địa chỉ vật lý do trình biên dịch C gán cố định trước khi chạy.",
        "Địa chỉ logic luôn lớn hơn 1 TB; Địa chỉ vật lý luôn nhỏ hơn 64 KB.",
        "Địa chỉ logic do CPU/chương trình sinh ra (tính từ 0 trong không gian riêng của tiến trình); Địa chỉ vật lý là vị trí thực tế trên thanh RAM do MMU ánh xạ ra."
      ],
      answer: 3,
      explanation: "Tiến trình làm việc trên không gian địa chỉ logic (ảo), còn MMU chuyển đổi động sang địa chỉ vật lý trên bộ nhớ chính."
    },
    {
      id: 127, chapter: 4, group: 4,
      question: "Một tiến trình có không gian địa chỉ ảo 4 KB, kích thước trang là 1 KB. Nếu dùng phân trang, bảng trang (Page Table) của tiến trình này có bao nhiêu mục (entries) và phần offset cần bao nhiêu bit?",
      options: [
        "16 mục trang; offset cần 8 bit.",
        "10 mục trang; offset cần 4 bit.",
        "4 mục trang; offset cần 12 bit.",
        "4 mục trang; offset cần 10 bit (vì 1 KB = 2^10 bytes)."
      ],
      answer: 3,
      explanation: "Số trang = 4 KB / 1 KB = 4 trang => bảng trang có 4 mục. Kích thước trang 1 KB = 2^10 B => cần 10 bit cho phần offset."
    },
    {
      id: 128, chapter: 4, group: 1,
      question: "Trong phân vùng cố định (Fixed Partitioning), nếu chia RAM thành các phân vùng có kích thước BẰNG NHAU vs. KHÔNG BẰNG NHAU, nhận xét nào đúng?",
      options: [
        "Phân vùng cố định gây ra lỗi trang liên tục.",
        "Kích thước không bằng nhau giúp giảm lãng phí phân mảnh trong vì tiến trình nhỏ có thể xếp vào phân vùng nhỏ vừa vặn hơn.",
        "Phân vùng cố định không thể chạy được quá 1 tiến trình cùng lúc.",
        "Kích thước bằng nhau loại bỏ hoàn toàn phân mảnh trong."
      ],
      answer: 1,
      explanation: "Chia các phân vùng cố định có kích thước đa dạng (nhỏ, vừa, lớn) giúp khớp sát hơn với kích thước tiến trình, giảm phân mảnh trong."
    },
    {
      id: 129, chapter: 4, group: 4,
      question: "Cho dãy vùng nhớ trống hiện có: 100 KB, 500 KB, 200 KB, 300 KB, 600 KB (theo thứ tự). Nếu cấp phát lần lượt các tiến trình 212 KB, 417 KB, 112 KB, 426 KB theo chiến lược Best Fit, tiến trình 426 KB sẽ nằm ở vùng nào?",
      options: [
        "Vùng 300 KB.",
        "Vùng 600 KB (vì 500 KB đã cấp cho 417 KB).",
        "Không cấp phát được cho tiến trình nào.",
        "Vùng 500 KB."
      ],
      answer: 1,
      explanation: "Best Fit: 212->300 (dư 88); 417->500 (dư 83); 112->200 (dư 88); 426->600 (dư 174). Tiến trình 426 KB vào vùng 600 KB."
    },
    {
      id: 130, chapter: 4, group: 4,
      question: "Với cùng dãy vùng trống 100 KB, 500 KB, 200 KB, 300 KB, 600 KB và các yêu cầu 212 KB, 417 KB, 112 KB, 426 KB, nếu dùng First Fit thì tiến trình 426 KB gặp tình huống gì?",
      options: [
        "Được cấp vào vùng 500 KB.",
        "Không cấp phát được (bị từ chối/phải chờ) vì 212->500 (còn 288), 417->600 (còn 183), 112->288 (còn 176), không còn khối nào >= 426 KB.",
        "Được cấp vào vùng 300 KB.",
        "Được cấp vào vùng 600 KB."
      ],
      answer: 1,
      explanation: "First Fit: 212 lấy 500 (dư 288), 417 lấy 600 (dư 183), 112 lấy 288 (dư 176). Các khối trống còn lại (100, 176, 200, 300, 183) đều < 426 KB!"
    },
    {
      id: 131, chapter: 4, group: 2,
      question: "Hiện tượng 'Thrashing' (trì trệ hệ thống do đổi trang liên tục) xảy ra khi nào?",
      options: [
        "Khi dùng thuật toán lập lịch CPU SRTN.",
        "Khi ổ đĩa cứng quay ở tốc độ 10,800 RPM.",
        "Khi chỉ có 1 tiến trình duy nhất chạy trong RAM.",
        "Khi nạp quá nhiều tiến trình vào RAM khiến mỗi tiến trình không đủ số khung trang tối thiểu cần thiết, CPU dành phần lớn thời gian để hoán đổi trang với đĩa thay vì thực thi lệnh."
      ],
      answer: 3,
      explanation: "Thrashing xảy ra khi thiếu khung trang trầm trọng: tiến trình liên tục gây Page Fault, hệ thống bận rộn đọc/ghi đĩa khiến hiệu suất CPU tụt giảm thê thảm."
    },
    {
      id: 132, chapter: 4, group: 3,
      question: "Trong địa chỉ logic phân trang 16-bit, nếu kích thước mỗi trang là 4 KB (4096 bytes), số bit dành cho độ lệch (offset) và số bit dành cho số hiệu trang (page number) lần lượt là bao nhiêu?",
      options: [
        "Offset: 10 bit; Page number: 6 bit.",
        "Offset: 4 bit; Page number: 12 bit.",
        "Offset: 12 bit; Page number: 4 bit (tối đa 16 trang).",
        "Offset: 8 bit; Page number: 8 bit."
      ],
      answer: 2,
      explanation: "4 KB = 2^12 bytes nên offset cần 12 bit; phần còn lại 16 - 12 = 4 bit dành cho số hiệu trang."
    },
    {
      id: 133, chapter: 4, group: 1,
      question: "Tại sao hệ thống phân đoạn (Segmentation) thuận tiện hơn phân trang thuần túy trong việc bảo vệ và chia sẻ mã lệnh giữa các tiến trình?",
      options: [
        "Vì phân đoạn chia bộ nhớ theo các đơn vị logic có ý nghĩa (như đoạn mã code, đoạn dữ liệu, đoạn stack), nên dễ dàng gán quyền chỉ đọc/thực thi cho cả một phân đoạn.",
        "Vì phân đoạn không cần kiểm tra độ dài đoạn.",
        "Vì phân đoạn không cần sự hỗ trợ của phần cứng.",
        "Vì mọi phân đoạn đều có kích thước cố định 512 byte."
      ],
      answer: 0,
      explanation: "Phân đoạn phản ánh đúng cấu trúc logic của chương trình (hàm, mảng, stack, thư viện), giúp phân quyền (Read/Write/Execute) và chia sẻ tự nhiên hơn."
    },
    {
      id: 134, chapter: 4, group: 4,
      question: "Một máy tính có RAM vật lý 64 MB, kích thước khung trang là 4 KB. Số lượng khung trang (frames) có trong RAM vật lý là bao nhiêu?",
      options: [
        "4,096 khung trang",
        "16,384 khung trang (2^14)",
        "65,536 khung trang",
        "1,024 khung trang"
      ],
      answer: 1,
      explanation: "64 MB = 2^26 bytes; 4 KB = 2^12 bytes. Số khung trang = 2^26 / 2^12 = 2^14 = 16,384 khung."
    },
    {
      id: 135, chapter: 4, group: 2,
      question: "Khái niệm 'Swapping' (Hoán đổi tiến trình) trong quản lý bộ nhớ là gì?",
      options: [
        "Hoán đổi vị trí hai thanh RAM vật lý trên bo mạch chủ.",
        "Đưa tạm toàn bộ một tiến trình đang chờ từ RAM ra đĩa cứng (swap out) để nhường chỗ cho tiến trình khác, và nạp lại vào RAM (swap in) khi cần chạy tiếp.",
        "Chuyển đổi giữa chế độ Text và chế độ Graphic trên màn hình.",
        "Đổi tên các tệp tin trong thư mục gốc."
      ],
      answer: 1,
      explanation: "Swapping chuyển toàn bộ không gian nhớ của tiến trình giữa RAM và vùng swap trên đĩa để tăng số lượng tiến trình có thể đồng thời quản lý."
    },
    {
      id: 136, chapter: 4, group: 3,
      question: "Trong kỹ thuật phân trang, nếu bảng trang (Page Table) được lưu trong RAM, mỗi lần truy xuất một biến dữ liệu trong bộ nhớ cần ít nhất mấy lần truy cập RAM (khi chưa có TLB/Cache)?",
      options: [
        "2 lần (1 lần đọc Page Table để lấy số khung f, 1 lần đọc dữ liệu tại địa chỉ vật lý f×s + o).",
        "4 lần.",
        "1 lần duy nhất.",
        "0 lần."
      ],
      answer: 0,
      explanation: "Không có bộ đệm dịch địa chỉ nhanh (TLB), CPU phải truy cập RAM 1 lần để tra bảng trang và 1 lần nữa để lấy dữ liệu thực."
    },
    {
      id: 137, chapter: 4, group: 4,
      question: "Cho bảng trang của một tiến trình: Trang 0 -> Khung 5, Trang 1 -> Khung 2, Trang 2 -> Khung 7. Kích thước trang s = 1024 bytes. Địa chỉ logic 2050 tương ứng với địa chỉ vật lý nào?",
      options: [
        "2050",
        "7170",
        "5122",
        "3074"
      ],
      answer: 1,
      explanation: "p = 2050 div 1024 = 2; o = 2050 mod 1024 = 2. Trang 2 ánh xạ vào Khung f = 7 => Địa chỉ vật lý = 7 × 1024 + 2 = 7168 + 2 = 7170."
    },
    {
      id: 138, chapter: 4, group: 1,
      question: "Mục đích chính của Bộ nhớ ảo (Virtual Memory) là gì?",
      options: [
        "Tăng dung lượng vật lý thực tế của ổ đĩa cứng.",
        "Loại bỏ hoàn toàn hệ điều hành khỏi máy tính.",
        "Giúp màn hình hiển thị nhiều màu sắc hơn.",
        "Cho phép thực thi các chương trình có kích thước không gian địa chỉ lớn hơn dung lượng RAM vật lý thực có bằng cách chỉ nạp những phần đang cần thiết vào RAM."
      ],
      answer: 3,
      explanation: "Bộ nhớ ảo tách biệt không gian địa chỉ logic khỏi RAM vật lý, cho phép chạy nhiều chương trình lớn đồng thời dù RAM hạn chế."
    },
    {
      id: 139, chapter: 5, group: 1,
      question: "Trong phân loại thiết bị ngoại vi (mục 5.1 Chương 5), Thiết bị khối (Block Device) khác Thiết bị ký tự (Character Device) ở điểm nào?",
      options: [
        "Thiết bị khối truyền từng bit một; Thiết bị ký tự truyền theo từng GB.",
        "Thiết bị khối lưu và truyền dữ liệu theo từng khối kích thước cố định (512–65,536 B) và đánh địa chỉ truy cập ngẫu nhiên được (như đĩa cứng, USB); Thiết bị ký tự truyền từng dòng ký tự tuần tự không đánh địa chỉ (như bàn phím, chuột, máy in).",
        "Thiết bị khối không có bộ điều khiển (controller); Thiết bị ký tự có 2 bộ điều khiển.",
        "Bàn phím và chuột là thiết bị khối; Ổ đĩa cứng là thiết bị ký tự."
      ],
      answer: 1,
      explanation: "Block device (đĩa cứng, SSD, băng từ khối) đọc/ghi theo khối có địa chỉ; Character device (bàn phím, chuột, cổng nối tiếp) phát/nhận luồng ký tự liên tục."
    },
    {
      id: 140, chapter: 5, group: 2,
      question: "So sánh hai cơ chế giao tiếp của CPU với thanh ghi của bộ điều khiển thiết bị: Port-mapped I/O và Memory-mapped I/O:",
      options: [
        "Port-mapped I/O chỉ dùng cho màn hình; Memory-mapped I/O không thể đọc được.",
        "Memory-mapped I/O bắt buộc dùng lệnh IN/OUT.",
        "Hai cơ chế này hoàn toàn giống nhau về tập lệnh CPU.",
        "Port-mapped I/O dùng không gian địa chỉ cổng riêng (truy cập bằng lệnh IN/OUT); Memory-mapped I/O ánh xạ thanh ghi thiết bị vào cùng không gian địa chỉ RAM (dùng lệnh đọc/ghi bộ nhớ thông thường)."
      ],
      answer: 3,
      explanation: "Port-mapped I/O tách biệt không gian cổng I/O (8-bit 00h–FFh hoặc 16-bit 0000h–FFFFh) với lệnh IN/OUT; Memory-mapped I/O gộp thanh ghi thiết bị vào không gian địa chỉ bộ nhớ."
    },
    {
      id: 141, chapter: 5, group: 3,
      question: "Chu trình truyền dữ liệu bằng DMA (4 bước trong slide Chương 5) diễn ra theo thứ tự nào?",
      options: [
        "Người dùng nhấn phím -> DMAC in dữ liệu ra màn hình.",
        "DMAC xóa sạch RAM -> CPU đọc đĩa bằng lệnh IN/OUT.",
        "CPU lập trình cho DMAC (địa chỉ RAM, số byte, chiều truyền) -> DMAC gửi yêu cầu đọc/ghi tới bộ điều khiển đĩa -> Bộ điều khiển đĩa chuyển dữ liệu trực tiếp vào RAM theo từng từ -> Khi xong, DMAC phát ngắt (Interrupt) báo CPU.",
        "Đĩa cứng tự gửi dữ liệu vào thanh ghi PC -> CPU tự copy từng byte vào RAM -> BIOS phát ngắt."
      ],
      answer: 2,
      explanation: "4 bước DMA: (1) CPU cấu hình DMAC; (2) DMAC yêu cầu controller đọc dữ liệu; (3) Dữ liệu truyền trực tiếp từ controller vào RAM qua bus; (4) Hoàn tất, DMAC gửi 1 ngắt cho CPU."
    },
    {
      id: 142, chapter: 5, group: 1,
      question: "4 tầng của phần mềm quản lý vào/ra (I/O Software Layers) theo thứ tự từ gần phần cứng nhất lên gần người dùng nhất là gì?",
      options: [
        "Phần mềm mức người dùng -> Device Drivers -> Interrupt Handlers -> Phần mềm độc lập thiết bị.",
        "Device Drivers -> Interrupt Handlers -> Phần mềm mức người dùng -> Phần mềm độc lập thiết bị.",
        "Trình xử lý ngắt (Interrupt Handlers) -> Trình điều khiển thiết bị (Device Drivers) -> Phần mềm I/O độc lập thiết bị -> Phần mềm I/O mức người dùng.",
        "BIOS -> Shell -> Interrupt Handlers -> DMA."
      ],
      answer: 2,
      explanation: "4 tầng phần mềm I/O từ dưới lên: (1) Interrupt handlers; (2) Device drivers; (3) Device-independent OS software; (4) User-level I/O software."
    },
    {
      id: 143, chapter: 5, group: 2,
      question: "So sánh 3 kỹ thuật thực hiện I/O: Programmed I/O (thăm dò), Interrupt-driven I/O (dùng ngắt) và DMA I/O:",
      options: [
        "Interrupt-driven không cần dùng bộ điều khiển thiết bị.",
        "Programmed I/O giữ CPU bận liên tục (busy-waiting) để kiểm tra trạng thái và copy từng byte; Interrupt-driven giải phóng CPU lúc thiết bị bận nhưng vẫn ngắt mỗi byte; DMA chỉ ngắt CPU đúng 1 lần sau khi chuyển xong cả khối.",
        "DMA tốn nhiều thời gian CPU nhất trong 3 kỹ thuật.",
        "Programmed I/O nhanh nhất và không tốn CPU."
      ],
      answer: 1,
      explanation: "Programmed I/O lãng phí CPU ở vòng lặp chờ; Interrupt-driven vẫn tốn ngắt cho từng byte/từ; DMA hiệu quả nhất cho khối dữ liệu lớn."
    },
    {
      id: 144, chapter: 5, group: 3,
      question: "(Mục 5.5 Chương 5) Trong chế độ hiển thị văn bản (Text Mode) chuẩn 80 cột × 25 dòng của Video Adapter, kích thước bộ nhớ hiển thị cần dùng là bao nhiêu byte và mỗi ô ký tự gồm những thông tin gì?",
      options: [
        "8,000 bytes; mỗi ký tự chiếm 4 bytes RGB.",
        "2,000 bytes; mỗi ký tự chiếm 1 byte mã ASCII.",
        "512 bytes; chứa trong boot sector.",
        "4,000 bytes (địa chỉ 0–3999); mỗi ký tự chiếm 2 bytes: byte thấp chứa mã ASCII, byte cao chứa thuộc tính màu sắc."
      ],
      answer: 3,
      explanation: "80 × 25 = 2,000 ô ký tự. Mỗi ô cần 2 bytes (byte thấp: mã ASCII, byte cao: màu nền/chữ), tổng cộng 2000 × 2 = 4,000 bytes."
    },
    {
      id: 145, chapter: 5, group: 4,
      question: "Trong chế độ đồ họa (Graphic Mode) với độ phân giải 800 × 600 điểm ảnh, dung lượng bộ nhớ hiển thị (Display Memory) tối thiểu cần thiết cho chế độ 256 màu (1 byte/pixel) và 16 triệu màu RGB (3 bytes/pixel) lần lượt là bao nhiêu?",
      options: [
        "256 màu: 60,000 bytes; 16 triệu màu: 180,000 bytes.",
        "256 màu: 960,000 bytes; 16 triệu màu: 2,880,000 bytes.",
        "256 màu: 480,000 bytes (~469 KB); 16 triệu màu: 1,440,000 bytes (~1.37 MB).",
        "256 màu: 4,000 bytes; 16 triệu màu: 480,000 bytes."
      ],
      answer: 2,
      explanation: "Tổng số pixel = 800 × 600 = 480,000 pixel. Với 256 màu (1 B/pixel) cần 480,000 bytes; với 16M màu RGB (3 B/pixel) cần 480,000 × 3 = 1,440,000 bytes."
    },
    {
      id: 146, chapter: 5, group: 2,
      question: "3 thành phần thời gian cấu thành tổng thời gian đọc/ghi một khối dữ liệu trên đĩa cứng từ (Magnetic Disk) theo slide Chương 5 là gì?",
      options: [
        "Thời gian khởi động BIOS + Thời gian chạy Shell.",
        "Thời gian biên dịch + Thời gian liên kết + Thời gian nạp.",
        "Trễ xử lý + Trễ hàng đợi + Trễ lan truyền.",
        "Thời gian tìm track (Seek Time) + Thời gian trễ quay đến đúng sector (Rotational Latency) + Thời gian truyền dữ liệu (Transfer Time)."
      ],
      answer: 3,
      explanation: "Để đọc/ghi đĩa từ cần: (1) Seek time (di chuyển đầu đọc tới cylinder); (2) Rotational latency (đợi sector quay tới đầu đọc); (3) Transfer time (đọc/ghi dữ liệu)."
    },
    {
      id: 147, chapter: 5, group: 3,
      question: "3 giai đoạn định dạng một đĩa cứng từ mới (Formatting) theo đúng trình tự từ mức phần cứng đến mức hệ thống tệp là gì?",
      options: [
        "Định dạng cấp thấp (Low-level format tạo sector, preamble, ECC) -> Phân vùng đĩa (Partitioning ghi MBR & partition table) -> Định dạng cấp cao (High-level format tạo hệ thống file FAT/NTFS/EXT).",
        "Chỉ cần 1 bước định dạng cấp cao duy nhất cho mọi đĩa trắng.",
        "Phân vùng đĩa -> Định dạng cấp cao -> Định dạng cấp thấp.",
        "Định dạng cấp cao -> Định dạng cấp thấp -> Phân vùng đĩa."
      ],
      answer: 0,
      explanation: "Trình tự chuẩn: Low-level format (chia track/sector vật lý) -> Partitioning (chia ổ logic, ghi MBR) -> High-level format (tạo cấu trúc file system)."
    },
    {
      id: 148, chapter: 5, group: 4,
      question: "(Ví dụ Slide Chương 5) Đầu đọc đĩa đang ở cylinder 11. Hàng đợi yêu cầu truy xuất các cylinder lần lượt là: 1, 36, 16, 34, 9, 12. Nếu dùng thuật toán lập lịch đầu đọc FCFS (First-Come First-Served), tổng số cylinder đầu đọc phải di chuyển là bao nhiêu?",
      options: [
        "111 cylinders",
        "60 cylinders",
        "95 cylinders",
        "61 cylinders"
      ],
      answer: 0,
      explanation: "FCFS phục vụ đúng thứ tự đến: |11-1| + |1-36| + |36-16| + |16-34| + |34-9| + |9-12| = 10 + 35 + 20 + 18 + 25 + 3 = 111 cylinders."
    },
    {
      id: 149, chapter: 5, group: 4,
      question: "(Ví dụ Slide Chương 5) Với cùng vị trí đầu đọc tại 11 và hàng đợi 1, 36, 16, 34, 9, 12, nếu dùng thuật toán SSF (Shortest Seek First - ưu tiên yêu cầu gần nhất), tổng quãng đường di chuyển theo kết quả trong slide Chương 5 là bao nhiêu?",
      options: [
        "35 cylinders",
        "61 cylinders",
        "111 cylinders",
        "120 cylinders"
      ],
      answer: 1,
      explanation: "SSF chọn yêu cầu gần vị trí hiện tại nhất (trong ví dụ slide Chương 5, tổng quãng đường SSF đạt 61 cylinders, giảm gần một nửa so với 111 của FCFS)."
    },
    {
      id: 150, chapter: 5, group: 4,
      question: "(Ví dụ Slide Chương 5) Với đầu đọc ở 11, hàng đợi 1, 36, 16, 34, 9, 12, nếu chạy thuật toán Thang máy (Elevator) với bit hướng ban đầu đi LÊN (UP), thứ tự phục vụ và tổng số cylinder di chuyển là bao nhiêu?",
      options: [
        "Thứ tự 12 -> 16 -> 34 -> 36 -> 9 -> 1; tổng di chuyển = 60 cylinders.",
        "Thứ tự 1 -> 9 -> 12 -> 16 -> 34 -> 36; tổng di chuyển = 111 cylinders.",
        "Thứ tự 36 -> 34 -> 16 -> 12 -> 9 -> 1; tổng di chuyển = 61 cylinders.",
        "Thứ tự 9 -> 1 -> 12 -> 16 -> 34 -> 36; tổng di chuyển = 45 cylinders."
      ],
      answer: 0,
      explanation: "Đi UP từ 11: phục vụ 12, 16, 34, 36 (hết yêu cầu phía trên -> đổi hướng DOWN): phục vụ 9, 1. Tổng = (36 - 11) + (36 - 1) = 25 + 35 = 60 cylinders."
    },
    {
      id: 151, chapter: 5, group: 4,
      question: "(Bài tập Slide Chương 5) Đầu đọc ở cylinder 12, hàng đợi yêu cầu: 3, 38, 17, 26, 5. Tính tổng số cylinder di chuyển nếu lập lịch theo FCFS.",
      options: [
        "58 cylinders",
        "95 cylinders",
        "111 cylinders",
        "72 cylinders"
      ],
      answer: 1,
      explanation: "|12-3| + |3-38| + |38-17| + |17-26| + |26-5| = 9 + 35 + 21 + 9 + 21 = 95 cylinders."
    },
    {
      id: 152, chapter: 5, group: 4,
      question: "(Bài tập Slide Chương 5) Đầu đọc ở cylinder 16, hàng đợi yêu cầu: 4, 8, 33, 39, 17, 2. Nếu lập lịch theo thuật toán SSF (Shortest Seek First), thứ tự phục vụ và tổng số cylinder di chuyển là bao nhiêu?",
      options: [
        "Thứ tự 17 -> 8 -> 4 -> 2 -> 33 -> 39; tổng = 53 cylinders.",
        "Thứ tự 4 -> 8 -> 33 -> 39 -> 17 -> 2; tổng = 90 cylinders.",
        "Thứ tự 17 -> 33 -> 39 -> 8 -> 4 -> 2; tổng = 60 cylinders.",
        "Thứ tự 8 -> 4 -> 2 -> 17 -> 33 -> 39; tổng = 51 cylinders."
      ],
      answer: 0,
      explanation: "Từ 16: gần nhất là 17 (+1); từ 17: |17-8|=9 < |17-33|=16 nên đi 8 (+9) -> 4 (+4) -> 2 (+2) -> 33 (+31) -> 39 (+6). Tổng = 1 + 9 + 4 + 2 + 31 + 6 = 53 cylinders."
    },
    {
      id: 153, chapter: 5, group: 4,
      question: "(Bài tập Slide Chương 5) Vẫn hàng đợi 4, 8, 33, 39, 17, 2 nhưng đầu đọc ban đầu ở cylinder 36. Nếu chạy SSF, thứ tự phục vụ và tổng quãng đường di chuyển là bao nhiêu?",
      options: [
        "Thứ tự 33 -> 17 -> 8 -> 4 -> 2 -> 39; tổng = 71 cylinders.",
        "Thứ tự 17 -> 8 -> 4 -> 2 -> 33 -> 39; tổng = 71 cylinders.",
        "Thứ tự 33 -> 39 -> 17 -> 8 -> 4 -> 2; tổng = 46 cylinders.",
        "Thứ tự 39 -> 33 -> 17 -> 8 -> 4 -> 2; tổng = 40 cylinders."
      ],
      answer: 3,
      explanation: "Từ 36: |36-39|=3 bằng |36-33|=3! Nếu chọn 39 trước: 36->39(3)->33(6)->17(16)->8(9)->4(4)->2(2) = 40 cylinders (còn nếu chọn 33 trước thì 36->33(3)->39(6)->17(22)... = 46). Cách 39 trước cho quãng đường ngắn hơn (40)."
    },
    {
      id: 154, chapter: 5, group: 4,
      question: "(Bài tập Slide Chương 5) Đầu đọc ở cylinder 14, hàng đợi: 6, 4, 28, 32, 17, 9. Nếu chạy thuật toán Thang máy (Elevator) với hướng ban đầu đi LÊN (UP), tổng số cylinder di chuyển là bao nhiêu?",
      options: [
        "60 cylinders",
        "46 cylinders (14 -> 17 -> 28 -> 32 -> 9 -> 6 -> 4)",
        "74 cylinders",
        "38 cylinders (14 -> 9 -> 6 -> 4 -> 17 -> 28 -> 32)"
      ],
      answer: 1,
      explanation: "Đi UP từ 14: 14 -> 17 -> 28 -> 32 (quay đầu) -> 9 -> 6 -> 4. Tổng = (32 - 14) + (32 - 4) = 18 + 28 = 46 cylinders."
    },
    {
      id: 155, chapter: 5, group: 4,
      question: "(Bài tập Slide Chương 5) Với cùng đầu đọc ở 14 và hàng đợi 6, 4, 28, 32, 17, 9, nếu thuật toán Thang máy (Elevator) bắt đầu đi XUỐNG (DOWN), tổng số cylinder di chuyển là bao nhiêu?",
      options: [
        "52 cylinders",
        "46 cylinders",
        "38 cylinders (14 -> 9 -> 6 -> 4 -> 17 -> 28 -> 32)",
        "28 cylinders"
      ],
      answer: 2,
      explanation: "Đi DOWN từ 14: 14 -> 9 -> 6 -> 4 (quay đầu) -> 17 -> 28 -> 32. Tổng = (14 - 4) + (32 - 4) = 10 + 28 = 38 cylinders."
    },
    {
      id: 156, chapter: 5, group: 1,
      question: "Nhược điểm tiềm ẩn của thuật toán lập lịch đầu đọc SSF (Shortest Seek First) so với thuật toán Thang máy (Elevator) là gì?",
      options: [
        "SSF có thể gây 'đói' (starvation) cho các yêu cầu nằm ở các cylinder ngoài rìa nếu liên tục có yêu cầu mới gần vị trí đầu đọc hiện tại; Thang máy đảm bảo công bằng hơn nhờ quét có hướng.",
        "SSF luôn di chuyển nhiều hơn FCFS.",
        "SSF chỉ chạy được trên đĩa mềm.",
        "Thang máy không cần bit hướng UP/DOWN."
      ],
      answer: 0,
      explanation: "SSF thiên vị các track ở gần đầu đọc nên track ở xa có thể bị trì hoãn lâu; thuật toán Thang máy quét qua lại đảm bảo mọi yêu cầu đều được phục vụ trong 1 chu kỳ."
    },
    {
      id: 157, chapter: 5, group: 2,
      question: "Trong phần mềm I/O độc lập thiết bị (Device-independent I/O software), nhiệm vụ nào sau đây thuộc về tầng này?",
      options: [
        "Hiển thị cửa sổ ứng dụng cho người dùng.",
        "Gửi trực tiếp xung điện áp tới mô-tơ quay đĩa của từng hãng cụ thể.",
        "Đặt tên thiết bị đồng nhất, bảo vệ thiết bị, cung cấp kích thước khối đồng nhất, cấp phát bộ đệm (buffering) và báo lỗi chung.",
        "Lưu thanh ghi PC khi xảy ra ngắt cứng."
      ],
      answer: 2,
      explanation: "Tầng độc lập thiết bị cung cấp giao diện thống nhất (đặt tên, buffering, kích thước block chuẩn, kiểm tra quyền) cho tầng trên."
    },
    {
      id: 158, chapter: 5, group: 2,
      question: "Chức năng chính của Trình điều khiển thiết bị (Device Driver) là gì?",
      options: [
        "Lập lịch tiến trình trên CPU theo thuật toán Round-Robin.",
        "Quản lý bảng đoạn SCB trong bộ nhớ.",
        "Phân giải tên miền DNS.",
        "Chứa toàn bộ mã lệnh đặc thù cho từng loại thiết bị/hãng sản xuất, nhận yêu cầu trừu tượng từ OS và dịch thành chuỗi lệnh ghi vào thanh ghi của bộ điều khiển (controller)."
      ],
      answer: 3,
      explanation: "Mỗi loại controller cần một Device Driver tương ứng để che giấu sự khác biệt phần cứng và giao tiếp trực tiếp với các thanh ghi thiết bị."
    },
    {
      id: 159, chapter: 5, group: 1,
      question: "Lợi ích của việc dùng Bộ đệm (Buffering) trong quản lý vào/ra là gì?",
      options: [
        "Làm giảm dung lượng ổ đĩa cứng xuống một nửa.",
        "Biến thiết bị ký tự thành thiết bị đồ họa.",
        "Loại bỏ hoàn toàn nhu cầu dùng bộ điều khiển thiết bị.",
        "Điều hòa sự chênh lệch tốc độ giữa thiết bị tạo dữ liệu và thiết bị tiêu thụ dữ liệu, hỗ trợ truyền theo khối và giảm số lần thao tác trực tiếp trên thiết bị chậm."
      ],
      answer: 3,
      explanation: "Buffering lưu tạm dữ liệu trong RAM khi truyền giữa thiết bị tốc độ khác nhau (hoặc kích thước gói khác nhau), giúp hệ thống hoạt động mượt mà hơn."
    },
    {
      id: 160, chapter: 5, group: 3,
      question: "Trong chuẩn địa chỉ cổng vào/ra của kiến trúc x86, không gian cổng I/O 8-bit và 16-bit có dải địa chỉ lần lượt là bao nhiêu?",
      options: [
        "8-bit: 3B0h – 3DFh; 16-bit: 10A2h – 34B4h.",
        "8-bit: 0 – 511; 16-bit: 0 – 4095.",
        "8-bit: 00h – FFh; 16-bit: 0000h – FFFFh.",
        "8-bit: 00h – 7Fh; 16-bit: 0000h – 7FFFh."
      ],
      answer: 2,
      explanation: "Slide Chương 5 nêu rõ địa chỉ cổng I/O có độ dài 8-bit (00h–FFh) hoặc 16-bit (0000h–FFFFh)."
    },
    {
      id: 161, chapter: 5, group: 2,
      question: "Trong ví dụ định dạng đĩa mức thấp (Low-level formatting), mỗi sector trên track ngoài phần dữ liệu (thường 512 bytes) còn có phần Preamble và ECC. Phần ECC (Error-Correcting Code) dùng để làm gì?",
      options: [
        "Điều khiển tốc độ quay của trục đĩa.",
        "Phát hiện và sửa các lỗi bit nhỏ xảy ra khi đọc/ghi dữ liệu trên bề mặt từ tính của đĩa.",
        "Đếm số lần người dùng mở tệp tin.",
        "Lưu tên hệ điều hành cài trên máy."
      ],
      answer: 1,
      explanation: "ECC ở cuối mỗi sector lưu mã kiểm tra sửa lỗi giúp phát hiện/khôi phục sai sót vật lý khi đọc đĩa từ."
    },
    {
      id: 162, chapter: 5, group: 1,
      question: "Trong quá trình phân vùng đĩa (Partitioning), Sector đầu tiên của đĩa (Sector 0) chứa cấu trúc dữ liệu quan trọng nào?",
      options: [
        "Toàn bộ nhân của hệ điều hành Linux.",
        "Bộ nhớ hiển thị 80×25 của màn hình.",
        "MBR (Master Boot Record) gồm mã khởi động và Bảng phân vùng (Partition Table) mô tả vị trí bắt đầu và kích thước các phân vùng.",
        "Bảng trang PCB của tiến trình đang chạy."
      ],
      answer: 2,
      explanation: "Sector 0 chứa MBR (chương trình boot nhỏ) và Partition Table ghi thông tin các phân vùng (và đánh dấu phân vùng active)."
    },
    {
      id: 163, chapter: 5, group: 4,
      question: "Một đĩa cứng quay ở tốc độ 7,200 vòng/phút (RPM). Thời gian quay hết 1 vòng là bao nhiêu ms và độ trễ quay trung bình (Average Rotational Latency = 1/2 vòng) xấp xỉ bao nhiêu?",
      options: [
        "1 vòng ≈ 10.00 ms; Độ trễ quay trung bình ≈ 5.00 ms.",
        "1 vòng ≈ 5.56 ms; Độ trễ quay trung bình ≈ 2.78 ms.",
        "1 vòng ≈ 16.67 ms; Độ trễ quay trung bình ≈ 8.33 ms.",
        "1 vòng ≈ 8.33 ms; Độ trễ quay trung bình ≈ 4.17 ms."
      ],
      answer: 3,
      explanation: "7,200 vòng/60 giây = 120 vòng/giây => 1 vòng mất 1000 / 120 ≈ 8.33 ms. Trung bình đầu đọc chờ 1/2 vòng ≈ 4.17 ms."
    },
    {
      id: 164, chapter: 5, group: 2,
      question: "Trong kỹ thuật Spooling (ví dụ đối với máy in dùng chung cho nhiều tiến trình), hệ điều hành làm gì để tránh các tiến trình in đè ký tự lên nhau?",
      options: [
        "Bắt tất cả tiến trình tạm dừng vô hạn.",
        "Gửi dữ liệu in trực tiếp vào bộ nhớ màn hình 3B0h–3DFh.",
        "Nén tất cả tài liệu thành 1 trang duy nhất.",
        "Ghi đầu ra in ấn của từng tiến trình vào các tệp đệm (spool files) trên đĩa, sau đó một tiến trình nền (daemon) lần lượt gửi từng tệp hoàn chỉnh ra máy in."
      ],
      answer: 3,
      explanation: "Spooling ảo hóa thiết bị độc quyền (máy in) bằng cách xếp hàng các tệp đầu ra trên đĩa rồi in tuần tự từng job."
    },
    {
      id: 165, chapter: 5, group: 3,
      question: "Trong 10 bước xử lý ngắt ở phần mềm (Slide Chương 5), tại sao bước đầu tiên trình xử lý ngắt phải lưu tất cả các thanh ghi chưa được phần cứng tự động lưu?",
      options: [
        "Để bảo toàn nguyên vẹn trạng thái tính toán của tiến trình đang chạy dở trước khi chạy mã xử lý ngắt.",
        "Để xóa sạch dữ liệu của tiến trình cũ.",
        "Để chuyển CPU về chế độ User Mode.",
        "Để thay đổi kích thước sector đĩa từ."
      ],
      answer: 0,
      explanation: "Trình xử lý ngắt sẽ sử dụng các thanh ghi CPU trong quá trình chạy, nên cần cất giữ trạng thái thanh ghi của tiến trình bị ngắt để sau đó khôi phục chính xác."
    },
    {
      id: 166, chapter: 5, group: 2,
      question: "Trong cấu trúc bộ điều khiển màn hình (Video Adapter), dải địa chỉ cổng 3B0h–3DFh dùng để làm gì?",
      options: [
        "Lưu toàn bộ mã nguồn hệ điều hành.",
        "Điều khiển các thanh ghi của Video Controller (chế độ hiển thị, vị trí con trỏ...).",
        "Định tuyến gói tin IPv6.",
        "Cấp phát địa chỉ cho ổ đĩa CD-ROM."
      ],
      answer: 1,
      explanation: "Slide mục 5.5 Chương 5 ghi nhận dải cổng I/O 3B0h–3DFh được dùng cho bộ điều khiển hiển thị (Video Controller)."
    },
    {
      id: 167, chapter: 5, group: 1,
      question: "Ưu điểm chính của Memory-mapped I/O so với Port-mapped I/O là gì?",
      options: [
        "Có thể dùng mọi lệnh truy cập bộ nhớ thông thường để đọc/ghi thiết bị, tận dụng cơ chế bảo vệ bộ nhớ ảo (không cần lệnh đặc biệt IN/OUT).",
        "Chỉ cần 1 dây dẫn vật lý duy nhất.",
        "Không tốn bất kỳ địa chỉ nào trong không gian bộ nhớ.",
        "Tốc độ ổ đĩa cứng tự động tăng gấp 5 lần."
      ],
      answer: 0,
      explanation: "Memory-mapped I/O cho phép lập trình viên/driver dùng tập lệnh bộ nhớ phong phú và tận dụng cơ chế bảo vệ phân trang của MMU."
    },
    {
      id: 168, chapter: 5, group: 4,
      question: "Trong chế độ Text Mode 80 × 25, byte đầu tiên (offset 0) và byte thứ hai (offset 1) trong bộ nhớ màn hình lưu thông tin cho ô ở góc trên cùng bên trái (dòng 0, cột 0) lần lượt là gì?",
      options: [
        "Cả 2 byte đều lưu mã ASCII của cùng 1 ký tự.",
        "Offset 0: tọa độ X; Offset 1: tọa độ Y.",
        "Offset 0: mã ASCII của ký tự; Offset 1: thuộc tính màu sắc (nền & chữ) của ký tự đó.",
        "Offset 0: màu sắc; Offset 1: mã ASCII."
      ],
      answer: 2,
      explanation: "Mỗi ô ký tự chiếm 2 byte liên tiếp: byte thấp (chẵn) chứa mã ASCII, byte cao (lẻ) chứa byte thuộc tính màu."
    },
    {
      id: 169, chapter: 5, group: 3,
      question: "Khoảng thời gian 'Seek Time' (thời gian tìm track) khi đọc dữ liệu ở hai track liền kề nhau so với di chuyển ngẫu nhiên trên đĩa từ hiện đại thường vào khoảng bao nhiêu (theo slide Chương 5)?",
      options: [
        "Khoảng ~1 ms cho 2 track liền kề và 5–10 ms cho di chuyển ngẫu nhiên.",
        "Khoảng 100 giây cho mỗi track.",
        "Luôn bằng 0 ms vì đầu đọc không di chuyển.",
        "Khoảng 1 nanosecond (giống thanh ghi CPU)."
      ],
      answer: 0,
      explanation: "Slide mục 5.5 nêu thông số điển hình: seek time ~1 ms (kề nhau) và 5–10 ms (ngẫu nhiên); rotational latency 5–10 ms."
    },
    {
      id: 170, chapter: 5, group: 1,
      question: "Nếu một tiến trình liên tục dùng Programmed I/O (vòng lặp `while (busy);`) để in chuỗi 8 ký tự `\"ABCDEFGH\"` ra máy in chậm chạp, nhược điểm lớn nhất xảy ra với hệ thống là gì?",
      options: [
        "Tất cả tệp tin trên ổ cứng bị xóa.",
        "CPU bị chiếm dụng hoàn toàn trong vòng lặp chờ (busy-waiting), không làm được việc có ích cho các tiến trình khác.",
        "Dữ liệu bị ghi đè vào vùng nhớ BIOS.",
        "Máy in bị đảo ngược thứ tự các chữ cái thành HGFEDCBA."
      ],
      answer: 1,
      explanation: "Busy-waiting trong Programmed I/O lãng phí hàng triệu chu kỳ CPU chỉ để kiểm tra cờ sẵn sàng của thiết bị I/O chậm."
    },
    {
      id: 171, chapter: 6, group: 1,
      question: "3 yêu cầu cơ bản thúc đẩy sự ra đời của Hệ thống quản lý tệp (File System) thay vì chỉ dùng bộ nhớ trong của tiến trình là gì?",
      options: [
        "Để giảm tốc độ quay của đĩa cứng xuống còn 100 RPM.",
        "Cần lưu trữ lượng thông tin cực lớn, thông tin phải tồn tại bền vững sau khi tiến trình kết thúc/tắt máy, và nhiều tiến trình có thể truy cập đồng thời cùng một dữ liệu.",
        "Để thay thế hoàn toàn bộ nhớ RAM và CPU.",
        "Chỉ để làm đẹp biểu tượng thư mục trên màn hình."
      ],
      answer: 1,
      explanation: "Slide Chương 6 nêu 3 nhu cầu cốt lõi: dung lượng lưu trữ lớn, tính bền vững (persistence) độc lập với vòng đời tiến trình, và khả năng chia sẻ đồng thời."
    },
    {
      id: 172, chapter: 6, group: 2,
      question: "3 kiểu cấu trúc tệp tin phổ biến được hệ điều hành hỗ trợ (mục 6.1 Chương 6) là gì?",
      options: [
        "Cấu trúc phân trang, cấu trúc phân đoạn và cấu trúc DMA.",
        "Dãy các byte không cấu trúc (Unstructured byte sequence), Dãy các bản ghi có độ dài cố định (Fixed-length records), và Cấu trúc cây gồm các bản ghi độ dài thay đổi (Tree of records).",
        "Cấu trúc tròn, cấu trúc vuông và cấu trúc tam giác.",
        "Chỉ có duy nhất cấu trúc văn bản thuần ASCII."
      ],
      answer: 1,
      explanation: "3 cấu trúc file: dãy byte (như UNIX/Windows), dãy bản ghi cố định, và cây bản ghi tìm theo khóa (thường dùng trên Mainframe)."
    },
    {
      id: 173, chapter: 6, group: 2,
      question: "4 loại tệp tin cơ bản trong hệ thống UNIX/Linux theo slide Chương 6 gồm những loại nào?",
      options: [
        "Tệp RAM, Tệp CPU, Tệp Cache và Tệp BIOS.",
        "Tệp thông thường (Regular files), Thư mục (Directories), Tệp đặc biệt ký tự (Character special files), và Tệp đặc biệt khối (Block special files).",
        "Tệp Word, Tệp Excel, Tệp PDF và Tệp MP3.",
        "Tệp FAT-12, FAT-16, FAT-32 và NTFS."
      ],
      answer: 1,
      explanation: "Ngoài tệp thường (văn bản/nhị phân) và thư mục, UNIX coi thiết bị I/O là các tệp đặc biệt (character special cho I/O tuần tự và block special cho đĩa)."
    },
    {
      id: 174, chapter: 6, group: 2,
      question: "Sự khác nhau giữa hai phương thức truy cập tệp: Truy cập tuần tự (Sequential Access) và Truy cập trực tiếp / ngẫu nhiên (Direct / Random Access) là gì?",
      options: [
        "Truy cập tuần tự đọc/ghi các byte hoặc bản ghi lần lượt từ đầu đến cuối; Truy cập trực tiếp cho phép nhảy tới bất kỳ vị trí byte/bản ghi nào bằng thao tác Seek.",
        "Hai phương thức này hoàn toàn giống nhau.",
        "Truy cập tuần tự chỉ đọc được tệp ảnh; Truy cập trực tiếp chỉ đọc được tệp âm thanh.",
        "Truy cập trực tiếp bắt buộc phải đọc lại từ byte 0 mỗi lần."
      ],
      answer: 0,
      explanation: "Sequential access đọc theo thứ tự liên tiếp (như băng từ), còn Direct access cho phép đặt con trỏ tệp (Seek) tới vị trí bất kỳ ngay lập tức."
    },
    {
      id: 175, chapter: 6, group: 1,
      question: "So sánh cách lưu trữ thông tin thuộc tính tệp trong mục thư mục (Directory Entry) giữa MS-DOS và Linux (EXT2/EXT3):",
      options: [
        "MS-DOS lưu đầy đủ tên tệp, thuộc tính, ngày giờ, kích thước và số hiệu khối đầu ngay trong Directory Entry; Linux chỉ lưu tên tệp và số hiệu i-node trong Directory Entry (thuộc tính nằm trong i-node).",
        "Cả MS-DOS và Linux đều không lưu kích thước tệp.",
        "MS-DOS không hỗ trợ thư mục nhiều cấp.",
        "MS-DOS dùng i-node; Linux lưu toàn bộ dữ liệu tệp vào trong tên thư mục."
      ],
      answer: 0,
      explanation: "Directory entry của MS-DOS chứa trực tiếp các thuộc tính tệp; còn UNIX/Linux tách riêng: directory entry chỉ ánh xạ (tên tệp -> số i-node), mọi thuộc tính nằm ở bảng i-node."
    },
    {
      id: 176, chapter: 6, group: 2,
      question: "Sự khác nhau giữa Đường dẫn tuyệt đối (Absolute Path) và Đường dẫn tương đối (Relative Path) là gì?",
      options: [
        "Đường dẫn tuyệt đối không bao giờ chứa tên thư mục con.",
        "Đường dẫn tương đối luôn bắt đầu bằng dấu `/`.",
        "Đường dẫn tuyệt đối bắt đầu từ thư mục gốc (Root `/` hoặc `C:\\`); Đường dẫn tương đối tính từ thư mục làm việc hiện tại (Working Directory).",
        "Đường dẫn tuyệt đối chỉ dùng cho tệp ẩn; Đường dẫn tương đối chỉ dùng cho thư mục rỗng."
      ],
      answer: 2,
      explanation: "Đường dẫn tuyệt đối xác định vị trí từ gốc cây thư mục; đường dẫn tương đối dựa vào vị trí thư mục hiện hành (có thể dùng `.` và `..`)."
    },
    {
      id: 177, chapter: 6, group: 3,
      question: "Trong bố cục chuẩn của một phân vùng hệ thống tệp trên đĩa (Disk Layout), thành phần 'Superblock' dùng để lưu trữ thông tin gì?",
      options: [
        "Siêu dữ liệu mô tả toàn bộ hệ thống tệp: loại hệ thống tệp, số lượng block, vị trí bảng i-node/FAT, danh sách block trống...",
        "Bảng định tuyến mạng OSPF.",
        "Nội dung văn bản của tệp tin cuối cùng vừa tạo.",
        "Mã BIOS để khởi động màn hình."
      ],
      answer: 0,
      explanation: "Sau MBR và Boot block là Superblock, chứa các thông số quản lý quan trọng nhất của phân vùng hệ thống tệp."
    },
    {
      id: 178, chapter: 6, group: 1,
      question: "Ưu điểm và nhược điểm chính của phương pháp Cấp phát liên tục (Contiguous Allocation) trong lưu trữ tệp là gì?",
      options: [
        "Ưu điểm: rất đơn giản và tốc độ đọc tuần tự/trực tiếp cực nhanh (chỉ cần biết block đầu và độ dài); Nhược điểm: phải biết trước kích thước tệp và gây phân mảnh ngoài khi xóa/sửa.",
        "Ưu điểm: mỗi tệp chỉ chiếm 1 byte trên đĩa.",
        "Ưu điểm: không bao giờ gây phân mảnh ngoài; Nhược điểm: tốc độ đọc chậm nhất trong các phương pháp.",
        "Nhược điểm: không thể đọc được tệp theo thứ tự tuần tự."
      ],
      answer: 0,
      explanation: "Contiguous allocation cấp các block liền kề nhau nên đọc rất nhanh (như CD-ROM/DVD), nhưng khó mở rộng tệp và dễ phân mảnh ngoài."
    },
    {
      id: 179, chapter: 6, group: 1,
      question: "Nhược điểm lớn nhất của phương pháp Cấp phát theo danh sách liên kết trên đĩa (Linked-list Allocation - mỗi block chứa con trỏ trỏ tới block kế tiếp) là gì?",
      options: [
        "Không thể mở rộng kích thước tệp sau khi tạo.",
        "Gây phân mảnh ngoài rất nghiêm trọng.",
        "Không hỗ trợ lưu trữ các tệp lớn hơn 512 bytes.",
        "Truy cập ngẫu nhiên (trực tiếp) rất chậm (phải duyệt tuần tự qua từng block trên đĩa) và con trỏ chiếm một phần dung lượng của mỗi block (làm phần dữ liệu không còn là lũy thừa của 2)."
      ],
      answer: 3,
      explanation: "Dù không bị phân mảnh ngoài, Linked-list trên đĩa khiến thao tác Seek rất chậm và con trỏ phá vỡ kích thước dữ liệu chẵn lũy thừa 2 của block."
    },
    {
      id: 180, chapter: 6, group: 1,
      question: "Phương pháp Cấp phát dùng bảng FAT trong bộ nhớ (Linked-list using a table in memory) khắc phục nhược điểm của danh sách liên kết thuần túy bằng cách nào?",
      options: [
        "Xóa bỏ hoàn toàn các thư mục trên đĩa.",
        "Rút toàn bộ các con trỏ liên kết block ra khỏi dữ liệu trên đĩa để tập trung vào một bảng FAT nạp trong RAM, giúp tra cứu chuỗi block cực nhanh và giữ nguyên toàn bộ kích thước block cho dữ liệu.",
        "Chuyển toàn bộ dữ liệu tệp tin vào thanh ghi CPU.",
        "Cấm mọi tệp tin có quá 2 block."
      ],
      answer: 1,
      explanation: "Đưa bảng liên kết (FAT) vào RAM cho phép tìm bất kỳ block nào của tệp chỉ bằng thao tác trên bộ nhớ chính mà không cần đọc đĩa từng chặng."
    },
    {
      id: 181, chapter: 6, group: 4,
      question: "(Ví dụ Slide Chương 6) Trong bảng FAT trong bộ nhớ, chuỗi liên kết của File A bắt đầu tại block 4: FAT[4]=7, FAT[7]=2, FAT[2]=10, FAT[10]=12, FAT[12]=-1. Thứ tự các block chứa dữ liệu của File A là gì?",
      options: [
        "4 -> 2 -> 7 -> 10 -> 12",
        "12 -> 10 -> 2 -> 7 -> 4",
        "4 -> 7 -> 2 -> 10 -> 12",
        "4 -> 5 -> 6 -> 7 -> 8"
      ],
      answer: 2,
      explanation: "Lần theo con trỏ trong bảng FAT bắt đầu từ 4: 4 -> 7 -> 2 -> 10 -> 12 (-1 là ký hiệu kết thúc tệp EOF)."
    },
    {
      id: 182, chapter: 6, group: 4,
      question: "(Ví dụ Slide Chương 6) Tiếp ví dụ bảng FAT trên, File B bắt đầu tại block 6 với FAT[6]=3, FAT[3]=11, FAT[11]=14, FAT[14]=-1. Nếu mỗi block có kích thước 4 KB, tổng dung lượng tối đa dữ liệu của File B có thể chứa là bao nhiêu?",
      options: [
        "16 KB (4 blocks × 4 KB)",
        "20 KB (5 blocks × 4 KB)",
        "24 KB (6 blocks × 4 KB)",
        "12 KB (3 blocks × 4 KB)"
      ],
      answer: 0,
      explanation: "File B chiếm 4 blocks: 6, 3, 11, 14. Mỗi block 4 KB (toàn bộ 4 KB đều chứa dữ liệu vì con trỏ nằm ở FAT) => 4 × 4 KB = 16 KB."
    },
    {
      id: 183, chapter: 6, group: 1,
      question: "Nhược điểm chính của bảng FAT khi dung lượng ổ đĩa tăng lên rất lớn (hàng trăm GB / TB) là gì?",
      options: [
        "Bảng FAT chỉ lưu được tối đa 10 tệp tin.",
        "Toàn bộ bảng FAT phải nằm thường trực trong RAM với số mục tỷ lệ thuận với tổng số block của cả ổ đĩa, gây tốn rất nhiều bộ nhớ RAM.",
        "Bảng FAT không hỗ trợ truy cập trực tiếp tệp tin.",
        "Bảng FAT gây phân mảnh ngoài nghiêm trọng."
      ],
      answer: 1,
      explanation: "Với đĩa 1 TB và block 4 KB (~268 triệu block), bảng FAT sẽ khổng lồ và chiếm quá nhiều RAM ngay cả khi chỉ mở vài tệp."
    },
    {
      id: 184, chapter: 6, group: 1,
      question: "Cấu trúc Nút chỉ mục (i-node) trong UNIX/Linux khắc phục nhược điểm tốn RAM của bảng FAT bằng cách nào?",
      options: [
        "Xóa bỏ mọi thuộc tính ngày giờ và quyền truy cập của tệp.",
        "Lưu toàn bộ dữ liệu mọi tệp vào trong 1 bảng duy nhất nạp lúc khởi động.",
        "Mỗi tệp có một i-node riêng chứa thuộc tính và danh sách địa chỉ các block của chính tệp đó; hệ điều hành CHỈ cần nạp i-node của các tệp ĐANG MỞ vào RAM.",
        "Chỉ cho phép lưu tệp ở các block liên tiếp nhau."
      ],
      answer: 2,
      explanation: "Nhờ i-node tách riêng cho từng tệp, lượng RAM tiêu tốn chỉ tỷ lệ với số tệp đang mở thay vì tỷ lệ với tổng dung lượng toàn bộ ổ đĩa."
    },
    {
      id: 185, chapter: 6, group: 3,
      question: "Trong hệ thống tệp UNIX V7 (slide mục 6.5 Chương 6), mỗi mục trong thư mục (Directory Entry) chứa những trường nào và độ dài tối đa của tên tệp là bao nhiêu ký tự?",
      options: [
        "Chứa Tên tệp (tối đa 8 ký tự), phần mở rộng 3 ký tự và toàn bộ nội dung tệp.",
        "Chỉ chứa duy nhất ngày tạo tệp.",
        "Chứa Tên tệp (tối đa 14 ký tự, không chứa `/` và ký tự null) và Số hiệu i-node (2 bytes).",
        "Chứa Tên tệp tối đa 255 ký tự và địa chỉ MAC."
      ],
      answer: 2,
      explanation: "UNIX V7 dùng cấu trúc thư mục đơn giản: mỗi entry chỉ gồm i-node number (2 bytes) và filename (tối đa 14 bytes/ký tự, cấm `/` và `\\0`)."
    },
    {
      id: 186, chapter: 6, group: 3,
      question: "Trong hệ thống tệp MS-DOS, 3 phiên bản FAT-12, FAT-16 và FAT-32 khác nhau cơ bản ở thông số nào?",
      options: [
        "Số lượng ký tự tối đa trong mật khẩu người dùng.",
        "Độ phân giải màu sắc của màn hình.",
        "Số lượng chân cắm trên dây cáp ổ đĩa.",
        "Số bit dùng để đánh số địa chỉ mỗi mục trong bảng FAT (12 bit, 16 bit hoặc 32 bit), quyết định số lượng cluster tối đa quản lý được trên một phân vùng đĩa."
      ],
      answer: 3,
      explanation: "Độ rộng mục FAT (12, 16, 32 bit) giới hạn tổng số block/cluster tối đa trên phân vùng, từ đó quyết định dung lượng phân vùng lớn nhất hỗ trợ."
    },
    {
      id: 187, chapter: 6, group: 2,
      question: "Đơn vị cấp phát nhỏ nhất mà hệ thống tệp gán cho một tệp tin trên đĩa (gồm 1 hoặc một nhóm các sector liên tiếp, ví dụ 4 KB = 8 sectors) gọi là gì?",
      options: [
        "Page Fault",
        "Khối (Block) hoặc Cụm (Cluster)",
        "Thanh ghi Base",
        "Cylinder"
      ],
      answer: 1,
      explanation: "Hệ thống tệp gộp nhiều sector vật lý (512 B) thành một Block/Cluster (ví dụ 4 KB) để quản lý cấp phát hiệu quả hơn."
    },
    {
      id: 188, chapter: 6, group: 4,
      question: "Một hệ thống tệp dùng kích thước cluster = 4 KB (4096 bytes). Nếu lưu một tệp văn bản chỉ chứa đúng 100 bytes dữ liệu, tệp này chiếm thực tế bao nhiêu byte trên đĩa và phần lãng phí (phân mảnh trong) là bao nhiêu?",
      options: [
        "Chiếm 100 bytes; lãng phí 0 bytes.",
        "Chiếm 512 bytes; lãng phí 412 bytes.",
        "Chiếm 8,192 bytes; lãng phí 8,092 bytes.",
        "Chiếm 4,096 bytes (1 cluster); lãng phí 3,996 bytes."
      ],
      answer: 3,
      explanation: "Vì cluster là đơn vị cấp phát nhỏ nhất, tệp 100 B vẫn phải chiếm trọn 1 cluster 4,096 B, gây phân mảnh trong 4096 - 100 = 3,996 bytes."
    },
    {
      id: 189, chapter: 6, group: 2,
      question: "Thao tác nào sau đây là một trong các phép toán chuẩn trên Thư mục (Directory Operations) chứ KHÔNG phải phép toán trên nội dung tệp?",
      options: [
        "Seek, Read, Write",
        "First Fit, Best Fit",
        "Opendir, Readdir, Closedir, Link, Unlink",
        "Fetch, Execute"
      ],
      answer: 2,
      explanation: "Thao tác trên thư mục gồm Create, Delete, Opendir, Closedir, Readdir, Rename, Link (tạo liên kết), Unlink (gỡ liên kết)."
    },
    {
      id: 190, chapter: 6, group: 1,
      question: "Khi người dùng thực hiện thao tác `Link` (Hard link) tạo thêm một đường dẫn mới trỏ tới cùng một tệp tin trong UNIX/Linux, điều gì xảy ra ở mức cấu trúc thư mục và i-node?",
      options: [
        "Sao chép toàn bộ dữ liệu tệp sang một vùng đĩa mới hoàn toàn độc lập.",
        "Xóa bỏ tệp gốc ban đầu.",
        "Tạo một Directory Entry mới trỏ tới CÙNG số hiệu i-node của tệp cũ (và tăng bộ đếm liên kết link count trong i-node lên 1), không nhân bản dữ liệu tệp trên đĩa.",
        "Chuyển tệp sang phân vùng FAT-32."
      ],
      answer: 2,
      explanation: "Hard link giúp nhiều tên/thư mục khác nhau cùng chia sẻ một i-node duy nhất; dữ liệu chỉ bị xóa khỏi đĩa khi tất cả liên kết bị `Unlink` (link count = 0)."
    },
    {
      id: 191, chapter: 6, group: 2,
      question: "Hệ thống thư mục đa cấp (Hierarchical / Multi-level Directory Tree) có ưu điểm nổi bật nào so với hệ thống thư mục một cấp (Single-level)?",
      options: [
        "Giảm kích thước mỗi sector xuống còn 64 byte.",
        "Bắt buộc mọi tệp của mọi người dùng phải có tên khác nhau trên toàn máy.",
        "Không cần sử dụng đường dẫn tuyệt đối hay tương đối.",
        "Cho phép phân nhóm tệp theo cây thư mục logic và các tệp trùng tên có thể tồn tại bình thường ở các thư mục khác nhau."
      ],
      answer: 3,
      explanation: "Cây thư mục đa cấp giải quyết xung đột đặt tên (nhiều người dùng hoặc nhiều dự án có thể dùng chung tên tệp như `report.docx` ở các thư mục riêng)."
    },
    {
      id: 192, chapter: 6, group: 4,
      question: "Giả sử một i-node có 10 con trỏ trực tiếp (direct blocks) và 1 con trỏ gián tiếp cấp 1 (single indirect block). Biết kích thước mỗi block là 1 KB (1024 bytes) và mỗi địa chỉ block chiếm 4 bytes. Kích thước tệp tối đa có thể đánh địa chỉ bằng 10 + 1 con trỏ này là bao nhiêu?",
      options: [
        "64 KB",
        "11 KB",
        "266 KB (10 KB trực tiếp + 256 KB gián tiếp)",
        "1,034 KB"
      ],
      answer: 2,
      explanation: "10 direct blocks = 10 × 1 KB = 10 KB. 1 single indirect block chứa được 1024 / 4 = 256 địa chỉ block => 256 × 1 KB = 256 KB. Tổng = 10 + 256 = 266 KB."
    },
    {
      id: 193, chapter: 6, group: 3,
      question: "Trong định danh đường dẫn UNIX/Linux, hai ký hiệu đặc biệt `.` (một dấu chấm) và `..` (hai dấu chấm) có ý nghĩa lần lượt là gì?",
      options: [
        "`.` trỏ tới thư mục hiện tại; `..` trỏ tới thư mục cha ngay phía trên.",
        "`.` dùng để xóa tệp; `..` dùng để đổi tên tệp.",
        "`.` trỏ tới thư mục gốc Root; `..` trỏ tới thùng rác.",
        "Hai ký hiệu này chỉ dùng trong hệ thống FAT-12."
      ],
      answer: 0,
      explanation: "`.` đại diện cho thư mục hiện hành (working directory) và `..` đại diện cho thư mục cha (parent directory)."
    },
    {
      id: 194, chapter: 6, group: 2,
      question: "Khi một tiến trình gọi lệnh `Open(filename)` trước khi đọc/ghi tệp, hệ điều hành thực hiện việc gì để tăng tốc các thao tác `Read/Write` sau đó?",
      options: [
        "Đổi tên tệp thành tệp ẩn.",
        "Chạy thuật toán Dijkstra tìm đường đi ngắn nhất.",
        "Đọc trước toàn bộ ổ cứng 1 TB vào thanh ghi CPU.",
        "Tìm và nạp thông tin quản lý tệp (như thuộc tính, i-node/vị trí block đầu) từ đĩa vào Bảng tệp đang mở (Open-file Table) trong RAM, rồi trả về một định danh (file descriptor/handle)."
      ],
      answer: 3,
      explanation: "`Open` đưa siêu dữ liệu tệp vào bảng tệp đang mở trong RAM để các lệnh `Read/Write` tiếp theo không phải dò lại từ thư mục gốc."
    },
    {
      id: 195, chapter: 6, group: 1,
      question: "Khi một tiến trình đọc/ghi xong tệp và gọi `Close()`, điều quan trọng nào được hệ điều hành thực hiện?",
      options: [
        "Xóa vĩnh viễn tệp tin khỏi ổ đĩa cứng.",
        "Định dạng lại toàn bộ phân vùng.",
        "Đẩy (flush) phần dữ liệu đệm còn nằm trong RAM xuống đĩa an toàn, cập nhật thuộc tính tệp và giải phóng mục tương ứng trong bảng tệp đang mở.",
        "Ngắt kết nối mạng Ethernet."
      ],
      answer: 2,
      explanation: "`Close` đảm bảo dữ liệu đệm được ghi xuống đĩa bền vững và thu hồi tài nguyên quản lý tệp đang mở."
    },
    {
      id: 196, chapter: 6, group: 4,
      question: "Trong cây thư mục có gốc `/`, thư mục hiện tại của người dùng là `/home/sinhvien`. Đường dẫn tương đối `../tailieu/hdh.pdf` tương ứng với đường dẫn tuyệt đối nào?",
      options: [
        "/home/tailieu/hdh.pdf",
        "/home/sinhvien/tailieu/hdh.pdf",
        "/tailieu/hdh.pdf",
        "/home/sinhvien/../hdh.pdf"
      ],
      answer: 0,
      explanation: "Từ `/home/sinhvien`, `..` lùi lên thư mục cha là `/home`, sau đó đi vào `tailieu/hdh.pdf` => `/home/tailieu/hdh.pdf`."
    },
    {
      id: 197, chapter: 6, group: 3,
      question: "Trong hệ thống tệp MS-DOS, tên tệp chuẩn truyền thống (quy tắc 8.3) gồm tối đa bao nhiêu ký tự cho phần tên và phần mở rộng?",
      options: [
        "32 ký tự phần tên chính và 8 ký tự phần mở rộng.",
        "14 ký tự phần tên chính và không có phần mở rộng.",
        "255 ký tự không phân biệt hoa thường.",
        "8 ký tự phần tên chính và 3 ký tự phần mở rộng (extension)."
      ],
      answer: 3,
      explanation: "Mục thư mục MS-DOS truyền thống cấp 8 byte cho tên tệp và 3 byte cho phần mở rộng (8.3)."
    },
    {
      id: 198, chapter: 6, group: 1,
      question: "Tại sao hệ thống tệp thường chia nhỏ không gian trống trên đĩa bằng 'Danh sách liên kết các block trống' hoặc 'Bitmap' (mỗi bit đại diện 1 block: 0=rỗi/1=đã dùng)?",
      options: [
        "Để mã hóa nội dung tệp tin chống virus.",
        "Để tăng tốc độ quay của trục đĩa cứng.",
        "Để thay thế hoàn toàn bảng phân vùng MBR.",
        "Để hệ điều hành nhanh chóng tìm được các block còn trống cấp phát khi người dùng tạo mới hoặc mở rộng tệp."
      ],
      answer: 3,
      explanation: "Quản lý không gian trống (Free-space management qua Bitmap hoặc Free list) giúp OS cấp phát nhanh block trống mà không phải quét toàn bộ đĩa."
    },
    {
      id: 199, chapter: 6, group: 4,
      question: "Một phân vùng đĩa có dung lượng 1 GB được chia thành các block kích thước 4 KB. Nếu dùng Bitmap để quản lý trạng thái trống/đã dùng của các block (1 bit/block), kích thước của Bitmap này là bao nhiêu?",
      options: [
        "1 MB",
        "256 KB",
        "4 KB",
        "32 KB (262,144 blocks / 8 bits)"
      ],
      answer: 3,
      explanation: "Số block = 1 GB / 4 KB = 2^30 / 2^12 = 2^18 = 262,144 blocks. Mỗi block tốn 1 bit => 262,144 / 8 = 32,768 bytes = 32 KB."
    },
    {
      id: 200, chapter: 6, group: 1,
      question: "Khi một tiến trình mở một tệp có đường dẫn `/usr/ast/mbox` trong UNIX, hệ điều hành phải thực hiện trình tự tra cứu các mục thư mục và i-node như thế nào?",
      options: [
        "Hỏi máy chủ Root DNS để lấy địa chỉ block của `mbox`.",
        "Đọc i-node thư mục gốc `/` -> tìm mục `usr` lấy i-node của `usr` -> đọc nội dung `usr` tìm mục `ast` lấy i-node của `ast` -> đọc nội dung `ast` tìm `mbox` lấy i-node của `mbox`.",
        "Tìm thẳng tên `mbox` trong MBR ở sector 0.",
        "Đọc toàn bộ mọi tệp trên đĩa cho đến khi gặp chuỗi `mbox`."
      ],
      answer: 1,
      explanation: "Phân giải đường dẫn (Path lookup) đi tuần tự từng thành phần từ thư mục gốc `/`, tra tên trong thư mục để lấy số i-node của cấp kế tiếp cho tới tệp đích."
    }
  ]
};
