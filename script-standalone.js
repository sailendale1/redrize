/**
 * Design Influencer Marketing - Standalone JavaScript
 * Interactive functionality for the website
 */

// =========================================
// Global State
// =========================================
const state = {
    language: 'en',
    currentTestimonial: 0,
    chatbotOpen: false,
    mobileMenuOpen: false
};

// =========================================
// Language Switcher
// =========================================
function initLanguageSwitcher() {
    const toggleButtons = document.querySelectorAll('.language-toggle, #languageToggle, #footerLanguageToggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', toggleLanguage);
    });
}

function toggleLanguage() {
    state.language = state.language === 'en' ? 'mr' : 'en';
    updateLanguageUI();
    updateTranslations();
}

function updateLanguageUI() {
    const langEnElements = document.querySelectorAll('.lang-en');
    const langMrElements = document.querySelectorAll('.lang-mr');
    
    langEnElements.forEach(el => {
        el.classList.toggle('active', state.language === 'en');
    });
    
    langMrElements.forEach(el => {
        el.classList.toggle('active', state.language === 'mr');
    });
}

function updateTranslations() {
    const elements = document.querySelectorAll('[data-en]');
    
    elements.forEach(element => {
        const enText = element.getAttribute('data-en');
        const mrText = element.getAttribute('data-mr');
        
        if (state.language === 'en' && enText) {
            element.textContent = enText;
        } else if (state.language === 'mr' && mrText) {
            element.textContent = mrText;
        }
    });
    
    // Update document language attribute
    document.documentElement.lang = state.language;
}

// =========================================
// Mobile Menu
// =========================================
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
        
        // Close menu when clicking on nav links
        const navLinks = navMenu.querySelectorAll('.nav-link, .nav-cta');
        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }
}

function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    
    state.mobileMenuOpen = !state.mobileMenuOpen;
    
    if (state.mobileMenuOpen) {
        navMenu.classList.add('mobile-open');
        mobileMenuToggle.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        navMenu.classList.remove('mobile-open');
        mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    }
}

function closeMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    
    state.mobileMenuOpen = false;
    navMenu.classList.remove('mobile-open');
    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
}

// =========================================
// Navbar Scroll Effect
// =========================================
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// =========================================
// Smooth Scrolling
// =========================================
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        const offset = 80; // Navbar height
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
        
        closeMobileMenu();
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// =========================================
// Scroll Animations
// =========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));
}

// =========================================
// Testimonials Carousel
// =========================================
function initTestimonialsCarousel() {
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const testimonials = document.querySelectorAll('.testimonial-card');
    
    if (testimonials.length > 0) {
        // Set initial active testimonial
        testimonials[0].classList.add('active');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', showPreviousTestimonial);
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', showNextTestimonial);
        }
        
        // Auto-rotate testimonials every 6 seconds
        setInterval(showNextTestimonial, 6000);
    }
}

function showTestimonial(index) {
    const testimonials = document.querySelectorAll('.testimonial-card');
    
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove('active');
        if (i === index) {
            testimonial.classList.add('active');
        }
    });
    
    state.currentTestimonial = index;
}

function showNextTestimonial() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const nextIndex = (state.currentTestimonial + 1) % testimonials.length;
    showTestimonial(nextIndex);
}

function showPreviousTestimonial() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const prevIndex = (state.currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(prevIndex);
}

// =========================================
// Chatbot Widget
// =========================================
function initChatbot() {
    const chatbotButton = document.getElementById('chatbotButton');
    const chatbotPanel = document.getElementById('chatbotPanel');
    const chatbotClose = document.getElementById('chatbotClose');
    
    if (chatbotButton && chatbotPanel) {
        chatbotButton.addEventListener('click', toggleChatbot);
        
        if (chatbotClose) {
            chatbotClose.addEventListener('click', closeChatbot);
        }
        
        // Close chatbot when clicking outside
        document.addEventListener('click', (e) => {
            if (state.chatbotOpen && 
                !chatbotPanel.contains(e.target) && 
                !chatbotButton.contains(e.target)) {
                closeChatbot();
            }
        });
    }
}

function toggleChatbot() {
    state.chatbotOpen = !state.chatbotOpen;
    const chatbotPanel = document.getElementById('chatbotPanel');
    const chatbotButton = document.getElementById('chatbotButton');
    
    if (state.chatbotOpen) {
        chatbotPanel.classList.add('open');
        chatbotButton.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        chatbotPanel.classList.remove('open');
        chatbotButton.innerHTML = '<i class="fas fa-comments"></i><span class="notification-dot"></span>';
    }
}

function closeChatbot() {
    state.chatbotOpen = false;
    const chatbotPanel = document.getElementById('chatbotPanel');
    const chatbotButton = document.getElementById('chatbotButton');
    
    chatbotPanel.classList.remove('open');
    chatbotButton.innerHTML = '<i class="fas fa-comments"></i><span class="notification-dot"></span>';
}

// =========================================
// External Links
// =========================================
function openLink(url) {
    window.open(url, '_blank', 'noopener,noreferrer');
}

// =========================================
// Newsletter Popup
// =========================================
function initNewsletterPopup() {
    const newsletterPopup = document.getElementById('newsletterPopup');
    const newsletterClose = document.getElementById('newsletterClose');
    const newsletterForm = document.getElementById('newsletterForm');
    
    // Show popup after 30 seconds
    setTimeout(() => {
        // Check if user has already subscribed
        if (!localStorage.getItem('newsletterSubscribed')) {
            showNewsletterPopup();
        }
    }, 30000);
    
    if (newsletterClose) {
        newsletterClose.addEventListener('click', closeNewsletterPopup);
    }
    
    if (newsletterPopup) {
        newsletterPopup.addEventListener('click', (e) => {
            if (e.target === newsletterPopup) {
                closeNewsletterPopup();
            }
        });
    }
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
}

function showNewsletterPopup() {
    const newsletterPopup = document.getElementById('newsletterPopup');
    if (newsletterPopup) {
        newsletterPopup.classList.add('show');
    }
}

function closeNewsletterPopup() {
    const newsletterPopup = document.getElementById('newsletterPopup');
    if (newsletterPopup) {
        newsletterPopup.classList.remove('show');
    }
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Store subscription status
    localStorage.setItem('newsletterSubscribed', 'true');
    
    // Show success message using announce for accessibility
    announce('Thank you for subscribing!');
    
    // Display user-friendly notification
    const notification = document.createElement('div');
    notification.textContent = '✅ Thank you for subscribing! 🎉';
    notification.style.cssText = 'position: fixed; top: 20px; right: 20px; background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 1rem 1.5rem; border-radius: 1rem; box-shadow: 0 10px 25px rgba(0,0,0,0.2); z-index: 9999; animation: slideDown 0.3s ease;';
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
    
    closeNewsletterPopup();
}

// =========================================
// Lazy Loading Images
// =========================================
function initLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.getAttribute('src');
                
                if (src) {
                    img.src = src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => imageObserver.observe(img));
}

// =========================================
// Form Validation
// =========================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

// =========================================
// Performance Optimizations
// =========================================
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

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// =========================================
// Keyboard Navigation
// =========================================
function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Escape key closes chatbot and newsletter
        if (e.key === 'Escape') {
            if (state.chatbotOpen) {
                closeChatbot();
            }
            closeNewsletterPopup();
        }
        
        // Arrow keys for testimonials
        if (e.key === 'ArrowLeft') {
            showPreviousTestimonial();
        }
        if (e.key === 'ArrowRight') {
            showNextTestimonial();
        }
    });
}

// =========================================
// Analytics Tracking (Optional)
// =========================================
function trackEvent(eventName, eventData) {
    // Placeholder for analytics tracking
    console.log('Event:', eventName, eventData);
    
    // Integration with Google Analytics, if available
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
}

// =========================================
// Dark Mode Toggle (Optional)
// =========================================
function initDarkMode() {
    // Check user preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-mode');
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// =========================================
// Loading State
// =========================================
function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.display = 'none';
    }
}

// =========================================
// Error Handling
// =========================================
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // Could send to error tracking service
});

// =========================================
// Service Worker Registration (PWA Support)
// =========================================
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    }
}

// =========================================
// Touch/Swipe Support for Mobile
// =========================================
function initTouchSupport() {
    let touchStartX = 0;
    let touchEndX = 0;
    
    const testimonialSlider = document.getElementById('testimonialsSlider');
    
    if (testimonialSlider) {
        testimonialSlider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        testimonialSlider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
    }
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next testimonial
                showNextTestimonial();
            } else {
                // Swipe right - previous testimonial
                showPreviousTestimonial();
            }
        }
    }
}

// =========================================
// Accessibility Improvements
// =========================================
function initAccessibility() {
    // Add skip to content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'sr-only focus:not-sr-only';
    skipLink.textContent = 'Skip to main content';
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Announce page changes to screen readers
    const announcer = document.createElement('div');
    announcer.setAttribute('role', 'status');
    announcer.setAttribute('aria-live', 'polite');
    announcer.setAttribute('aria-atomic', 'true');
    announcer.className = 'sr-only';
    announcer.id = 'announcer';
    document.body.appendChild(announcer);
}

function announce(message) {
    const announcer = document.getElementById('announcer');
    if (announcer) {
        announcer.textContent = message;
        setTimeout(() => {
            announcer.textContent = '';
        }, 1000);
    }
}

// =========================================
// Initialize All Features
// =========================================
function init() {
    // Core functionality
    initLanguageSwitcher();
    initMobileMenu();
    initNavbarScroll();
    initScrollAnimations();
    initTestimonialsCarousel();
    initChatbot();
    initNewsletterPopup();
    initLazyLoading();
    initKeyboardNavigation();
    initTouchSupport();
    initAccessibility();
    initDarkMode();
    
    // Optional features
    // registerServiceWorker();
    
    // Hide loader
    hideLoader();
    
    console.log('Website initialized successfully! 🚀');
}

// =========================================
// Wait for DOM to be ready
// =========================================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// =========================================
// Expose global functions
// =========================================
window.scrollToSection = scrollToSection;
window.scrollToTop = scrollToTop;
window.openLink = openLink;
window.toggleLanguage = toggleLanguage;
window.toggleDarkMode = toggleDarkMode;

// =========================================
// Page Visibility API
// =========================================
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden
        console.log('Page is hidden');
    } else {
        // Page is visible
        console.log('Page is visible');
    }
});

// =========================================
// Online/Offline Detection
// =========================================
window.addEventListener('online', () => {
    announce('Connection restored');
    console.log('Back online');
});

window.addEventListener('offline', () => {
    announce('Connection lost');
    console.log('You are offline');
});

// =========================================
// Prevent console spam in production (keep errors for debugging)
// =========================================
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    console.log = () => {};
    console.warn = () => {};
    // Keep console.error for debugging production issues
}
