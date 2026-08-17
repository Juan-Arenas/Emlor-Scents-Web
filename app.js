// Database of demonstration perfumes
const perfumes = [
    {
        id: 1,
        name: "Odyssey Aqua",
        category: "arabes",
        occasion: "dia",
        prices: {
            "100ml": 199900,
            "10ml": 29900,
            "5ml": 17900
        },
        description: "ODYSSEY AQUA es una fragancia que cautiva con su composición fresca y envolvente. Sus notas de salida despiertan los sentidos con toques cítricos y acuáticos que evocan la brisa marina. El corazón revela notas florales delicadas que añaden elegancia y sofisticación a la experiencia olfativa. Las notas base, cálidas y duraderas, proporcionan una presencia memorable con toques amaderados y almizcares que se adhieren a la piel. Perfecta para quien busca una fragancia versátil que transita elegantemente entre el día y la noche, dejando una estela cautivadora.",
        notes: "Salida: Toronja, Bergamota, Notas Marinas. Corazón: Lavanda, Romero, Jazmín. Fondo: Ámbar Gris, Pachulí, Cedro.",
        characteristics: "Fresco, Acuático, Amaderado de larga duración.",
        useOccasions: "Excelente para el uso diario, oficina, días cálidos y situaciones casuales elegantes."
    },
    {
        id: 2,
        name: "Club de Nuit Intense Man",
        category: "arabes",
        occasion: "noche",
        prices: {
            "100ml": 249900,
            "10ml": 34900,
            "5ml": 19900
        },
        description: "Una obra maestra que resalta por su imponente estela cítrica amaderada. Abre con notas frutales intensas y un toque de piña ahumada que cautiva desde el primer segundo. Su evolución en piel es sumamente seductora, convirtiéndola en una de las fragancias de noche por excelencia.",
        notes: "Salida: Limón, Piña, Bergamota, Grosellas Negras. Corazón: Abedul, Jazmín, Rosa. Fondo: Almizcle, Ámbar Gris, Pachulí, Vainilla.",
        characteristics: "Cítrico, Ahumado, Ultra Seductor.",
        useOccasions: "Especial para salidas nocturnas, fiestas, eventos formales y climas templados/fríos."
    },
    {
        id: 3,
        name: "Layton Royal",
        category: "nichos",
        occasion: "noche",
        prices: {
            "100ml": 980000,
            "10ml": 110000,
            "5ml": 59900
        },
        description: "Una fragancia nicho que combina la elegancia de la lavanda y el geranio con la calidez adictiva de la vainilla y el cardamomo. Una fragancia aristocrática y seductora, llena de contrastes que deslumbra en cualquier ambiente nocturno.",
        notes: "Salida: Manzana, Lavanda, Mandarina, Bergamota. Corazón: Geranio, Violeta, Jazmín. Fondo: Vainilla, Cardamomo, Sándalo, Pimienta.",
        characteristics: "Dulce, Especiada, Vainilla Gourmand, Aristocrática.",
        useOccasions: "Ideal para citas románticas, ocasiones especiales, climas fríos y salidas de noche de gala."
    },
    {
        id: 4,
        name: "Hacivat Art",
        category: "nichos",
        occasion: "dia",
        prices: {
            "100ml": 1150000,
            "10ml": 130000,
            "5ml": 69900
        },
        description: "Un tributo a la elegancia, la competencia y el amor por el arte. Esta fragancia nicho de piña y musgo de roble destaca por una proyección y duración inigualables. Fresca pero con una personalidad fuerte e imponente.",
        notes: "Salida: Piña, Toronja, Bergamota. Corazón: Cedro, Pachulí, Jazmín Silvestre. Fondo: Musgo de Roble, Notas Amaderadas.",
        characteristics: "Frutal, Amaderada, Musgosa, Proyección Extrema.",
        useOccasions: "Excelente para el día a día exclusivo, reuniones de negocios, firmas de contratos y eventos al aire libre."
    }
];

// Combos database
const combos = [
    {
        id: "combo-1",
        name: "Combo Descubrimiento Árabe",
        price: 49900,
        badge: "Popular",
        includes: [
            "Decant 5ml Odyssey Aqua",
            "Decant 5ml Club de Nuit Intense"
        ],
        description: "El kit perfecto para adentrarte en el mundo de la perfumería árabe. Incluye una fragancia fresca para el día y otra potente para la noche."
    },
    {
        id: "combo-2",
        name: "Combo Luxury Niche",
        price: 119900,
        badge: "Premium",
        includes: [
            "Decant 5ml Layton Royal",
            "Decant 5ml Hacivat Art"
        ],
        description: "Experimenta la exclusividad total. Dos de los perfumes de nicho más elogiados a nivel mundial para que destaques en cualquier ocasión."
    }
];

// Global State
let cart = [];
let currentCategory = 'all';
let currentOccasion = 'all';
let searchQuery = '';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const combosGrid = document.getElementById('combosGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotalValue = document.getElementById('cartTotalValue');
const searchOverlay = document.getElementById('searchOverlay');
const searchInput = document.getElementById('searchInput');
const navMenu = document.getElementById('navMenu');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    renderCombos();
    setupEventListeners();
});

// Format Currency Utility
function formatCOP(value) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(value);
}

// Render Catalog
function renderCatalog() {
    productsGrid.innerHTML = '';
    
    // Filter Products
    const filtered = perfumes.filter(perfume => {
        const matchesCategory = currentCategory === 'all' || perfume.category === currentCategory;
        const matchesOccasion = currentOccasion === 'all' || perfume.occasion === currentOccasion;
        const matchesSearch = searchQuery === '' || 
            perfume.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            perfume.notes.toLowerCase().includes(searchQuery.toLowerCase()) ||
            perfume.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            perfume.characteristics.toLowerCase().includes(searchQuery.toLowerCase());
            
        return matchesCategory && matchesOccasion && matchesSearch;
    });

    if (filtered.length === 0) {
        productsGrid.innerHTML = `<p class="empty-message" style="grid-column: 1/-1;">No se encontraron perfumes con los filtros seleccionados.</p>`;
        return;
    }

    filtered.forEach(perfume => {
        const defaultSize = "100ml";
        const initialPrice = perfume.prices[defaultSize];
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.id = perfume.id;
        card.innerHTML = `
            <div class="product-header">
                <span class="category-tag">${perfume.category}</span>
                <span class="category-tag" style="color:#888;">${perfume.occasion === 'dia' ? 'Día a Día' : 'Salidas Nocturnas'}</span>
            </div>
            <h3 class="perfume-name">${perfume.name}</h3>
            <div class="perfume-price" id="price-${perfume.id}">${formatCOP(initialPrice)} COP</div>
            
            <!-- Sizes Selector -->
            <span class="size-selector-label">Tamaños</span>
            <div class="sizes-wrapper">
                <button class="size-btn active" data-size="100ml" data-id="${perfume.id}">100ML</button>
                <button class="size-btn" data-size="10ml" data-id="${perfume.id}">10ML</button>
                <button class="size-btn" data-size="5ml" data-id="${perfume.id}">5ML</button>
            </div>

            <!-- Quantity -->
            <div class="quantity-wrap">
                <span class="qty-label">Cantidad</span>
                <div class="qty-selector">
                    <button class="qty-btn minus" data-id="${perfume.id}">-</button>
                    <input type="number" class="qty-input" id="qty-${perfume.id}" value="1" min="1" readOnly>
                    <button class="qty-btn plus" data-id="${perfume.id}">+</button>
                </div>
            </div>

            <!-- Action buttons -->
            <div class="action-buttons">
                <button class="add-to-cart-btn" data-id="${perfume.id}">Agregar al carrito</button>
                <button class="buy-now-btn" data-id="${perfume.id}">Comprar ahora</button>
            </div>

            <!-- Description -->
            <div class="perfume-description">
                ${perfume.description}
            </div>

            <!-- Bottom specifications -->
            <div class="perfume-details">
                <div class="detail-item">
                    <span class="detail-title">Notas</span>
                    <span class="detail-value">${perfume.notes}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-title">Ocasión</span>
                    <span class="detail-value">${perfume.useOccasions}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-title">Características</span>
                    <span class="detail-value">${perfume.characteristics}</span>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });

    // Reattach Event Listeners dynamically
    setupDynamicCardListeners();
}

// Render Combos
function renderCombos() {
    combosGrid.innerHTML = '';
    combos.forEach(combo => {
        const card = document.createElement('div');
        card.className = 'combo-card';
        card.innerHTML = `
            ${combo.badge ? `<span class="combo-badge">${combo.badge}</span>` : ''}
            <h3 class="combo-title">${combo.name}</h3>
            <div class="combo-price">${formatCOP(combo.price)} COP</div>
            <div class="combo-includes">
                <span class="combo-includes-title">Incluye:</span>
                <ul>
                    ${combo.includes.map(item => `<li><i class="fa-solid fa-check"></i> ${item}</li>`).join('')}
                </ul>
            </div>
            <p style="font-size:0.85rem; color:#666; margin-bottom:1.5rem; flex-grow:1;">${combo.description}</p>
            <button class="buy-now-btn" data-combo-id="${combo.id}">Comprar Combo</button>
        `;
        combosGrid.appendChild(card);
    });

    // Combo action buttons
    document.querySelectorAll('[data-combo-id]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const comboId = e.target.dataset.comboId;
            const combo = combos.find(c => c.id === comboId);
            if (combo) {
                addToCartDirect(combo.name, "Combo", combo.price, 1);
            }
        });
    });
}

// Dynamic Card Listeners (Sizes, Qty, Buttons)
function setupDynamicCardListeners() {
    // Size Buttons
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const pId = parseInt(e.target.dataset.id);
            const size = e.target.dataset.size;
            const perfume = perfumes.find(p => p.id === pId);
            
            // Toggle active class on size buttons for this card
            e.target.parentElement.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            // Update price
            const priceEl = document.getElementById(`price-${pId}`);
            if (priceEl && perfume) {
                priceEl.innerText = `${formatCOP(perfume.prices[size])} COP`;
            }
        });
    });

    // Quantity Plus/Minus
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const pId = parseInt(e.target.dataset.id);
            const input = document.getElementById(`qty-${pId}`);
            if (!input) return;
            
            let val = parseInt(input.value);
            if (e.target.classList.contains('plus')) {
                input.value = val + 1;
            } else if (e.target.classList.contains('minus') && val > 1) {
                input.value = val - 1;
            }
        });
    });

    // Add to Cart Buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const pId = parseInt(e.target.dataset.id);
            const card = e.target.closest('.product-card');
            const size = card.querySelector('.size-btn.active').dataset.size;
            const qty = parseInt(card.querySelector('.qty-input').value);
            const perfume = perfumes.find(p => p.id === pId);
            
            if (perfume) {
                addToCart(perfume, size, qty);
                openCart();
            }
        });
    });

    // Buy Now Buttons (Direct WhatsApp checkout of single product)
    document.querySelectorAll('.buy-now-btn[data-id]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const pId = parseInt(e.target.dataset.id);
            const card = e.target.closest('.product-card');
            const size = card.querySelector('.size-btn.active').dataset.size;
            const qty = parseInt(card.querySelector('.qty-input').value);
            const perfume = perfumes.find(p => p.id === pId);
            
            if (perfume) {
                const price = perfume.prices[size];
                const total = price * qty;
                const message = `Hola Emler Scents! Me gustaría comprar: ${perfume.name} (${size}) x ${qty} unidades. Total: ${formatCOP(total)} COP.`;
                const encoded = encodeURIComponent(message);
                window.open(`https://wa.me/573000000000?text=${encoded}`, '_blank');
            }
        });
    });
}

// Cart System Lógica
function addToCart(perfume, size, qty) {
    const existingIndex = cart.findIndex(item => item.id === perfume.id && item.size === size);
    if (existingIndex > -1) {
        cart[existingIndex].qty += qty;
    } else {
        cart.push({
            id: perfume.id,
            name: perfume.name,
            size: size,
            price: perfume.prices[size],
            qty: qty
        });
    }
    updateCartUI();
}

function addToCartDirect(name, type, price, qty) {
    // For combos
    const existingIndex = cart.findIndex(item => item.name === name);
    if (existingIndex > -1) {
        cart[existingIndex].qty += qty;
    } else {
        cart.push({
            id: name, // unique ID
            name: name,
            size: type,
            price: price,
            qty: qty
        });
    }
    updateCartUI();
    openCart();
}

function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let itemsCount = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-message">Tu carrito está vacío.</p>`;
        cartCount.innerText = '0';
        cartTotalValue.innerText = '$0 COP';
        return;
    }

    cart.forEach((item, index) => {
        total += item.price * item.qty;
        itemsCount += item.qty;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <span class="cart-item-name">${item.name}</span>
                <span class="cart-item-meta">Tamaño: ${item.size} | Cantidad: ${item.qty}</span>
                <span class="cart-item-price">${formatCOP(item.price * item.qty)} COP</span>
            </div>
            <button class="remove-cart-item" data-index="${index}"><i class="fa-solid fa-trash"></i></button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    cartCount.innerText = itemsCount;
    cartTotalValue.innerText = `${formatCOP(total)} COP`;

    // Remove buttons event listener
    document.querySelectorAll('.remove-cart-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = parseInt(btn.dataset.index);
            cart.splice(idx, 1);
            updateCartUI();
        });
    });
}

// Cart UI Drawer Actions
function openCart() {
    cartDrawer.classList.add('active');
    cartBackdrop.classList.add('active');
}

function closeCart() {
    cartDrawer.classList.remove('active');
    cartBackdrop.classList.remove('active');
}

// General UI Listeners
function setupEventListeners() {
    // Cart open/close
    document.getElementById('cartBtn').addEventListener('click', openCart);
    document.getElementById('closeCart').addEventListener('click', closeCart);
    cartBackdrop.addEventListener('click', closeCart);

    // Mobile Menu
    const menuToggle = document.getElementById('menuToggle');
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Categories Filters (Navbar Links)
    document.querySelectorAll('.nav-link[data-filter]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
            
            currentCategory = e.target.dataset.filter;
            renderCatalog();
            
            // Close mobile menu if open
            navMenu.classList.remove('active');
        });
    });

    // Occasions Filters
    document.querySelectorAll('[data-occasion]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('[data-occasion]').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            currentOccasion = e.target.dataset.occasion;
            renderCatalog();
        });
    });

    // Search Toggle & Search Input
    const searchBtn = document.getElementById('searchBtn');
    const closeSearch = document.getElementById('closeSearch');
    
    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        searchInput.focus();
    });

    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
        searchQuery = '';
        renderCatalog();
    });

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderCatalog();
    });

    // Checkout via WhatsApp (Whole cart)
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length === 0) return;
        
        let message = `Hola Emler Scents! Me gustaría realizar un pedido:\n\n`;
        let total = 0;
        cart.forEach(item => {
            const itemTotal = item.price * item.qty;
            total += itemTotal;
            message += `• ${item.name} (${item.size}) x ${item.qty} - ${formatCOP(itemTotal)} COP\n`;
        });
        message += `\n*Total a pagar: ${formatCOP(total)} COP*`;
        
        const encoded = encodeURIComponent(message);
        window.open(`https://wa.me/573000000000?text=${encoded}`, '_blank');
    });
}
