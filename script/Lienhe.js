document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');

    // Tự động điền Tên và Email nếu khách hàng đã đăng nhập
    const currentUser = JSON.parse(sessionStorage.getItem('LOGGED_IN_USER'));
    if (currentUser && contactForm) {
        if (contactForm.elements['Name']) contactForm.elements['Name'].value = currentUser.name;
        if (contactForm.elements['Email']) contactForm.elements['Email'].value = currentUser.email;
    }

    // Xử lý khi nhấn nút Gửi
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault(); // Chặn hành vi tải lại trang mặc định

            // Đổi text nút bấm để báo hiệu cho người dùng
            const submitBtn = contactForm.querySelector('.btn-submit-contact');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = "Đang gửi...";
            submitBtn.disabled = true;

            const data = new FormData(contactForm);

            try {
                // Gửi dữ liệu qua API Formspree dành cho trang Liên Hệ
                const response = await fetch('https://formspree.io/f/mdabpwgo', {
                    method: 'POST',
                    body: data,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    alert("Cảm ơn bạn! Lời nhắn đã được gửi đến ban quản trị. Chúng tôi sẽ phản hồi sớm nhất qua Email/SĐT của bạn.");
                    contactForm.reset(); // Xóa trắng dữ liệu sau khi gửi thành công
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