// Products data
const productsData = [{
        id: 1,
        name: "Samsung Galaxy S23 Ultra",
        brand: "samsung",
        price: "TZS 2,850,000",
        originalPrice: "TZS 3,100,000",
        image: "https://via.placeholder.com/300x300?text=Samsung+S23+Ultra",
        category: "phones",
        location: "Dar es Salaam",
        condition: "new",
        rating: 4.8,
        reviews: 124,
        inStock: true,
        store: "TechHub Dar",
        delivery: "Free Delivery",
        description: "Latest Samsung flagship with advanced camera and S Pen"
    },
    {
        id: 2,
        name: "MacBook Air M2 2023",
        brand: "apple",
        price: "TZS 3,500,000",
        originalPrice: "TZS 3,800,000",
        image: "https://via.placeholder.com/300x300?text=MacBook+Air+M2",
        category: "laptops",
        location: "Arusha",
        condition: "new",
        rating: 4.9,
        reviews: 89,
        inStock: true,
        store: "Apple Center Arusha",
        delivery: "TZS 15,000",
        description: "Powerful and lightweight laptop with M2 chip"
    },
    {
        id: 3,
        name: "Sony Bravia 55\" 4K Smart TV",
        brand: "sony",
        price: "TZS 2,100,000",
        originalPrice: "TZS 2,400,000",
        image: "https://via.placeholder.com/300x300?text=Sony+55+TV",
        category: "tv",
        location: "Mwanza",
        condition: "new",
        rating: 4.5,
        reviews: 67,
        inStock: true,
        store: "Home Electronics",
        delivery: "TZS 25,000",
        description: "Stunning 4K Smart TV with Android TV"
    },
    {
        id: 4,
        name: "Canon EOS R6 Mark II",
        brand: "canon",
        price: "TZS 4,200,000",
        originalPrice: "TZS 4,600,000",
        image: "https://via.placeholder.com/300x300?text=Canon+R6+Mark+II",
        category: "cameras",
        location: "Dar es Salaam",
        condition: "new",
        rating: 4.7,
        reviews: 45,
        inStock: true,
        store: "Camera World",
        delivery: "Free Delivery",
        description: "Professional mirrorless camera for photography"
    },
    {
        id: 5,
        name: "PlayStation 5 Digital Edition",
        brand: "sony",
        price: "TZS 1,800,000",
        originalPrice: "TZS 2,000,000",
        image: "https://via.placeholder.com/300x300?text=PS5+Digital",
        category: "gaming",
        location: "Dodoma",
        condition: "new",
        rating: 4.8,
        reviews: 156,
        inStock: false,
        store: "Game Center",
        delivery: "TZS 20,000",
        description: "Next-gen gaming console with digital edition"
    },
    {
        id: 6,
        name: "iPhone 14 Pro Max 256GB",
        brand: "apple",
        price: "TZS 3,200,000",
        originalPrice: "TZS 3,500,000",
        image: "https://via.placeholder.com/300x300?text=iPhone+14+Pro",
        category: "phones",
        location: "Dar es Salaam",
        condition: "new",
        rating: 4.9,
        reviews: 203,
        inStock: true,
        store: "iStore Tanzania",
        delivery: "Free Delivery",
        description: "Apple's flagship phone with Dynamic Island"
    },
    {
        id: 7,
        name: "HP Pavilion Gaming Laptop",
        brand: "hp",
        price: "TZS 2,300,000",
        originalPrice: "TZS 2,600,000",
        image: "https://via.placeholder.com/300x300?text=HP+Gaming+Laptop",
        category: "laptops",
        location: "Mbeya",
        condition: "refurbished",
        rating: 4.3,
        reviews: 78,
        inStock: true,
        store: "Computer World",
        delivery: "TZS 18,000",
        description: "Gaming laptop with powerful graphics card"
    },
    {
        id: 8,
        name: "Samsung 65\" QLED 4K TV",
        brand: "samsung",
        price: "TZS 3,800,000",
        originalPrice: "TZS 4,200,000",
        image: "https://via.placeholder.com/300x300?text=Samsung+QLED+TV",
        category: "tv",
        location: "Arusha",
        condition: "new",
        rating: 4.6,
        reviews: 92,
        inStock: true,
        store: "Electronics Hub",
        delivery: "TZS 30,000",
        description: "QLED TV with quantum dot technology"
    },
    {
        id: 9,
        name: "Nikon Z5 Mirrorless Camera",
        brand: "nikon",
        price: "TZS 3,500,000",
        originalPrice: "TZS 3,900,000",
        image: "https://via.placeholder.com/300x300?text=Nikon+Z5",
        category: "cameras",
        location: "Dar es Salaam",
        condition: "new",
        rating: 4.4,
        reviews: 56,
        inStock: true,
        store: "Photo Pro",
        delivery: "TZS 15,000",
        description: "Full-frame mirrorless camera for enthusiasts"
    },
    {
        id: 10,
        name: "Xbox Series X",
        brand: "microsoft",
        price: "TZS 2,100,000",
        originalPrice: "TZS 2,300,000",
        image: "https://via.placeholder.com/300x300?text=Xbox+Series+X",
        category: "gaming",
        location: "Mwanza",
        condition: "new",
        rating: 4.7,
        reviews: 134,
        inStock: true,
        store: "Game World",
        delivery: "TZS 22,000",
        description: "Most powerful Xbox console with 4K gaming"
    }
];

// Products page functionality
function initProductsPage() {
    let currentProducts = [...productsData];
    let currentView = 'grid';
    let currentPage = 1;
    const productsPerPage = 8;

    // Check URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get('search');
    const category = urlParams.get('category');

    // Initialize products
    if (searchTerm) {
        document.getElementById('searchInput').value = searchTerm;
        filterProducts(searchTerm);
    } else if (category) {
        const checkbox = document.querySelector(`.category-filter[value="${category}"]`);
        if (checkbox) {
            checkbox.checked = true;
            applyFilters();
        }
    } else {
        displayProducts(currentProducts.slice(0, productsPerPage));
        updateProductsCount(currentProducts.length);
    }

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', debounce(function(e) {
        const searchTerm = e.target.value.toLowerCase();
        filterProducts(searchTerm);
    }, 300));

    // Category filters
    document.querySelectorAll('.category-filter').forEach(checkbox => {
        checkbox.addEventListener('change', applyFilters);
    });

    // Price filters
    document.getElementById('priceMin').addEventListener('input', applyFilters);
    document.getElementById('priceMax').addEventListener('input', applyFilters);

    // Location filter
    document.getElementById('locationFilter').addEventListener('change', applyFilters);

    // Condition filters
    document.querySelectorAll('.condition-filter').forEach(checkbox => {
        checkbox.addEventListener('change', applyFilters);
    });

    // Sort functionality
    document.getElementById('sortBy').addEventListener('change', function(e) {
        sortProducts(currentProducts, e.target.value);
        displayProducts(currentProducts.slice(0, productsPerPage));
        currentPage = 1;
    });

    // View toggle
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentView = this.dataset.view;
            document.getElementById('productsContainer').className = `products-container ${currentView}-view`;
        });
    });

    // Load more products
    document.getElementById('loadMore').addEventListener('click', function() {
        currentPage++;
        const startIndex = (currentPage - 1) * productsPerPage;
        const endIndex = startIndex + productsPerPage;
        const moreProducts = currentProducts.slice(startIndex, endIndex);

        if (moreProducts.length > 0) {
            displayProducts(moreProducts, true);
            if (endIndex >= currentProducts.length) {
                this.style.display = 'none';
            }
        }
    });

    // Clear filters
    document.getElementById('clearFilters').addEventListener('click', clearFilters);
    document.getElementById('resetSearch').addEventListener('click', clearFilters);

    // Apply filters button
    document.getElementById('applyFilters').addEventListener('click', applyFilters);
}

function filterProducts(searchTerm = '') {
    let filtered = productsData;

    // Search filter
    if (searchTerm) {
        filtered = filtered.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.brand.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }

    // Category filter
    const selectedCategories = Array.from(document.querySelectorAll('.category-filter:checked'))
        .map(cb => cb.value);
    if (selectedCategories.length > 0) {
        filtered = filtered.filter(product => selectedCategories.includes(product.category));
    }

    // Price filter
    const minPrice = parseInt(document.getElementById('priceMin').value) || 0;
    const maxPrice = parseInt(document.getElementById('priceMax').value) || 10000000;
    filtered = filtered.filter(product => {
        const price = parseInt(product.price.replace(/[^0-9]/g, ''));
        return price >= minPrice && price <= maxPrice;
    });

    // Update price display
    document.getElementById('priceDisplay').textContent = `TZS ${minPrice.toLocaleString()} - ${maxPrice.toLocaleString()}`;

    // Location filter
    const location = document.getElementById('locationFilter').value;
    if (location) {
        filtered = filtered.filter(product =>
            product.location.toLowerCase().includes(location.toLowerCase())
        );
    }

    // Condition filter
    const selectedConditions = Array.from(document.querySelectorAll('.condition-filter:checked'))
        .map(cb => cb.value);
    if (selectedConditions.length > 0) {
        filtered = filtered.filter(product => selectedConditions.includes(product.condition));
    }

    currentProducts = filtered;
    displayProducts(filtered.slice(0, 8));
    updateProductsCount(filtered.length);
    currentPage = 1;

    // Show/hide load more button
    document.getElementById('loadMore').style.display =
        filtered.length > 8 ? 'block' : 'none';

    // Show/hide no results message
    document.getElementById('noResults').style.display =
        filtered.length === 0 ? 'block' : 'none';
}

function displayProducts(products, append = false) {
    const container = document.getElementById('productsContainer');

    if (!append) {
        container.innerHTML = '';
    }

    if (products.length === 0) {
        container.innerHTML = '<p>No products found</p>';
        return;
    }

    products.forEach(product => {
        const productElement = createProductElement(product);
        container.appendChild(productElement);
    });
}

function createProductElement(product) {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `
        <div class="product-image">
            ${product.originalPrice ? '<span class="product-badge">Sale</span>' : ''}
            ${!product.inStock ? '<span class="product-badge out-of-stock">Out of Stock</span>' : ''}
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
            <button class="add-to-cart" onclick="addToCart(${product.id})" ${!product.inStock ? 'disabled' : ''}>
                ${!product.inStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
        </div>
    `;
    return div;
}

function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (product && product.inStock) {
        cart.addItem(product);
    }
}

function sortProducts(products, sortBy) {
    switch(sortBy) {
        case 'price-low':
            products.sort((a, b) => {
                const priceA = parseInt(a.price.replace(/[^0-9]/g, ''));
                const priceB = parseInt(b.price.replace(/[^0-9]/g, ''));
                return priceA - priceB;
            });
            break;
        case 'price-high':
            products.sort((a, b) => {
                const priceA = parseInt(a.price.replace(/[^0-9]/g, ''));
                const priceB = parseInt(b.price.replace(/[^0-9]/g, ''));
                return priceB - priceA;
            });
            break;
        case 'name':
            products.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
            products.sort((a, b) => b.id - a.id);
            break;
        case 'rating':
            products.sort((a, b) => b.rating - a.rating);
            break;
        default:
            // Featured (default order)
            break;
    }
}

function updateProductsCount(count) {
    document.getElementById('productsCount').textContent = `Showing ${count} products`;
}

function clearFilters() {
    // Clear all checkboxes
    document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Clear price inputs
    document.getElementById('priceMin').value = '';
    document.getElementById('priceMax').value = '';
    document.getElementById('priceDisplay').textContent = 'TZS 0 - 10,000,000';
    
    // Clear location filter
    document.getElementById('locationFilter').value = '';
    
    // Clear search
    document.getElementById('searchInput').value = '';
    
    // Reset products
    currentProducts = [...productsData];
    displayProducts(currentProducts.slice(0, 8));
    updateProductsCount(currentProducts.length);
    document.getElementById('loadMore').style.display = 'block';
    document.getElementById('noResults').style.display = 'none';
}

function applyFilters() {
    filterProducts(document.getElementById('searchInput').value);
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

// Initialize products page when DOM is loaded
if (document.querySelector('.products-page')) {
    document.addEventListener('DOMContentLoaded', initProductsPage);
}