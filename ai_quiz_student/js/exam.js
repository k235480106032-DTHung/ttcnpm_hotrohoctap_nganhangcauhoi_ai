// Dữ liệu câu hỏi mẫu (sau này sẽ thay bằng API của Backend / RAG)
const questions = [
    {
        text: "Câu 1: Khóa chính (Primary Key) trong bảng quan hệ có đặc điểm gì?",
        options: [
            "A. Có thể chứa giá trị NULL",
            "B. Duy nhất và không được NULL",
            "C. Có thể trùng lặp giữa các dòng",
            "D. Chỉ được là kiểu số nguyên"
        ],
        answer: 1,
        source: "Giáo trình CSDL, Trang 12",
        explanation: "Khóa chính dùng để định danh duy nhất mỗi bản ghi trong bảng nên bắt buộc không trùng lặp và không được để trống (NOT NULL)."
    },
    {
        text: "Câu 2: Ngôn ngữ nào dùng để truy vấn cơ sở dữ liệu quan hệ?",
        options: [
            "A. HTML",
            "B. CSS",
            "C. SQL",
            "D. XML"
        ],
        answer: 2,
        source: "Giáo trình CSDL, Trang 25",
        explanation: "SQL (Structured Query Language) là ngôn ngữ chuẩn để thao tác và truy vấn dữ liệu trong hệ quản trị CSDL quan hệ."
    },
    {
        text: "Câu 3: Mối quan hệ phổ biến nhất giữa hai bảng trong CSDL quan hệ là gì?",
        options: [
            "A. 1-n (Một - Nhiều)",
            "B. 0-0",
            "C. Không có mối quan hệ",
            "D. Chỉ có n-n"
        ],
        answer: 0,
        source: "Giáo trình CSDL, Trang 38",
        explanation: "Quan hệ 1-n là dạng liên kết phổ biến nhất (ví dụ: 1 Lớp có Nhiều Sinh viên)."
    },
    {
        text: "Câu 4: Lệnh SQL nào dùng để lấy dữ liệu từ bảng?",
        options: [
            "A. INSERT INTO",
            "B. SELECT",
            "C. UPDATE",
            "D. DELETE"
        ],
        answer: 1,
        source: "Giáo trình CSDL, Trang 42",
        explanation: "Lệnh SELECT dùng để truy xuất/lấy dữ liệu từ một hoặc nhiều bảng."
    },
    {
        text: "Câu 5: Khóa ngoại (Foreign Key) dùng để làm gì?",
        options: [
            "A. Xóa toàn bộ dữ liệu trong bảng",
            "B. Tăng tốc độ mạng khi truy cập",
            "C. Tạo liên kết và đảm bảo toàn vẹn dữ liệu giữa các bảng",
            "D. Mã hóa mật khẩu người dùng"
        ],
        answer: 2,
        source: "Giáo trình CSDL, Trang 18",
        explanation: "Khóa ngoại tham chiếu đến khóa chính của bảng khác nhằm duy trì tính toàn vẹn tham chiếu."
    }
];

let currentIdx = 0;
let userAnswers = {};
let isSubmitted = false;

// Khởi tạo giao diện ban đầu
document.getElementById('total-count').textContent = questions.length;
const navEl = document.getElementById('question-nav');

function renderNavButtons() {
    navEl.innerHTML = '';
    questions.forEach((_, i) => {
        const btn = document.createElement('button');
        btn.className = 'nav-btn';
        if (i === currentIdx) btn.classList.add('active');
        if (userAnswers[i] !== undefined) btn.classList.add('answered');
        btn.textContent = i + 1;
        btn.onclick = () => showQuestion(i);
        navEl.appendChild(btn);
    });
}

function showQuestion(index) {
    currentIdx = index;
    const q = questions[index];
    document.getElementById('question-title').textContent = q.text;
    document.getElementById('question-source').innerHTML = `<i>* Nguồn trích dẫn (AI/RAG): ${q.source}</i>`;

    const container = document.getElementById('options-container');
    container.innerHTML = '';
    q.options.forEach((opt, i) => {
        const label = document.createElement('label');
        label.className = 'option';
        const checked = userAnswers[index] === i ? 'checked' : '';
        const disabled = isSubmitted ? 'disabled' : '';
        label.innerHTML = `<input type="radio" name="q${index}" value="${i}" ${checked} ${disabled} onchange="saveAnswer(${index}, ${i})"> ${opt}`;
        container.appendChild(label);
    });

    // Cập nhật trạng thái nút Câu trước / Câu tiếp
    document.getElementById('btn-prev').disabled = (index === 0);
    document.getElementById('btn-next').disabled = (index === questions.length - 1);

    renderNavButtons();
}

function saveAnswer(qIndex, optIndex) {
    userAnswers[qIndex] = optIndex;
    document.getElementById('answered-count').textContent = Object.keys(userAnswers).length;
    renderNavButtons();
}

function prevQuestion() {
    if (currentIdx > 0) showQuestion(currentIdx - 1);
}

function nextQuestion() {
    if (currentIdx < questions.length - 1) showQuestion(currentIdx + 1);
}

// Chạy câu hỏi đầu tiên
showQuestion(0);

// Đồng hồ đếm ngược 15 phút
let totalSeconds = 15 * 60;
const timerEl = document.getElementById('time');
const countdown = setInterval(() => {
    if (isSubmitted) {
        clearInterval(countdown);
        return;
    }
    let mins = Math.floor(totalSeconds / 60);
    let secs = totalSeconds % 60;
    timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    if (totalSeconds <= 0) {
        clearInterval(countdown);
        submitExam();
    }
    totalSeconds--;
}, 1000);

// Cảnh báo chuyển tab (giám sát cơ bản)
let tabSwitches = 0;
document.addEventListener('visibilitychange', () => {
    if (document.hidden && !isSubmitted) {
        tabSwitches++;
        document.getElementById('tab-warning').textContent = tabSwitches;
        alert(`Cảnh báo: Bạn đã rời khỏi màn hình thi (${tabSwitches} lần)!`);
    }
});

// Nộp bài, lưu kết quả và chuyển sang trang result.html
function submitExam() {
    if (typeof isSubmitted !== 'undefined' && isSubmitted) return;
    if (typeof isSubmitted !== 'undefined') isSubmitted = true;
    clearInterval(countdown);

    let score = 0;
    questions.forEach((q, i) => {
        if (userAnswers[i] === q.answer) score++;
    });

    const resultData = {
        score: score,
        total: questions.length,
        tabSwitches: typeof tabSwitches !== 'undefined' ? tabSwitches : 0,
        questions: questions,
        userAnswers: userAnswers
    };
    localStorage.setItem('examResult', JSON.stringify(resultData));
    window.location.href = 'result.html';
}