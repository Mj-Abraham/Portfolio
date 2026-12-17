/**
 * Manuel Joseph Abraham - Portfolio Interactive Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Particle Background System ---
    initParticleCanvas();

    // --- 2. Scroll Progress Indicator & Navbar Style ---
    initScrollEffects();

    // --- 3. Mobile Navigation Menu ---
    initMobileMenu();

    // --- 4. Typewriter Effect ---
    initTypewriter();

    // --- 5. Read More / Extended Bio Toggle ---
    initReadMore();

    // --- 6. Scroll Reveal & Skill Progress Animations ---
    initScrollAnimations();

    // --- 7. Tilt Effect for Cards ---
    initTiltEffect();

    // --- 8. Back to Top Button ---
    initBackToTop();

    // --- 9. Functional Contact Form Submission ---
    initContactForm();
});

/* ==========================================================================
   1. Interactive Particle Canvas
   ========================================================================== */
function initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor((width * height) / 14000), 75);

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.7;
            this.vy = (Math.random() - 0.5) * 0.7;
            this.radius = Math.random() * 2 + 1;
            this.alpha = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 242, 254, ${this.alpha})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(79, 172, 254, ${0.15 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================================================
   2. Scroll Effects (Progress bar, Navbar blur, Active Nav Link)
   ========================================================================== */
function initScrollEffects() {
    const progressBar = document.getElementById('scroll-progress');
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (progressBar) {
            progressBar.style.width = `${scrollPercent}%`;
        }

        if (navbar) {
            if (scrollTop > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Active link determination
        let currentSectionId = '';
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 140;
            const sectionHeight = section.offsetHeight;
            if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (currentSectionId && link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   3. Mobile Navigation Menu
   ========================================================================== */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!mobileMenuBtn || !navMenu) return;

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

/* ==========================================================================
   4. Typewriter Effect
   ========================================================================== */
function initTypewriter() {
    const typewriterEl = document.getElementById('typewriter');
    if (!typewriterEl) return;

    const phrases = [
        'BTech AI and Data Science Student',
        'Backend AI Engineer',
        'Frontend Engineer'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 110;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000; // Pause at end of phrase
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Pause before typing new phrase
        }

        setTimeout(type, typingSpeed);
    }

    setTimeout(type, 800);
}

/* ==========================================================================
   5. Read More / Extended Bio
   ========================================================================== */
function initReadMore() {
    const readMoreBtn = document.getElementById('read-more-btn');
    const extendedBio = document.getElementById('extended-bio');

    if (!readMoreBtn || !extendedBio) return;

    readMoreBtn.addEventListener('click', () => {
        extendedBio.classList.toggle('expanded');
        const isExpanded = extendedBio.classList.contains('expanded');

        if (isExpanded) {
            readMoreBtn.innerHTML = 'Read Less <i class="fa-solid fa-chevron-up"></i>';
        } else {
            readMoreBtn.innerHTML = 'Read More <i class="fa-solid fa-chevron-down"></i>';
        }
    });
}

/* ==========================================================================
   6. Scroll Reveal & Skill Progress Animations
   ========================================================================== */
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.scroll-reveal, .fade-up');
    const progressFills = document.querySelectorAll('.progress-fill');

    // Store target widths
    progressFills.forEach((fill) => {
        const targetWidth = fill.style.width || fill.getAttribute('data-width') || '80%';
        fill.setAttribute('data-target-width', targetWidth);
        fill.style.width = '0%';
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');

                // Animate skill bars if within this section
                const fills = entry.target.querySelectorAll('.progress-fill');
                fills.forEach((fill) => {
                    const target = fill.getAttribute('data-target-width');
                    setTimeout(() => {
                        fill.style.width = target;
                    }, 200);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach((el) => {
        revealObserver.observe(el);
    });

    // Also trigger elements already in view on initial load
    setTimeout(() => {
        document.querySelectorAll('.fade-up').forEach((el) => el.classList.add('revealed'));
    }, 100);
}

/* ==========================================================================
   7. 3D Tilt Effect for Cards
   ========================================================================== */
function initTiltEffect() {
    if (window.innerWidth < 768) return; // Disable on touch/small screens

    const tiltElements = document.querySelectorAll('.tilt-element');

    tiltElements.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });
}

/* ==========================================================================
   8. Back to Top Button
   ========================================================================== */
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 350) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ==========================================================================
   9. Functional Contact Form (Netlify Forms)
   Delivers visitor submissions via Netlify Forms email notifications
   ========================================================================== */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');

    if (!contactForm) return;

    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Send Message';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let feedbackTimeoutId = null;

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');

        const name = nameInput ? nameInput.value.trim() : '';
        const email = emailInput ? emailInput.value.trim() : '';
        const subject = subjectInput ? subjectInput.value.trim() : '';
        const message = messageInput ? messageInput.value.trim() : '';

        if (!name || !email || !subject || !message) {
            showFeedback('Please fill out all required fields (name, email, subject, and message).', 'error');
            return;
        }

        if (!emailPattern.test(email)) {
            showFeedback('Please enter a valid email address.', 'error');
            if (emailInput) emailInput.focus();
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending Message... <i class="fa-solid fa-spinner fa-spin"></i>';
        }

        if (feedback) {
            feedback.style.display = 'none';
            feedback.className = 'form-feedback';
        }

        try {
            const formData = new FormData(contactForm);
            formData.set('name', name);
            formData.set('email', email);
            formData.set('subject', subject);
            formData.set('message', message);
            if (!formData.has('form-name')) {
                formData.append('form-name', contactForm.getAttribute('name') || 'contact');
            }

            const response = await fetch('/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: new URLSearchParams(formData).toString()
            });

            if (!response.ok) {
                throw new Error(`Submission failed with status ${response.status}`);
            }

            showFeedback(`Thank you, ${name}! Your message has been sent successfully.`, 'success');
            contactForm.reset();
        } catch (error) {
            console.error('Contact form submission error:', error);
            showFeedback('Unable to send your message right now. Please try again later or email manueljosephabraham2006@gmail.com directly.', 'error');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        }
    });

    function showFeedback(msg, type) {
        if (!feedback) return;
        if (feedbackTimeoutId) {
            clearTimeout(feedbackTimeoutId);
        }
        feedback.textContent = msg;
        feedback.className = `form-feedback ${type}`;
        feedback.style.display = 'block';

        feedbackTimeoutId = setTimeout(() => {
            if (feedback && feedback.style.display !== 'none') {
                feedback.style.display = 'none';
            }
        }, 8000);
    }
}
