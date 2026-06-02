/* ==========================================================
   TREASURE WORLD HOME PROPERTIES
   Luxury Real Estate Website JavaScript
   ========================================================== */

document.addEventListener('DOMContentLoaded', function() {

    /* ==================== NAVBAR SCROLL EFFECT ==================== */
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleNavbarScroll() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll();

    /* ==================== MOBILE HAMBURGER MENU ==================== */
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleMobileMenu);

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggleMobileMenu();
        });
    });

    /* ==================== SMOOTH SCROLL ==================== */
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link, a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const navHeight = navbar.offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    /* ==================== ACTIVE NAV LINK ON SCROLL ==================== */
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        const scrollPos = window.pageYOffset + navbar.offsetHeight + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    /* ==================== SCROLL REVEAL ANIMATIONS ==================== */
    const animatedElements = document.querySelectorAll('[data-animate]');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => revealObserver.observe(el));

    /* ==================== COUNTER ANIMATION ==================== */
    const counters = document.querySelectorAll('[data-count]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const easeOut = 1 - Math.pow(1 - progress, 3);
                    const current = Math.floor(easeOut * target);
                    entry.target.textContent = current.toLocaleString();

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.textContent = target.toLocaleString();
                    }
                }

                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    /* ==================== PROPERTY IMAGE GALLERY ==================== */
    const galleryMain = document.getElementById('galleryMain');
    const galleryThumbs = document.querySelectorAll('.gallery-thumb');
    const galleryPrev = document.getElementById('galleryPrev');
    const galleryNext = document.getElementById('galleryNext');
    let currentGalleryIndex = 0;

    const galleryImages = Array.from(galleryThumbs).map(thumb => thumb.getAttribute('data-src'));

    function updateGallery(index) {
        if (index < 0) index = galleryImages.length - 1;
        if (index >= galleryImages.length) index = 0;
        currentGalleryIndex = index;

        galleryMain.style.opacity = '0';
        setTimeout(() => {
            galleryMain.src = galleryImages[index];
            galleryMain.style.opacity = '1';
        }, 200);

        galleryThumbs.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });
    }

    galleryThumbs.forEach((thumb, index) => {
        thumb.addEventListener('click', () => updateGallery(index));
    });

    if (galleryPrev) {
        galleryPrev.addEventListener('click', () => updateGallery(currentGalleryIndex - 1));
    }
    if (galleryNext) {
        galleryNext.addEventListener('click', () => updateGallery(currentGalleryIndex + 1));
    }

    /* ==================== TESTIMONIALS CAROUSEL ==================== */
    const testimonialsTrack = document.getElementById('testimonialsTrack');
    const testPrev = document.getElementById('testPrev');
    const testNext = document.getElementById('testNext');
    const testDots = document.getElementById('testDots');
    const testimonialCards = document.querySelectorAll('.testimonial-card');

    let currentTestimonial = 0;
    let autoSlideInterval;

    function getCardsPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1200) return 2;
        return 3;
    }

    function createDots() {
        if (!testDots) return;
        testDots.innerHTML = '';
        const cardsPerView = getCardsPerView();
        const totalDots = Math.max(1, testimonialCards.length - cardsPerView + 1);

        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('button');
            dot.classList.add('test-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            testDots.appendChild(dot);
        }
    }

    function updateCarousel() {
        const cardsPerView = getCardsPerView();
        const cardWidth = testimonialCards[0]?.offsetWidth + 30 || 0;
        const maxIndex = Math.max(0, testimonialCards.length - cardsPerView);

        if (currentTestimonial > maxIndex) currentTestimonial = maxIndex;

        testimonialsTrack.style.transform = `translateX(-${currentTestimonial * cardWidth}px)`;

        document.querySelectorAll('.test-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentTestimonial);
        });
    }

    function goToSlide(index) {
        const cardsPerView = getCardsPerView();
        const maxIndex = Math.max(0, testimonialCards.length - cardsPerView);
        currentTestimonial = Math.max(0, Math.min(index, maxIndex));
        updateCarousel();
        resetAutoSlide();
    }

    function nextSlide() {
        const cardsPerView = getCardsPerView();
        const maxIndex = Math.max(0, testimonialCards.length - cardsPerView);
        currentTestimonial = currentTestimonial >= maxIndex ? 0 : currentTestimonial + 1;
        updateCarousel();
    }

    function prevSlide() {
        const cardsPerView = getCardsPerView();
        const maxIndex = Math.max(0, testimonialCards.length - cardsPerView);
        currentTestimonial = currentTestimonial <= 0 ? maxIndex : currentTestimonial - 1;
        updateCarousel();
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    if (testPrev) testPrev.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
    if (testNext) testNext.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });

    createDots();
    updateCarousel();
    startAutoSlide();

    window.addEventListener('resize', () => {
        createDots();
        updateCarousel();
    });

    /* ==================== FAVORITE BUTTON TOGGLE ==================== */
    const favoriteBtns = document.querySelectorAll('.property-favorite');

    favoriteBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.style.color = '#ef4444';
                showToast('Added to favorites!');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.style.color = '';
                showToast('Removed from favorites');
            }
        });
    });

    /* ==================== FORM SUBMISSIONS ==================== */
    const contactForm = document.getElementById('contactForm');
    const inquiryForm = document.getElementById('inquiryForm');

    function handleFormSubmit(e, message) {
        e.preventDefault();
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            form.reset();
            showToast(message);
        }, 1500);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => handleFormSubmit(e, 'Message sent successfully! We will contact you soon.'));
    }

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => handleFormSubmit(e, 'Inquiry submitted! Our agent will reach out shortly.'));
    }

    /* ==================== TOAST NOTIFICATION ==================== */
    function showToast(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        if (!toast || !toastMessage) return;

        toastMessage.textContent = message;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    /* ==================== HERO PARALLAX EFFECT ==================== */
    const heroBg = document.querySelector('.hero-bg-image');

    function handleParallax() {
        if (!heroBg) return;
        const scrolled = window.pageYOffset;
        const heroHeight = document.querySelector('.hero')?.offsetHeight || 0;

        if (scrolled < heroHeight) {
            heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
        }
    }

    window.addEventListener('scroll', handleParallax, { passive: true });

    /* ==================== PROPERTY CARD HOVER EFFECTS ==================== */
    const propertyCards = document.querySelectorAll('.property-card');

    propertyCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '';
        });
    });

    /* ==================== NAVBAR LINK HOVER SOUND EFFECT (Visual) ==================== */
    const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    allNavLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.2s ease';
        });
    });

    /* ==================== SCROLL TO TOP ON LOGO CLICK ==================== */
    const logoLinks = document.querySelectorAll('.nav-logo, .footer-logo');

    logoLinks.forEach(logo => {
        logo.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    /* ==================== PROPERTY CARD "VIEW DETAILS" CLICK ==================== */
    const viewDetailsBtns = document.querySelectorAll('.property-overlay .btn');

    viewDetailsBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const propertyDetails = document.getElementById('property-details');
            if (propertyDetails) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = propertyDetails.getBoundingClientRect().top + window.pageYOffset - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ==================== MAP PLACEHOLDER CLICK ==================== */
    const mapPlaceholders = document.querySelectorAll('.map-placeholder, .map-embed-placeholder');

    mapPlaceholders.forEach(map => {
        map.addEventListener('click', function() {
            window.open('https://maps.google.com/?q=Beverly+Hills+CA+90210', '_blank');
        });
    });

    /* ==================== INITIAL ANIMATION TRIGGER ==================== */
    setTimeout(() => {
        document.querySelectorAll('.hero [data-animate]').forEach(el => {
            el.classList.add('visible');
        });
    }, 300);

    /* ==================== PERFORMANCE: DEBOUNCE RESIZE ==================== */
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            updateCarousel();
        }, 250);
    });

    /* ==================== ACCESSIBILITY: REDUCE MOTION ==================== */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        document.querySelectorAll('[data-animate]').forEach(el => {
            el.style.transition = 'none';
            el.classList.add('visible');
        });

        if (heroBg) {
            heroBg.style.animation = 'none';
        }
    }

    console.log('%c Treasure World Home Properties ', 'background: #166534; color: #fff; font-size: 16px; font-weight: bold; padding: 8px 16px; border-radius: 8px;');
    console.log('%c Luxury Real Estate Website Loaded Successfully ', 'color: #166534; font-size: 12px;');
});