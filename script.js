// Global cart functionality
class ShoppingCart {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('techconnect_cart')) || [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateCartUI();
    }

    bindEvents() {
        // Cart toggle
        const cartBtn = document.getElementById('cartBtn');
        const closeCart = document.getElementById('closeCart');
        const overlay = document.getElementById('overlay');

        if (cartBtn) cartBtn.addEventListener('click', () => this.toggleCart());
        if (closeCart) closeCart.addEventListener('click', () => this.closeCart());
        if (overlay) overlay.addEventListener('click', () => this.closeCart());

        // Auth modal
        const authBtn = document.getElementById('authBtn');
        const closeAuth = document.getElementById('closeAuth');

        if (authBtn) authBtn.addEventListener('click', () => this.toggleAuthModal());
        if (closeAuth) closeAuth.addEventListener('click', () => this.closeAuthModal());

        // Mobile menu
        const menuBtn = document.getElementById('menuBtn');
        if (menuBtn) menuBtn.addEventListener('click', () => this.toggleMobileMenu());
    }

    toggleCart() {
        const cart = document.getElementById('floatingCart');
        const overlay = document.getElementById('overlay');
        if (cart && overlay) {
            cart.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = cart.classList.contains('active') ? 'hidden' : '';
        }
    }

    closeCart() {
        const cart = document.getElementById('floatingCart');
        const overlay = document.getElementById('overlay');
        if (cart && overlay) {
            cart.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    toggleAuthModal() {
        const modal = document.getElementById('authModal');
        const overlay = document.getElementById('overlay');
        if (modal && overlay) {
            modal.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = modal.classList.contains('active') ? 'hidden' : '';
        }
    }

    closeAuthModal() {
        const modal = document.getElementById('authModal');
        const overlay = document.getElementById('overlay');
        if (modal && overlay) {
            modal.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    toggleMobileMenu() {
        const menu = document.getElementById('mobileMenu');
        const overlay = document.getElementById('overlay');
        if (menu && overlay) {
            menu.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
        }
    }

    addItem(product) {
        const existingItem = this.cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }

        this.saveCart();
        this.updateCartUI();
        this.showToast(`${product.name} added to cart`, 'success');
    }

    removeItem(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartUI();
    }

    updateQuantity(productId, newQuantity) {
        if (newQuantity < 1) {
            this.removeItem(productId);
            return;
        }

        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
            this.saveCart();
            this.updateCartUI();
        }
    }

    getTotal() {
        return this.cart.reduce((total, item) => {
            const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
            return total + (price * item.quantity);
        }, 0);
    }

    getTotalItems() {
        return this.cart.reduce((total, item) => total + item.quantity, 0);
    }

    saveCart() {
        localStorage.setItem('techconnect_cart', JSON.stringify(this.cart));
    }

    updateCartUI() {
        const cartItems = document.getElementById('cartItems');
        const cartCount = document.querySelector('.cart-count');
        const totalAmount = document.getElementById('cartTotal');
        const checkoutBtn = document.getElementById('checkoutBtn');

        // Update cart count
        if (cartCount) {
            cartCount.textContent = this.getTotalItems();
        }

        // Update cart items
        if (cartItems) {
            if (this.cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-cart"></i>
                        <p>Your cart is empty</p>
                        <a href="products.html" class="btn">Shop Now</a>
                    </div>
                `;
                if (checkoutBtn) checkoutBtn.style.opacity = '0.5';
            } else {
                cartItems.innerHTML = this.cart.map(item => `
                    <div class="cart-item" data-id="${item.id}">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">${item.price}</div>
                            <div class="cart-item-actions">
                                <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                                <span>${item.quantity}</span>
                                <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                                <button class="remove-btn" onclick="cart.removeItem(${item.id})">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('');
                if (checkoutBtn) checkoutBtn.style.opacity = '1';
            }
        }

        // Update total
        if (totalAmount) {
            totalAmount.textContent = `TZS ${this.getTotal().toLocaleString()}`;
        }
    }

    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check' : 'exclamation'}-circle"></i>
            <span>${message}</span>
        `;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('show');
        }, 100);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(toast)) {
                    document.body.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartUI();
    }
}

// Initialize cart
const cart = new ShoppingCart();

// Products data for homepage
const featuredProducts = [{
        id: 1,
        name: "Samsung Galaxy S23 Ultra",
        price: "TZS 2,850,000",
        originalPrice: "TZS 3,100,000",
        image: "https://via.placeholder.com/300x300?text=Samsung+S23+Ultra",
        category: "phones",
        location: "Dar es Salaam",
        rating: 4.8,
        reviews: 124
    },
    {
        id: 2,
        name: "MacBook Air M2 2023",
        price: "TZS 3,500,000",
        originalPrice: "TZS 3,800,000",
        image: "https://via.placeholder.com/300x300?text=MacBook+Air+M2",
        category: "laptops",
        location: "Arusha",
        rating: 4.9,
        reviews: 89
    },
    {
        id: 3,
        name: "Sony Bravia 55\" 4K Smart TV",
        price: "TZS 2,100,000",
        originalPrice: "TZS 2,400,000",
        image: "https://via.placeholder.com/300x300?text=Sony+55+TV",
        category: "tv",
        location: "Mwanza",
        rating: 4.5,
        reviews: 67
    },
    {
        id: 4,
        name: "Canon EOS R6 Mark II",
        price: "TZS 4,200,000",
        originalPrice: "TZS 4,600,000",
        image: "https://via.placeholder.com/300x300?text=Canon+R6+Mark+II",
        category: "cameras",
        location: "Dar es Salaam",
        rating: 4.7,
        reviews: 45
    }
];

// Load featured products on homepage
function loadFeaturedProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (productsGrid) {
        productsGrid.innerHTML = featuredProducts.map(product => `
            <div class="product-card">
                <div class="product-image">
                    ${product.originalPrice ? '<span class="product-badge">Sale</span>' : ''}
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-price">${product.price}</div>
                    ${product.originalPrice ? `<div class="product-original-price">${product.originalPrice}</div>` : ''}
                    <div class="product-meta">
                        <div class="product-location">
                            <i class="fas fa-map-marker-alt"></i>
                            ${product.location}
                        </div>
                        <div class="product-rating">
                            <i class="fas fa-star"></i>
                            ${product.rating}
                        </div>
                    </div>
                    <button class="add-to-cart" onclick="cart.addItem(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// Search functionality
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(function(e) {
            const searchTerm = e.target.value.trim();
            if (searchTerm.length > 2) {
                // Redirect to products page with search term
                window.location.href = `products.html?search=${encodeURIComponent(searchTerm)}`;
            }
        }, 500));
    }
}

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadFeaturedProducts();
    initSearch();
    initSmoothScrolling();
    
    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        const cart = document.getElementById('floatingCart');
        const authModal = document.getElementById('authModal');
        const mobileMenu = document.getElementById('mobileMenu');
        const overlay = document.getElementById('overlay');
        
        if (overlay && overlay.classList.contains('active')) {
            if (e.target === overlay) {
                cart.classList.remove('active');
                authModal.classList.remove('active');
                mobileMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ShoppingCart, cart };
}