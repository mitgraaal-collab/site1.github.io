// ===== МАГАЗИН - ЧИСТАЯ РАБОЧАЯ ВЕРСИЯ =====

// Данные товаров
const products = [
    {
        id: 1,
        name: "Худи CY Academy Pro",
        category: "clothes",
        price: 5490,
        description: "Премиум худи из французского хлопка с вышивкой логотипа.",
        sizes: ["S", "M", "L", "XL"],
        badge: "Хит продаж"
        
    },
    {
        id: 2,
        name: "Футболка Minimal CY",
        category: "clothes",
        price: 2490,
        description: "Белая футболка премиум-класса с минималистичным принтом.",
        sizes: ["XS", "S", "M", "L"],
        badge: "Новинка"
    },
    {
        id: 3,
        name: "Кепка Snapback CY",
        category: "accessories",
        price: 1790,
        description: "Кепка с 3D вышивкой логотипа. Регулируемый размер.",
        sizes: ["One Size"],
        badge: "Лимитированная"
    },
    {
        id: 4,
        name: "Наклейки Premium Pack",
        category: "accessories",
        price: 790,
        description: "Набор из 12 виниловых наклеек. Водостойкие.",
        sizes: ["One Size"]
    },
    {
        id: 5,
        name: "Стикерпак Telegram Pro",
        category: "digital",
        price: 0,
        description: "Эксклюзивный стикерпак из 24 стикеров.",
        sizes: ["Digital"],
        badge: "Бесплатно",
        link: "https://t.me/addstickers/CuriousYoungPack"
    },
    {
        id: 6,
        name: "Коврик для мыши XXL",
        category: "accessories",
        price: 2990,
        description: "Коврик 900x400mm с принтом состава CY.",
        sizes: ["900x400mm"]
    },
    {
        id: 7,
        name: "Толстовка Oversize",
        category: "clothes",
        price: 4290,
        description: "Оверсайз толстовка с большим принтом на спине.",
        sizes: ["M", "L", "XL"],
        badge: "Оверсайз"
    },
    {
        id: 8,
        name: "Обои 4K Pro Pack",
        category: "digital",
        price: 0,
        description: "Коллекция из 10 обоев 4K с составом и логотипом.",
        sizes: ["Digital"],
        link: "https://cy-academy.ru/wallpapers"
    }
];

// Объект с путями к изображениям - ВАШИ НАЗВАНИЯ ФАЙЛОВ
const productImages = {
    1: 'hudi.jpg',      // Худи CY Academy Pro
    2: 'futbolka.jpg',  // Футболка Minimal CY
    3: 'cap.jpg',       // Кепка Snapback CY
    4: '4.jpg',         // Наклейки Premium Pack
    6: '6.jpg',         // Коврик для мыши XXL
    7: '7.jpg',         // Толстовка Oversize
   
};

// Корзина
let cart = JSON.parse(localStorage.getItem('cy_shop_cart')) || [];
let currentFilter = 'all';
let currentSort = 'default';

// DOM элементы
let productsContainer, cartModal, cartItems, cartEmpty;
let clearCartBtn, checkoutBtn, sortSelect, shopCartIcon, shopBurger, shopLinks;

// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔄 Магазин загружается...');
    initElements();
    initShop();
    initTheme();
    renderProducts();
    setupEventListeners();
    updateCartUI();
    renderCartItems();
    hideLoader();
});

// ===== ИНИЦИАЛИЗАЦИЯ ЭЛЕМЕНТОВ =====
function initElements() {
    productsContainer = document.getElementById('productsContainer');
    cartModal = document.getElementById('cartModal');
    cartItems = document.getElementById('cartItems');
    cartEmpty = document.getElementById('cartEmpty');
    clearCartBtn = document.getElementById('clearCartBtn');
    checkoutBtn = document.getElementById('checkoutBtn');
    sortSelect = document.getElementById('sortSelect');
    shopCartIcon = document.getElementById('shopCartIcon');
    shopBurger = document.getElementById('shopBurger');
    shopLinks = document.getElementById('shopLinks');
}

// ===== ИНИЦИАЛИЗАЦИЯ МАГАЗИНА =====
function initShop() {
    if (shopBurger && shopLinks) {
        shopBurger.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            this.classList.toggle('active');
            shopLinks.classList.toggle('active');
            document.body.style.overflow = shopLinks.classList.contains('active') ? 'hidden' : '';
        });
        
        document.querySelectorAll('.shop-link').forEach(link => {
            link.addEventListener('click', () => {
                shopBurger.classList.remove('active');
                shopLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        document.addEventListener('click', function(e) {
            if (shopLinks.classList.contains('active') && 
                !shopBurger.contains(e.target) && 
                !shopLinks.contains(e.target)) {
                shopBurger.classList.remove('active');
                shopLinks.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Мобильная корзина
    const mobileCartFab = document.getElementById('mobileCartFab');
    if (mobileCartFab) {
        mobileCartFab.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            openCart();
        });
    }
}

// ===== ТЕМА =====
function initTheme() {
    const savedTheme = localStorage.getItem('cy_shop_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Десктоп кнопка
    const desktopBtn = document.getElementById('desktopThemeToggle');
    if (desktopBtn) {
        const moonIcon = desktopBtn.querySelector('.fa-moon');
        const sunIcon = desktopBtn.querySelector('.fa-sun');
        
        if (savedTheme === 'light') {
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'block';
        } else {
            moonIcon.style.display = 'block';
            sunIcon.style.display = 'none';
        }
        
        desktopBtn.onclick = function(e) {
            e.preventDefault();
            toggleTheme();
        };
    }
    
    // Мобильная кнопка
    const mobileBtn = document.getElementById('mobileThemeToggle');
    if (mobileBtn) {
        const moonIcon = mobileBtn.querySelector('.fa-moon');
        const sunIcon = mobileBtn.querySelector('.fa-sun');
        
        if (savedTheme === 'light') {
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'block';
        } else {
            moonIcon.style.display = 'block';
            sunIcon.style.display = 'none';
        }
        
        mobileBtn.onclick = function(e) {
            e.preventDefault();
            toggleTheme();
        };
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('cy_shop_theme', newTheme);
    
    // Обновляем все кнопки
    const allBtns = document.querySelectorAll('.desktop-theme-btn, .mobile-theme-btn');
    allBtns.forEach(btn => {
        const moonIcon = btn.querySelector('.fa-moon');
        const sunIcon = btn.querySelector('.fa-sun');
        
        if (moonIcon && sunIcon) {
            if (newTheme === 'light') {
                moonIcon.style.display = 'none';
                sunIcon.style.display = 'block';
            } else {
                moonIcon.style.display = 'block';
                sunIcon.style.display = 'none';
            }
        }
        
        btn.style.transform = 'scale(0.9)';
        setTimeout(() => btn.style.transform = 'scale(1)', 200);
    });
    
    showNotification(`Тема: ${newTheme === 'dark' ? 'Тёмная' : 'Светлая'}`, 'info');
}

// ===== РЕНДЕРИНГ ТОВАРОВ =====
function renderProducts() {
    if (!productsContainer) return;
    
    let filteredProducts = [...products];
    if (currentFilter !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentFilter);
    }
    
    switch(currentSort) {
        case 'price-asc': filteredProducts.sort((a, b) => a.price - b.price); break;
        case 'price-desc': filteredProducts.sort((a, b) => b.price - a.price); break;
        case 'name': filteredProducts.sort((a, b) => a.name.localeCompare(b.name)); break;
        default: filteredProducts.sort((a, b) => a.id - b.id);
    }
    
    const noProducts = document.getElementById('noProducts');
    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = '';
        if (noProducts) noProducts.style.display = 'block';
        hideLoader();
        return;
    }
    
    if (noProducts) noProducts.style.display = 'none';
    
    productsContainer.innerHTML = '';
    filteredProducts.forEach((product, index) => {
        productsContainer.appendChild(createProductCard(product, index));
    });
    
    hideLoader();
}

function createProductCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${0.1 * index}s`;
    card.setAttribute('data-category', product.category);
    
    const priceHTML = product.price === 0 
        ? '<div class="product-price">Бесплатно</div>'
        : `<div class="product-price">${product.price.toLocaleString()} ₽</div>`;
    
    const badgeHTML = product.badge ? `<div class="product-badge">${product.badge}</div>` : '';
    
    // Определяем, есть ли изображение для этого товара
    let imageHTML = '';
    if (productImages[product.id]) {
        imageHTML = `<img src="${productImages[product.id]}" alt="${product.name}" class="product-img" loading="lazy">`;
    } else {
        // Если нет изображения, показываем эмодзи
        const icon = { 'clothes': '👕', 'accessories': '🧢', 'digital': '🎮' }[product.category] || '📦';
        imageHTML = `<div class="product-icon">${icon}</div>`;
    }
    
    card.innerHTML = `
        ${badgeHTML}
        <div class="product-image">
            ${imageHTML}
            
        </div>
        <div class="product-info">
            <div class="product-category">${getCategoryName(product.category)}</div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            
            ${product.sizes && product.sizes.length > 0 && product.category !== 'digital' ? `
                <div class="product-size-selector">
                    <div class="size-label">
                        <i class="fas fa-ruler"></i> Выберите размер:
                    </div>
                    <div class="size-options">
                        ${product.sizes.map(size => `
                            <button class="size-btn ${size === 'One Size' || size === '900x400mm' ? 'one-size active' : ''}" 
                                    data-size="${size}">${size}</button>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
            
            <div class="product-footer">
                ${priceHTML}
                <div class="product-actions">
                    <button class="btn-add-to-cart" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i>
                        ${product.price === 0 ? 'Скачать' : 'В корзину'}
                    </button>
                </div>
            </div>
        </div>
    `;
    
    const quickViewBtn = document.createElement('div');
    quickViewBtn.className = 'quick-view-btn';
    quickViewBtn.innerHTML = '<i class="fas fa-eye"></i>';
    quickViewBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openProductModal(product);
    });
    card.appendChild(quickViewBtn);
    
    let selectedSize = null;
    const sizeBtns = card.querySelectorAll('.size-btn');
    
    if (sizeBtns.length > 0) {
        const defaultSize = Array.from(sizeBtns).find(btn => 
            btn.dataset.size === 'One Size' || btn.dataset.size === '900x400mm' || btn.dataset.size === 'Digital'
        );
        
        if (defaultSize) {
            defaultSize.classList.add('active');
            selectedSize = defaultSize.dataset.size;
        }
        
        sizeBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
                sizeBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                selectedSize = this.dataset.size;
            });
        });
    }
    
    const title = card.querySelector('.product-title');
    title.addEventListener('click', (e) => {
        e.stopPropagation();
        openProductModal(product);
    });
    
    const addBtn = card.querySelector('.btn-add-to-cart');
    addBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        e.preventDefault();
        
        if (product.category === 'digital' && product.price === 0) {
            if (product.link) window.open(product.link, '_blank');
            showNotification('Ссылка открыта!', 'success');
            return;
        }
        
        if (sizeBtns.length > 0 && !selectedSize) {
            showNotification('❌ Пожалуйста, выберите размер', 'error');
            return;
        }
        
        const sizeToUse = selectedSize || (product.sizes?.[0] || 'One Size');
        addToCart(product.id, sizeToUse);
        
        this.classList.add('added');
        this.innerHTML = '<i class="fas fa-check"></i> Добавлено';
        setTimeout(() => {
            this.classList.remove('added');
            this.innerHTML = `<i class="fas fa-cart-plus"></i> ${product.price === 0 ? 'Скачать' : 'В корзину'}`;
        }, 1500);
    });
    
    return card;
}

// ===== НАСТРОЙКА ОБРАБОТЧИКОВ =====
function setupEventListeners() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            renderProducts();
        });
    });
    
    if (sortSelect) {
        sortSelect.value = 'default';
        currentSort = 'default';
        sortSelect.addEventListener('change', function() {
            currentSort = this.value;
            renderProducts();
        });
    }
    
    if (shopCartIcon) {
        shopCartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            openCart();
        });
    }
    
    const closeCartBtn = document.getElementById('closeCart');
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    
    if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);
    if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);
    
    if (cartModal) {
        cartModal.addEventListener('click', (e) => {
            if (e.target === cartModal) closeCart();
        });
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (cartModal && cartModal.style.display === 'flex') closeCart();
            const modal = document.querySelector('.product-modal');
            if (modal) {
                modal.remove();
                document.body.style.overflow = '';
            }
        }
    });
}

// ===== КОРЗИНА =====
function addToCart(productId, size = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return showNotification('Товар не найден', 'error');
    
    if (product.category === 'digital' && product.price === 0 && product.link) {
        window.open(product.link, '_blank');
        return showNotification('Ссылка открыта!', 'success');
    }
    
    const selectedSize = size || (product.sizes?.[0] || 'One Size');
    const existingIndex = cart.findIndex(item => item.id === productId && item.size === selectedSize);
    
    if (existingIndex > -1) {
        cart[existingIndex].quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            size: selectedSize,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    renderCartItems();
    showNotification(`"${product.name}" добавлен в корзину!`, 'success');
}

function removeFromCart(index) {
    if (index >= 0 && index < cart.length) {
        cart.splice(index, 1);
        saveCart();
        updateCartUI();
        renderCartItems();
        showNotification('Товар удален', 'info');
    }
}

function updateQuantity(index, change) {
    if (index >= 0 && index < cart.length) {
        cart[index].quantity += change;
        if (cart[index].quantity < 1) cart[index].quantity = 1;
        saveCart();
        updateCartUI();
        renderCartItems();
    }
}

function clearCart() {
    if (cart.length === 0) return;
    if (confirm('Очистить корзину?')) {
        cart = [];
        saveCart();
        updateCartUI();
        renderCartItems();
        showNotification('Корзина очищена', 'info');
    }
}

function saveCart() {
    localStorage.setItem('cy_shop_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const desktopCount = document.getElementById('shopCartCount');
    if (desktopCount) {
        desktopCount.textContent = totalItems;
        desktopCount.style.display = 'flex';
    }
    
    const mobileCount = document.getElementById('mobileCartCount');
    if (mobileCount) mobileCount.textContent = totalItems;
    
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const cartItemsCount = document.getElementById('cartItemsCount');
    
    if (cartTotalPrice) cartTotalPrice.textContent = totalPrice.toLocaleString() + ' ₽';
    if (cartItemsCount) cartItemsCount.textContent = totalItems;
    
    if (clearCartBtn) clearCartBtn.disabled = cart.length === 0;
    if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;
    
    updateFreeShippingHint();
}

function renderCartItems() {
    if (!cartItems || !cartEmpty) return;
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'flex';
        cartItems.innerHTML = '';
        return;
    }
    
    cartEmpty.style.display = 'none';
    
    let itemsHTML = '';
    cart.forEach((item, index) => {
        const product = products.find(p => p.id === item.id);
        const itemTotal = item.price * item.quantity;
        
        // Определяем, есть ли изображение для товара
        let itemImage = '';
        if (productImages[item.id]) {
            itemImage = `<img src="${productImages[item.id]}" alt="${item.name}" class="cart-item-img">`;
        } else {
            const icon = getCategoryIcon(product?.category);
            itemImage = `<span class="cart-item-icon">${icon}</span>`;
        }
        
        itemsHTML += `
            <div class="cart-item" data-index="${index}">
                <div class="cart-item-image">
                    ${itemImage}
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-header">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <span class="cart-item-badge">${getCategoryName(product?.category)}</span>
                    </div>
                    <div class="cart-item-details">
                        ${item.size && item.size !== 'One Size' && item.size !== 'Digital' ? `
                            <div class="cart-item-size">
                                <i class="fas fa-ruler"></i> Размер: <span>${item.size}</span>
                            </div>
                        ` : ''}
                        <div class="cart-item-price-per-unit">
                            <i class="fas fa-tag"></i> ${item.price.toLocaleString()} ₽/шт
                        </div>
                    </div>
                    <div class="cart-item-footer">
                        <div class="cart-item-quantity-wrapper">
                            <button class="quantity-btn minus" data-index="${index}">−</button>
                            <span class="cart-item-quantity">${item.quantity}</span>
                            <button class="quantity-btn plus" data-index="${index}">+</button>
                        </div>
                        <div class="cart-item-total">
                            <span class="total-label">Сумма:</span>
                            <span class="total-value">${itemTotal.toLocaleString()} ₽</span>
                        </div>
                    </div>
                </div>
                <button class="remove-item" data-index="${index}" title="Удалить">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    });
    
    cartItems.innerHTML = itemsHTML;
    
    // Добавляем обработчики после вставки HTML
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const index = parseInt(this.dataset.index);
            removeFromCart(index);
        });
    });
    
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const index = parseInt(this.dataset.index);
            updateQuantity(index, -1);
        });
    });
    
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const index = parseInt(this.dataset.index);
            updateQuantity(index, 1);
        });
    });
}

function openCart() {
    if (!cartModal) return;
    
    if (shopBurger && shopLinks && shopLinks.classList.contains('active')) {
        shopBurger.classList.remove('active');
        shopLinks.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    cartModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    renderCartItems();
}

function closeCart() {
    if (!cartModal) return;
    cartModal.style.display = 'none';
    document.body.style.overflow = '';
}

// ===== ОФОРМЛЕНИЕ ЗАКАЗА =====
function checkout() {
    if (cart.length === 0) return showNotification('Корзина пуста', 'error');
    
    let message = "🎮 ЗАКАЗ МЕРЧА CURIOUS YOUNG ACADEMY 🎮\n\nДобрый день! Хочу оформить заказ:\n\n";
    let totalPrice = 0;
    
    cart.forEach(item => {
        message += `▫️ ${item.name}`;
        if (item.size !== 'One Size' && item.size !== 'Digital') message += ` (Размер: ${item.size})`;
        message += ` - ${item.quantity} шт. × ${item.price.toLocaleString()} ₽\n`;
        totalPrice += item.price * item.quantity;
    });
    
    message += `\n💰 ИТОГО: ${totalPrice.toLocaleString()} ₽\n\n`;
    message += "📋 Мои данные для доставки:\nИмя: \nТелефон: \nГород: \nАдрес: \nКомментарий: \n\n";
    message += "Пожалуйста, свяжитесь со мной для подтверждения заказа!";
    
    window.open(`https://t.me/curiouscs2young?text=${encodeURIComponent(message)}`, '_blank');
    showNotification('Заказ оформлен! Откроется Telegram.', 'success');
    
    setTimeout(() => {
        cart = [];
        saveCart();
        updateCartUI();
        renderCartItems();
        closeCart();
    }, 1000);
}

// ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====
function getCategoryName(category) {
    const categories = { 'clothes': 'Одежда', 'accessories': 'Аксессуары', 'digital': 'Цифровое' };
    return categories[category] || category;
}

function getCategoryIcon(category) {
    const icons = { 'clothes': '👕', 'accessories': '🧢', 'digital': '🎮' };
    return icons[category] || '📦';
}

function showNotification(message, type = 'info') {
    document.querySelectorAll('.notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle';
    notification.innerHTML = `<i class="fas fa-${icon}"></i><span>${message}</span>`;
    
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.classList.add('hide');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function openProductModal(product) {
    const oldModal = document.querySelector('.product-modal');
    if (oldModal) oldModal.remove();
    
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.98); backdrop-filter: blur(20px);
        z-index: 9999; display: flex; justify-content: center; align-items: center; padding: 20px;
        animation: fadeIn 0.3s ease;
    `;
    
    const icon = { 'clothes': '👕', 'accessories': '🧢', 'digital': '🎮' }[product.category] || '📦';
    
    // Добавляем изображение в модалку, если оно есть
    const modalImage = productImages[product.id] 
        ? `<div style="text-align: center; margin-bottom: 30px;">
            <img src="${productImages[product.id]}" alt="${product.name}" 
                 style="width: 200px; height: 200px; object-fit: cover; border-radius: 20px; 
                        border: 3px solid rgba(255,123,0,0.3); box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
           </div>`
        : `<div style="font-size: 5rem; text-align: center; margin-bottom: 20px; color: rgba(255,123,0,0.2);">${icon}</div>`;
    
    modal.innerHTML = `
        <div style="
            background: var(--bg-card, linear-gradient(145deg, #121214 0%, #0a0a0c 100%));
            border: 1px solid rgba(255, 123, 0, 0.3); border-radius: 30px; padding: 40px;
            max-width: 500px; width: 100%; position: relative; box-shadow: 0 30px 60px rgba(0,0,0,0.8);
            animation: slideUp 0.4s ease;
        ">
            <button class="modal-close-btn" style="
                position: absolute; top: 20px; right: 20px; width: 44px; height: 44px;
                background: rgba(255,255,255,0.05); border: 1px solid rgba(255,123,0,0.2);
                border-radius: 12px; color: #aaa; font-size: 1.5rem; cursor: pointer;
                display: flex; align-items: center; justify-content: center; z-index: 10;
            ">&times;</button>
            
            ${modalImage}
            
            <h2 style="color: var(--text-primary, #fff); font-size: 2rem; font-weight: 900; margin-bottom: 10px; text-align: center;">${product.name}</h2>
            <div style="color: var(--orange); text-align: center; margin-bottom: 20px; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 2px;">${getCategoryName(product.category)}</div>
            <div style="color: var(--orange); font-size: 2.5rem; font-weight: 900; text-align: center; margin-bottom: 30px; background: linear-gradient(135deg, var(--orange), #ff5500); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${product.price === 0 ? 'Бесплатно' : product.price.toLocaleString() + ' ₽'}</div>
            <div style="color: var(--text-secondary, #aaa); font-size: 1rem; line-height: 1.7; margin-bottom: 30px; text-align: center; padding: 0 20px;">${product.description}</div>
            
            <button class="modal-add-to-cart-btn" data-id="${product.id}" style="
                width: 100%; background: linear-gradient(135deg, var(--orange), #ff5500);
                color: white; border: none; padding: 16px; border-radius: 15px;
                font-weight: 900; font-size: 1rem; cursor: pointer; display: flex;
                align-items: center; justify-content: center; gap: 10px;
                text-transform: uppercase; letter-spacing: 2px;
            ">
                <i class="fas fa-cart-plus"></i> ${product.price === 0 ? 'Скачать' : 'Добавить в корзину'}
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    modal.querySelector('.modal-close-btn').addEventListener('click', () => {
        modal.remove();
        document.body.style.overflow = '';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
            document.body.style.overflow = '';
        }
    });
    
    modal.querySelector('.modal-add-to-cart-btn').addEventListener('click', function() {
        addToCart(product.id);
        this.innerHTML = '<i class="fas fa-check"></i> Добавлено';
        this.style.background = 'linear-gradient(135deg, #00aa00, #008800)';
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 800);
    });
}

function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.display = 'none';
        console.log('✅ Загрузчик скрыт');
    } else {
        console.log('⚠️ Элемент #loader не найден');
    }
}

function updateFreeShippingHint() {
    const cartSummary = document.querySelector('.cart-summary');
    if (!cartSummary) return;
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const freeShippingThreshold = 5000;
    
    const oldHint = document.querySelector('.free-shipping-hint');
    if (oldHint) oldHint.remove();
    
    const hint = document.createElement('div');
    hint.className = 'free-shipping-hint';
    
    if (total >= freeShippingThreshold) {
        hint.classList.add('success');
        hint.innerHTML = `<i class="fas fa-check-circle"></i><span>🎉 Бесплатная доставка активирована!</span>`;
    } else {
        const remaining = freeShippingThreshold - total;
        const percent = (total / freeShippingThreshold) * 100;
        hint.innerHTML = `
            <i class="fas fa-truck"></i>
            <div style="flex: 1;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span>До бесплатной доставки:</span>
                    <span style="color: var(--orange); font-weight: 900;">${remaining.toLocaleString()} ₽</span>
                </div>
                <div class="shipping-progress-bar">
                    <div class="shipping-progress-fill" style="width: ${percent}%;"></div>
                </div>
            </div>
        `;
    }
    
    cartSummary.prepend(hint);
}