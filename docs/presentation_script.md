# KỊCH BẢN THUYẾT TRÌNH BÁO CÁO OJT (BI-WEEKLY REPORT)
## ĐỀ TÀI: DATAPULSE — PLATFORM GIÁM SÁT ĐỘ TIN CẬY DỮ LIỆU TRÊN AWS (AWS DATA RELIABILITY MONITORING PLATFORM)

- **Người trình bày:** Phương Anh — OJT Data Engineer, FPT Software
- **Đối tượng người nghe:** Mentors, Tech Leads, các thành viên Ban Đánh Giá / Khách Hàng
- **Thời lượng dự kiến:** 15 – 20 phút (chưa tính phần Q&A)
- **Phong cách:** Chuyên nghiệp, tự tin, rõ ràng, giàu tính kỹ thuật và hướng giải pháp.

---

## TỔNG QUAN THỜI LƯỢNG THUYẾT TRÌNH

| Phần | Tên phần | Các Slide | Thời lượng dự kiến |
| :--- | :--- | :--- | :--- |
| **I** | Mở đầu & Tổng quan học tập | Slide 01 – 04 | 3.5 phút |
| **II** | Kiến trúc Event-Driven (EDA) | Slide 05 – 11 | 5.5 phút |
| **III** | Đặt vấn đề & Giải pháp DataPulse | Slide 12 – 19 | 6.0 phút |
| **IV** | Bảo mật, Phạm vi MVP & Lộ trình | Slide 20 – 24 | 4.0 phút |
| **V** | Định hướng tương lai & Kết luận | Slide 25 – 26 | 1.5 phút |

---

## NỘI DUNG KỊCH BẢN CHI TIẾT TỪNG SLIDE

### SLIDE 01: TRANG BÌA (COVER SLIDE)
- **Tiêu đề:** DATAPULSE — AWS DATA RELIABILITY MONITORING PLATFORM
- **Thời lượng:** 45 giây
- **Mục tiêu:** Giới thiệu bản thân, đề tài báo cáo và tạo ấn tượng ban đầu chuyên nghiệp.

> **💬 Lời thoại:**
> *"Kính chào các anh chị Mentors và toàn thể các bạn có mặt trong buổi báo cáo kỹ thuật ngày hôm nay.*
> 
> *Tên em là Phương Anh, hiện đang đảm nhận vị trí OJT Data Engineer tại FPT Software. Hôm nay, em rất vui được đại diện nhóm trình bày báo cáo định kỳ OJT Bi-weekly với đề tài dự án: **DataPulse — Platform giám sát độ tin cậy dữ liệu trên hạ tầng AWS (AWS Data Reliability Monitoring Platform)**.*
> 
> *Trong buổi thuyết trình này, em sẽ tổng kết toàn bộ kiến thức kỹ thuật thu hoạch được sau 2 tuần OJT vừa qua, đồng thời giới thiệu chi tiết thiết kế sản phẩm DataPulse — giải pháp được nhóm nghiên cứu nhằm giải quyết bài toán Data Reliability đang rất được quan tâm hiện nay."*

- **📌 Mẹo tương tác:** Đứng thẳng, ánh mắt bao quát hội trường, nói với tốc độ vừa phải, nhấn giọng vào từ khóa **DataPulse** và **AWS Data Reliability**.

---

### SLIDE 02: NỘI DUNG BÁO CÁO (AGENDA)
- **Tiêu đề:** WHAT THIS SESSION COVERS
- **Thời lượng:** 45 giây
- **Mục tiêu:** Định hình lộ trình bài nói, giúp người nghe nắm được khung cấu trúc 8 phần chính.

> **💬 Lời thoại:**
> *"Nội dung buổi trình bày hôm nay của em sẽ bao gồm 8 phần chính:*
> 1. *Đầu tiên là **Tổng quan kiến thức** đã học trong 2 tuần OJT.*
> 2. *Thứ hai là **Phương pháp làm việc theo chuẩn Scrum & Agile**.*
> 3. *Thứ ba là **Đào sâu kiến trúc Event-Driven (EDA)** với 6 dịch vụ cốt lõi trên AWS.*
> 4. *Thứ tư, em sẽ **Đặt bài toán thực tế** về Data Reliability và lý do vì sao chúng ta cần DataPulse.*
> 5. *Phần năm và phần sáu sẽ đi sâu vào **Giới thiệu DataPulse** cùng các **Engine phát hiện và chẩn đoán sự cố**.*
> 6. *Phần bảy là **Kiến trúc bảo mật Read-Only**, phạm vi **MVP 8 tuần** và lộ trình triển khai.*
> 7. *Và cuối cùng là **Tầm nhìn phát triển mở rộng (Beyond MVP)** cùng phần thảo luận Q&A."*

- **📌 Mẹo tương tác:** Rà chuột hoặc chỉ tay theo từng khối ô trên màn hình để người nghe dễ theo dõi.

---

### SLIDE 03: TỔNG QUAN HỌC TẬP (LEARNING OVERVIEW)
- **Tiêu đề:** WHAT I STUDIED DURING 2 WEEKS OF OJT
- **Thời lượng:** 1 phút
- **Mục tiêu:** Chứng minh khối lượng kiến thức đã tiếp thu bài bản qua 2 trụ cột: Kỹ thuật AWS & Quy trình Agile.

> **💬 Lời thoại:**
> *"Trong 2 tuần OJT vừa qua, quá trình học tập của em tập trung vào hai trụ cột chính:*
> 
> *Ở trụ cột thứ nhất — **Cloud & Data Foundations**, em đã hoàn thành 8 chủ đề AWS thực hành quan trọng: Từ các khái niệm nền tảng IAM, Infrastructure as Code với CloudFormation, đến các dịch vụ serverless như Lambda, EventBridge, SQS, Step Functions, DynamoDB, cùng bộ giải pháp Observability & Security gồm CloudWatch, KMS và Secrets Manager.*
> 
> *Ở trụ cột thứ hai — **Working Method**, em đã trau dồi tư duy làm việc Agile và quy trình Scrum thực tế: Hiểu rõ vai trò của từng Scrum role, cách vận hành Sprint cycle và giá trị của các vòng phản hồi ngắn (short feedback loops) trong phát triển phần mềm."*

- **📌 Mẹo tương tác:** Nhấn mạnh sự kết hợp giữa **Kỹ thuật cứng (Cloud)** và **Quy trình mềm (Scrum)**.

---

### SLIDE 04: QUY TRÌNH SCRUM (SCRUM PROCESS)
- **Tiêu đề:** SCRUM PROCESS
- **Thời lượng:** 45 giây
- **Mục tiêu:** Giải thích cách áp dụng mô hình Scrum vào việc quản lý và thực thi công việc hàng ngày.

> **💬 Lời thoại:**
> *"Sơ đồ trên slide minh họa quy trình Scrum mà nhóm em đã áp dụng.*
> 
> *Mọi yêu cầu dự án được đưa vào **Product Backlog**. Đầu mỗi Sprint, nhóm tiến hành **Sprint Planning** để chọn ra các hạng mục ưu tiên vào **Sprint Backlog**. Trong suốt chu kỳ Sprint, nhóm duy trì **Daily Scrum** ngắn 15 phút mỗi ngày để đồng bộ tiến độ và tháo gỡ khó khăn.*
> 
> *Cuối chu kỳ, sản phẩm được demo trong buổi **Sprint Review**, và toàn đội cùng nhìn lại để cải tiến qua buổi **Sprint Retrospective**. Việc tuân thủ quy trình này giúp dự án luôn đi đúng hướng và thích ứng nhanh với thay đổi."*

- **📌 Mẹo tương tác:** Nhìn vào sơ đồ vòng lặp Sprint trên slide để minh họa luồng công việc.

---

### SLIDE 05: KIẾN TRÚC EVENT-DRIVEN (WHY EDA)
- **Tiêu đề:** WHY EVENT-DRIVEN ARCHITECTURE
- **Thời lượng:** 1 phút
- **Mục tiêu:** Giải thích lý do chọn kiến trúc Event-Driven cho các hệ thống dữ liệu hiện đại.

> **💬 Lời thoại:**
> *"Tiếp theo, em xin chuyển sang phần kiến trúc kỹ thuật cốt lõi: **Event-Driven Architecture (EDA)**.*
> 
> *Trong các hệ thống dữ liệu hiện đại, EDA mang lại 3 ưu thế vượt trội:*
> 
> *Đầu tiên là **Decoupling (Phân rã liên kết)**: Bên phát tin (Producer) và bên nhận tin (Consumer) hoàn toàn độc lập, không hề gọi trực tiếp nhau. Điều này giúp hệ thống dễ dàng mở rộng hoặc nâng cấp từng thành phần mà không sợ làm gãy các thành phần còn lại.*
> 
> *Thứ hai là **Asynchronous Processing (Xử lý bất đồng bộ)**: Producer sau khi bắn event có thể tiếp tục công việc ngay mà không cần đứng chờ Consumer xử lý xong.*
> 
> *Và thứ ba là **Independent Scaling**: Mỗi dịch vụ Consumer có thể tự động co giãn kích thước theo đúng tải riêng của mình."*

- **📌 Mẹo tương tác:** Nhấn mạnh 3 từ khóa: **Decoupling**, **Asynchronous**, **Independent Scaling**.

---

### SLIDE 06: EDA DEEP DIVE 1/6 — AMAZON EVENTBRIDGE
- **Tiêu đề:** AMAZON EVENTBRIDGE — EVENT ROUTER
- **Thời lượng:** 50 giây
- **Mục tiêu:** Phân tích vai trò định tuyến sự cố của EventBridge trong kiến trúc.

> **💬 Lời thoại:**
> *"Đi sâu vào thành phần EDA đầu tiên: **Amazon EventBridge** đóng vai trò là **Event Router** — Bộ định tuyến sự kiện trung tâm.*
> 
> *- **Why it matters:** EventBridge có khả năng nhận sự kiện từ hàng chục nguồn khác nhau và đẩy tới đúng dịch vụ đích dựa trên cơ chế khớp mẫu (pattern matching).*
> *- **Usage pattern:** Trong DataPulse, khi các Glue job hoàn thành, S3 có file mới, hoặc Step Functions thay đổi trạng thái, tất cả sẽ bắn event lên EventBridge Bus.*
> *- **Limitation cần lưu ý:** Cơ chế giao tin là 'at-least-once', do đó các dịch vụ xử lý phía sau phải thiết kế cơ chế chống trùng lặp (Idempotent)."*

- **📌 Mẹo tương tác:** Chỉ vào hình ảnh EventBridge ở trung tâm sơ đồ.

---

### SLIDE 07: EDA DEEP DIVE 2/6 — AMAZON SQS
- **Tiêu đề:** AMAZON SQS — BUFFER & DECOUPLER
- **Thời lượng:** 50 giây
- **Mục tiêu:** Giải thích vai trò hàng đợi đệm SQS giúp hệ thống không bị quá tải.

> **💬 Lời thoại:**
> *"Thành phần thứ hai là **Amazon SQS** — đóng vai trò **Buffer & Decoupler** (Hàng đợi đệm).*
> 
> *- **Why it matters:** SQS giúp hấp thụ các đợt lưu lượng tăng đột biến (traffic spikes), bảo vệ các dịch vụ xử lý phía sau không bị quá tải.*
> *- **Usage pattern:** SQS nằm giữa EventBridge và Lambda. Khi sự kiện nổ ra dồn dập, SQS lưu giữ tin nhắn an toàn trong hộp thư bền vững để Lambda rút ra xử lý dần theo từng batch.*
> *- **Limitation cần lưu ý:** Cần cấu hình Dead-Letter Queue (DLQ) chuẩn xác để hứng các tin nhắn lỗi dai dẳng, tránh mất mát dữ liệu."*

- **📌 Mẹo tương tác:** Nhấn mạnh vai trò 'tấm đệm an toàn' của SQS khi hệ thống bị quá tải.

---

### SLIDE 08: EDA DEEP DIVE 3/6 — AWS LAMBDA
- **Tiêu đề:** AWS LAMBDA — EVENT PROCESSOR
- **Thời lượng:** 50 giây
- **Mục tiêu:** Nêu bật khả năng tính toán serverless linh hoạt của Lambda.

> **💬 Lời thoại:**
> *"Thành phần thứ ba là **AWS Lambda** — **Event Processor** xử lý sự kiện.*
> 
> *- **Why it matters:** Đây là mô hình compute Serverless trả phí chính xác theo số lượt kích hoạt (pay-per-invocation), tự động co giãn theo dung lượng hàng đợi mà không cần quản lý máy chủ.*
> *- **Usage pattern:** Khi SQS có tin nhắn mới, Lambda được kích hoạt để bóc tách dữ liệu telemetry, chuẩn hóa thông tin và thực thi các quy tắc phát hiện sự cố.*
> *- **Limitation cần lưu ý:** Giới hạn thời gian chạy tối đa 15 phút và hiện tượng Cold Start, vì vậy Lambda chỉ nên làm các tác vụ nhỏ, nhanh và gói gọn."*

---

### SLIDE 09: EDA DEEP DIVE 4/6 — AWS STEP FUNCTIONS
- **Tiêu đề:** AWS STEP FUNCTIONS — WORKFLOW ORCHESTRATOR
- **Thời lượng:** 50 giây
- **Mục tiêu:** Giới thiệu công cụ điều phối luồng quy trình phức tạp.

> **💬 Lời thoại:**
> *"Thành phần thứ tư là **AWS Step Functions** — **Workflow Orchestrator** điều phối luồng làm việc.*
> 
> *- **Why it matters:** Nếu Lambda xử lý các tác vụ đơn lẻ, thì Step Functions giúp kết nối chuỗi nhiều bước phức tạp với cơ chế xử lý lỗi và thử lại (retry/catch) được định nghĩa sẵn.*
> *- **Usage pattern:** Trong DataPulse, Step Functions điều phối quy trình chẩn đoán: Thu thập bằng chứng ➔ Đánh giá quy tắc ➔ Xác định nguyên nhân ➔ Đưa ra gợi ý khắc phục.*
> *- **Limitation cần lưu ý:** Định nghĩa State Machine bằng ASL/JSON đòi hỏi quản lý phiên bản cẩn thận để tránh tăng chi phí chuyển đổi trạng thái."*

---

### SLIDE 10: EDA DEEP DIVE 5/6 — AMAZON DYNAMODB
- **Tiêu đề:** AMAZON DYNAMODB — OPERATIONAL STATE STORE
- **Thời lượng:** 50 giây
- **Mục tiêu:** Giải thích lý do chọn DynamoDB làm kho lưu trữ trạng thái sự cố tốc độ cao.

> **💬 Lời thoại:**
> *"Thành phần thứ năm là **Amazon DynamoDB** — **Operational State Store** lưu trữ trạng thái vận hành.*
> 
> *- **Why it matters:** Cơ sở dữ liệu NoSQL cung cấp tốc độ đọc/ghi phản hồi dưới 10 miligiây (single-digit millisecond) với khả năng tự động mở rộng không giới hạn.*
> *- **Usage pattern:** DynamoDB lưu trữ danh sách các pipeline đang giám sát, trạng thái sự cố hiện tại, và lịch sử chạy gần nhất để Dashboard truy xuất tức thì.*
> *- **Limitation cần lưu ý:** DynamoDB tối ưu cho truy vấn theo khóa chính (Key-value), nên các truy vấn phân tích tổng hợp phức tạp theo thời gian sẽ cần đẩy sang kho lưu trữ phụ như S3 + Athena."*

---

### SLIDE 11: EDA DEEP DIVE 6/6 — AMAZON CLOUDWATCH
- **Tiêu đề:** AMAZON CLOUDWATCH — TELEMETRY SOURCE
- **Thời lượng:** 50 giây
- **Mục tiêu:** Khẳng định CloudWatch là nguồn cung cấp dữ liệu giám sát gốc.

> **💬 Lời thoại:**
> *"Thành phần EDA thứ sáu là **Amazon CloudWatch** — **Telemetry Source** nguồn dữ liệu đo đạc gốc.*
> 
> *- **Why it matters:** CloudWatch là nơi tập trung mặc định toàn bộ Logs, Metrics và Alarms của hạ tầng AWS mà không cần cài đặt thêm agent phức tạp.*
> *- **Usage pattern:** DataPulse đọc dữ liệu thời gian chạy của Glue, log lỗi của Lambda và metrics từ CloudWatch để làm bằng chứng chẩn đoán.*
> *- **Limitation cần lưu ý:** Mặc dù CloudWatch chứa rất nhiều dữ liệu, nhưng tự bản thân nó **không có khả năng xâu chuỗi mối tương quan** giữa các dịch vụ khác nhau — và đây chính là khoảng trống mà DataPulse sẽ giải quyết."*

- **📌 Mẹo chuyển ý:** Chuyển từ hạ tầng AWS sang bài toán thực tế của doanh nghiệp.

---

### SLIDE 12: ĐẶT VẤN ĐỀ (PROBLEM STATEMENT)
- **Tiêu đề:** A PIPELINE CAN "SUCCEED" AND STILL BE UNRELIABLE
- **Thời lượng:** 1.5 phút
- **Mục tiêu:** Đặt vấn đề gây nhức nhối trong Data Engineering: Pipeline báo thành công nhưng dữ liệu lại sai hoặc chậm.

> **💬 Lời thoại:**
> *"Thưa các anh chị, từ thực tế vận hành các hệ thống dữ liệu, nhóm em nhận thấy một thực trạng rất nguy hiểm:* **Một Data Pipeline có thể báo trạng thái 'SUCCEEDED' trên hạ tầng, nhưng dữ liệu tạo ra lại hoàn toàn sai hoặc không thể sử dụng!**
> 
> *Có 3 thực trạng chính:*
> 1. ***Operationally Green, Data Wrong:** Job AWS Glue báo hoàn thành thành công, nhưng do file nguồn bị thiếu nên số lượng record ghi ra chỉ bằng 10% bình thường. Hạ tầng xanh, nhưng dữ liệu hỏng.*
> 2. ***Silent Timing Failures:** Data về chậm khiến báo cáo đầu ngày bị trễ SLA, nhưng không hề có cảnh báo nào bắn ra cho đến khi người dùng cuối phát hiện.*
> 3. ***Signals Exist, But Are Scattered:** Dữ liệu log nằm rải rác ở CloudWatch, S3, Glue... nhưng các kỹ sư phải mò mẫm thủ công từng console để ghép nối bằng chứng.*
> 
> *DataPulse ra đời nhằm tự động hóa 6 câu hỏi mà Data Engineer phải trả lời thủ công mỗi khi sự cố xảy ra: Cái gì hỏng? Ở đâu? Có trễ SLA không? Tín hiệu nào liên quan? Nguyên nhân là gì? Và cần làm gì tiếp theo?"*

- **📌 Mẹo tương tác:** Nhấn mạnh cụm từ **"Operationally Green, Data Wrong"** để tạo sự đồng cảm với các Data Engineer/Leads.

---

### SLIDE 13: BẢNG SO SÁNH THỊ TRƯỜNG (WHY DATAPULSE?)
- **Tiêu đề:** WHY DATAPULSE?
- **Thời lượng:** 1 phút
- **Mục tiêu:** Định vị vị thế của DataPulse: Đơn giản, tập trung vào hạ tầng AWS, phục vụ trực tiếp cho Data Engineers.

> **💬 Lời thoại:**
> *"Bảng so sánh trên slide làm nổi bật sự khác biệt giữa DataPulse và các nền tảng Enterprise Data Observability đắt đỏ trên thị trường:*
> 
> *- Trong khi các nền tảng lớn tập trung vào đa đám mây với cấu hình cồng kềnh, **DataPulse tập trung 100% vào độ tin cậy dữ liệu trên hạ tầng AWS**.*
> *- Quy trình onboard của DataPulse cực kỳ nhẹ nhàng với giao diện đơn giản, tập trung.*
> *- Về mặt hành động, thay vì chỉ dừng ở mức 'Giám sát và tra cứu', DataPulse thực thi luồng khép kín: **Detect (Phát hiện) ➔ Diagnose (Chẩn đoán) ➔ Recommend (Gợi ý khắc phục)** dành riêng cho Data Engineer."*

- **📌 Mẹo tương tác:** Chỉ vào cột được highlight màu đen đỏ **DataPulse — OUR FOCUS**.

---

### SLIDE 14: GIỚI THIỆU DATAPULSE (PRODUCT OVERVIEW)
- **Tiêu đề:** INTRODUCING DATAPULSE
- **Thời lượng:** 1 phút
- **Mục tiêu:** Giới thiệu 5 bước hoạt động cốt lõi của DataPulse cùng Tuyên bố giá trị (Value Proposition).

> **💬 Lời thoại:**
> *"Em xin chính thức giới thiệu **DataPulse** — Platform giám sát độ tin cậy dữ liệu trên AWS.*
> 
> *Sản phẩm vận hành qua 5 bước liên hoàn:*
> 1. ***Connect:** Kết nối tài khoản AWS qua cơ chế IAM Read-only an toàn.*
> 2. ***Observe:** Gom toàn bộ tín hiệu telemetry từ Glue, S3, CloudWatch.*
> 3. ***Detect:** Phát hiện ngay các lỗi vỡ SLA, chậm dữ liệu, sai chất lượng.*
> 4. ***Diagnose:** Xâu chuỗi bằng chứng để chỉ ra nguyên nhân gốc rễ.*
> 5. ***Recommend:** Đưa ra danh sách hành động cụ thể để kỹ sư xử lý ngay.*
> 
> ***Value Proposition cốt lõi:** DataPulse biến hàng nghìn log rời rạc thành một góc nhìn tập trung, giúp kỹ sư không chỉ biết 'Cái gì hỏng', mà hiểu rõ 'Vì sao hỏng' và 'Cần bước tiếp theo là gì'."*

- **📌 Mẹo tương tác:** Đi từng bước từ 01 đến 05 trên sơ đồ dòng chảy.

---

### SLIDE 15: CHÂN DUNG NGƯỜI DÙNG (TARGET USERS)
- **Tiêu đề:** WHO DATAPULSE IS BUILT FOR
- **Thời lượng:** 45 giây
- **Mục tiêu:** Phân định rõ 2 nhóm người dùng mục tiêu: Data Engineer và Data/Engineering Lead.

> **💬 Lời thoại:**
> *"DataPulse hướng tới 2 nhóm người dùng chính:*
> 
> *- **Người dùng trung tâm (Primary) — Data Engineer:** Những người trực tiếp vận hành và xử lý sự cố hàng ngày. DataPulse giúp họ giám sát nhiều pipeline tại một nơi, phát hiện rủi ro sớm và chẩn đoán nguyên nhân mà không cần nhảy qua lại giữa hàng chục tab console AWS.*
> 
> *- **Người dùng quản lý (Secondary) — Data / Engineering Lead:** Những người nắm giữ bức tranh tổng thể. DataPulse giúp họ theo dõi chỉ số tuân thủ SLA, phát hiện các pipeline thường xuyên bị lỗi lặp đi lặp lại để cải tiến hạ tầng."*

---

### SLIDE 16: ENGINE PHÁT HIỆN SỰ CỐ (DETECTION ENGINE)
- **Tiêu đề:** WHAT THE DETECTION ENGINE CATCHES
- **Thời lượng:** 1 phút
- **Mục tiêu:** Trình bày 5 loại sự cố dữ liệu mà DataPulse phát hiện được.

> **💬 Lời thoại:**
> *"Bộ máy phát hiện (**Detection Engine**) của DataPulse bao quát 5 dạng rủi ro tin cậy:*
> 1. ***Failure:** Glue job bị crash/FAILED ➔ Bắn cảnh báo mức CRITICAL ngay lập tức.*
> 2. ***Freshness:** Dữ liệu kỳ vọng 1 giờ/lần nhưng 3 giờ chưa có file mới ➔ Cảnh báo vỡ độ tươi dữ liệu.*
> 3. ***SLA:** Job dự kiến xong lúc 9:00 nhưng ước tính trễ đến 9:17 ➔ Cảnh báo nguy cơ vi phạm SLA.*
> 4. ***Data Quality:** Tỷ lệ trường bị null vượt ngưỡng an toàn (ví dụ 17% > 5%) ➔ Cảnh báo chất lượng dữ liệu.*
> 5. ***Runtime Anomaly:** Thời gian chạy bình thường 5 phút đột ngột tăng lên 16 phút ➔ Cảnh báo bất thường.*
> 
> *Trong giai đoạn MVP, nhóm ưu tiên áp dụng các quy tắc dựa trên ngưỡng (Threshold/Rule-based) để đảm bảo tính chính xác và tin cậy cao nhất."*

---

### SLIDE 17: ENGINE CHẨN ĐOÁN & QUY TẮC (DIAGNOSIS ENGINE)
- **Tiêu đề:** FROM "PIPELINE FAILED" TO A PROBABLE CAUSE
- **Thời lượng:** 1.5 phút
- **Mục tiêu:** Giải thích cơ chế chẩn đoán nguyên nhân minh bạch, có thể giải trình (Explainable Rule-based Engine).

> **💬 Lời thoại:**
> *"Điểm ăn tiền nhất của DataPulse nằm ở **Diagnosis Engine** — Chuyển từ thông báo 'Pipeline FAILED' thành 'Nguyên nhân gốc rễ cụ thể'.*
> 
> *Quy trình chẩn đoán diễn ra theo 5 bước minh bạch trên sơ đồ:*
> 1. *Khi sự cố nổ ra ➔ 2. Hệ thống thu thập toàn bộ log, metrics, lịch sử chạy làm bằng chứng ➔ 3. Đẩy qua bộ quy tắc chẩn đoán (Diagnosis Rules) ➔ 4. Đưa ra nguyên nhân khả dĩ nhất (Probable Cause) kèm độ tin cậy (Confidence score) ➔ 5. Xuất danh sách khuyến nghị khắc phục.*
> 
> *Ví dụ ở khối code giữa slide: Khi runtime của Glue tăng cao **ĐỒNG THỜI** file S3 đầu vào bị thiếu **ĐỒNG THỜI** tiến trình đẩy data phía trên bị trễ ➔ Thuật toán kết luận ngay: **Nguyên nhân do tiến trình Ingestion phía trên bị chậm (Upstream Ingestion Delay)**.*
> 
> *Toàn bộ quy tắc trong MVP hoàn toàn minh bạch, có thể kiểm toán (Auditable), không phải là khối hộp đen (Black-box).*

- **📌 Mẹo tương tác:** Rút kinh nghiệm từ các thuật toán AI phức tạp, nhấn mạnh tính **Minh bạch & Có thể giải trình (Auditable & Explainable)**.

---

### SLIDE 18: KỊCH BẢN MINH HỌA (SCENARIO DEMO)
- **Tiêu đề:** SCENARIO: GLUE / S3 SLA BREACH
- **Thời lượng:** 45 giây
- **Mục tiêu:** Dùng ví dụ thực tế về Glue/S3 để người nghe dễ hình dung luồng xử lý sự cố.

> **💬 Lời thoại:**
> *"Để các anh chị dễ hình dung, Slide 18 tóm tắt luồng xử lý cho kịch bản **Vỡ SLA do Glue/S3**:*
> 
> *Bắt đầu từ tín hiệu thô CloudWatch nhận diện Glue job chạy lâu ➔ Tín hiệu được đẩy qua EventBridge/SQS ➔ DataPulse phát hiện vượt ngưỡng SLA ➔ Tự động gom thời gian file S3 về và lịch sử chạy ➔ Xâu chuỗi bằng chứng và đưa ra nguyên nhân: 'File S3 đến trễ do tiến trình upstream bị chậm'.*
> 
> *Toàn bộ luồng này diễn ra tự động hoàn toàn dưới 1 phút."*

---

### SLIDE 19: GIAO DIỆN XỬ LÝ SỰ CỐ (INCIDENT WALKTHROUGH)
- **Tiêu đề:** HOW THE INCIDENT WOULD APPEAR TO THE ENGINEER
- **Thời lượng:** 45 giây
- **Mục tiêu:** Minh họa màn hình chi tiết sự cố mà Data Engineer nhìn thấy trên giao diện DataPulse.

> **💬 Lời thoại:**
> *"Đây là cách thông tin sự cố hiển thị trực quan trước mắt Data Engineer trên Dashboard của DataPulse:*
> 
> *- Phía trái hiển thị **Bằng chứng xâu chuỗi (Correlated Evidence)**: Chi tiết thời gian Glue vượt ngưỡng và thời điểm file S3 về trễ.*
> *- Phía phải trên hiển thị **Nguyên nhân gốc rễ đề xuất (Probable Root Cause)**.*
> *- Phía phải dưới là **Danh sách 3 bước khuyến nghị (Recommendation)**: 1. Kiểm tra tiến trình upstream; 2. Kiểm tra SLA giao file S3; 3. Xác nhận tính đầy đủ trước khi trigger chạy lại.*
> 
> *Kỹ sư có đủ thông tin để hành động ngay trong 30 giây thay vì mất 30 phút tự dò log."*

---

### SLIDE 20: KIẾN TRÚC BẢO MẬT READ-ONLY (SECURITY ARCHITECTURE)
- **Tiêu đề:** READ-ONLY BY DESIGN
- **Thời lượng:** 1 phút
- **Mục tiêu:** Giải tỏa lo ngại về an toàn thông tin khi kết nối hệ thống giám sát vào tài khoản AWS của khách hàng.

> **💬 Lời thoại:**
> *"Một câu hỏi rất quan trọng: **Liệu DataPulse có làm ảnh hưởng tới hệ thống Production của khách hàng không?***
> 
> *Câu trả lời của nhóm là: **Bảo mật tuyệt đối nhờ nguyên tắc Read-Only by Design**.*
> 
> *1. **Không lưu Key cố định:** DataPulse sử dụng cơ chế AWS STS AssumeRole với IAM Role tạm thời. Không có bất kỳ AWS Access Key dài hạn nào được lưu trữ.*
> *2. **Quyền hạn tối thiểu (Least-Privilege Read):** DataPulse chỉ xin đúng các quyền READ để đọc metrics/logs từ CloudWatch, Glue, S3, Lambda, Step Functions.*
> *3. **Không can thiệp Production:** Trong phạm vi MVP, DataPulse **chỉ quan sát và đưa ra khuyến nghị**, tuyệt đối không có quyền ghi, xóa, khởi động hay dừng bất kỳ tài nguyên Production nào của khách hàng.*
> *4. Xác thực người dùng qua Amazon Cognito, mã hóa dữ liệu KMS và ghi log kiểm toán CloudTrail đầy đủ."*

- **📌 Mẹo tương tác:** Nhấn mạnh cụm từ **"Observe, Don't Execute"** (Chỉ quan sát, không can thiệp).

---

### SLIDE 21: PHẠM VI MVP 8 TUẦN (MVP SCOPE)
- **Tiêu đề:** WHAT WE CAN REALISTICALLY BUILD IN 8 WEEKS
- **Thời lượng:** 1 phút
- **Mục tiêu:** Minh bạch phạm vi làm được (In-Scope) và tạm hoãn (Out-of-Scope) để đảm bảo tính khả thi trong 8 tuần.

> **💬 Lời thoại:**
> *"Để đảm bảo dự án hoàn thành đúng hạn 8 tuần với chất lượng cao nhất, nhóm đã phân định rõ phạm vi công việc:*
> 
> *- **Nằm trong phạm vi 8 tuần (In Scope):** Tập trung hoàn thiện luồng telemetry AWS cốt lõi (Glue, S3, Lambda, Step Functions, CloudWatch, EventBridge), thuật toán chẩn đoán dựa trên quy tắc, tích hợp IAM Read-only an toàn và màn hình Dashboard tập trung hoàn chỉnh.*
> 
> *- **Tạm hoãn sang giai đoạn sau (Out of Scope):** Các tính năng phức tạp như hỗ trợ Đa đám mây (Azure/GCP), giám sát hạ tầng Kubernetes, tự động sửa lỗi Production hay các Agent AI tự trị sẽ được hoãn lại để bảo vệ mục tiêu MVP."*

---

### SLIDE 22: KẾ HOẠCH TUẦN 1 (WEEK 1 PLAN)
- **Tiêu đề:** WEEK 1: ARCHITECTURE & SPECIFICATION
- **Thời lượng:** 45 giây
- **Mục tiêu:** Chi tiết hóa các đầu việc và sản phẩm bàn giao ngay trong Tuần 1.

> **💬 Lời thoại:**
> *"Đối với Tuần 1 — tuần hiện tại của dự án, mục tiêu hàng đầu của nhóm là **Chốt tài liệu kỹ thuật và Giảm thiểu rủi ro kiến trúc** trước khi viết code sản phẩm.*
> 
> *Các sản phẩm bàn giao cuối Tuần 1 bao gồm:*
> 1. *Tài liệu định nghĩa bài toán và phạm vi ranh giới MVP hoàn chỉnh.*
> 2. *Sơ đồ kiến trúc đề xuất chi tiết qua 6 lớp.*
> 3. *Bản thảo chính sách IAM Read-only theo chuẩn Least-privilege.*
> 4. *Bộ khung mã nguồn hạ tầng mẫu bằng AWS CloudFormation."*

---

### SLIDE 23: LỘ TRÌNH 8 TUẦN (8-WEEK ROADMAP)
- **Tiêu đề:** 8-WEEK DELIVERY ROADMAP
- **Thời lượng:** 1 phút
- **Mục tiêu:** Trình bày lộ trình triển khai 8 tuần mạch lạc theo từng lớp kiến trúc.

> **💬 Lời thoại:**
> *"Lộ trình 8 tuần của DataPulse được chia thành các cột mốc rõ ràng:*
> 
> *- **Tuần 1:** Kiến trúc & Tài liệu kỹ thuật.*
> *- **Tuần 2:** Xây dựng lớp Connect (Tích hợp IAM Role & Đọc dữ liệu AWS).*
> *- **Tuần 3:** Xây dựng lớp Monitor (Thu thập & Chuyển đổi dữ liệu chuẩn hóa).*
> *- **Tuần 4:** Xây dựng lớp Detect (Cấu hình quy tắc cảnh báo lỗi & vỡ SLA).*
> *- **Tuần 5:** Xây dựng lớp Diagnose (Engine xâu chuỗi bằng chứng & chẩn đoán).*
> *- **Tuần 6:** Xây dựng lớp Recommend (Áp bản đồ gợi ý xử lý sự cố).*
> *- **Tuần 7:** Phát triển giao diện Dashboard & Chỉ số Reliability Score.*
> *- **Tuần 8:** Tích hợp toàn hệ thống, Kịch bản Demo thực tế & Nghiệm thu capstone."*

- **📌 Mẹo tương tác:** Rà tay theo dòng thời gian từ Tuần 1 đến Tuần 8.

---

### SLIDE 24: TIÊU CHÍ HOÀN THÀNH MVP (SUCCESS CRITERIA)
- **Tiêu đề:** WHAT "DONE" LOOKS LIKE FOR THE MVP
- **Thời lượng:** 1 phút
- **Mục tiêu:** Định nghĩa rõ ràng định nghĩa "Hoàn thành" (Definition of Done) cùng các chỉ số kỹ thuật mục tiêu.

> **💬 Lời thoại:**
> *"Slide 24 thể hiện định nghĩa **'Thế nào là HOÀN THÀNH (DONE)'** đối với dự án DataPulse:*
> 
> *Một sản phẩm MVP hoàn chỉnh phải đạt 5 tiêu chí cốt lõi:*
> 1. *Demonstrate thành công luồng khép kín từ Connect ➔ Monitor ➔ Detect ➔ Diagnose ➔ Recommend ➔ Resolve.*
> 2. *Tích hợp chuẩn AWS-Native qua IAM Read-only.*
> 3. *Bao quát đủ 5 chỉ số độ tin cậy (Failure, Freshness, SLA, Quality, Runtime).*
> 4. *Chẩn đoán thông minh dựa trên bằng chứng xâu chuỗi.*
> 5. *Đảm bảo an toàn bảo mật hệ thống.*
> 
> *Các chỉ số kỹ thuật mục tiêu (Technical Targets): **Độ trễ phát hiện sự kiện < 1 phút**, Hỗ trợ **>= 5 kịch bản sự cố**, Tỷ lệ phủ gợi ý **>= 80%** và Ít nhất **1 kịch bản E2E được kiểm chứng hoàn hảo**."*

---

### SLIDE 25: TẦM NHÌN TƯƠNG LAI (BEYOND THE MVP)
- **Tiêu đề:** BEYOND THE MVP
- **Thời lượng:** 1 phút
- **Mục tiêu:** Mở ra tầm nhìn phát triển lâu dài với các công nghệ tiên tiến (Gen-AI, Predictive Shield, Auto-Remediation, Lineage).

> **💬 Lời thoại:**
> *"Mặc dù MVP tập trung vào các quy tắc Rule-based minh bạch, nhóm đã vạch sẵn **Tầm nhìn 4 giai đoạn phát triển mở rộng trong tương lai (Beyond MVP)**:*
> 
> 1. ***Phase 01 — AI-Assisted Diagnosis:** Đưa LLM vào đọc log và lịch sử sự cố để tự động tóm tắt nguyên nhân bằng ngôn ngữ tự nhiên.*
> 2. ***Phase 02 — Predictive Reliability:** Sử dụng mô hình dự báo để phát hiện nguy cơ trễ SLA trước khi sự cố thực sự xảy ra.*
> 3. ***Phase 03 — Auto-Remediation:** Tự động sửa các lỗi nhẹ đã được phê duyệt trước với cơ chế Human-in-the-loop đảm bảo an toàn.*
> 4. ***Phase 04 — Data Lineage:** Xây dựng sơ đồ đồ thị trực quan hóa luồng đi của dữ liệu từ nguồn Ingestion đến kho dữ liệu Warehouse.*

- **📌 Mẹo tương tác:** Thể hiện tinh thần học hỏi và tầm nhìn dài hạn cho dự án.

---

### SLIDE 26: LỜI CẢM ƠN & Q&A (CONCLUSION)
- **Tiêu đề:** THANK YOU FOR LISTENING & OPEN FOR Q&A
- **Thời lượng:** 30 giây
- **Mục tiêu:** Tóm lược bài nói, gửi lời cảm ơn và mở phần thảo luận hỏi đáp.

> **💬 Lời thoại:**
> *"Đó là toàn bộ nội dung báo cáo OJT và thiết kế dự án DataPulse mà em muốn chia sẻ tới các anh chị hôm nay.*
> 
> *Em xin chân thành cảm ơn các anh chị Mentors và mọi người đã chú ý lắng nghe! Sau đây, em rất mong nhận được những góp ý, câu hỏi và nhận xét từ các anh chị để giúp nhóm hoàn thiện dự án tốt hơn trong các tuần tiếp theo.*
> 
> *Em xin nhường lời lại cho buổi thảo luận Q&A ạ!"*

- **📌 Mẹo tương tác:** Cúi đầu nhẹ chào thân thiện, mỉm cười và sẵn sàng ghi chép các câu hỏi Q&A từ Mentors.

---

## BỘ CÂU HỎI Q&A DỰ PHÒNG THƯỜNG GẶP (FREQUENTLY ASKED QUESTIONS)

### Q1: Tại sao MVP lại dùng Rule-based mà không dùng AI/LLM ngay từ đầu?
> **Trả lời:** Trong quản lý độ tin cậy dữ liệu (Data Reliability), tính **Chính xác, Khả năng giải trình (Explainability) và Tốc độ** là ưu tiên hàng đầu. Mô hình Rule-based đảm bảo kết quả deterministic (xác định), không lo bị hallicunation (ảo giác AI) và có thể kiểm toán minh bạch. Khi hệ thống đã chạy ổn định với bộ quy tắc chuẩn, nhóm mới đưa LLM vào ở Phase 01 để hỗ trợ tóm tắt log ngữ cảnh.

### Q2: Cơ chế AssumeRole hoạt động như thế nào và có an toàn không?
> **Trả lời:** Khách hàng sẽ tạo một IAM Role trong tài khoản AWS của họ với các chính sách Read-Only được định nghĩa sẵn. DataPulse sẽ gọi API `sts:AssumeRole` để lấy một cặp Security Credentials tạm thời (có thời hạn tối đa vài giờ). Cặp key này tự động hết hạn, DataPulse không bao giờ lưu static AWS access key nào trong CSDL, đảm bảo an toàn 100%.

### Q3: Nếu sự kiện nổ ra hàng nghìn log một lúc thì hệ thống có bị nghẽn không?
> **Trả lời:** Nhóm đã thiết kế theo kiến trúc Event-Driven (EDA): Mọi sự kiện từ EventBridge được đẩy vào hàng đợi **Amazon SQS**. SQS đóng vai trò làm đệm chứa tin nhắn, sau đó **AWS Lambda** sẽ rút tin nhắn ra xử lý theo đợt (batch processing) và tự động co giãn (scale-out) số lượng hàm Lambda chạy song song. Vì vậy hệ thống hoàn toàn chịu được traffic spikes mà không lo đứt gãy.

---
*Tài liệu kịch bản thuyết trình được biên soạn phục vụ báo cáo OJT dự án DataPulse.*
