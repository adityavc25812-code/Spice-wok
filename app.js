// --- MENU DATA ---
const menuItems = [
    {
        id: 1,
        name: "Crispy Samosa Chaat",
        cuisine: "indian",
        category: "starters",
        price: 7.99,
        rating: 4.8,
        isVeg: true,
        image: "assets/samosa_chaat.png",
        description: "Deconstructed spiced potato samosas layered with warm chickpeas, sweet yogurt, tangy tamarind, and fresh mint chutneys."
    },
    {
        id: 2,
        name: "Firecracker Chili Chicken",
        cuisine: "chinese",
        category: "starters",
        price: 11.99,
        rating: 4.9,
        isVeg: false,
        image: "assets/chili_chicken.png",
        description: "Wok-tossed crispy chicken chunks with green bell peppers, red chilies, scallions, and a rich dark soy-chili sauce."
    },
    {
        id: 3,
        name: "Tandoori Paneer Tikka Kathi Roll",
        cuisine: "indian",
        category: "mains",
        price: 9.99,
        rating: 4.7,
        isVeg: true,
        image: "assets/paneer_tikka_roll.png",
        description: "Clay-oven roasted cottage cheese cubes wrapped in a warm flaky paratha with sliced red onions and spicy green chutney."
    },
    {
        id: 4,
        name: "Sichuan Hakka Noodles",
        cuisine: "chinese",
        category: "mains",
        price: 10.49,
        rating: 4.6,
        isVeg: true,
        image: "assets/hakka_noodles.png",
        description: "Thin noodles tossed in a scorching wok with shredded fresh vegetables, chili oil, garlic, and Sichuan pepper blend."
    },
    {
        id: 5,
        name: "Signature Butter Chicken Sliders",
        cuisine: "indian",
        category: "starters",
        price: 12.99,
        rating: 4.9,
        isVeg: false,
        image: "assets/butter_chicken_sliders.png",
        description: "Tender tandoori chicken cooked in a rich, creamy tomato-butter gravy, served inside soft brioche slider buns."
    },
    {
        id: 6,
        name: "Steamed Vegetable Momos",
        cuisine: "chinese",
        category: "starters",
        price: 8.49,
        rating: 4.5,
        isVeg: true,
        image: "assets/veg_momos.png",
        description: "Thin-wrapper dumplings packed with finely minced cabbage, carrots, mushrooms, and ginger, steamed and served with hot tomato-sesame sauce."
    },
    {
        id: 7,
        name: "Amritsari Chole Bhature",
        cuisine: "indian",
        category: "mains",
        price: 11.49,
        rating: 4.8,
        isVeg: true,
        image: "assets/chole_bhature.png",
        description: "Tangy, spiced chickpea curry served with two large, fluffy fried sourdough breads (bhature), pickles, and sliced onions."
    },
    {
        id: 8,
        name: "Wok-Tossed Chicken Fried Rice",
        cuisine: "chinese",
        category: "mains",
        price: 10.99,
        rating: 4.7,
        isVeg: false,
        image: "assets/chicken_fried_rice.png",
        description: "Premium long-grain Jasmine rice stir-fried in a blazing wok with scrambled eggs, chicken chunks, spring onions, and toasted sesame."
    },
    {
        id: 9,
        name: "Mumbai Pav Bhaji",
        cuisine: "indian",
        category: "mains",
        price: 9.49,
        rating: 4.7,
        isVeg: true,
        image: "assets/pav_bhaji.png",
        description: "Thick vegetable mash curry cooked with a special spice blend and lots of butter, served hot with toasted soft buttered bread rolls."
    },
    {
        id: 10,
        name: "Vegetable Manchurian (Gravy)",
        cuisine: "chinese",
        category: "mains",
        price: 10.99,
        rating: 4.6,
        isVeg: true,
        image: "assets/veg_manchurian.png",
        description: "Deep-fried vegetable dumplings simmered in a sweet, sour, and spicy ginger-garlic soy gravy. Classic Indo-Chinese comfort."
    },
    {
        id: 11,
        name: "Seekh Kebab Kathi Roll",
        cuisine: "indian",
        category: "mains",
        price: 12.49,
        rating: 4.8,
        isVeg: false,
        image: "assets/seekh_kebab_roll.png",
        description: "Juicy, spiced minced chicken seekh kebabs grilled to perfection and wrapped in a soft flatbread with green chutneys."
    },
    {
        id: 12,
        name: "Crispy Spring Rolls",
        cuisine: "chinese",
        category: "starters",
        price: 6.99,
        rating: 4.5,
        isVeg: true,
        image: "assets/spring_rolls.png",
        description: "Crispy golden pastry shells stuffed with seasoned wok-tossed glass noodles, cabbage, carrots, and sweet chili dipping sauce."
    }
];

// --- APP STATE ---
let cart = [];
let currentCuisineFilter = 'all'; // 'all' | 'indian' | 'chinese'
let isVegMode = false; // false (All/Non-veg) | true (Veg only)

// --- DOM ELEMENTS ---
document.addEventListener('DOMContentLoaded', () => {
    const menuGrid = document.getElementById('menu-grid');
    const cuisineTabs = document.querySelectorAll('.menu-tab');
    const vegToggle = document.getElementById('veg-toggle');
    const cartCountEl = document.getElementById('cart-count');
    const cartBtn = document.getElementById('cart-btn');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartSubtotalEl = document.getElementById('cart-subtotal');
    const cartTaxEl = document.getElementById('cart-tax');
    const cartTotalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    // Modal Success Elements
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    
    // Header background change on scroll
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- RENDER MENU ---
    function renderMenu() {
        menuGrid.innerHTML = '';
        
        // Filter menu items based on active filters
        const filteredItems = menuItems.filter(item => {
            // Veg mode filter: if veg mode is true, only show isVeg: true items
            const matchesVeg = !isVegMode || item.isVeg;
            
            // Cuisine filter: check if item matches selected cuisine tab
            const matchesCuisine = currentCuisineFilter === 'all' || item.cuisine === currentCuisineFilter;
            
            return matchesVeg && matchesCuisine;
        });

        // Update item count in menu controls
        const countSpan = document.getElementById('item-count');
        if (countSpan) {
            countSpan.innerText = filteredItems.length;
        }

        if (filteredItems.length === 0) {
            menuGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-secondary);">
                    <i class="fas fa-search" style="font-size: 36px; margin-bottom: 16px; opacity: 0.5;"></i>
                    <p>No dishes found matching your selection.</p>
                </div>
            `;
            return;
        }

        // Render each card
        filteredItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-item-card';
            card.setAttribute('data-id', item.id);
            
            card.innerHTML = `
                <div class="menu-item-image-wrapper">
                    <img src="${item.image}" alt="${item.name}" class="menu-item-image" loading="lazy">
                    <div class="diet-badge ${item.isVeg ? 'veg' : 'nonveg'}">
                        <span class="circle"></span>
                        ${item.isVeg ? 'Veg' : 'Non-Veg'}
                    </div>
                    <span class="cuisine-tag">${item.cuisine === 'indian' ? '🇮🇳 Indian' : '🇨🇳 Chinese'}</span>
                </div>
                <div class="menu-item-info">
                    <div class="menu-item-meta">
                        <span class="menu-item-rating">★ ${item.rating}</span>
                    </div>
                    <h3 class="menu-item-title">${item.name}</h3>
                    <p class="menu-item-desc">${item.description}</p>
                    <div class="menu-item-footer">
                        <span class="menu-item-price">$${item.price.toFixed(2)}</span>
                        <button class="add-to-cart-btn" aria-label="Add to cart" onclick="addToCart(${item.id})">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
            `;
            
            menuGrid.appendChild(card);
        });
    }

    // --- VEG MODE TOGGLE ---
    vegToggle.addEventListener('change', (e) => {
        isVegMode = e.target.checked;
        if (isVegMode) {
            document.body.classList.add('veg-mode');
        } else {
            document.body.classList.remove('veg-mode');
        }
        
        // Re-render menu
        renderMenu();
    });

    // --- CUISINE TAB FILTER ---
    cuisineTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            // Remove active class from all tabs
            cuisineTabs.forEach(t => t.classList.remove('active'));
            // Add to clicked
            e.target.classList.add('active');
            
            // Update filter
            currentCuisineFilter = e.target.getAttribute('data-cuisine');
            renderMenu();
        });
    });

    // --- CART LOGIC ---
    
    // Toggle Cart Drawer
    const openCart = () => {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('open');
    };
    
    const closeCart = () => {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('open');
    };
    
    cartBtn.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Add Item to Cart (exposed globally)
    window.addToCart = (id) => {
        const item = menuItems.find(i => i.id === id);
        if (!item) return;

        const cartIndex = cart.findIndex(i => i.id === id);
        
        if (cartIndex > -1) {
            cart[cartIndex].quantity += 1;
        } else {
            cart.push({
                ...item,
                quantity: 1
            });
        }
        
        updateCartUI();
        
        // Dynamic feedback - bounce the cart icon
        cartBtn.style.transform = 'scale(1.15)';
        setTimeout(() => {
            cartBtn.style.transform = 'scale(1)';
        }, 200);

        // Open cart drawer automatically on first add to guide user
        if (cart.reduce((sum, item) => sum + item.quantity, 0) === 1) {
            setTimeout(openCart, 300);
        }
    };

    // Update Quantity
    window.updateQty = (id, change) => {
        const index = cart.findIndex(i => i.id === id);
        if (index === -1) return;

        cart[index].quantity += change;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

        updateCartUI();
    };

    // Remove Item
    window.removeItem = (id) => {
        cart = cart.filter(i => i.id !== id);
        updateCartUI();
    };

    // Update Cart UI, count, and totals
    function updateCartUI() {
        const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEl.innerText = totalItemsCount;
        
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty-message">
                    <i class="fas fa-shopping-basket"></i>
                    <p>Your basket is empty.<br>Add some delicious fast food to start!</p>
                </div>
            `;
            cartSubtotalEl.innerText = "$0.00";
            cartTaxEl.innerText = "$0.00";
            cartTotalEl.innerText = "$0.00";
            checkoutBtn.disabled = true;
            checkoutBtn.style.opacity = 0.5;
            checkoutBtn.style.cursor = 'not-allowed';
            return;
        }

        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = 1;
        checkoutBtn.style.cursor = 'pointer';

        cart.forEach(item => {
            const cartItemDiv = document.createElement('div');
            cartItemDiv.className = 'cart-item';
            cartItemDiv.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
                    <span class="cart-item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    <button class="cart-item-remove" aria-label="Remove item" onclick="removeItem(${item.id})">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItemDiv);
        });

        // Totals calculation
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.08; // 8% sales tax
        const total = subtotal + tax;

        cartSubtotalEl.innerText = `$${subtotal.toFixed(2)}`;
        cartTaxEl.innerText = `$${tax.toFixed(2)}`;
        cartTotalEl.innerText = `$${total.toFixed(2)}`;
    }

    // Checkout event
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        
        closeCart();
        
        // Show success modal
        successModal.classList.add('open');
        
        // Clear cart
        cart = [];
        updateCartUI();
    });

    closeModalBtn.addEventListener('click', () => {
        successModal.classList.remove('open');
    });

    // Initialize Menu
    renderMenu();
    updateCartUI();
});
