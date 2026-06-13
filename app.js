document.addEventListener('DOMContentLoaded', () => {

    // 1. Header Scrolled Class Toggle
    const header = document.getElementById('main-header');
    
    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll(); // Run initially in case of refresh

    // 2. Mobile Menu Navigation Toggling
    const menuToggle = document.getElementById('menu-toggle-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    const toggleMobileMenu = () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        mobileMenu.setAttribute('aria-hidden', isExpanded);
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = isExpanded ? '' : 'hidden'; // Lock scrolling when menu is open
    };

    menuToggle.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Smoothly transition menu out before navigating
            toggleMobileMenu();
        });
    });

    // 3. Custom Cursor Follower (Desktop Only)
    const cursorCircle = document.getElementById('cursor-circle');
    const cursorDot = document.getElementById('cursor-dot');
    
    let mouseX = 0;
    let mouseY = 0;
    let circleX = 0;
    let circleY = 0;

    const cursorSpeed = 0.15; // Ease speed for lagging cursor (lower is slower)

    // Capture cursor coordinates
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Instant cursor dot positioning
        if (cursorDot) {
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        }
    }, { passive: true });

    // Smooth loop for cursor circle animation
    const animateCursor = () => {
        const dx = mouseX - circleX;
        const dy = mouseY - circleY;
        
        circleX += dx * cursorSpeed;
        circleY += dy * cursorSpeed;
        
        if (cursorCircle) {
            cursorCircle.style.left = `${circleX}px`;
            cursorCircle.style.top = `${circleY}px`;
        }
        
        requestAnimationFrame(animateCursor);
    };
    
    // Start animation loop if device is capable of precision mouse movements
    if (matchMedia('(pointer: fine)').matches) {
        requestAnimationFrame(animateCursor);
        
        // Hide custom cursors when leaving browser window
        document.addEventListener('mouseleave', () => {
            cursorCircle.style.opacity = '0';
            cursorDot.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            cursorCircle.style.opacity = '1';
            cursorDot.style.opacity = '1';
        });

        // Hover expansions for interactive elements
        const hoverables = document.querySelectorAll('a, button, select, input, textarea, .collection-card, .carousel-slide');
        hoverables.forEach(elem => {
            elem.addEventListener('mouseenter', () => {
                cursorCircle.classList.add('hovered');
            });
            elem.addEventListener('mouseleave', () => {
                cursorCircle.classList.remove('hovered');
            });
        });

        // Click state interactions
        window.addEventListener('mousedown', () => {
            cursorCircle.classList.add('clicking');
        });
        window.addEventListener('mouseup', () => {
            cursorCircle.classList.remove('clicking');
        });
    }

    // 4. Parallax Scroll Implementations
    const heroBg = document.querySelector('.hero-parallax-bg');
    const bespokeSection = document.getElementById('bespoke');
    const bespokeBg = document.querySelector('.bespoke-image');

    const handleParallax = () => {
        const scrolled = window.pageYOffset;
        
        // Hero Section Parallax Background Translate
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrolled * 0.35}px) scale(1.05)`;
        }

        // Bespoke Atelier Section Image Parallax Translate (within container)
        if (bespokeSection && bespokeBg) {
            const rect = bespokeSection.getBoundingClientRect();
            // Check if section is visible in viewport
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const visibleHeight = window.innerHeight - rect.top;
                const offset = (visibleHeight * 0.08) - 40;
                bespokeBg.style.transform = `translateY(${offset}px) scale(1.08)`;
            }
        }
    };

    window.addEventListener('scroll', handleParallax, { passive: true });
    handleParallax(); // Run once at load

    // 5. Intersection Observer for Scroll Reveals
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, observerOptions);

    // Select elements to reveal dynamically
    const elementsToReveal = [
        document.querySelector('.ethos-heading'),
        document.querySelector('.ethos-divider'),
        document.querySelector('.ethos-body'),
        document.querySelector('.collection-section .section-header'),
        ...document.querySelectorAll('.collection-card'),
        document.querySelector('#bespoke .section-title'),
        document.querySelector('#bespoke .section-label'),
        document.querySelector('#bespoke .section-desc-wrapper'),
        document.querySelector('.craftsmanship-section .section-header'),
        ...document.querySelectorAll('.detail-box'),
        document.querySelector('.contact-info-block'),
        document.querySelector('.contact-form-block')
    ];

    elementsToReveal.forEach(elem => {
        if (elem) {
            elem.classList.add('reveal-element');
            revealObserver.observe(elem);
        }
    });

    // 6. Interactive Contact Form Submission (Mock Action)
    const contactForm = document.getElementById('bespoke-contact-form');
    const successMsg = document.getElementById('form-success-msg');
    const contactSubmitBtn = document.getElementById('contact-submit');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Submitting state animations
            contactSubmitBtn.disabled = true;
            contactSubmitBtn.textContent = 'Sending...';

            setTimeout(() => {
                contactForm.reset();
                contactSubmitBtn.style.display = 'none';
                successMsg.classList.add('visible');
                successMsg.setAttribute('aria-hidden', 'false');
            }, 1200);
        });
    }

    // 7. Interactive Newsletter Form Submission (Mock Action)
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterSuccess = document.getElementById('newsletter-success');
    const newsletterInput = document.getElementById('newsletter-email');
    const newsletterBtn = document.getElementById('newsletter-submit');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            newsletterInput.disabled = true;
            newsletterBtn.disabled = true;
            newsletterBtn.textContent = '...';

            setTimeout(() => {
                newsletterForm.reset();
                newsletterSuccess.classList.add('visible');
                newsletterSuccess.setAttribute('aria-hidden', 'false');
            }, 1000);
        });
    }
});
