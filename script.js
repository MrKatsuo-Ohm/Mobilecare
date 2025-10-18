// ====================================
// JAVASCRIPT สำหรับ Mobile Care by เอก
// ====================================

// ฟังก์ชันหลักที่รันเมื่อโหลดหน้า
document.addEventListener('DOMContentLoaded', function() {
    console.log("Mobile Care by เอก - Script Loaded");

    // ... ในฟังก์ชันหลัก document.addEventListener('DOMContentLoaded', function() { ...

    // 1. จัดการปุ่มสั่งซื้อสินค้า (BUY NOW) ในหน้า index.html
    setupBuyButtons();

    // 2. จัดการปุ่มนัดซ่อม (BOOK REPAIR)
    setupRepairButtons();

    // 3. จัดการการแสดงผลของตะกร้าสินค้าในหน้า cart.html
    if (document.querySelector('.cart-layout')) {
        renderCartPage();
    }
    
    // 4. อัปเดตจำนวนบนไอคอนตะกร้าเสมอ
    updateCartBadge(); // <--- เพิ่มตรงนี้

});

// ----------------------------------------------------
// ฟังก์ชัน 1: จัดการการเพิ่มสินค้าลงใน Local Storage (หน้า index.html)
// ----------------------------------------------------
function setupBuyButtons() {
    const buyButtons = document.querySelectorAll('.buy-cta:not(.large-cta)');
    buyButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault(); 
            
            // ... ในฟังก์ชัน setupBuyButtons() ...

// ดึงข้อมูลสินค้าจาก HTML
const productCard = this.closest('.product-card');
const productName = productCard.querySelector('h4').textContent;
const productId = productCard.getAttribute('data-id'); // <--- เพิ่มโค้ดนี้เพื่อดึง ID
const productPriceText = productCard.querySelector('.price-tag').textContent.replace('฿', '').replace(',', '');
const productPrice = parseInt(productPriceText);

// สร้าง Object สินค้า
const newItem = {
    id: productId, // <--- ใช้ ID ที่ดึงมา
    name: productName,
    price: productPrice,
    quantity: 1
};

addToCart(newItem);

// ...

            alert(`✅ "${productName}" ได้ถูกเพิ่มเข้าตะกร้าเรียบร้อยแล้ว! Mobile Care by เอก ขอบคุณที่ไว้วางใจครับ`);
        });
    });
}

function getCart() {
    // ดึงตะกร้าจาก Local Storage (ถ้าไม่มี ให้คืนค่า Array ว่าง)
    const cart = localStorage.getItem('mobileCareCart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    // บันทึกตะกร้าลงใน Local Storage
    localStorage.setItem('mobileCareCart', JSON.stringify(cart));
}

function addToCart(item) {
    let cart = getCart();
    const existingItem = cart.find(i => i.id === item.id);

    // ... ในฟังก์ชัน addToCart(item) ...

    if (existingItem) {
        // ถ้ามีสินค้าอยู่แล้ว ให้เพิ่มจำนวน
        existingItem.quantity += 1;
    } else {
        // ถ้าเป็นสินค้าใหม่ ให้เพิ่มเข้าไปในตะกร้า
        cart.push(item);
    }
    
    saveCart(cart);
    updateCartBadge(); // <--- เพิ่มตรงนี้
}


// ----------------------------------------------------
// ฟังก์ชัน 2: จัดการปุ่มนัดซ่อม (เหมือนเดิม)
// ----------------------------------------------------
function setupRepairButtons() {
    const repairButtons = document.querySelectorAll('.repair-cta');
    repairButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault(); 
            const problem = prompt('กรุณาระบุอาการเสียโดยย่อ (เช่น "จอแตก", "แบตเสื่อม", "เปิดไม่ติด"):');

            if (problem && problem.trim() !== '') {
                 alert(`🛠️ รับทราบอาการ: "${problem.trim()}" แล้วครับ!\nช่างเอกจะรีบตรวจสอบข้อมูลและติดต่อกลับไปเพื่อยืนยันคิวซ่อมภายใน 30 นาที!`);
            } else {
                 alert('ยกเลิกการนัดหมาย. หากต้องการความช่วยเหลือเร่งด่วน โทรหาเราได้เลยนะครับ!');
            }
        });
    });
}


// ----------------------------------------------------
// ฟังก์ชัน 3: จัดการการแสดงผลตะกร้าสินค้า (หน้า cart.html)
// ----------------------------------------------------
function renderCartPage() {
    const cartItemsList = document.querySelector('.cart-items-list');
    const emptyMessage = document.getElementById('empty-cart-message');
    let cart = getCart();
    
    // เคลียร์รายการเดิมทั้งหมด (รวมถึงข้อความ "ตะกร้าว่างเปล่า" ที่เพิ่มใน HTML ไว้ชั่วคราว)
    cartItemsList.innerHTML = ''; 

    if (cart.length === 0) {
        // 3.1 แสดงข้อความตะกร้าว่างเปล่า
        cartItemsList.appendChild(emptyMessage);
    } else {
        // 3.2 สร้างรายการสินค้าจาก Local Storage
         // ลบข้อความว่างเปล่าออกถ้ามีสินค้า
        cart.forEach(item => {
            const itemElement = createCartItemElement(item);
            cartItemsList.appendChild(itemElement);
        });
    }

    // 3.3 คำนวณยอดรวมครั้งแรก
    calculateCartTotal();
}


// ฟังก์ชันสร้างองค์ประกอบ HTML ของสินค้าแต่ละชิ้น
function createCartItemElement(item) {
    const total = item.price * item.quantity;
    const itemDiv = document.createElement('div');
    itemDiv.classList.add('cart-item');
    itemDiv.setAttribute('data-id', item.id);
    itemDiv.setAttribute('data-price', item.price);

    // ใส่ HTML ภายใน (เหมือนที่เคยเขียนใน cart.html)
    itemDiv.innerHTML = `
        <img src="https://via.placeholder.com/100x100/3498DB/FFFFFF?text=${item.id.substring(0,6)}" alt="${item.name}">
        <div class="item-details">
            <h4>${item.name}</h4>
            <p class="item-info">สินค้าใหม่ / รับประกัน 1 ปี</p>
            <p class="item-price">฿${item.price.toLocaleString('en-US')}</p>
        </div>
        <div class="item-quantity">
            <button class="qty-btn" onclick="updateCartQuantity('${item.id}', -1)">-</button>
            <input type="number" value="${item.quantity}" min="1" onchange="updateCartQuantityFromInput('${item.id}', this.value)">
            <button class="qty-btn" onclick="updateCartQuantity('${item.id}', 1)">+</button>
        </div>
        <p class="item-total" data-total="${total}">฿${total.toLocaleString('en-US')}</p>
        <button class="remove-btn" onclick="removeCartItem('${item.id}')"><i class="fas fa-times"></i></button>
    `;

    return itemDiv;
}


// ----------------------------------------------------
// ฟังก์ชัน 4: จัดการการคำนวณและอัพเดต (หน้า cart.html)
// ----------------------------------------------------

// ฟังก์ชันคำนวณยอดรวมของตะกร้า
function calculateCartTotal() {
    let subtotal = 0;
    const cart = getCart();
    
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    const grandTotal = subtotal; // ค่าจัดส่ง FREE!
    
    // อัพเดท HTML
    document.getElementById('subtotal').textContent = `฿${subtotal.toLocaleString('en-US')}`;
    document.getElementById('grand-total').textContent = `฿${grandTotal.toLocaleString('en-US')}`;
}

// อัพเดตจำนวนสินค้า (+/-)
function updateCartQuantity(itemId, change) {
    let cart = getCart();
    const item = cart.find(i => i.id === itemId);

    // ... ในฟังก์ชัน updateCartQuantity(itemId, change) ...

    if (item) {
        item.quantity = Math.max(1, item.quantity + change); // ป้องกันไม่ให้ต่ำกว่า 1
        saveCart(cart);
        renderCartPage(); // โหลดหน้าใหม่ทั้งหมด
        updateCartBadge(); // <--- เพิ่มตรงนี้
    }
}

// อัพเดตจำนวนสินค้า (จากกล่อง Input)
function updateCartQuantityFromInput(itemId, value) {
    const newQuantity = parseInt(value);
    if (isNaN(newQuantity) || newQuantity < 1) return;

    let cart = getCart();
    const item = cart.find(i => i.id === itemId);

    if (item) {
        item.quantity = newQuantity;
        saveCart(cart);
        renderCartPage();
    }
}


// ลบสินค้าออกจากตะกร้า
function removeCartItem(itemId) {
    // ... ในฟังก์ชัน removeCartItem(itemId) ...

    if (confirm('ต้องการลบสินค้ารายการนี้ออกจากตะกร้าหรือไม่?')) {
        let cart = getCart();
        cart = cart.filter(item => item.id !== itemId);
        saveCart(cart);
        renderCartPage(); // โหลดหน้าใหม่หลังลบ
        updateCartBadge(); // <--- เพิ่มตรงนี้
    }
}
// ----------------------------------------------------
// ฟังก์ชัน 5: จัดการ Badge จำนวนสินค้า
// ----------------------------------------------------
function updateCartBadge() {
    const cart = getCart();
    // คำนวณจำนวนสินค้าทั้งหมด (ไม่ใช่จำนวนรายการ แต่เป็นผลรวม quantity)
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    const badgeElement = document.getElementById('cart-count');
    const container = document.querySelector('.cart-icon-container');

    if (badgeElement && container) {
        if (totalItems > 0) {
            badgeElement.textContent = totalItems;
            container.classList.add('has-items'); // เพิ่มคลาสเพื่อแสดง badge
        } else {
            badgeElement.textContent = '0';
            container.classList.remove('has-items'); // ลบคลาสเพื่อซ่อน badge
        }
    }
}