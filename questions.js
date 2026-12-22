const QUESTIONS = [
  // === ĐỀ 1: FINAL_EXAM_IS301AIS_2024F ===
  {
    id: 1,
    source: "Đề 2024F",
    q: "Tập thực thể là?",
    options: [
      "Đối tượng có thực.",
      "Tập hợp các đối tượng có thuộc tính tương tự nhau",
      "Các mối liên kết giữa các đối tượng",
      "Các đối tượng và mối liên kết giữa các đối tượng"
    ],
    answer: 1,
    explanation: "Tập thực thể (Entity Set) là tập hợp các thực thể (đối tượng) cùng loại có chung các thuộc tính tương tự nhau."
  },
  {
    id: 2,
    source: "Đề 2024F",
    q: "Thuộc tính là gì?",
    options: [
      "Đặc điểm hoặc tính chất cần quản lý của đối tượng",
      "Giá trị số hoặc chữ",
      "Tên của một thực thể cần quản lý",
      "Là những thông tin có giá trị khác nhau"
    ],
    answer: 0,
    explanation: "Thuộc tính (Attribute) mô tả đặc điểm, tính chất cần quản lý của một đối tượng/thực thể (ví dụ: MaSV, Hoten, Ngaysinh)."
  },
  {
    id: 3,
    source: "Đề 2024F & Đề 1.2",
    q: "Quan hệ một - nhiều giữa hai tập thực thể:",
    options: [
      "Là một thực thể ở tập này liên kết với nhiều thực thể ở tập kia và ngược lại",
      "Là một thực thể ở tập này liên kết với nhiều thực thể ở tập kia và một thực thể ở tập kia chỉ liên kết với một thực thể ở tập này.",
      "Là một thực thể ở tập này liên kết với một thực thể ở tập kia và ngược lại",
      "Là nhiều thực thể ở tập này liên kết với nhiều thực thể ở tập kia"
    ],
    answer: 1,
    explanation: "Quan hệ 1-n: 1 thực thể bên (1) liên kết với nhiều thực thể bên (n), nhưng 1 thực thể bên (n) chỉ liên kết với tối đa 1 thực thể bên (1)."
  },
  {
    id: 4,
    source: "Đề 2024F",
    q: "Giả sử trong mô hình ER có một mối liên kết một-nhiều (1–n). Khi chuyển từ mô hình ER sang mô hình quan hệ thì mối quan hệ 1-n trên được chuyển đổi như thế nào?",
    options: [
      "Chuyển thành một quan hệ mới với tên là tên của mối quan hệ.",
      "Bổ sung vào quan hệ này thuộc tính khóa của quan hệ kia (hoặc ngược lại), kết nối 2 quan hệ thông qua thuộc tính chuyển đổi này.",
      "Bổ sung vào quan hệ bên nhiều (n) thuộc tính khóa của quan hệ bên một (1), kết nối 2 quan hệ thông qua thuộc tính chuyển đổi này.",
      "Kết nối thuộc tính khóa của 2 quan hệ với nhau"
    ],
    answer: 2,
    explanation: "Quy tắc chuyển 1-n: lấy khóa chính của quan hệ bên (1) đưa sang làm khóa ngoại (foreign key) trong quan hệ bên nhiều (n)."
  },
  {
    id: 5,
    source: "Đề 2024F",
    q: "SQL là tên viết tắt của:",
    options: [
      "Structured Query Language",
      "Query Structured Language",
      "Structured Question Language",
      "Structured Query Location"
    ],
    answer: 0,
    explanation: "SQL = Structured Query Language (Ngôn ngữ truy vấn có cấu trúc)."
  },
  {
    id: 6,
    source: "Đề 2024F",
    q: "Để xóa cột diachi có kiểu text ra khỏi bảng khachhang, ta chọn câu lệnh nào sau đây?",
    options: [
      "Alter table khachhang drop column diachi",
      "Alter table khachhang drop column diachi text",
      "Alter table khachhang delete column diachi",
      "Alter table khachhang delete column diachi text"
    ],
    answer: 0,
    explanation: "Cú pháp xóa cột trong SQL là: ALTER TABLE <tên_bảng> DROP COLUMN <tên_cột> (không ghi kiểu dữ liệu)."
  },
  {
    id: 7,
    source: "Đề 2024F",
    q: "Trong mệnh đề FROM, nếu có nhiều bảng cần hiển thị thì tên các bảng cách nhau bởi:",
    options: [
      "Dấu hai chấm",
      "Dấu chấm phẩy",
      "Dấu phẩy",
      "Dấu phẩy hoặc chấm phẩy"
    ],
    answer: 2,
    explanation: "Trong mệnh đề FROM, các bảng được liệt kê cách nhau bởi dấu phẩy (,), ví dụ: FROM HoaDon, ChiTiet."
  },
  {
    id: 8,
    source: "Đề 2024F",
    q: "Muốn lấy ra mặt hàng có đơn giá thấp nhất từ bảng chitiethoadon(mahd, mahang, soluong, dongia). Cú pháp nào sau đây là đúng?",
    options: [
      "Select * from chitiethoadon where dongia=min",
      "Select top 1 * from chitiethoadon",
      "Select top 1 * from chitiethoadon order by dongia asc",
      "Select top 1 * from chitiethoadon order by dongia desc"
    ],
    answer: 2,
    explanation: "Sắp xếp đơn giá tăng dần (ORDER BY dongia ASC) rồi lấy dòng đầu tiên (TOP 1) sẽ được mặt hàng có đơn giá thấp nhất."
  },
  {
    id: 9,
    source: "Đề 2024F & Đề 1.2",
    q: "Ràng buộc ngayden <= ngaydi trong lược đồ datphong(makh, map, ngayden, ngaydi) là loại ràng buộc nào?",
    options: [
      "Ràng buộc miền giá trị",
      "Ràng buộc liên bộ",
      "Ràng buộc liên thuộc tính",
      "Ràng buộc liên thuộc tính liên quan hệ"
    ],
    answer: 2,
    explanation: "ngayden và ngaydi là 2 thuộc tính nằm trong cùng 1 quan hệ datphong → Ràng buộc liên thuộc tính."
  },
  {
    id: 10,
    source: "Đề 2024F",
    q: "Cho R(ABCDEGH), F = { A -> BC, D -> BE, GE -> H }. Bao đóng của AG là:",
    options: ["ABCG", "ABCDE", "ABCDEG", "ABCDEGH"],
    answer: 0,
    explanation: "Từ AG: áp dụng A -> BC được ABCG. Không có D và không có E nên không suy tiếp được → (AG)+ = ABCG."
  },
  {
    id: 11,
    source: "Đề 2024F",
    q: "Cho R(ABCDEGH), F = { A -> BC, C -> D, D -> BE, GE -> H }. Phụ thuộc hàm nào được suy diễn từ F?",
    options: ["A -> G", "A -> H", "A -> E", "C -> H"],
    answer: 2,
    explanation: "Tính (A)+: A -> BC (ABC) -> D (ABCD) -> BE (ABCDE). Vì E ∈ (A)+ nên A -> E được suy diễn từ F."
  },
  {
    id: 12,
    source: "Đề 2024F",
    q: "Cho R(ABCDE), F = { AB -> CD, D -> EB }. Tập tất cả các khóa của R là:",
    options: ["K1 = A, K2 = D", "K1 = AB, K2 = D", "K1 = AB, K2 = AD", "K1 = ABD"],
    answer: 2,
    explanation: "A không xuất hiện ở vế phải nên mọi khóa đều chứa A. (AB)+ = ABCDE và (AD)+ = ABCDE → Tập khóa là {AB, AD}."
  },
  {
    id: 13,
    source: "Đề 2024F",
    q: "Cho R(ABCDEG), F = { A -> BCD, C -> EG }. Dạng chuẩn cao nhất của R là:",
    options: ["1NF", "2NF", "3NF", "BCNF"],
    answer: 1,
    explanation: "Khóa duy nhất là A (1 thuộc tính) nên tự động đạt 2NF. Tuy nhiên có phụ thuộc bắc cầu A -> C -> EG (C không là siêu khóa, E/G không là thuộc tính khóa) nên vi phạm 3NF → cao nhất là 2NF."
  },
  {
    id: 14,
    source: "Đề 2024F",
    q: "Để lấy tất cả các cột trong bảng, ta chọn kí hiệu nào sau đây sau từ khóa SELECT?",
    options: ["*", "?", ">", "<"],
    answer: 0,
    explanation: "Ký hiệu * trong SELECT * đại diện cho tất cả các cột của bảng."
  },
  {
    id: 15,
    source: "Đề 2024F & Đề 1.2",
    q: "Ý nghĩa của phép giao 2 quan hệ là:",
    options: [
      "Lấy tất cả các bộ thuộc về 2 quan hệ",
      "Lấy những bộ chung của 2 quan hệ",
      "Lấy những bộ thuộc quan hệ này mà không thuộc quan hệ kia",
      "Chỉ lấy các bộ thỏa điều kiện"
    ],
    answer: 1,
    explanation: "Phép giao (R ∩ S) trả về tập các bộ xuất hiện đồng thời trong cả hai quan hệ R và S."
  },

  // === ĐỀ 2: FINAL_EXAM_IS391RT_2025S_DE 1.1 ===
  {
    id: 16,
    source: "Đề 1.1",
    q: "Hệ quản trị cơ sở dữ liệu có chức năng gì?",
    options: [
      "Quản lý truy xuất dữ liệu",
      "Truy vấn dữ liệu",
      "Tạo môi trường để tạo lập dữ liệu",
      "Cung cấp cơ chế quản lý dữ liệu, truy xuất và lưu trữ dữ liệu"
    ],
    answer: 3,
    explanation: "DBMS cung cấp đầy đủ cơ chế tạo lập, lưu trữ, quản lý, bảo mật và truy xuất dữ liệu."
  },
  {
    id: 17,
    source: "Đề 1.1",
    q: "Dữ liệu có thể phát triển mà không ảnh hưởng tới các hệ ứng dụng. Điều này thể hiện đặc tính nào của cơ sở dữ liệu?",
    options: ["Tính nhất quán", "Tính tự mô tả", "Tính độc lập", "Tính trừu tượng"],
    answer: 2,
    explanation: "Tính độc lập dữ liệu (Data Independence) cho phép thay đổi cấu trúc dữ liệu mà không làm ảnh hưởng đến các chương trình ứng dụng."
  },
  {
    id: 18,
    source: "Đề 1.1",
    q: "Vai trò của người thiết kế cơ sở dữ liệu là gì?",
    options: [
      "Cấp quyền sử dụng cơ sở dữ liệu",
      "Quyết định những dữ liệu cần được lưu trữ trong hệ thống",
      "Đảm bảo hoạt động của máy tính và hệ thống mạng máy tính của tổ chức",
      "Phát triển ứng dụng và hệ thống phần mềm"
    ],
    answer: 1,
    explanation: "Người thiết kế CSDL (Database Designer) xác định dữ liệu cần lưu trữ và chọn cấu trúc phù hợp để biểu diễn và lưu trữ dữ liệu đó."
  },
  {
    id: 19,
    source: "Đề 1.1",
    q: "Trong một quan hệ, hàng (row) còn được gọi là gì?",
    options: ["Bộ (tuple)", "Miền giá trị (domain)", "Thuộc tính (attribute)", "Lược đồ (schema)"],
    answer: 0,
    explanation: "Trong mô hình quan hệ: Bảng = Quan hệ, Cột = Thuộc tính (attribute), Hàng = Bộ (tuple)."
  },
  {
    id: 20,
    source: "Đề 1.1",
    q: "Trong sơ đồ thực thể liên kết, tập thực thể Bộ Môn chỉ thuộc một Khoa ở trong trường và tập thực thể Khoa có nhiều Bộ Môn khác nhau. Vậy mối liên kết giữa tập thực thể Khoa và tập thực thể Bộ Môn là mối liên kết gì?",
    options: ["Mối liên kết 1 - n", "Mối liên kết n - n", "Mối liên kết 1 - 1", "Mối liên kết n - m"],
    answer: 0,
    explanation: "1 Khoa có nhiều Bộ Môn, và 1 Bộ Môn chỉ thuộc 1 Khoa → Mối liên kết 1 - n."
  },
  {
    id: 21,
    source: "Đề 1.1",
    q: "Lược đồ cơ sở dữ liệu là gì?",
    options: [
      "Là các dòng dữ liệu trong bảng",
      "Là tập hợp các lược đồ quan hệ trong cùng một cơ sở dữ liệu",
      "Là tập hợp giá trị trong một bảng",
      "Là tập hợp các thuộc tính có liên quan về một đối tượng"
    ],
    answer: 1,
    explanation: "Lược đồ cơ sở dữ liệu (Database Schema) là tập hợp tất cả các lược đồ quan hệ và ràng buộc trong cùng một CSDL."
  },
  {
    id: 22,
    source: "Đề 1.1",
    q: "Phép toán nào trong đại số quan hệ mà khi thực hiện thì có thể bỏ bớt đi một vài bộ của quan hệ?",
    options: ["Phép nối", "Phép chiếu", "Phép chọn", "Phép chia"],
    answer: 2,
    explanation: "Phép chọn (σ) lọc theo điều kiện trên các dòng (bộ), chỉ giữ lại các bộ thỏa điều kiện và loại bỏ các bộ không thỏa."
  },
  {
    id: 23,
    source: "Đề 1.1",
    q: "Cho quan hệ SANPHAM (MaSP, TenSP, DVT, Dongia, MaNCC). Muốn hiển thị danh sách các sản phẩm được nhập từ nhà cung cấp CC02 gồm các thông tin: TenSP, Dongia, MaNCC thì sử dụng phép toán nào?",
    options: [
      "Phép chọn và phép nối",
      "Phép chiếu kết hợp phép nối",
      "Phép tích đề-các và phép nối",
      "Phép chọn kết hợp với phép chiếu"
    ],
    answer: 3,
    explanation: "Dùng phép chọn (σ MaNCC='CC02') để lọc dòng và phép chiếu (π TenSP, Dongia, MaNCC) để lấy các cột cần hiển thị."
  },
  {
    id: 24,
    source: "Đề 1.1",
    q: "Lệnh SQL nào dưới đây được dùng để lấy dữ liệu từ bảng?",
    options: ["ALTER TABLE", "INSERT", "DELETE", "SELECT"],
    answer: 3,
    explanation: "SELECT là lệnh truy vấn dùng để lấy/hiển thị dữ liệu từ một hoặc nhiều bảng."
  },
  {
    id: 25,
    source: "Đề 1.1",
    q: "Cho quan hệ DUAN (MaDA, TenDA, Sogiayphep, Ngaykhoicong, Ngayhoanthanh). Ràng buộc Ngayhoanthanh phải lớn hơn Ngaykhoicong là loại ràng buộc nào sau đây?",
    options: [
      "Ràng buộc toàn vẹn liên thuộc tính",
      "Ràng buộc liên bộ",
      "Ràng buộc khóa chính",
      "Ràng buộc tham chiếu"
    ],
    answer: 0,
    explanation: "So sánh giữa 2 thuộc tính Ngayhoanthanh và Ngaykhoicong trong cùng một quan hệ DUAN → Ràng buộc toàn vẹn liên thuộc tính."
  },
  {
    id: 26,
    source: "Đề 1.1",
    q: "Cho R(ABCD) và F = { A → B, A → C, BC → D }. Phụ thuộc hàm A → BC được suy diễn nhờ vào luật nào dưới đây?",
    options: ["Luật hợp", "Phản xạ", "Tăng trưởng", "Tựa bắc cầu"],
    answer: 0,
    explanation: "Luật hợp (Union): Nếu X → Y và X → Z thì X → YZ. Từ A → B và A → C suy ra A → BC."
  },
  {
    id: 27,
    source: "Đề 1.1",
    q: "Cho R(ABCDEH) và F = { AB → C, BC → AD, H → B, D → E }. Bao đóng của BC là gì?",
    options: ["BC", "ABCDE", "ABCDEH", "ABCD"],
    answer: 1,
    explanation: "Từ BC: áp dụng BC → AD được ABCD; áp dụng D → E được ABCDE (không có phụ thuộc nào sinh ra H) → (BC)+ = ABCDE."
  },
  {
    id: 28,
    source: "Đề 1.1",
    q: "Cho R(ABCDE) và F = { AB → C, AC → B, BC → DE }. Khóa của R là gì?",
    options: ["ABCDE", "ACDE", "AC", "ACD"],
    answer: 2,
    explanation: "A không có ở vế phải nên phải thuộc khóa. (AC)+: AC → B (ABC), BC → DE (ABCDE). Vậy AC là khóa của R (tối thiểu)."
  },
  {
    id: 29,
    source: "Đề 1.1",
    q: "Cho R(ABCD), F = { AB → C, AB → D, B → D, C → D }. Tập phụ thuộc hàm tối thiểu là tập nào dưới đây?",
    options: [
      "F = { AB → C, AB → D, B → D, C → D }",
      "F = { AB → C, A → D, B → D, C → D }",
      "F = { AB → C, B → D }",
      "F = { AB → C, B → D, C → D }"
    ],
    answer: 3,
    explanation: "AB → D dư thừa vì đã có B → D. Ba phụ thuộc còn lại {AB → C, B → D, C → D} không bỏ bớt được vế trái hay phụ thuộc nào nữa."
  },
  {
    id: 30,
    source: "Đề 1.1",
    q: "Mục đích của ràng buộc toàn vẹn dữ liệu là gì?",
    options: [
      "Đảm bảo cho việc lưu trữ dữ liệu",
      "Đảm bảo cơ sở dữ liệu luôn biểu diễn đúng ngữ nghĩa thực tế",
      "Đảm bảo dữ liệu luôn được cập nhật",
      "Triệt tiêu mức cao nhất khả năng xuất hiện các dị thường thông tin"
    ],
    answer: 1,
    explanation: "Ràng buộc toàn vẹn giúp dữ liệu trong CSDL luôn đúng đắn, nhất quán và phản ánh đúng ngữ nghĩa thực tế của bài toán."
  },

  // === ĐỀ 3: FINAL_EXAM_IS391RT_2027_Ngoc (Đề 1.2) ===
  {
    id: 31,
    source: "Đề 1.2",
    q: "Ta chỉ thành lập tập thực thể khi:",
    options: [
      "Một tập thực thể có nhiều khóa chính",
      "Một tập thực thể có một thực thể",
      "Một tập thực thể có nhiều thuộc tính",
      "Một tập thực thể có nhiều thực thể"
    ],
    answer: 3,
    explanation: "Chỉ lập tập thực thể khi trong thực tế có nhiều đối tượng (thực thể) thuộc loại đó cần quản lý; nếu chỉ có 1 đối tượng duy nhất thì không lập thành tập thực thể."
  },
  {
    id: 32,
    source: "Đề 1.2",
    q: "Khóa chính là gì?",
    options: [
      "Là tập thuộc tính tối thiểu mà giá trị trên tập đó không trùng nhau trên hai bộ bất kỳ của cùng một quan hệ",
      "Là một thuộc tính dùng để phân biệt các dòng trong bảng",
      "Là thuộc tính dùng để liên kết các bảng quan hệ",
      "Là thuộc tính đầu tiên trong bảng (Quan hệ)"
    ],
    answer: 0,
    explanation: "Khóa chính là khóa (tập thuộc tính tối thiểu xác định duy nhất mỗi bộ) được chọn làm đại diện chính cho quan hệ, không được trùng lặp và không được NULL."
  },
  {
    id: 33,
    source: "Đề 1.2",
    q: "Siêu khóa là gì?",
    options: [
      "Là tập thuộc tính bất kỳ của lược đồ",
      "Là tập thuộc tính có chứa khóa",
      "Là tập tất cả các thuộc tính của lược đồ",
      "Là một thuộc tính dùng để phân biệt các dòng trong bảng"
    ],
    answer: 1,
    explanation: "Siêu khóa (Superkey) là tập thuộc tính bất kỳ có chứa ít nhất một khóa (xác định duy nhất mọi bộ nhưng không nhất thiết phải tối thiểu)."
  },
  {
    id: 34,
    source: "Đề 1.2",
    q: "Mô hình ER biểu diễn mối quan hệ giữa các:",
    options: ["Thực thể", "Quan hệ", "Tập thực thể", "Thuộc tính"],
    answer: 2,
    explanation: "Mô hình thực thể - liên kết (ER) biểu diễn các tập thực thể, thuộc tính của chúng và mối liên kết giữa các tập thực thể."
  },
  {
    id: 35,
    source: "Đề 1.2",
    q: "Với quan hệ SV(masv, hoten, phai, ngaysinh, quequan). Muốn lấy ra các thông tin: hoten, phai, ngaysinh ta thực hiện phép toán nào?",
    options: ["Phép chọn", "Phép chiếu", "Phép chia", "Phép nối"],
    answer: 1,
    explanation: "Phép chiếu (π) trích chọn một tập con các cột (thuộc tính) từ quan hệ."
  },
  {
    id: 36,
    source: "Đề 1.2",
    q: "Phép nối tự nhiên là gì?",
    options: [
      "Phép nối bằng trên thuộc tính chung",
      "Phép tích đề-các có điều kiện",
      "Phép kết nối có điều kiện",
      "Phép chọn trên một tập thuộc tính"
    ],
    answer: 0,
    explanation: "Phép nối tự nhiên (Natural Join ⋈) là phép nối bằng trên các thuộc tính cùng tên (thuộc tính chung) của hai quan hệ và bỏ cột trùng."
  },
  {
    id: 37,
    source: "Đề 1.2",
    q: "Để sửa dữ liệu của các mẫu tin trong bảng, ta dùng lệnh gì?",
    options: ["Delete", "Update", "Select", "Alter"],
    answer: 1,
    explanation: "Lệnh UPDATE <tên_bảng> SET ... WHERE ... dùng để sửa giá trị dữ liệu của các dòng trong bảng."
  },
  {
    id: 38,
    source: "Đề 1.2",
    q: "Điều kiện nhóm được đặt sau mệnh đề nào?",
    options: ["Select", "Having", "Where", "Group by"],
    answer: 1,
    explanation: "WHERE lọc điều kiện trên từng dòng trước khi gom nhóm; HAVING đặt điều kiện lọc trên các nhóm sau GROUP BY."
  },
  {
    id: 39,
    source: "Đề 1.2",
    q: "Bao đóng của tập phụ thuộc hàm, ký hiệu F+ là gì?",
    options: [
      "Tập tất cả các phụ thuộc hàm có trong F",
      "Tập tất cả các phụ thuộc hàm và các thuộc tính có trong F",
      "Tập tất cả các phụ thuộc hàm có trong F và các phụ thuộc hàm được suy diễn logic từ F",
      "Không có bao đóng của tập phụ thuộc hàm"
    ],
    answer: 2,
    explanation: "Bao đóng F+ là tập hợp toàn bộ các phụ thuộc hàm trong F cùng với tất cả các phụ thuộc hàm có thể suy diễn logic từ F (nhờ hệ tiên đề Armstrong)."
  },
  {
    id: 40,
    source: "Đề 1.2",
    q: "Cho p(U, F) với U(A1, A2, ..., An) và hai tập phụ thuộc hàm F, G. Hai tập phụ thuộc hàm F, G gọi là tương đương khi:",
    options: ["F+ = G+", "F+ >= G+", "F+ <= G+", "F + G+"],
    answer: 0,
    explanation: "Hai tập phụ thuộc hàm F và G tương đương nhau (F ≡ G) khi và chỉ khi bao đóng của chúng bằng nhau: F+ = G+."
  },
  {
    id: 41,
    source: "Đề 1.2",
    q: "Kết quả của các phép thao tác dữ liệu (đại số quan hệ) là?",
    options: ["Chuỗi dữ liệu", "Tệp dữ liệu", "Cơ sở dữ liệu", "Quan hệ"],
    answer: 3,
    explanation: "Theo tính đóng của đại số quan hệ, kết quả của mọi phép toán đại số quan hệ đều là một Quan hệ."
  },
  {
    id: 42,
    source: "Đề 1.2",
    q: "Mục tiêu của chuẩn hóa dữ liệu là gì?",
    options: [
      "Đảm bảo bảo mật dữ liệu",
      "Triệt tiêu mức cao nhất khả năng xuất hiện các dị thường thông tin",
      "Đảm bảo tính nhất quán của dữ liệu",
      "Đảm bảo cho việc lưu trữ thông tin"
    ],
    answer: 1,
    explanation: "Chuẩn hóa dữ liệu (Normalization) nhằm giảm dư thừa dữ liệu và triệt tiêu ở mức cao nhất các dị thường (thêm, xóa, sửa)."
  }
];

const SHORT_QUESTIONS = [
  // Từ Đề 2024F
  {
    id: 1,
    q: "Nêu khái niệm thuộc tính, cho ví dụ.",
    a: "Đặc điểm cần quản lý của đối tượng. VD: MaSV, HoTen."
  },
  {
    id: 2,
    q: "Liệt kê 3 kiểu quan hệ (mối liên kết) giữa 2 tập thực thể.",
    a: "Một - một (1-1), một - nhiều (1-n), nhiều - nhiều (n-n)."
  },
  {
    id: 3,
    q: "Cho ví dụ về 2 tập thực thể có mối quan hệ n - n.",
    a: "SinhVien và MonHoc (hoặc HoaDon và HangHoa)."
  },
  {
    id: 4,
    q: "Nêu ý nghĩa của các tùy chọn: * và TOP n trong câu lệnh SELECT.",
    a: "* lấy tất cả cột; TOP n lấy n dòng đầu tiên."
  },
  {
    id: 5,
    q: "Nêu cú pháp câu lệnh thêm cột mới vào bảng, cho ví dụ.",
    a: "ALTER TABLE TenBang ADD TenCot KieuDuLieu; VD: ALTER TABLE SV ADD Email VARCHAR(50);"
  },
  {
    id: 6,
    q: "Cho lược đồ sinhvien(masv, hoten, phai) và thesinhvien(mathe, ngaycap, ngayhethan). Liên kết giữa 2 tập thực thể này là liên kết nào (1-1, 1-n, n-n)?",
    a: "Liên kết 1-1."
  },
  {
    id: 7,
    q: "Quan hệ giữa nhomhang(manhom, tennhom) và hanghoa(mahang, tenhang, donvitinh, manhom) thuộc loại quan hệ nào (1-1, 1-n hay n-n)?",
    a: "Quan hệ 1-n."
  },
  {
    id: 8,
    q: "Với tập thực thể SinhVien trong bài toán quản lý sinh viên, nêu một số thuộc tính cần quản lý của tập thực thể này.",
    a: "MaSV, HoTen, NgaySinh, GioiTinh, DiaChi, SoDienThoai."
  },
  {
    id: 9,
    q: "Cho bảng khachhang(makh, hoten, phai, dienthoai). Viết câu lệnh tạo bảng Khachhang với ràng buộc makh là khóa chính.",
    a: "CREATE TABLE Khachhang (makh CHAR(10) PRIMARY KEY, hoten NVARCHAR(50), phai NVARCHAR(5), dienthoai VARCHAR(15));"
  },
  {
    id: 10,
    q: "Cho lược đồ Monhoc(mamh, tenmonhoc, sotinchi). Cho 1 ví dụ về ràng buộc miền giá trị.",
    a: "Số tín chỉ phải lớn hơn 0 (sotinchi > 0)."
  },
  // Từ Đề 1.1 (2025S)
  {
    id: 11,
    q: "Lợi ích của việc quản lý dữ liệu bằng cơ sở dữ liệu là gì?",
    a: "Giảm dư thừa, nhất quán, bảo mật, chia sẻ, độc lập dữ liệu."
  },
  {
    id: 12,
    q: "Các mức kiến trúc của hệ quản trị cơ sở dữ liệu gồm những mức nào?",
    a: "3 mức: mức ngoài, mức khái niệm, mức trong."
  },
  {
    id: 13,
    q: "Liệt kê các phép toán đại số quan hệ.",
    a: "Chọn, chiếu, hợp, giao, trừ, tích Descartes, nối, chia."
  },
  {
    id: 14,
    q: "Mệnh đề GROUP BY trong câu lệnh SELECT ... FROM ... GROUP BY dùng để làm gì?",
    a: "Gom nhóm các dòng có cùng giá trị để tính tổng hợp."
  },
  {
    id: 15,
    q: "Phụ thuộc hàm X → Y là gì?",
    a: "Hai bộ trùng giá trị X thì phải trùng giá trị Y."
  },
  {
    id: 16,
    q: "Thế nào là hai tập phụ thuộc hàm tương đương?",
    a: "Hai tập F và G có bao đóng bằng nhau (F+ = G+)."
  },
  {
    id: 17,
    q: "Một quan hệ ở dạng chuẩn 1 (1NF) thì phải thỏa mãn điều kiện gì?",
    a: "Mọi thuộc tính đều chứa giá trị nguyên tố (đơn trị)."
  },
  // Từ Đề 1.2 (2027_Ngoc)
  {
    id: 18,
    q: "Người sử dụng có thể truy cập toàn bộ cơ sở dữ liệu hay phụ thuộc vào quyền truy cập?",
    a: "Phụ thuộc vào quyền truy cập được cấp."
  },
  {
    id: 19,
    q: "ERD là viết tắt của cụm từ gì?",
    a: "Entity Relationship Diagram (Sơ đồ thực thể liên kết)."
  },
  {
    id: 20,
    q: "Mô hình ngoài (mức ngoài) được hiểu là gì?",
    a: "Khung nhìn của từng nhóm người dùng đối với CSDL."
  },
  {
    id: 21,
    q: "Một quan hệ bao gồm các thành phần nào?",
    a: "Lược đồ quan hệ (các thuộc tính) và thể hiện (các bộ)."
  },
  {
    id: 22,
    q: "Trong SQL, trình bày cú pháp câu lệnh sử dụng phép toán hợp.",
    a: "SELECT cot FROM bang1 UNION SELECT cot FROM bang2;"
  },
  {
    id: 23,
    q: "Phụ thuộc hàm nguyên tố (đầy đủ) là gì? Cho ví dụ.",
    a: "Y phụ thuộc X nhưng không phụ thuộc tập con X. VD: MaHD, MaHang -> SoLuong."
  },
  {
    id: 24,
    q: "Viết câu lệnh tăng 15% đơn giá (Dongia) của các mặt hàng có tên (Tenhang) là 'Gạo ST' trong bảng HANG.",
    a: "UPDATE HANG SET Dongia = Dongia * 1.15 WHERE Tenhang = N'Gạo ST';"
  },
  {
    id: 25,
    q: "Viết câu lệnh xóa tất cả dữ liệu trong bảng chitiet_hoadon.",
    a: "DELETE FROM chitiet_hoadon;"
  },
  {
    id: 26,
    q: "Viết câu lệnh xóa cột nghề nghiệp (nghenghiep) khỏi bảng HOCVIEN.",
    a: "ALTER TABLE HOCVIEN DROP COLUMN nghenghiep;"
  }
];

const THEORY_NOTES = [
  {
    id: "N1",
    title: "N1. Mô hình ER & Quy tắc chuyển sang Quan hệ",
    points: [
      "Tập thực thể: tập hợp các đối tượng có thuộc tính tương tự nhau (chỉ lập tập thực thể khi có nhiều thực thể cần quản lý). Thuộc tính: đặc điểm cần quản lý của đối tượng.",
      "Khóa chính: tập thuộc tính tối thiểu phân biệt duy nhất các bộ (không trùng, không NULL). Siêu khóa: tập thuộc tính bất kỳ có chứa khóa.",
      "3 kiểu quan hệ giữa 2 tập thực thể: 1-1, 1-n, n-n.",
      "Chuyển 1-n sang quan hệ: đưa khóa chính bên (1) sang làm khóa ngoại bên nhiều (n).",
      "Chuyển n-n sang quan hệ: tách thành 1 quan hệ mới gồm khóa chính của cả 2 bên (cùng thuộc tính của mối liên kết nếu có)."
    ],
    table: null
  },
  {
    id: "N2",
    title: "N2. Kiến trúc 3 mức & Đặc tính CSDL",
    points: [
      "3 mức kiến trúc DBMS: Mức ngoài (khung nhìn từng nhóm người dùng) → Mức khái niệm (cấu trúc logic toàn bộ CSDL) → Mức trong (cách lưu trữ vật lý).",
      "Tính độc lập dữ liệu: dữ liệu có thể thay đổi/phát triển mà không ảnh hưởng đến chương trình ứng dụng.",
      "Vai trò: Người thiết kế CSDL (quyết định dữ liệu cần lưu và cấu trúc), DBA (quản trị, cấp quyền truy cập, bảo mật, sao lưu)."
    ],
    table: null
  },
  {
    id: "N3",
    title: "N3. Các phép toán Đại số quan hệ",
    points: [
      "Kết quả của mọi phép toán đại số quan hệ luôn là một Quan hệ.",
      "Phép chọn (σ): lọc các dòng (bộ) thỏa điều kiện → giảm số dòng.",
      "Phép chiếu (π): lấy ra một số cột (thuộc tính) cần hiển thị → giảm số cột.",
      "Phép giao (∩): lấy bộ chung của 2 quan hệ. Phép hợp (∪): lấy tất cả bộ thuộc 1 trong 2 quan hệ. Phép trừ (−): thuộc R nhưng không thuộc S.",
      "Phép nối tự nhiên (⋈): nối bằng trên các thuộc tính chung (cùng tên) và loại bỏ cột trùng."
    ],
    table: null
  },
  {
    id: "N4",
    title: "N4. Cú pháp SQL hay ra thi (DDL & DML)",
    points: [
      "Tạo bảng: CREATE TABLE TenBang (cot1 kieu PRIMARY KEY, cot2 kieu ...);",
      "Thêm cột: ALTER TABLE TenBang ADD ten_cot kieu_du_lieu;",
      "Xóa cột: ALTER TABLE TenBang DROP COLUMN ten_cot; (không ghi kiểu dữ liệu).",
      "Sửa dữ liệu: UPDATE TenBang SET cot = gia_tri_moi WHERE dieu_kien; (tăng 15%: Dongia = Dongia * 1.15).",
      "Xóa dữ liệu: DELETE FROM TenBang [WHERE dieu_kien];",
      "Truy vấn: SELECT [TOP n] * | cot FROM bang1, bang2 WHERE dk_dong GROUP BY cot HAVING dk_nhom ORDER BY cot ASC|DESC;",
      "Phép hợp trong SQL: SELECT ... FROM B1 UNION SELECT ... FROM B2;"
    ],
    table: null
  },
  {
    id: "N5",
    title: "N5. Phân loại Ràng buộc toàn vẹn",
    points: [
      "Mục đích của ràng buộc toàn vẹn: đảm bảo CSDL luôn biểu diễn đúng ngữ nghĩa thực tế.",
      "Ràng buộc miền giá trị: giới hạn giá trị của 1 thuộc tính (VD: sotinchi > 0, 0 <= diem <= 10).",
      "Ràng buộc liên thuộc tính: so sánh giữa các thuộc tính trong cùng 1 quan hệ (VD: ngayden <= ngaydi, Ngayhoanthanh > Ngaykhoicong).",
      "Ràng buộc liên bộ: liên quan nhiều dòng trong cùng 1 quan hệ (VD: khóa chính không trùng nhau).",
      "Ràng buộc tham chiếu (khóa ngoại): giá trị khóa ngoại phải tồn tại ở khóa chính bảng cha."
    ],
    table: null
  },
  {
    id: "N6",
    title: "N6. Phụ thuộc hàm, Tìm khóa & Chuẩn hóa (1NF–BCNF)",
    points: [
      "Hệ tiên đề Armstrong & luật suy diễn: Phản xạ, Tăng trưởng, Bắc cầu, Hợp (X→Y, X→Z ⇒ X→YZ), Tách, Tựa bắc cầu.",
      "Bao đóng F+: tập tất cả PTH trong F và các PTH suy diễn logic từ F. Hai tập F, G tương đương khi F+ = G+.",
      "Mẹo tìm khóa: Thuộc tính KHÔNG xuất hiện ở vế phải bắt buộc phải có mặt trong mọi khóa. Tính bao đóng (K)+ = U và kiểm tra tối thiểu.",
      "Mục tiêu chuẩn hóa: triệt tiêu ở mức cao nhất khả năng xuất hiện dị thường thông tin (thêm, xóa, sửa).",
      "1NF: mọi thuộc tính đều nguyên tố (đơn trị). 2NF: đạt 1NF + không có phụ thuộc hàm bộ phận vào khóa. 3NF: đạt 2NF + không có phụ thuộc bắc cầu của thuộc tính không khóa vào khóa."
    ],
    table: null
  }
];
