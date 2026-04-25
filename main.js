const throttle = (fn, d) => { let l = 0; return (...a) => { const n = Date.now(); if (n - l >= d) { l = n; fn.apply(null, a); } }; };

const initScrollEffects = () => {
    const progressFill = document.getElementById('progressFill');
    const nav = document.querySelector('nav');
    
    if (!progressFill && !nav) return;
    
    const handleScroll = throttle(() => {
        const s = window.scrollY;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const p = h > 0 ? s / h * 100 : 0;
        
        if (progressFill) progressFill.style.width = p + '%';
        if (nav) nav.classList.toggle('scrolled', s > 50);
    }, 16);
    
    window.addEventListener('scroll', handleScroll, { passive: true });
};

const initMobileNav = () => {
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (!mobileToggle || !navLinks) return;
    
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
};

const initRevealAnimations = () => {
    const revealElements = document.querySelectorAll('.reveal, .timeline-item');
    if (!revealElements.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    revealElements.forEach(el => observer.observe(el));
};

const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
};

const initParallax = () => {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    if (!parallaxElements.length) return;
    
    const handleParallax = throttle(() => {
        const s = window.scrollY;
        parallaxElements.forEach(el => {
            const speed = parseFloat(el.dataset.parallax) || 0.5;
            el.style.transform = `translateY(${s * speed}px)`;
        });
    }, 16);
    
    window.addEventListener('scroll', handleParallax, { passive: true });
};

const initHoverEffects = () => {
    const cards = document.querySelectorAll('.edu-card, .value-card, .stat-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
};

document.addEventListener('DOMContentLoaded', () => {
    initScrollEffects();
    initMobileNav();
    initRevealAnimations();
    initSmoothScroll();
    initParallax();
    initHoverEffects();
});