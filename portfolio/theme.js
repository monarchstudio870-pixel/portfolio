// Theme Logic
let currentTheme = localStorage.getItem('site_theme') || 'dark';

function setTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('site_theme', theme);

    if (theme === 'light') {
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.remove('light-theme');
    }

    const btn = document.querySelector('button[aria-label="Toggle Theme"]');
    if (btn) {
        const iconName = theme === 'light' ? 'moon' : 'sun';
        btn.innerHTML = `<i data-lucide="${iconName}" class="w-4 h-4"></i>`;
        if (window.lucide) lucide.createIcons();
    }
}

function toggleTheme() {
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

// Initialize Theme
window.addEventListener('DOMContentLoaded', () => {
    if (!localStorage.getItem('site_theme')) {
        setTheme('dark');
    } else {
        setTheme(currentTheme);
    }
});

// Navbar Scroll Effect
let isScrolled = false;
let fadeTimeout;

window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (!nav) return;

    const shouldBeScrolled = window.scrollY > 50;

    if (shouldBeScrolled !== isScrolled) {
        clearTimeout(fadeTimeout);
        nav.classList.add('fading');
        fadeTimeout = setTimeout(() => {
            if (shouldBeScrolled) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
            setTimeout(() => {
                nav.classList.remove('fading');
            }, 50);
        }, 300);
        isScrolled = shouldBeScrolled;
    }
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('mobile-menu-icon');
    if (!mobileMenu || !menuIcon) return;
    
    const isClosed = mobileMenu.classList.contains('scale-y-0');

    if (!isClosed) {
        // Close Menu
        mobileMenu.classList.add('opacity-0', 'pointer-events-none', 'scale-y-0');
        menuIcon.setAttribute('data-lucide', 'menu');
    } else {
        // Open Menu
        mobileMenu.classList.remove('opacity-0', 'pointer-events-none', 'scale-y-0');
        menuIcon.setAttribute('data-lucide', 'x');
    }
    
    if (window.lucide) lucide.createIcons();
}
