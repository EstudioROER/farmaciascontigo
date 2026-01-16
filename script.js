// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const nav = document.querySelector('.nav');

mobileMenuBtn.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    nav.style.position = 'absolute';
    nav.style.top = '100%';
    nav.style.left = '0';
    nav.style.right = '0';
    nav.style.background = 'white';
    nav.style.flexDirection = 'column';
    nav.style.padding = '1rem';
    nav.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                nav.style.display = 'none';
            }
        }
    });
});

// Header Scroll Effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }

    lastScroll = currentScroll;
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Create WhatsApp message
    const message = `Hola! Me gustaría contactarlos.
    
Nombre: ${data.name}
Teléfono: ${data.phone}
Email: ${data.email}
Mensaje: ${data.message}`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);

    // Phone number (remove spaces and special characters)
    const phoneNumber = '56228230047';

    // Open WhatsApp
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');

    // Reset form
    contactForm.reset();

    // Show success message
    alert('¡Gracias por tu mensaje! Te redirigiremos a WhatsApp.');
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.service-card, .product-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// Update current time for "Abierto Ahora" badge
function updateOpenStatus() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTime = hours + minutes / 60;

    // Assuming open until 20:30 (8:30 PM)
    const closingTime = 20.5;

    const badge = document.querySelector('.hero-badge');
    const badgeIcon = badge.querySelector('.badge-icon');
    const badgeText = badge.querySelector('span');

    if (currentTime < closingTime) {
        badge.style.background = 'hsl(120, 60%, 95%)';
        badge.style.color = 'hsl(120, 60%, 35%)';
        badgeText.textContent = 'Abierto Ahora';
    } else {
        badge.style.background = 'hsl(0, 60%, 95%)';
        badge.style.color = 'hsl(0, 60%, 35%)';
        badgeText.textContent = 'Cerrado';
    }
}

// Update status on load and every minute
updateOpenStatus();
setInterval(updateOpenStatus, 60000);

// Add hover effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-2px)';
    });

    btn.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// Parallax effect for hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!e.target.closest('.header-content')) {
            nav.style.display = 'none';
        }
    }
});

// ==================== ONLINE ORDERING SYSTEM ====================

// Product Database
const products = [
    // Medicamentos
    { id: 1, name: 'Paracetamol 500mg', category: 'medicamentos', price: 2990, description: 'Analgésico y antipirético' },
    { id: 2, name: 'Ibuprofeno 400mg', category: 'medicamentos', price: 3490, description: 'Antiinflamatorio no esteroideo' },
    { id: 3, name: 'Amoxicilina 500mg', category: 'medicamentos', price: 5990, description: 'Antibiótico de amplio espectro' },
    { id: 4, name: 'Omeprazol 20mg', category: 'medicamentos', price: 4490, description: 'Protector gástrico' },

    // Cuidado Personal
    { id: 5, name: 'Shampoo Anticaspa', category: 'cuidado', price: 6990, description: 'Tratamiento capilar especializado' },
    { id: 6, name: 'Crema Hidratante', category: 'cuidado', price: 8990, description: 'Hidratación profunda 24h' },
    { id: 7, name: 'Protector Solar FPS 50+', category: 'cuidado', price: 12990, description: 'Protección UVA/UVB' },
    { id: 8, name: 'Pasta Dental', category: 'cuidado', price: 2490, description: 'Protección completa' },

    // Vitaminas
    { id: 9, name: 'Vitamina C 1000mg', category: 'vitaminas', price: 7990, description: 'Refuerza sistema inmune' },
    { id: 10, name: 'Multivitamínico', category: 'vitaminas', price: 9990, description: 'Complejo vitamínico completo' },
    { id: 11, name: 'Omega 3', category: 'vitaminas', price: 11990, description: 'Salud cardiovascular' },
    { id: 12, name: 'Vitamina D3', category: 'vitaminas', price: 6990, description: 'Fortalece huesos' },

    // Primeros Auxilios
    { id: 13, name: 'Vendas Elásticas', category: 'primeros-auxilios', price: 3990, description: 'Pack de 3 unidades' },
    { id: 14, name: 'Alcohol Gel 500ml', category: 'primeros-auxilios', price: 4990, description: 'Desinfectante de manos' },
    { id: 15, name: 'Termómetro Digital', category: 'primeros-auxilios', price: 8990, description: 'Lectura rápida y precisa' },
    { id: 16, name: 'Kit Primeros Auxilios', category: 'primeros-auxilios', price: 15990, description: 'Completo para el hogar' }
];

// Shopping Cart State
let cart = [];
let selectedServiceType = 'delivery';

// Initialize catalog
function initializeCatalog() {
    renderProducts('all');
    setupEventListeners();
}

// Render products
function renderProducts(category) {
    const catalogGrid = document.getElementById('catalogGrid');
    const filteredProducts = category === 'all'
        ? products
        : products.filter(p => p.category === category);

    catalogGrid.innerHTML = filteredProducts.map(product => `
        <div class="catalog-item" data-category="${product.category}">
            <div class="catalog-item-image" style="background: ${getGradientForCategory(product.category)}">
            </div>
            <div class="catalog-item-content">
                <h3 class="catalog-item-title">${product.name}</h3>
                <p class="catalog-item-description">${product.description}</p>
                <div class="catalog-item-footer">
                    <span class="catalog-item-price">$${product.price.toLocaleString('es-CL')}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <svg viewBox="0 0 24 24" fill="none">
                            <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        Agregar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Get gradient for category
function getGradientForCategory(category) {
    const gradients = {
        'medicamentos': 'linear-gradient(135deg, hsl(210, 100%, 50%) 0%, hsl(250, 100%, 60%) 100%)',
        'cuidado': 'linear-gradient(135deg, hsl(340, 82%, 52%) 0%, hsl(30, 100%, 60%) 100%)',
        'vitaminas': 'linear-gradient(135deg, hsl(120, 60%, 50%) 0%, hsl(160, 60%, 50%) 100%)',
        'primeros-auxilios': 'linear-gradient(135deg, hsl(30, 100%, 60%) 0%, hsl(60, 100%, 60%) 100%)'
    };
    return gradients[category] || gradients['medicamentos'];
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderProducts(e.target.dataset.category);
        });
    });

    // Service type buttons
    document.querySelectorAll('.service-type-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.service-type-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            selectedServiceType = e.currentTarget.dataset.type;
        });
    });

    // Cart buttons
    document.getElementById('floatingCartBtn').addEventListener('click', openCart);
    document.getElementById('cartClose').addEventListener('click', closeCart);
    document.getElementById('checkoutBtn').addEventListener('click', checkout);
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showNotification('Producto agregado al carrito');
}

// Update cart display
function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartBadge = document.getElementById('cartBadge');
    const totalAmount = document.getElementById('totalAmount');

    // Update badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.textContent = `$${total.toLocaleString('es-CL')}`;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <svg viewBox="0 0 24 24" fill="none">
                    <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.70711 15.2929C4.07714 15.9229 4.52331 17 5.41421 17H17M17 17C15.8954 17 15 17.8954 15 19C15 20.1046 15.8954 21 17 21C18.1046 21 19 20.1046 19 19C19 17.8954 18.1046 17 17 17ZM9 19C9 20.1046 8.10457 21 7 21C5.89543 21 5 20.1046 5 19C5 17.8954 5.89543 17 7 17C8.10457 17 9 17.8954 9 19Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <p>Tu carrito está vacío</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image" style="background: ${getGradientForCategory(item.category)}"></div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toLocaleString('es-CL')}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                        <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Eliminar</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Cart functions
function increaseQuantity(productId) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity++;
        updateCart();
    }
}

function decreaseQuantity(productId) {
    const item = cart.find(i => i.id === productId);
    if (item && item.quantity > 1) {
        item.quantity--;
        updateCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function openCart() {
    document.getElementById('shoppingCart').classList.add('active');
}

function closeCart() {
    document.getElementById('shoppingCart').classList.remove('active');
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const serviceTypeText = selectedServiceType === 'delivery' ? 'Entrega a Domicilio' : 'Retiro en Farmacia (Visita Rápida)';

    // Create order message
    let message = `¡Hola! Quiero hacer un pedido:\n\n`;
    message += `*Tipo de Servicio:* ${serviceTypeText}\n\n`;
    message += `*Productos:*\n`;

    cart.forEach(item => {
        message += `• ${item.name} x${item.quantity} - $${(item.price * item.quantity).toLocaleString('es-CL')}\n`;
    });

    message += `\n*Total: $${total.toLocaleString('es-CL')}*\n\n`;

    if (selectedServiceType === 'delivery') {
        message += `Por favor, necesito que me envíen a domicilio.`;
    } else {
        message += `Pasaré a retirar por la farmacia.`;
    }

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);

    // Phone number
    const phoneNumber = '56228230047';

    // Open WhatsApp
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');

    // Clear cart
    cart = [];
    updateCart();
    closeCart();

    showNotification('¡Pedido enviado! Te redirigiremos a WhatsApp');
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, hsl(210, 100%, 50%) 0%, hsl(250, 100%, 60%) 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeCatalog);
