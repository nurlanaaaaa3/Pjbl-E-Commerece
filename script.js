
const products = [
    { id: 1, name: 'Implora Urban Lip Cream Matte', price: 22000, image: './implora.jpg' },
    { id: 2, name: 'Implora Jelly Tint', price: 14000, image: './jelly.jpg' },
    { id: 3, name: 'Lip Cream OMG', price: 20000, image: './omg.jpg' },
    { id: 4, name: 'Lip Cream Hanasui', price: 25000, image: './hanasui.jpg' },
    { id: 5, name: 'Mascara', price: 30000, image: './Mascara.jpg' },
    { id: 6, name: 'Eyelash', price: 10000, image: './Eyelash.jpg' },
    { id: 7, name: 'Jepit Bulu mata', price: 7000, image: './Jepit bulu mata.jpg' },
    { id: 8, name: 'Eyeshadow', price: 27000, image: './Eyeshadow.jpg' },
    { id: 9, name: 'Foundation Pixy', price: 26000, image: './Foundation Pixy.jpg' },
    { id: 10, name: 'Glad2Glow', price: 42000, image: './Glad2Glow.jpg' },
    { id: 11, name: 'Powder Wardah', price: 37000, image: './Powder Wardah.jpg' },
    { id: 12, name: 'Powder blush', price: 20000, image: './Powder blush.jpg' },
    { id: 13, name: 'EyelinerPen Implora', price: 24000, image: './EyelinerPen Implora.jpg' },
    { id: 14, name: 'Bush', price: 10000, image: './Bush.jpg' },
    { id: 15, name: 'Spons', price: 12000, image: './Spons.jpg' },
    { id: 16, name: 'Eyebrow pomade', price: 25000, image: './Eyebrow pomade.jpg' }
];


let cart = [];
let orders = [];
let selectedPayment = '';

// ===== FUNGSI NAVIGASI TAB =====
function showTab(tabName, evt) {
    // Sembunyikan semua tab content
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Hapus class active dari semua button
    document.querySelectorAll('.nav-tabs button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Tampilkan tab yang dipilih
    document.getElementById(tabName).classList.add('active');
    evt.currentTarget.classList.add('active');

    // Update riwayat jika tab history dibuka
    if (tabName === 'history') {
        displayOrderHistory();
    }
}

// ===== FUNGSI DISPLAY PRODUK =====
function displayProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" 
                    onerror="this.style.display='none';">
            </div>
            <div class="product-name">${product.name}</div>
            <div class="product-price">Rp ${product.price.toLocaleString('id-ID')}</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                Beli Sekarang
            </button>
        </div>
    `).join('');
}

// ===== FUNGSI TAMBAH KE KERANJANG =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);

    // Tambahkan validasi sederhana jika produk tidak ditemukan
    if (!product) {
        console.error('Produk dengan ID:', productId, 'tidak ditemukan.');
        return;
    }

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showNotification(`${product.name} ditambahkan ke keranjang!`);
}

// ===== FUNGSI NOTIFIKASI =====
function showNotification(message) {
    const notif = document.getElementById('notification');
    const notifText = document.getElementById('notifText');
    notifText.textContent = message;
    notif.style.display = 'block';

    setTimeout(() => {
        notif.style.display = 'none';
    }, 2500);
}

// ===== FUNGSI NAVIGASI KE KERANJANG =====
function goToCart() {
    document.getElementById('notification').style.display = 'none';
    
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.nav-tabs button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById('cart').classList.add('active');
    // Asumsi tombol keranjang adalah tombol kedua
    document.querySelectorAll('.nav-tabs button')[1].classList.add('active'); 
}

// ===== FUNGSI NAVIGASI KE CHECKOUT =====
function goToCheckout() {
    if (cart.length === 0) {
        alert('Keranjang belanja Anda masih kosong!');
        return;
    }

    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.nav-tabs button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById('checkout').classList.add('active');
    // Asumsi tombol checkout adalah tombol ketiga
    document.querySelectorAll('.nav-tabs button')[2].classList.add('active'); 
}

// ===== FUNGSI UPDATE KERANJANG =====
function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartSummary = document.getElementById('cartSummary');

    // Update badge counter
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Jika keranjang kosong
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-message">
                <div class="empty-message-icon">🛒</div>
                <p>Keranjang belanja Anda masih kosong</p>
                <p style="font-size: 0.9em; margin-top: 10px;">Yuk, mulai belanja sekarang!</p>
            </div>
        `;
        cartSummary.style.display = 'none';
        return;
    }

    // Tampilkan item keranjang
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">Rp ${item.price.toLocaleString('id-ID')}</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Hapus</button>
        </div>
    `).join('');

    // Hitung total
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 7000;
    const total = subtotal + shipping;

    // Update summary
    document.getElementById('subtotal').textContent = `Rp ${subtotal.toLocaleString('id-ID')}`;
    document.getElementById('total').textContent = `Rp ${total.toLocaleString('id-ID')}`;
    cartSummary.style.display = 'block';
}

// ===== FUNGSI UPDATE KUANTITAS =====
function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// ===== FUNGSI HAPUS DARI KERANJANG =====
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showNotification('Produk berhasil dihapus dari keranjang');
}

// ==========================================================
// ===== FUNGSI PILIH METODE PEMBAYARAN (PERBAIKAN) =====
// Catatan: Fungsi ini sekarang membutuhkan 'event' di HTML
// Ubah HTML Anda dari onclick="selectPayment('method')" menjadi 
// onclick="selectPayment('method', event)"
function selectPayment(method, evt) {
    // Hapus class 'selected' dari semua metode pembayaran
    document.querySelectorAll('.payment-method').forEach(pm => {
        pm.classList.remove('selected');
    });
    
    // Tambahkan class 'selected' pada elemen yang sedang di-klik
    if (evt && evt.currentTarget) {
        evt.currentTarget.classList.add('selected');
        selectedPayment = method;
    } else {
        // Jika dipanggil tanpa event, set method saja
        selectedPayment = method;
    }
}
// ==========================================================


// ===== FUNGSI GET NAMA PEMBAYARAN =====
function getPaymentName(method) {
    const names = {
        'transfer': 'Transfer Bank',
        'ewallet': 'E-Wallet',
        'cod': 'Cash on Delivery (COD)',
        'credit': 'Kartu Kredit'
    };
    return names[method] || method;
}

// ===== FUNGSI PROSES PESANAN =====
function processOrder() {
    if (cart.length === 0) {
        alert('Keranjang belanja Anda masih kosong!');
        return;
    }

    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const address = document.getElementById('customerAddress').value.trim();

    // Validasi input
    if (!name || !phone || !address) {
        alert('Mohon lengkapi semua data pengiriman!');
        return;
    }

    if (!selectedPayment) {
        alert('Mohon pilih metode pembayaran!');
        return;
    }

    // Validasi nomor telepon
    if (!/^08\d{8,11}$/.test(phone)) {
        alert('Nomor telepon tidak valid! Harus diawali 08 dan terdiri dari 10-13 digit.');
        return;
    }

    // Hitung total
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 7000;
    const total = subtotal + shipping;
    
    const now = new Date(); // Objek tanggal/waktu saat ini

    // Buat order
    const order = {
        id: 'ORD' + now.getTime(), // Menggunakan timestamp untuk ID unik
        date: now.toLocaleString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }),
        customer: { name, phone, address },
        items: [...cart],
        payment: getPaymentName(selectedPayment),
        subtotal,
        shipping,
        total,
        status: 'Berhasil'
    };

    orders.push(order);
    displayReceipt(order);
    
    // Reset form dan keranjang
    cart = [];
    updateCart();
    resetCheckoutForm();
}

// ===== FUNGSI RESET FORM CHECKOUT =====
function resetCheckoutForm() {
    document.getElementById('customerName').value = '';
    document.getElementById('customerPhone').value = '';
    document.getElementById('customerAddress').value = '';
    document.querySelectorAll('.payment-method').forEach(pm => {
        pm.classList.remove('selected');
    });
    selectedPayment = '';
}

// ===== FUNGSI DISPLAY RECEIPT =====
function displayReceipt(order) {
    const checkout = document.getElementById('checkout');
    checkout.innerHTML = `
        <div class="receipt">
            <div class="receipt-header">
                <div style="display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 15px;">
                    <div style="font-size: 50px;">💄</div>
                </div>
                <h2>Lanaria Beauty</h2>
                <p style="font-size: 1.1em; margin-top: 5px;">NOTA PEMESANAN</p>
            </div>
            
            <div class="receipt-info">
                <div class="receipt-row">
                    <strong>No. Pesanan:</strong>
                    <span>${order.id}</span>
                </div>
                <div class="receipt-row">
                    <strong>Tanggal:</strong>
                    <span>${order.date}</span>
                </div>
                <div class="receipt-row">
                    <strong>Nama:</strong>
                    <span>${order.customer.name}</span>
                </div>
                <div class="receipt-row">
                    <strong>Telepon:</strong>
                    <span>${order.customer.phone}</span>
                </div>
                <div class="receipt-row">
                    <strong>Alamat:</strong>
                    <span>${order.customer.address}</span>
                </div>
                <div class="receipt-row">
                    <strong>Pembayaran:</strong>
                    <span>${order.payment}</span>
                </div>
            </div>
            
            <div class="receipt-items">
                <h3>Detail Pesanan:</h3>
                ${order.items.map(item => `
                    <div class="receipt-item">
                        <span>${item.name} <strong>×${item.quantity}</strong></span>
                        <span><strong>Rp ${(item.price * item.quantity).toLocaleString('id-ID')}</strong></span>
                    </div>
                `).join('')}
            </div>
            
            <div class="receipt-info" style="margin-top: 25px;">
                <div class="receipt-row">
                    <strong>Subtotal:</strong>
                    <span>Rp ${order.subtotal.toLocaleString('id-ID')}</span>
                </div>
                <div class="receipt-row">
                    <strong>Ongkir:</strong>
                    <span>Rp ${order.shipping.toLocaleString('id-ID')}</span>
                </div>
                <div class="receipt-row" style="border-top: 3px solid #e91e63; padding-top: 15px; margin-top: 15px; font-size: 1.4em; color: #e91e63;">
                    <strong>TOTAL:</strong>
                    <strong>Rp ${order.total.toLocaleString('id-ID')}</strong>
                </div>
            </div>
            
            <div style="background: #fff3e0; padding: 20px; border-radius: 10px; margin-top: 30px; border-left: 4px solid #ff9800;">
                <p style="margin: 0; color: #e65100;">
                    <strong>📦 Informasi Pengiriman:</strong><br>
                    Pesanan Anda akan segera diproses. Terima kasih telah berbelanja di Lanaria Beauty!
                </p>
            </div>
            
            <button class="checkout-btn" onclick="location.reload()" style="margin-top: 25px;">
                🛍️ Belanja Lagi
            </button>
        </div>
    `;
}

// ===== FUNGSI DISPLAY RIWAYAT PESANAN (Sudah Benar) =====
function displayOrderHistory() {
    const historyDiv = document.getElementById('orderHistory');
    
    if (orders.length === 0) {
        historyDiv.innerHTML = `
            <div class="empty-message">
                <div class="empty-message-icon">📋</div>
                <p>Belum ada riwayat pemesanan</p>
                <p style="font-size: 0.9em; margin-top: 10px;">Pesanan Anda akan muncul di sini</p>
            </div>
        `;
        return;
    }

    // Menggunakan .reverse() agar pesanan terbaru ada di paling atas
    historyDiv.innerHTML = orders.reverse().map(order => `
        <div class="history-item">
            <div class="history-header">
                <div>
                    <div class="order-id">${order.id}</div>
                    <div class="order-date">${order.date}</div>
                </div>
                <span class="order-status status-success">${order.status}</span>
            </div>
            
            <div style="margin-bottom: 15px;">
                <strong>👤 Pelanggan:</strong> ${order.customer.name}<br>
                <strong>💳 Pembayaran:</strong> ${order.payment}
            </div>
            
            <div style="background: #f5f5f5; padding: 15px; border-radius: 8px;">
                ${order.items.map(item => `
                    <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e0e0e0;">
                        <span>${item.name} <strong>×${item.quantity}</strong></span>
                        <span><strong>Rp ${(item.price * item.quantity).toLocaleString('id-ID')}</strong></span>
                    </div>
                `).join('')}
                
                <div style="display: flex; justify-content: space-between; padding: 15px 0 5px 0; margin-top: 10px; border-top: 2px solid #e91e63; font-weight: 700; color: #e91e63; font-size: 1.1em;">
                    <span>TOTAL:</span>
                    <span>Rp ${order.total.toLocaleString('id-ID')}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== INISIALISASI SAAT HALAMAN DIMUAT =====
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    updateCart();
    console.log('✨ Lanaria Beauty - Ready!');
});