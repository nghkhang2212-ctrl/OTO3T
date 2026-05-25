document.addEventListener('DOMContentLoaded', function() {
    // 1. Khai báo các từ khóa (Key) để lưu trữ dữ liệu
    const DB_NAME = 'OTO3T_DATABASE';    // Tên kho lưu danh sách tài khoản (LocalStorage)
    const SESSION_KEY = 'LOGGED_IN_USER'; // Tên kho lưu người dùng hiện tại (SessionStorage)

    // 2. KIỂM TRA TRẠNG THÁI ĐĂNG NHẬP (Hiển thị trên Header)
    // Tìm khu vực chứa 2 nút Đăng nhập/Đăng ký trên thanh Menu
    const authButtons = document.querySelector('.auth-buttons');
    // Lấy thông tin người dùng từ bộ nhớ phiên nếu có
    const currentUser = JSON.parse(sessionStorage.getItem(SESSION_KEY));
if (currentUser && authButtons) {
    const firstLetter = currentUser.name.charAt(0).toUpperCase();
    authButtons.innerHTML = `
        <div class="user-logged-in" style="display: flex; align-items: center; gap: 15px;">
            <div class="user-avatar" title="${currentUser.name}" style="
                width: 50px; 
                height: 50px; 
                background-color: #d1e7ff; 
                color: #000; 
                border-radius: 50%; 
                display: flex; 
                justify-content: center; 
                align-items: center; 
                font-weight: bold;
                border: 2px solid #4a90e2;
                cursor: pointer;">
                ${firstLetter}
            </div>
            <a href="#" id="logout-btn" class="btn-login" style="background: #e74c3c;">Đăng xuất</a>
        </div>
    `;
        document.getElementById('logout-btn').addEventListener('click', function(e) {
            e.preventDefault(); // Chặn việc load lại trang của thẻ <a>
            if (confirm("Bạn có muốn đăng xuất khỏi hệ thống?")) {
                sessionStorage.removeItem(SESSION_KEY); // Xóa dữ liệu người dùng hiện tại
                window.location.href = 'index.html';    // Quay về trang chủ
            }
        });
    }
    // 3. XỬ LÝ FORM (Đăng nhập & Đăng ký)
    const form = document.querySelector('form');
    const h2 = document.querySelector('h2');
    // Nếu trang hiện tại không có Form hoặc tiêu đề H2 thì dừng xử lý
    if (!form || !h2) return;
    const pageTitle = h2.innerText; // Lấy tiêu đề trang để phân biệt logic
    // --- ĐĂNG KÝ ---
    if (pageTitle.includes("Đăng ký")) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const inputs = form.querySelectorAll('input');
            // Tạo đối tượng người dùng mới từ các ô Input
            const newUser = {
                name: inputs[0].value,
                email: inputs[1].value,
                pass: inputs[2].value
            };
            // Lấy danh sách cũ về, thêm người mới vào rồi lưu lại
            let users = JSON.parse(localStorage.getItem(DB_NAME)) || [];
            // Kiểm tra xem email đã tồn tại chưa
            if (users.some(u => u.email === newUser.email)) {
                alert("Email này đã được sử dụng!");
                return;
            }
            users.push(newUser);
            localStorage.setItem(DB_NAME, JSON.stringify(users));
            
            alert("Chúc mừng! Bạn đã đăng ký tài khoản thành công.");
            window.location.href = 'Login.html'; // Chuyển sang trang đăng nhập
        });
    }
    // --- ĐĂNG NHẬP ---
    if (pageTitle.includes("Đăng nhập")) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const inputs = form.querySelectorAll('input');
            const email = inputs[0].value;
            const pass = inputs[1].value;
            // Lấy danh sách người dùng từ LocalStorage để so khớp
            const users = JSON.parse(localStorage.getItem(DB_NAME)) || [];
            const user = users.find(u => u.email === email && u.pass === pass);
            if (user) {
                // Nếu khớp: Lưu thông tin vào SessionStorage (phiên làm việc hiện tại)
                sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
                alert("Đăng nhập thành công!");
                window.location.href = 'index.html'; // Chuyển hướng về trang chủ
            } else {
                alert("Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại!");
            }
        });
    }
});