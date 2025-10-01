// Global Variables
let cart = [];
let menuItems = [];

// Menu Data
const menuData = [
    // Coffee
    {
        id: 1,
        name: "เอสเพรสโซ่",
        description: "กาแฟเข้มข้น หอมกรุ่น เสิร์ฟในแก้วเซรามิคพรีเมี่ยม",
        price: 45,
        category: "coffee",
        icon: "☕"
    },
    {
        id: 2,
        name: "คาปูชิโน่",
        description: "กาแฟเอสเพรสโซ่ผสมนมสดฟองนุ่ม ราดด้วยซินนามอนผง",
        price: 65,
        category: "coffee",
        icon: "☕"
    },
    {
        id: 3,
        name: "ลาเต้",
        description: "เอสเพรสโซ่ผสมนมสดเข้มข้น เนื้อนุ่มลื่น",
        price: 70,
        category: "coffee",
        icon: "☕"
    },
    {
        id: 4,
        name: "มอคค่า",
        description: "กาแฟผสมช็อกโกแลตเข้มข้น หวานหอมชวนดื่ม",
        price: 75,
        category: "coffee",
        icon: "☕"
    },
    {
        id: 5,
        name: "อเมริกาโน่",
        description: "เอสเพรสโซ่ผสมน้ำร้อน รสชาติเข้มข้น",
        price: 55,
        category: "coffee",
        icon: "☕"
    },
    {
        id: 6,
        name: "คาราเมลแมคคิอาโต้",
        description: "เอสเพรสโซ่นมสดหวานหอม ราดซอสคาราเมล",
        price: 80,
        category: "coffee",
        icon: "☕"
    },

    // Tea
    {
        id: 7,
        name: "ชาเขียวมัทฉะ",
        description: "ชาเขียวญี่ปุ่นแท้ ผสมนมสดหวานหอม",
        price: 60,
        category: "tea",
        icon: "🍵"
    },
    {
        id: 8,
        name: "ชาไทย",
        description: "ชาไทยเข้มข้น ผสมนมสดและน้ำตาลปาล์ม",
        price: 50,
        category: "tea",
        icon: "🧋"
    },
    {
        id: 9,
        name: "เอิร์ลเกรย์",
        description: "ชาดำหอมกรุ่น ผสมน้ำมันเบอร์กาม็อต",
        price: 55,
        category: "tea",
        icon: "🫖"
    },
    {
        id: 10,
        name: "ชาอูหลง",
        description: "ชาจีนแท้ รสชาติหวานธรรมชาติ",
        price: 65,
        category: "tea",
        icon: "🍵"
    },
    {
        id: 11,
        name: "ชาจาสมิน",
        description: "ชาหอมกลิ่นดอกจาสมิน สดชื่นผ่อนคลาย",
        price: 58,
        category: "tea",
        icon: "🌸"
    },

    // Smoothies
    {
        id: 12,
        name: "สมูทตี้สตรอว์เบอร์รี่",
        description: "สตรอว์เบอร์รี่สดผสมโยเกิร์ต หวานหอมสดชื่น",
        price: 85,
        category: "smoothie",
        icon: "🍓"
    },
    {
        id: 13,
        name: "สมูทตี้มะม่วง",
        description: "มะม่วงสุกหวาน ผสมนมสดและน้ำแข็งใส",
        price: 80,
        category: "smoothie",
        icon: "🥭"
    },
    {
        id: 14,
        name: "สมูทตี้กล้วยหอม",
        description: "กล้วยหอมสุก ผสมนมอัลมอนด์และน้ำผึ้ง",
        price: 75,
        category: "smoothie",
        icon: "🍌"
    },
    {
        id: 15,
        name: "สมูทตี้มิกซ์เบอร์รี่",
        description: "ผลไม้ตระกูลเบอร์รี่รวม สีสันสวยงาม",
        price: 90,
        category: "smoothie",
        icon: "🫐"
    },
    {
        id: 16,
        name: "สมูทตี้อะโวคาโด้",
        description: "อะโวคาโด้สดครีมมี่ ผสมนมสดหวานมัน",
        price: 95,
        category: "smoothie",
        icon: "🥑"
    },

    // Juices
    {
        id: 17,
        name: "น้ำส้มคั้นสด",
        description: "ส้มสดคั้นใหม่ วิตามินซีสูง สดชื่น",
        price: 60,
        category: "juice",
        icon: "🍊"
    },
    {
        id: 18,
        name: "น้ำแอปเปิ้ลสด",
        description: "แอปเปิ้ลแดงหวานกรอบ คั้นสดใส",
        price: 65,
        category: "juice",
        icon: "🍎"
    },
    {
        id: 19,
        name: "น้ำแตงโมสด",
        description: "แตงโมแดงหวาน สดชื่น ขจายกระหาย",
        price: 55,
        category: "juice",
        icon: "🍉"
    },
    {
        id: 20,
        name: "น้ำสับปะรดสด",
        description: "สับปะรดหวานฉ่ำ อุดมด้วยวิตามิน",
        price: 58,
        category: "juice",
        icon: "🍍"
    },
    {
        id: 21,
        name: "น้ำมะนาวโซดา",
        description: "มะนาวสดคั้น ผสมโซดาใส สดชื่นดับกระหาย",
        price: 50,
        category: "juice",
        icon: "🍋"
    },
    {
        id: 22,
        name: "น้ำองุ่นแดง",
        description: "องุ่นแดงหวาน คั้นสดใหม่ทุกแก้ว",
        price: 70,
        category: "juice",
        icon: "🍇"
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    menuItems = [...menuData];
    renderMenu();
    setupEventListeners();
    updateCartDisplay();
    setMinDate();
}

// Event Listeners
function setupEventListeners() {
    // Navigation
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu
                navMenu.classList.remove('active');
            }
        });
    });

    // Category filtering
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterMenu(e.target.dataset.category);
            
            // Update active button
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
        });
    });

    // Reservation form
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', handleReservationSubmit);
    }

    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Modal close functionality
    document.querySelectorAll('.close-modal').forEach(closeBtn => {
        closeBtn.addEventListener('click', closeModal);
    });

    // Guest count change handler
    const guestCountInput = document.getElementById('guestCount');
    if (guestCountInput) {
        guestCountInput.addEventListener('change', calculateEstimate);
    }

    // Event type change handler
    const eventTypeSelect = document.getElementById('eventType');
    if (eventTypeSelect) {
        eventTypeSelect.addEventListener('change', calculateEstimate);
    }

    // Newsletter subscription
    const newsletter = document.querySelector('.newsletter');
    if (newsletter) {
        newsletter.addEventListener('submit', handleNewsletterSubmit);
    }
}

// Menu Functions
function renderMenu(items = menuItems) {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;

    menuGrid.innerHTML = items.map(item => `
        <div class="menu-item" data-category="${item.category}">
            <div class="menu-item-header">
                <span class="menu-item-icon">${item.icon}</span>
                <div>
                    <h4>${item.name}</h4>
                </div>
            </div>
            <p>${item.description}</p>
            <div class="menu-item-footer">
                <span class="price">฿${item.price}</span>
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    <i class="fas fa-plus"></i> เพิ่ม
                </button>
            </div>
        </div>
    `).join('');
}

function filterMenu(category) {
    let filteredItems;
    if (category === 'all') {
        filteredItems = menuItems;
    } else {
        filteredItems = menuItems.filter(item => item.category === category);
    }
    renderMenu(filteredItems);
}

// Cart Functions
function addToCart(itemId) {
    const item = menuItems.find(item => item.id === itemId);
    if (!item) return;

    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    updateCartDisplay();
    showAddToCartAnimation();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
    renderCartItems();
}

function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(itemId);
        return;
    }

    updateCartDisplay();
    renderCartItems();
}

function updateCartDisplay() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">ตะกร้าว่าง</p>';
        cartTotal.textContent = '0';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h5>${item.name}</h5>
                <p>฿${item.price} x ${item.quantity}</p>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="quantity-btn" onclick="removeFromCart(${item.id})" style="margin-left: 10px; background: #FF6B6B;">
                    <i class="fas fa-trash" style="font-size: 0.8rem;"></i>
                </button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
}

function toggleCart() {
    const cartModal = document.getElementById('cartModal');
    if (!cartModal) return;

    if (cartModal.style.display === 'block') {
        cartModal.style.display = 'none';
    } else {
        cartModal.style.display = 'block';
        renderCartItems();
    }
}

function clearCart() {
    cart = [];
    updateCartDisplay();
    renderCartItems();
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert('ตะกร้าว่าง กรุณาเลือกเครื่องดื่มก่อน');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderSummary = cart.map(item => `${item.name} x${item.quantity}`).join('\n');
    
    alert(`สรุปคำสั่งซื้อ:\n${orderSummary}\n\nยอดรวม: ฿${total.toLocaleString()}\n\nขอบคุณสำหรับคำสั่งซื้อ!`);
    
    clearCart();
    toggleCart();
}

function showAddToCartAnimation() {
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.style.animation = 'none';
        setTimeout(() => {
            cartIcon.style.animation = 'bounce 0.5s ease';
        }, 10);
    }
}

// Form Handlers
function handleReservationSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const reservationData = {};
    
    for (let [key, value] of formData.entries()) {
        reservationData[key] = value;
    }

    // Validate form
    if (!validateReservationForm(reservationData)) {
        return;
    }

    // Show loading
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> กำลังส่ง...';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Clear form
        e.target.reset();
        
        // Show success modal
        showSuccessModal();
        
        // Store reservation data (in real app, send to server)
        console.log('Reservation Data:', reservationData);
        
    }, 2000);
}

function validateReservationForm(data) {
    const errors = [];

    // Check required fields
    const requiredFields = ['customerName', 'phone', 'email', 'eventDate', 'eventTime', 'guestCount', 'eventType'];
    
    requiredFields.forEach(field => {
        if (!data[field] || data[field].trim() === '') {
            errors.push(`กรุณากรอก${getFieldLabel(field)}`);
        }
    });

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (data.email && !emailRegex.test(data.email)) {
        errors.push('รูปแบบอีเมลไม่ถูกต้อง');
    }

    // Validate phone
    const phoneRegex = /^[0-9]{10}$/;
    if (data.phone && !phoneRegex.test(data.phone.replace(/[-\s]/g, ''))) {
        errors.push('เบอร์โทรต้องเป็นตัวเลข 10 หลัก');
    }

    // Validate guest count
    if (data.guestCount && (parseInt(data.guestCount) < 10 || parseInt(data.guestCount) > 500)) {
        errors.push('จำนวนแขกต้องอยู่ระหว่าง 10-500 คน');
    }

    // Validate date (not in the past)
    if (data.eventDate) {
        const eventDate = new Date(data.eventDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (eventDate < today) {
            errors.push('วันที่จัดงานต้องไม่เป็นวันในอดีต');
        }
    }

    if (errors.length > 0) {
        alert('กรุณาแก้ไขข้อมูลต่อไปนี้:\n\n' + errors.join('\n'));
        return false;
    }

    return true;
}

function getFieldLabel(fieldName) {
    const labels = {
        customerName: 'ชื่อผู้จอง',
        phone: 'เบอร์โทร',
        email: 'อีเมล',
        eventDate: 'วันที่จัดงาน',
        eventTime: 'เวลา',
        guestCount: 'จำนวนแขก',
        eventType: 'ประเภทงาน'
    };
    return labels[fieldName] || fieldName;
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.innerHTML = '<span class="loading"></span> กำลังส่ง...';
    submitBtn.disabled = true;

    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        e.target.reset();
        alert('ขอบคุณสำหรับข้อความ! เราจะติดต่อกลับเร็วที่สุด');
    }, 1500);
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
        alert('กรุณากรอกอีเมลที่ถูกต้อง');
        return;
    }
    
    const button = e.target.querySelector('button');
    const originalText = button.textContent;
    
    button.textContent = 'กำลังสมัคร...';
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        e.target.reset();
        alert('สมัครรับข่าวสารเรียบร้อย! ขอบคุณครับ');
    }, 1000);
}

// Utility Functions
function setMinDate() {
    const eventDateInput = document.getElementById('eventDate');
    if (eventDateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        eventDateInput.min = tomorrow.toISOString().split('T')[0];
    }
}

function calculateEstimate() {
    const guestCount = parseInt(document.getElementById('guestCount')?.value || 0);
    const eventType = document.getElementById('eventType')?.value;
    
    if (!guestCount || !eventType) return;

    // Simple pricing calculation based on event type
    let basePrice = 35;
    
    switch (eventType) {
        case 'wedding':
            basePrice = 55;
            break;
        case 'corporate':
            basePrice = 45;
            break;
        case 'conference':
            basePrice = 40;
            break;
        case 'birthday':
            basePrice = 50;
            break;
        default:
            basePrice = 35;
    }

    // Apply bulk discounts
    let discount = 0;
    if (guestCount >= 100) {
        discount = 0.1; // 10%
    } else if (guestCount >= 50) {
        discount = 0.05; // 5%
    }

    const subtotal = guestCount * basePrice;
    const discountAmount = subtotal * discount;
    const total = subtotal - discountAmount;

    // Show estimate (you could display this in the UI)
    console.log('Pricing Estimate:', {
        guestCount,
        basePrice,
        subtotal,
        discount: discount * 100 + '%',
        discountAmount,
        total
    });
}

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal') || e.target.classList.contains('cart-modal')) {
        e.target.style.display = 'none';
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // ESC to close modals
    if (e.key === 'Escape') {
        closeModal();
        const cartModal = document.getElementById('cartModal');
        if (cartModal && cartModal.style.display === 'block') {
            cartModal.style.display = 'none';
        }
    }
});

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.menu-item, .feature, .package-card, .contact-item');
    const windowHeight = window.innerHeight;

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize scroll animations
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Performance optimization - debounce scroll events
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

// Apply debounce to scroll events
window.addEventListener('scroll', debounce(animateOnScroll, 10));

// Loading screen (optional)
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Hide any loading screens
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.display = 'none';
    }
});

// Service Worker Registration (for PWA functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Analytics tracking (placeholder)
function trackEvent(eventName, data = {}) {
    console.log('Event:', eventName, data);
    // Here you would integrate with Google Analytics, Facebook Pixel, etc.
}

// Track form submissions
document.addEventListener('submit', (e) => {
    const formType = e.target.id || e.target.className;
    trackEvent('form_submit', { form: formType });
});

// Track menu interactions
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart')) {
        const menuItem = e.target.closest('.menu-item');
        const itemName = menuItem.querySelector('h4').textContent;
        trackEvent('add_to_cart', { item: itemName });
    }
});

// Local Storage for cart persistence
function saveCartToStorage() {
    localStorage.setItem('cafeCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cafeCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
}

// Update storage whenever cart changes
const originalAddToCart = addToCart;
addToCart = function(itemId) {
    originalAddToCart(itemId);
    saveCartToStorage();
};

const originalRemoveFromCart = removeFromCart;
removeFromCart = function(itemId) {
    originalRemoveFromCart(itemId);
    saveCartToStorage();
};

const originalUpdateQuantity = updateQuantity;
updateQuantity = function(itemId, change) {
    originalUpdateQuantity(itemId, change);
    saveCartToStorage();
};

const originalClearCart = clearCart;
clearCart = function() {
    originalClearCart();
    saveCartToStorage();
};

// Load cart on page load
document.addEventListener('DOMContentLoaded', loadCartFromStorage);

// Print functionality
function printReservation() {
    window.print();
}

// Share functionality
function shareWebsite() {
    if (navigator.share) {
        navigator.share({
            title: 'Café Bliss - จองแก้วเครื่องดื่ม',
            text: 'จองแก้วเครื่องดื่มสำหรับงานอีเวนต์ของคุณที่ Café Bliss',
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            alert('คัดลอกลิงก์เรียบร้อย!');
        });
    }
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // Here you could send error reports to your logging service
});

// Unhandled promise rejection handling
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
    e.preventDefault();
});

// Online/Offline status
window.addEventListener('online', () => {
    console.log('Connection restored');
    // You could show a notification here
});

window.addEventListener('offline', () => {
    console.log('Connection lost');
    // You could show an offline notification here
});