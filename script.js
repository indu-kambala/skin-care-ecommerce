// Product data
const products = [
    {
        id: 1,
        name: "Lavender Hydrating Serum",
        price: 28.99,
        image: "hydra.png",
        description: "Deeply hydrating serum with lavender extract"
    },
    {
        id: 2,
        name: "Rose Gold Face Cream",
        price: 34.99,
        image: "rose.png",
        description: "Luxurious face cream with rose gold particles"
    },
    {
        id: 3,
        name: "Vitamin C Brightening Mask",
        price: 22.99,
        image: "vitamin c.png",
        description: "Brightening mask with vitamin C complex"
    },
    {
        id: 4,
        name: "Aloe Vera Gel Cleanser",
        price: 18.99,
        image: "gel cleanser.png",
        description: "Gentle cleanser with aloe vera extract"
    },
    {
        id: 5,
        name: "Hyaluronic Acid Moisturizer",
        price: 26.99,
        image: "hyralonic acid.png",
        description: "Intensive moisturizer with hyaluronic acid"
    },
    {
        id: 6,
        name: "Retinol Night Cream",
        price: 42.99,
        image: "retinol.png",
        description: "Anti-aging night cream with retinol"
    }
];

// Cart and Wishlist Management
class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.wishlist = this.loadWishlist();
        this.updateCartCount();
    }

    loadCart() {
        const cart = localStorage.getItem('cart');
        return cart ? JSON.parse(cart) : [];
    }

    loadWishlist() {
        const wishlist = localStorage.getItem('wishlist');
        return wishlist ? JSON.parse(wishlist) : [];
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    saveWishlist() {
        localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
    }

    addToCart(product) {
        const existingItem = this.cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ ...product, quantity: 1 });
        }
        this.saveCart();
        this.showNotification('Product added to cart!');
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.loadCartPage();
    }

    updateQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
            this.loadCartPage();
        }
    }

    toggleWishlist(productId) {
        const index = this.wishlist.indexOf(productId);
        if (index > -1) {
            this.wishlist.splice(index, 1);
        } else {
            this.wishlist.push(productId);
        }
        this.saveWishlist();
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getShippingCost() {
        const subtotal = this.getCartTotal();
        return subtotal > 50 ? 0 : 5.99;
    }

    getTotalWithShipping() {
        return this.getCartTotal() + this.getShippingCost();
    }

    updateCartCount() {
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            const totalItems = this.cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary-lavender);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 2000);
    }
}

// Initialize cart manager
const cartManager = new CartManager();

// Page-specific functionality
function initializePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    switch (currentPage) {
        case 'index.html':
        case '':
            loadHomePage();
            break;
        case 'login.html':
            loadLoginPage();
            break;
        case 'cart.html':
            loadCartPage();
            break;
        case 'billing.html':
            loadBillingPage();
            break;
    }
}

// Home Page Functions
function loadHomePage() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const isInWishlist = cartManager.wishlist.includes(product.id);
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">₹${product.price.toFixed(2)}</p>
            <div class="product-actions">
                <button class="add-to-cart-btn" onclick="cartManager.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                    Add to Cart
                </button>
                <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id}, this)">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function toggleWishlist(productId, button) {
    cartManager.toggleWishlist(productId);
    button.classList.toggle('active');
}

// Login Page Functions
function loadLoginPage() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Simple validation
        if (email && password) {
            alert('Login successful! Welcome to Aura.');
            window.location.href = 'index.html';
        } else {
            alert('Please fill in all fields.');
        }
    });
}

// Cart Page Functions
function loadCartPage() {
    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartContent = document.querySelector('.cart-content');
    
    if (!cartItems) return;

    if (cartManager.cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartContent) cartContent.style.display = 'none';
        return;
    }

    if (emptyCart) emptyCart.style.display = 'none';
    if (cartContent) cartContent.style.display = 'grid';

    cartItems.innerHTML = '';
    
    cartManager.cart.forEach(item => {
        const cartItem = createCartItem(item);
        cartItems.appendChild(cartItem);
    });

    updateCartSummary();
}

function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    
    cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
            <h3 class="cart-item-name">${item.name}</h3>
            <p class="cart-item-price">₹${item.price.toFixed(2)}</p>
        </div>
        <div class="cart-item-actions">
            <button class="remove-btn" onclick="cartManager.removeFromCart(${item.id})">
                Remove
            </button>
        </div>
    `;
    
    return cartItem;
}

function updateCartSummary() {
    const subtotal = document.getElementById('subtotal');
    const shipping = document.getElementById('shipping');
    const total = document.getElementById('total');
    
    if (subtotal) subtotal.textContent = `₹${cartManager.getCartTotal().toFixed(2)}`;
    if (shipping) shipping.textContent = `₹${cartManager.getShippingCost().toFixed(2)}`;
    if (total) total.textContent = `₹${cartManager.getTotalWithShipping().toFixed(2)}`;
}

// Billing Page Functions
function loadBillingPage() {
    const orderItems = document.getElementById('orderItems');
    const orderSubtotal = document.getElementById('orderSubtotal');
    const orderShipping = document.getElementById('orderShipping');
    const orderTotal = document.getElementById('orderTotal');
    const billingForm = document.getElementById('billingForm');
    
    if (!orderItems) return;

    // Load order summary
    orderItems.innerHTML = '';
    cartManager.cart.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>₹${(item.price * item.quantity).toFixed(2)}</span>
        `;
        orderItems.appendChild(orderItem);
    });

    // Update totals
    if (orderSubtotal) orderSubtotal.textContent = `₹${cartManager.getCartTotal().toFixed(2)}`;
    if (orderShipping) orderShipping.textContent = `₹${cartManager.getShippingCost().toFixed(2)}`;
    if (orderTotal) orderTotal.textContent = `₹${cartManager.getTotalWithShipping().toFixed(2)}`;

    // Handle form submission
    if (billingForm) {
        billingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(billingForm);
            const customerData = Object.fromEntries(formData);
            
            // Validate form
            const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'zipCode'];
            const missingFields = requiredFields.filter(field => !customerData[field]);
            
            if (missingFields.length > 0) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Process order
            processOrder(customerData);
        });
    }
}

function processOrder(customerData) {
    // Clear cart
    cartManager.cart = [];
    cartManager.saveCart();
    
    // Show success message
    alert(`Thank you for your order, ${customerData.firstName}! Your Aura order has been confirmed and will be shipped to ${customerData.address}, ${customerData.city}.`);
    
    // Redirect to home page
    window.location.href = 'index.html';
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', initializePage);

// Update cart count on all pages
window.addEventListener('load', () => {
    cartManager.updateCartCount();
}); 