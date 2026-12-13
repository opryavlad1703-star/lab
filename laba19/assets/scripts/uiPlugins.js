/**
 * Модуль ініціалізації сторонніх UI-бібліотек (ЛР №19):
 * Swiper, Lucide Icons, AOS, Toastify.js
 */

function initPromoSlider() {
    if (typeof window.Swiper === 'undefined') {
        console.warn('Swiper CDN недоступний — відображається статична сітка акцій.');
        return null;
    }

    const swiperEl = document.getElementById('promoSwiper');
    if (!swiperEl) return null;

    return new Swiper('#promoSwiper', {
        loop: true,
        spaceBetween: 20,
        grabCursor: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        breakpoints: {
            0: { slidesPerView: 1 },
            680: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
}

function initAOS() {
    if (typeof window.AOS === 'undefined') {
        console.warn('AOS CDN недоступний — анімації прокручування вимкнено.');
        return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
        duration: 600,
        easing: 'ease-out-cubic',
        once: true,
        offset: 40,
        disable: prefersReducedMotion
    });
}

function refreshAnimations() {
    if (typeof window.AOS !== 'undefined') {
        AOS.refresh();
    }
}

function refreshIcons() {
    if (typeof window.lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function showToast(message, type = 'info') {
    if (typeof window.Toastify === 'undefined') {
        console.log(`[Toast ${type}]: ${message}`);
        return;
    }

    const typeStyles = {
        success: 'linear-gradient(135deg, #10b981, #059669)',
        error: 'linear-gradient(135deg, #ef4444, #dc2626)',
        warning: 'linear-gradient(135deg, #f59e0b, #d97706)',
        info: 'linear-gradient(135deg, #6366f1, #4f46e5)'
    };

    Toastify({
        text: message,
        duration: 3200,
        gravity: 'bottom',
        position: 'right',
        stopOnFocus: true,
        close: true,
        className: `techshop-toast techshop-toast--${type}`,
        style: {
            background: typeStyles[type] || typeStyles.info,
            borderRadius: '10px',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.9rem',
            fontWeight: '500',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)'
        }
    }).showToast();
}

document.addEventListener('DOMContentLoaded', () => {
    initPromoSlider();
    initAOS();
    refreshIcons();
});