const techStoreProducts = [
    { id: 1, title: "Відеокарта Inno3D iChill X4 RTX 3070 8GB", price: 360.00, category: "Комплектуючі", image: "https://content.rozetka.com.ua/goods/images/big/246319969.jpg" },
    { id: 2, title: "Процесор AMD Ryzen 5 7500F AM5", price: 185.50, category: "Комплектуючі", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpRjjPrIAdK_mvILV29l69D2WN_scykkXgP-E-XXMiGYX3gnLYiBTEbR4m&s=10" },
    { id: 3, title: "Оперативна пам'ять Kingston DDR5 32GB 5600MHz", price: 115.00, category: "Комплектуючі", image: "https://content.rozetka.com.ua/goods/images/big/268155791.jpg" },
    { id: 4, title: "SSD накопичувач Kingston KC3000 1TB M.2 NVMe", price: 95.00, category: "Комплектуючі", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH1ptw5pICsUyOuFiv-JsNHA6tGVk9x6J_CWp9Ci8glQ&s" },
    { id: 5, title: "Монітор 27\" Samsung Odyssey G5 165Hz 2K", price: 290.00, category: "Периферія", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSahCMs4GaGBuCLFPIo7Oj2UXE98SNgiI4AHS58n9OBDg&s" },
    { id: 6, title: "Ігрова гарнітура SteelSeries Arctis 3 Black", price: 75.00, category: "Периферія", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0y80ed4zBQVGDs2EFI9fSbClyZikPOeMYPzk8EqBoyA&s" },
    { id: 7, title: "Материнська плата MSI B650 Tomahawk WIFI", price: 210.00, category: "Комплектуючі", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRpAnNEFrYvfxERO7XvTrAFrk1GZ_YXywUW6Z_nIbuZQ&s=10" },
    { id: 8, title: "Блок живлення DeepCool PK750D 750W 80+", price: 85.00, category: "Комплектуючі", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxw6anM-afgdFZeumt77K_i0dmTJ65ECTavrm6tJEMwXZlU1uzIkhMsGsl&s=10" },
    { id: 9, title: "Бездротова миша Logitech G Pro X Superlight", price: 130.00, category: "Периферія", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZUvEgUxh1IrNKMR98ayhiqk-83B5GOui9jN_oHoZGno2iyI5cr6YV2ZUK&s=10" },
    { id: 10, title: "Ігрова механічна клавіатура Keychron K8 Pro", price: 110.00, category: "Периферія", image: "https://i.moyo.ua/img/products/5478/23_1500.jpg" },
    { id: 11, title: "Портативна колонка JBL Charge 5 Black", price: 160.00, category: "Гаджети", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Xe_AIwuIjpyrav9ffuP42cGntPGffat2mM0bF57X_Ysvl7odgkVs70Lj&s=10" },
    { id: 12, title: "Смарт-годинник Garmin Forerunner 265", price: 350.00, category: "Гаджети", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2_FsxyokBIa08_fE580QsiT9SgbNBBT5qf5Z6A_6ARQ&s" }
];

function ensureFavoritesModal() {
    let modal = document.getElementById('favoritesOverlay');
    if (!modal) {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = `
            <div class="modal-overlay hidden" id="favoritesOverlay">
                <div class="modal-window modal-window-wide">
                    <div class="modal-header">
                        <h2>❤️ Обрані товари</h2>
                        <button class="close-btn" id="closeFavBtn">×</button>
                    </div>
                    <div class="fav-modal-body" id="favTableContainer"></div>
                    <div class="modal-footer fav-modal-footer">
                        <button type="button" id="btnAddAllFavToCart" class="btn btn-primary btn-full">
                            🛒 Додати всі обрані в кошик
                        </button>
                    </div>
                </div>
            </div>
        `;
        modal = wrapper.firstElementChild;
        document.body.appendChild(modal);
    } else if (modal.parentElement !== document.body) {
        document.body.appendChild(modal);
    }
    return modal;
}

document.addEventListener('click', (event) => {
    if (event.target.closest('#openFavBtn')) {
        const modal = ensureFavoritesModal();
        renderFavoritesTable();
        modal.classList.remove('hidden');
        return;
    }

    if (event.target.closest('#closeFavBtn') || event.target.id === 'favoritesOverlay') {
        const modal = document.getElementById('favoritesOverlay');
        if (modal) modal.classList.add('hidden');
        return;
    }

    const favModal = event.target.closest('#favoritesOverlay');
    if (!favModal) return;

    const addBtn = event.target.closest('.btn-fav-to-cart');
    if (addBtn) {
        window.addToCart(addBtn.dataset.id);
        addBtn.textContent = '✓ Додано';
        setTimeout(() => {
            addBtn.textContent = '+ У кошик';
        }, 900);
        return;
    }

    const removeBtn = event.target.closest('.btn-remove-fav');
    if (removeBtn) {
        const idToRemove = Number(removeBtn.dataset.id);
        favoriteProductIds = favoriteProductIds.filter(id => id !== idToRemove);
        saveFavoritesToStorage(favoriteProductIds);
        renderFavoritesZone();
        applyAllFilters();
        return;
    }

    if (event.target.closest('#btnAddAllFavToCart')) {
        if (favoriteProductIds.length === 0) return;
        favoriteProductIds.forEach(id => window.addToCart(id));
        favModal.classList.add('hidden');
        openCartModal();
    }
});

let globalStoreProducts = techStoreProducts;
const orderService = typeof OrderProcessingService !== 'undefined'
    ? new OrderProcessingService({
        currency: 'USD',
        defaultPromoDiscount: 10,
        allowedPaymentMethods: ['card', 'apple_pay', 'cash']
    })
    : null;
let lastGeneratedPayloadJson = '';

const THEME_STORAGE_KEY = 'techshop_theme';
const CART_STORAGE_KEY = 'techshop_cart';
const FAVORITES_STORAGE_KEY = 'techshop_favorites';
const DRAFT_ORDER_KEY = 'techshop_order_draft';

function applyTheme(themeName) {
    const themeIcon = document.querySelector('.theme-icon');
    if (themeName === 'dark') {
        document.body.classList.add('dark-theme');
        if (themeIcon) themeIcon.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-theme');
        if (themeIcon) themeIcon.textContent = '🌙';
    }
}

function initTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark ? 'dark' : 'light');
    }
}
initTheme();

const themeToggleBtn = document.getElementById('themeToggleBtn');
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const isCurrentlyDark = document.body.classList.contains('dark-theme');
        const newTheme = isCurrentlyDark ? 'light' : 'dark';
        applyTheme(newTheme);
        localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    });
}

function loadCartFromStorage() {
    try {
        const rawData = localStorage.getItem(CART_STORAGE_KEY);
        if (!rawData) return [];
        const parsedCart = JSON.parse(rawData);
        return Array.isArray(parsedCart) ? parsedCart : [];
    } catch (error) {
        localStorage.removeItem(CART_STORAGE_KEY);
        return [];
    }
}

function saveCartToStorage(currentCart = cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(currentCart));
}

let cart = loadCartFromStorage();

function loadFavoritesFromStorage() {
    try {
        const rawData = localStorage.getItem(FAVORITES_STORAGE_KEY);
        if (!rawData) return [];
        const parsed = JSON.parse(rawData);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function saveFavoritesToStorage(ids = favoriteProductIds) {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
}

let favoriteProductIds = loadFavoritesFromStorage();

function toggleFavorite(productId) {
    const id = Number(productId);
    if (favoriteProductIds.includes(id)) {
        favoriteProductIds = favoriteProductIds.filter(favId => favId !== id);
    } else {
        favoriteProductIds = [...favoriteProductIds, id];
    }
    saveFavoritesToStorage(favoriteProductIds);
    renderFavoritesZone();
    applyAllFilters();
}

function renderProducts(products) {
    const container = document.getElementById('products-grid');
    if (!container) return;

    if (!products || products.length === 0) {
        container.innerHTML = '<p class="no-products">Товарів за вашими критеріями не знайдено</p>';
        return;
    }

    container.innerHTML = products.map(product => {
        const isFav = favoriteProductIds.includes(product.id);
        return `
        <article class="product-card" draggable="true" data-id="${product.id}">
            <button type="button"
                    class="btn-fav-card ${isFav ? 'active' : ''}"
                    data-id="${product.id}"
                    title="${isFav ? 'Прибрати з обраного' : 'Додати в обране'}"
                    aria-label="Обране">
                ${isFav ? '❤️' : '🤍'}
            </button>
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.title}" draggable="false">
            </div>
            <div class="product-category">${product.category}</div>
            <h3>${product.title}</h3>
            <div class="product-bottom">
                <span class="price">$${product.price.toFixed(2)}</span>
                <button class="btn btn-primary btn-buy" data-id="${product.id}">Купити</button>
            </div>
        </article>
    `;
    }).join('');
}

function updateCartSummary() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const subtotalSum = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const cartBadge = document.getElementById('cartCountBadge');
    const modalTotalElement = document.getElementById('cartTotalSum');
    const checkoutTotalElement = document.getElementById('checkoutTotalSum');
    const proceedBtn = document.getElementById('btnProceedCheckout');

    if (cartBadge) cartBadge.textContent = totalItems;
    if (modalTotalElement) modalTotalElement.textContent = subtotalSum.toFixed(2);
    if (checkoutTotalElement) checkoutTotalElement.textContent = subtotalSum.toFixed(2);
    if (proceedBtn) proceedBtn.disabled = cart.length === 0;

    saveCartToStorage(cart);
}

function renderCartModalItems() {
    const container = document.getElementById("cartItemsContainer");
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-cart-msg" style="text-align:center; color:var(--text-muted); padding: 2rem 0;">Кошик порожній.</p>';
        updateCartSummary();
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item-row">
            <div>
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}</div>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="window.changeCartQuantity(${item.id}, -1)">-</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn" onclick="window.changeCartQuantity(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');

    updateCartSummary();
}

window.addToCart = function(productId) {
    const product = globalStoreProducts.find(p => p.id === Number(productId));
    if (!product) return;

    const existingItem = cart.find(item => item.id === Number(productId));
    if (existingItem) {
        cart = cart.map(item =>
            item.id === Number(productId)
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );
    } else {
        const snapshot = orderService
            ? orderService.sanitizeProductForCart(product)
            : { id: product.id, title: product.title, price: product.price, category: product.category, image: product.image };
        cart = [...cart, { ...snapshot, quantity: 1 }];
    }

    updateCartSummary();
    const overlay = document.getElementById('cartOverlay');
    if (overlay && !overlay.classList.contains('hidden')) {
        renderCartModalItems();
    }
};

window.changeCartQuantity = function(productId, delta) {
    cart = cart.reduce((acc, item) => {
        if (item.id !== Number(productId)) {
            return [...acc, item];
        }
        const nextQty = item.quantity + delta;
        if (nextQty <= 0) {
            return acc;
        }
        return [...acc, { ...item, quantity: nextQty }];
    }, []);

    renderCartModalItems();
    updateCartSummary();
};

function renderFavoritesTable() {
    const tableContainer = document.getElementById('favTableContainer');
    const addAllBtn = document.getElementById('btnAddAllFavToCart');
    const favBadge = document.getElementById('favCountBadge');

    if (favBadge) favBadge.textContent = favoriteProductIds.length;

    const favoriteItems = globalStoreProducts.filter(product => favoriteProductIds.includes(product.id));
    if (addAllBtn) addAllBtn.disabled = favoriteItems.length === 0;

    if (!tableContainer) return;

    if (favoriteItems.length === 0) {
        tableContainer.innerHTML = '<p class="empty-cart-msg" style="text-align:center; color:var(--text-muted); padding: 2rem 0;">Список обраного порожній. Натисніть 🤍 на картці товару.</p>';
        return;
    }

    tableContainer.innerHTML = `
        <table class="fav-table">
            <thead>
                <tr>
                    <th>Товар</th>
                    <th>Ціна</th>
                    <th style="text-align: right;">Дії</th>
                </tr>
            </thead>
            <tbody>
                ${favoriteItems.map(item => `
                    <tr>
                        <td>
                            <div class="fav-table-product">
                                <img src="${item.image}" alt="${item.title}" class="fav-table-img">
                                <div>
                                    <div class="fav-table-title">${item.title}</div>
                                    <div class="fav-table-cat">${item.category}</div>
                                </div>
                            </div>
                        </td>
                        <td class="fav-table-price">$${item.price.toFixed(2)}</td>
                        <td>
                            <div class="fav-table-actions">
                                <button type="button" class="btn btn-primary btn-fav-to-cart" data-id="${item.id}">
                                    + У кошик
                                </button>
                                <button type="button" class="btn-remove-fav" data-id="${item.id}" title="Видалити з обраного">
                                    ×
                                </button>
                            </div>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function renderFavoritesZone() {
    renderFavoritesTable();

    const favoritesZone = document.getElementById('favoritesZone');
    if (!favoritesZone) return;

    if (favoriteProductIds.length === 0) {
        favoritesZone.innerHTML = `
            <div class="fav-placeholder">
                <span class="fav-icon">❤️</span>
                <p>Натисніть сердечко на товарі або перетягніть його сюди в Улюблене</p>
            </div>
        `;
        return;
    }

    const favoriteItems = globalStoreProducts.filter(product => favoriteProductIds.includes(product.id));

    favoritesZone.innerHTML = `
        <h4 style="margin-top:0; margin-bottom:15px;">Обрані товари (${favoriteItems.length})</h4>
        <div class="fav-chips-container">
            ${favoriteItems.map(item => `
                <div class="fav-chip">
                    <span>${item.title.substring(0, 22)}...</span>
                    <button class="btn-remove-fav" data-id="${item.id}">×</button>
                </div>
            `).join('')}
        </div>
    `;
}

function applyAllFilters() {
    const searchQuery = document.getElementById('searchInput')?.value.trim().toLowerCase() || '';
    const selectedCategory = document.getElementById('categoryFilter')?.value || 'all';
    const maxPrice = Number(document.getElementById('priceRange')?.value) || 400;

    const priceLimitVal = document.getElementById('priceLimitVal');
    if (priceLimitVal) priceLimitVal.textContent = maxPrice;

    const filtered = globalStoreProducts.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchQuery);
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        const matchesPrice = product.price <= maxPrice;
        return matchesSearch && matchesCategory && matchesPrice;
    });

    const searchResultCount = document.getElementById('searchResultCount');
    if (searchResultCount) {
        searchResultCount.textContent = `Знайдено: ${filtered.length}`;
    }

    renderProducts(filtered);
}

const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priceRange = document.getElementById('priceRange');

if (searchInput) searchInput.addEventListener('input', applyAllFilters);
if (categoryFilter) categoryFilter.addEventListener('change', applyAllFilters);
if (priceRange) priceRange.addEventListener('input', applyAllFilters);

const productsContainer = document.getElementById("products-grid");
if (productsContainer) {
    productsContainer.addEventListener("click", (event) => {
        const favBtn = event.target.closest(".btn-fav-card");
        if (favBtn) {
            toggleFavorite(favBtn.dataset.id);
            return;
        }
        if (event.target.classList.contains("btn-buy")) {
            window.addToCart(event.target.dataset.id);
        }
    });

    productsContainer.addEventListener("dragstart", (event) => {
        const card = event.target.closest(".product-card");
        if (card) {
            event.dataTransfer.setData("text/plain", card.dataset.id);
            card.classList.add("dragging");
        }
    });

    productsContainer.addEventListener("dragend", (event) => {
        const card = event.target.closest(".product-card");
        if (card) card.classList.remove("dragging");
    });
}

const favoritesZone = document.getElementById("favoritesZone");
if (favoritesZone) {
    favoritesZone.addEventListener("dragover", (event) => {
        event.preventDefault();
        favoritesZone.classList.add("drag-over");
    });

    favoritesZone.addEventListener("dragleave", () => {
        favoritesZone.classList.remove("drag-over");
    });

    favoritesZone.addEventListener("drop", (event) => {
        event.preventDefault();
        favoritesZone.classList.remove("drag-over");

        const productId = Number(event.dataTransfer.getData("text/plain"));
        if (productId && !favoriteProductIds.includes(productId)) {
            favoriteProductIds = [...favoriteProductIds, productId];
            saveFavoritesToStorage(favoriteProductIds);
            renderFavoritesZone();
            applyAllFilters();
        }
    });

    favoritesZone.addEventListener('click', (event) => {
        if (event.target.classList.contains('btn-remove-fav')) {
            const idToRemove = Number(event.target.dataset.id);
            favoriteProductIds = favoriteProductIds.filter(id => id !== idToRemove);
            saveFavoritesToStorage(favoriteProductIds);
            renderFavoritesZone();
            applyAllFilters();
        }
    });
}

// Керування модальним вікном "Обране" (таблиця товарів)
const favoritesOverlay = document.getElementById('favoritesOverlay');
const favTableContainer = document.getElementById('favTableContainer');
const btnAddAllFavToCart = document.getElementById('btnAddAllFavToCart');

function openFavModal() {
    renderFavoritesTable();
    if (favoritesOverlay) favoritesOverlay.classList.remove('hidden');
}

function closeFavModal() {
    if (favoritesOverlay) favoritesOverlay.classList.add('hidden');
}

if (favoritesOverlay) {
    favoritesOverlay.addEventListener('mousedown', (event) => {
        if (event.target === favoritesOverlay) {
            closeFavModal();
        }
    });
}

if (favTableContainer) {
    favTableContainer.addEventListener('click', (event) => {
        const addBtn = event.target.closest('.btn-fav-to-cart');
        if (addBtn) {
            window.addToCart(addBtn.dataset.id);
            addBtn.textContent = '✓ Додано';
            setTimeout(() => {
                addBtn.textContent = '+ У кошик';
            }, 900);
            return;
        }

        const removeBtn = event.target.closest('.btn-remove-fav');
        if (removeBtn) {
            const idToRemove = Number(removeBtn.dataset.id);
            favoriteProductIds = favoriteProductIds.filter(id => id !== idToRemove);
            saveFavoritesToStorage(favoriteProductIds);
            renderFavoritesZone();
            applyAllFilters();
        }
    });
}

if (btnAddAllFavToCart) {
    btnAddAllFavToCart.addEventListener('click', () => {
        if (favoriteProductIds.length === 0) return;
        favoriteProductIds.forEach(id => window.addToCart(id));
        closeFavModal();
        openCartModal();
    });
}

// Перемикання між кроками модального вікна: "Кошик" -> "Оформлення замовлення"
const cartButton = document.getElementById("openCartBtn");
const cartOverlay = document.getElementById("cartOverlay");
const closeBtn = document.getElementById("closeCartBtn");
const cartStepView = document.getElementById("cartStepView");
const checkoutStepView = document.getElementById("checkoutStepView");
const cartModalTitle = document.getElementById("cartModalTitle");
const btnProceedCheckout = document.getElementById("btnProceedCheckout");
const btnBackToCart = document.getElementById("btnBackToCart");

function showCartStep() {
    if (cartModalTitle) cartModalTitle.textContent = "Ваш кошик";
    if (cartStepView) cartStepView.classList.remove("hidden");
    if (checkoutStepView) checkoutStepView.classList.add("hidden");
    renderCartModalItems();
}

function showCheckoutStep() {
    if (cart.length === 0) return;
    if (cartModalTitle) cartModalTitle.textContent = "Оформлення замовлення";
    if (cartStepView) cartStepView.classList.add("hidden");
    if (checkoutStepView) checkoutStepView.classList.remove("hidden");
    updateCartSummary();
}

function openCartModal() {
    if (cartOverlay) cartOverlay.classList.remove("hidden");
    showCartStep();
}

function closeCartModal() {
    if (cartOverlay) cartOverlay.classList.add("hidden");
}

if (cartButton) cartButton.addEventListener("click", openCartModal);
if (closeBtn) closeBtn.addEventListener("click", closeCartModal);
if (btnProceedCheckout) btnProceedCheckout.addEventListener("click", showCheckoutStep);
if (btnBackToCart) btnBackToCart.addEventListener("click", showCartStep);

if (cartOverlay) {
    cartOverlay.addEventListener("mousedown", (event) => {
        if (event.target === cartOverlay) {
            closeCartModal();
        }
    });
}

const orderForm = document.getElementById('checkoutOrderForm');

function saveOrderFormDraft() {
    if (!orderForm) return;
    const draftData = {
        clientName: document.getElementById('clientName')?.value || '',
        clientPhone: document.getElementById('clientPhone')?.value || '',
        clientEmail: document.getElementById('clientEmail')?.value || '',
        deliveryMethod: document.getElementById('deliveryMethod')?.value || 'nova_poshta',
        deliveryCity: document.getElementById('deliveryCity')?.value || '',
        paymentMethod: document.getElementById('paymentMethod')?.value || 'card',
        orderPromo: document.getElementById('orderPromo')?.value || '',
        orderComment: document.getElementById('orderComment')?.value || ''
    };
    sessionStorage.setItem(DRAFT_ORDER_KEY, JSON.stringify(draftData));
}

function restoreOrderFormDraft() {
    const rawDraft = sessionStorage.getItem(DRAFT_ORDER_KEY);
    if (!rawDraft || !orderForm) return;
    try {
        const draft = JSON.parse(rawDraft);
        if (draft.clientName) document.getElementById('clientName').value = draft.clientName;
        if (draft.clientPhone) document.getElementById('clientPhone').value = draft.clientPhone;
        if (draft.clientEmail) document.getElementById('clientEmail').value = draft.clientEmail;
        if (draft.deliveryMethod) document.getElementById('deliveryMethod').value = draft.deliveryMethod;
        if (draft.deliveryCity) document.getElementById('deliveryCity').value = draft.deliveryCity;
        if (draft.paymentMethod) document.getElementById('paymentMethod').value = draft.paymentMethod;
        if (draft.orderPromo) document.getElementById('orderPromo').value = draft.orderPromo;
        if (draft.orderComment) document.getElementById('orderComment').value = draft.orderComment;
    } catch (error) {}
}

if (orderForm) {
    orderForm.addEventListener('input', saveOrderFormDraft);
    orderForm.addEventListener('change', saveOrderFormDraft);
}

function validateCheckoutForm(name, phone, email) {
    let isValid = true;
    document.getElementById('nameError').textContent = '';
    document.getElementById('phoneError').textContent = '';
    document.getElementById('emailError').textContent = '';

    const words = name.split(' ').filter(Boolean);
    if (words.length < 2 || name.length < 5) {
        document.getElementById('nameError').textContent = "Введіть повне ім'я та прізвище";
        isValid = false;
    }

    if (!/^\+?380\d{9}$/.test(phone)) {
        document.getElementById('phoneError').textContent = "Формат: +380XXXXXXXXX";
        isValid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('emailError').textContent = "Некоректний email";
        isValid = false;
    }

    return isValid;
}

function renderDtoPreview(dto, payloadJson) {
    const previewBox = document.getElementById('dtoPreviewBox');
    const previewContent = document.getElementById('dtoPreviewContent');
    lastGeneratedPayloadJson = payloadJson;

    if (previewBox && previewContent) {
        previewBox.classList.remove('hidden');
        previewContent.textContent = payloadJson;
    }
    console.log('Сформований заморожений DTO (snake_case):', dto);
}

const btnCopyDto = document.getElementById('btnCopyDto');
if (btnCopyDto) {
    btnCopyDto.addEventListener('click', async () => {
        if (!lastGeneratedPayloadJson) return;
        try {
            await navigator.clipboard.writeText(lastGeneratedPayloadJson);
            btnCopyDto.textContent = 'Скопійовано!';
            setTimeout(() => {
                btnCopyDto.textContent = 'Копіювати JSON DTO';
            }, 1500);
        } catch (error) {
            alert('Не вдалося скопіювати JSON у буфер обміну.');
        }
    });
}

if (orderForm) {
    orderForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(orderForm);
        const rawFormObject = Object.fromEntries(formData.entries());

        const cleanName = String(rawFormObject.clientName || '').trim().replace(/\s+/g, ' ');
        const cleanPhone = String(rawFormObject.clientPhone || '').replace(/[\s\(\)\-]/g, '');
        const cleanEmail = String(rawFormObject.clientEmail || '').trim().toLowerCase();

        if (!validateCheckoutForm(cleanName, cleanPhone, cleanEmail)) return;

        if (cart.length === 0) {
            alert("Кошик порожній!");
            return;
        }

        const orderDTO = orderService.buildOrderDTO(rawFormObject, cart);
        const payloadJson = orderService.prepareRequestPayload(orderDTO);
        renderDtoPreview(orderDTO, payloadJson);

        const simulatedServerResponse = orderService.parseServerResponse({
            success: true,
            order_id: `ORD-${Date.now().toString().slice(-6)}`,
            status: 'created',
            message: 'Замовлення прийнято в обробку'
        });

        const totalToPay = orderDTO.pricing_summary?.final_amount ?? 0;
        alert(`Дякуємо, ${cleanName}! Замовлення (${simulatedServerResponse.orderId ?? 'нове'}) на суму $${Number(totalToPay).toFixed(2)} сформовано.`);

        cart = [];
        saveCartToStorage(cart);
        updateCartSummary();
        renderCartModalItems();
        orderForm.reset();
        sessionStorage.removeItem(DRAFT_ORDER_KEY);
    });
}

window.addEventListener('storage', (event) => {
    if (event.key === CART_STORAGE_KEY) {
        cart = loadCartFromStorage();
        updateCartSummary();
        const overlay = document.getElementById('cartOverlay');
        if (overlay && !overlay.classList.contains('hidden')) renderCartModalItems();
    }
    if (event.key === THEME_STORAGE_KEY) applyTheme(event.newValue || 'light');
    if (event.key === FAVORITES_STORAGE_KEY) {
        favoriteProductIds = loadFavoritesFromStorage();
        renderFavoritesZone();
        applyAllFilters();
    }
});

document.addEventListener('click', (event) => {
    if (event.target.closest('#openFavBtn')) {
        openFavModal();
    }
    if (event.target.closest('#closeFavBtn')) {
        closeFavModal();
    }
});

applyAllFilters();
updateCartSummary();
renderFavoritesZone();
restoreOrderFormDraft();