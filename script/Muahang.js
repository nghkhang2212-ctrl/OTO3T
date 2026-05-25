document.addEventListener('DOMContentLoaded', function() {
    // --- 1. XỬ LÝ MỞ/ĐÓNG MODAL ---
    const buyModal = document.getElementById('buyModal');
    const buyButtons = document.querySelectorAll('.btn-buy');
    const closeBtn = document.querySelector('.close');
    const selectedCarText = document.getElementById('selectedCarName');
    const buyForm = document.getElementById('buyForm');
    // Gán sự kiện mở modal cho tất cả nút "Mua ngay"
buyButtons.forEach(button => {
    button.addEventListener('click', function() {
        // KIỂM TRA ĐĂNG NHẬP TRƯỚC
        const currentUser = JSON.parse(sessionStorage.getItem('LOGGED_IN_USER'));
        
        if (!currentUser) {
            alert("Vui lòng đăng nhập để thực hiện chức năng mua xe!");
            window.location.href = "Login.html"; // Chuyển hướng khách đi đăng nhập
            return; // Dừng lại, không mở Modal
        }

        // Nếu đã đăng nhập thì mới chạy tiếp các dòng dưới
        const carName = this.parentElement.querySelector('h3').innerText;
        selectedCarText.innerText = "Sản phẩm: " + carName;
        
        if(buyForm.elements['Fullname']) {
            buyForm.elements['Fullname'].value = currentUser.name;
        }
        buyModal.style.display = "block";
    });
});    // Đóng modal khi nhấn dấu X
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            buyModal.style.display = "none";
        });
    }
    // Đóng modal khi nhấn ra ngoài vùng tối
    window.addEventListener('click', function(event) {
        if (event.target == buyModal) {
            buyModal.style.display = "none";
        }
    });
    // --- 2. XỬ LÝ GỬI FORM QUA FORMSPREE ---
    if (buyForm) {
        buyForm.addEventListener('submit', async function(e) {
            e.preventDefault(); // Chặn tải lại trang
            // Đổi text nút bấm để báo hiệu cho người dùng
            const submitBtn = buyForm.querySelector('.btn-submit-form');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = "Đang xử lý...";
            submitBtn.disabled = true;
            // Lấy toàn bộ dữ liệu từ form
            const data = new FormData(buyForm);
            // Bổ sung thêm thông tin chiếc xe khách đang chọn mua
            data.append('San_Pham_Quan_Tam', selectedCarText.innerText.replace('Sản phẩm: ', ''));
            try {
                // Gửi dữ liệu qua đường dẫn API Formspree của bạn
                const response = await fetch('https://formspree.io/f/xjglperr', {
                    method: 'POST',
                    body: data,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                if (response.ok) {
                    alert("Giao dịch thành công! Yêu cầu của bạn đã được gửi đến ban quản trị OTO 3T.");
                    buyForm.reset(); // Xóa trắng dữ liệu đã nhập
                    buyModal.style.display = "none"; // Tự động đóng form
                } else {
                    const errorData = await response.json();
                    if (Object.hasOwn(errorData, 'errors')) {
                        alert("Lỗi nhập liệu: " + errorData.errors.map(err => err.message).join(", "));
                    } else {
                        alert("Có lỗi xảy ra từ máy chủ, vui lòng thử lại sau!");
                    }
                }
            } catch (error) {
                alert("Lỗi kết nối mạng! Vui lòng kiểm tra lại Internet.");
            } finally {
                // Trả lại trạng thái ban đầu cho nút bấm
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
});