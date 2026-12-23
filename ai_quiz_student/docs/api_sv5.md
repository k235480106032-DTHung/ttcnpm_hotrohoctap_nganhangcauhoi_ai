# Danh sách API dự kiến (Phía Sinh viên - SV5)

Đây là các endpoint dự kiến cần Backend (SV3) cung cấp để ghép nối với giao diện Sinh viên:

1. **Lấy danh sách môn học & bài ôn tập**
   - `GET /api/subjects`
   - Trả về: Danh sách môn học, số lượng câu hỏi, thời gian làm bài.

2. **Lấy đề thi**
   - `GET /api/exams/{examId}`
   - Trả về: Danh sách câu hỏi (id, nội dung, 4 đáp án, chủ đề/chương, độ khó, nguồn trích dẫn trang slide).

3. **Nộp bài thi & Chấm điểm**
   - `POST /api/exams/{examId}/submit`
   - Gửi lên: `{ answers: { questionId: selectedOption }, tabSwitchCount: number, timeSpent: number }`
   - Trả về: Điểm số, chi tiết đúng/sai, giải thích đáp án và tỷ lệ thành thạo (Mastery Score) theo từng chương.

4. **Lấy bài ôn tập thích ứng (phần yếu < 60%)**
   - `GET /api/students/{studentId}/adaptive-review`
   - Trả về: Đề luyện tập tập trung vào các chương sinh viên hay làm sai.