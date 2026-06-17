/* ═══════════════════════════════════════════════════
   YUVARAJ P — PORTFOLIO | JAVASCRIPT
   ═══════════════════════════════════════════════════ */

// ── Typed Text Effect ──
const typedPhrases = [
    'stunning websites',
    'digital experiences',
    'brand identities',
    'responsive designs',
    'modern web apps'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typedText');

function typeEffect() {
    const currentPhrase = typedPhrases[phraseIndex];
    
    if (isDeleting) {
        typedEl.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentPhrase.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typedPhrases.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// ── Navbar Scroll Effect ──
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ── Active Nav Link ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
    const scrollY = window.scrollY + 200;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ── Mobile Nav Toggle ──
const navToggle = document.getElementById('navToggle');
const navLinksContainer = document.getElementById('navLinks');

// Create overlay
const navOverlay = document.createElement('div');
navOverlay.className = 'nav-overlay';
document.body.appendChild(navOverlay);

function toggleNav() {
    navToggle.classList.toggle('active');
    navLinksContainer.classList.toggle('open');
    navOverlay.classList.toggle('open');
    document.body.style.overflow = navLinksContainer.classList.contains('open') ? 'hidden' : '';
}

navToggle.addEventListener('click', toggleNav);
navOverlay.addEventListener('click', toggleNav);

// Close nav on link click
navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinksContainer.classList.contains('open')) {
            toggleNav();
        }
    });
});

// ── Cursor Glow Effect ──
const cursorGlow = document.getElementById('cursorGlow');

if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
}

// ── Stats Counter Animation ──
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        function updateCounter() {
            current += step;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        }

        updateCounter();
    });
}

// ── Intersection Observer for Reveal Animations ──
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('[data-reveal]').forEach(el => {
    revealObserver.observe(el);
});

// ── Stats Observer ──
const statsSection = document.querySelector('.hero-stats');
let statsCounted = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsCounted) {
            statsCounted = true;
            animateCounters();
        }
    });
}, { threshold: 0.5 });

if (statsSection) {
    statsObserver.observe(statsSection);
}

// ── Video Play Overlay ──
document.querySelectorAll('.video-play-overlay').forEach(overlay => {
    overlay.addEventListener('click', () => {
        const video = overlay.previousElementSibling;
        if (video && video.tagName === 'VIDEO') {
            video.play();
            overlay.classList.add('hidden');
        }
    });
});

document.querySelectorAll('.video-wrapper video').forEach(video => {
    video.addEventListener('pause', () => {
        const overlay = video.nextElementSibling;
        if (overlay && !video.ended) {
            overlay.classList.remove('hidden');
        }
    });

    video.addEventListener('ended', () => {
        const overlay = video.nextElementSibling;
        if (overlay) {
            overlay.classList.remove('hidden');
        }
    });
});

// ── Contact Form ──
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span>Sending...</span>';
    submitBtn.disabled = true;

    try {
        const formData = new FormData(contactForm);
        
        const response = await fetch('https://formsubmit.co/ajax/yuvanyuvaraj326@gmail.com', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (result.success === 'true' || result.success === true) {
            submitBtn.innerHTML = '<span>✓ Message Sent!</span>';
            submitBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
            contactForm.reset();
        } else {
            throw new Error('Submission failed');
        }
    } catch (error) {
        submitBtn.innerHTML = '<span>✗ Failed to send</span>';
        submitBtn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
        console.error('Form submission error:', error);
    }

    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
    }, 3000);
});

// ── Smooth Scroll for Anchor Links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ── Parallax effect on hero orbs ──
if (window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const orbs = document.querySelectorAll('.orb');
        orbs.forEach((orb, i) => {
            const speed = (i + 1) * 0.15;
            orb.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });
}

console.log('%c⚡ Designed & Developed by Yuvaraj P', 'color: #a855f7; font-size: 16px; font-weight: bold;');
