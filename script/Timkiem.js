function applyFilters() {
    const brand = document.getElementById('filterBrand').value.toUpperCase();
    const priceRange = document.getElementById('filterPrice').value;
    const fuel = document.getElementById('filterFuel').value;
    const carCards = document.getElementsByClassName('car-card');
    const sections = document.getElementsByClassName('section-title');
    for(let i = 0; i < carCards.length; i++) {
        const card = carCards[i];        
        // 1. Lấy dữ liệu từ Card
        const carName = card.querySelector('h3').innerText.toUpperCase();
        const carFuel = card.querySelector('.specs span').innerText;
        const priceText = card.querySelector('.price').innerText.replace(/\D/g, ''); // Lấy số từ giá
        const priceValue = parseInt(priceText);
        // 2. Logic kiểm tra điều kiện
        let matchBrand = (brand === 'ALL' || carName.includes(brand));
        let matchFuel = (fuel === 'all' || carFuel.includes(fuel));
        let matchPrice = true;
        if (priceRange === 'under500') matchPrice = priceValue < 500000000;
        else if (priceRange === '500-1000') matchPrice = (priceValue >= 500000000 && priceValue <= 1000000000);
        else if (priceRange === 'over1000') matchPrice = priceValue > 1000000000;
        // 3. Hiển thị hoặc ẩn
        if (matchBrand && matchFuel && matchPrice) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    }
    // Tự động ẩn các tiêu đề hãng (FORD, HONDA...) nếu không có xe nào hiển thị bên dưới
    for (let j = 0; j < sections.length; j++) {
        let nextGrid = sections[j].nextElementSibling;
        if (nextGrid && nextGrid.classList.contains('car-grid')) {
            let hasVisibleCar = Array.from(nextGrid.children).some(car => car.style.display !== "none");
            sections[j].style.display = hasVisibleCar ? "" : "none";
        }
    }
}