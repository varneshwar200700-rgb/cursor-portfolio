// Navigation scroll effect
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Back to top button
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate elements on scroll
const animateElements = document.querySelectorAll('.work-card, .project-card, .skill-item, .timeline-item, .story-card');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Contact form handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Here you would typically send the data to a server
    // For now, we'll just show an alert
    alert('Thank you for your message! I\'ll get back to you soon.');
    
    // Reset form
    contactForm.reset();
    
    // In a real application, you would send this data to your backend
    // Example:
    // fetch('/api/contact', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(formData)
    // })
    // .then(response => response.json())
    // .then(data => {
    //     alert('Message sent successfully!');
    //     contactForm.reset();
    // })
    // .catch(error => {
    //     alert('Error sending message. Please try again.');
    // });
});

// Active navigation link highlighting
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Add typing effect to hero title (optional enhancement)
// Disable typing effect on showcase layout

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && !hero.classList.contains('showcase-hero') && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add ripple effect to buttons
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add active state to social icons on hover
const socialIcons = document.querySelectorAll('.social-icon');
socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.1)';
    });
    
    icon.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Make "Currently Working On" header open plans.html
const workHeader = document.getElementById('workHeaderLink');
if (workHeader) {
    workHeader.addEventListener('click', () => {
        window.location.href = 'plans.html';
    });
}

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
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

// Apply throttling to scroll-heavy functions
window.addEventListener('scroll', throttle(() => {
    // Scroll-based animations
}, 10));

console.log('Portfolio website loaded successfully! 🚀');

// Showcase meta time updater
function updateShowcaseTime() {
    const el = document.getElementById('showcaseTime');
    if (!el) return;
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    el.textContent = `${hours}:${minutes}`;
    el.title = tz;
}
updateShowcaseTime();
setInterval(updateShowcaseTime, 30 * 1000);

// Showcase slideshow: cycles 3 photos every 5 seconds
(function initShowcaseSlideshow(){
    const media = document.getElementById('showcaseMedia');
    const img = document.getElementById('showcaseImage');
    const fallback = document.querySelector('.showcase-image-fallback');
    if (!media || !img) return;

    const raw = (media.getAttribute('data-slides') || '')
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);
    const intervalMs = parseInt(media.getAttribute('data-interval') || '5000', 10);

    if (raw.length === 0) {
        console.warn('[Showcase] No slides provided in data-slides.');
        return;
    }

    // Preload and keep only successfully loaded images
    const preload = (src) => new Promise(resolve => {
        const i = new Image();
        i.onload = () => resolve({ ok: true, src });
        i.onerror = () => resolve({ ok: false, src });
        i.src = src;
    });

    Promise.all(raw.map(preload)).then(results => {
        const slides = results.filter(r => r.ok).map(r => r.src);
        if (slides.length === 0) {
            console.error('[Showcase] None of the slides could be loaded:', raw);
            return; // keep fallback visible
        }

        // Create two stacked images for crossfade
        const a = document.createElement('img');
        const b = document.createElement('img');
        a.className = 'showcase-img';
        b.className = 'showcase-img';
        media.appendChild(a);
        media.appendChild(b);

        let front = a; // currently visible
        let back = b;  // next to show
        let index = 0;

        function crossfade(src){
            back.classList.remove('visible');
            back.src = src;
            const reveal = () => {
                if (fallback) fallback.style.display = 'none';
                // fade in back, fade out front
                requestAnimationFrame(() => {
                    back.classList.add('visible');
                    front.classList.remove('visible');
                    // swap refs after fade
                    const tmp = front; front = back; back = tmp;
                });
            };
            if (back.complete) reveal(); else back.onload = reveal;
            back.onerror = () => console.error('[Showcase] Failed to display slide:', src);
        }

        // Show first image immediately
        crossfade(slides[index]);

        // Start rotation
        const every = isNaN(intervalMs) ? 5000 : Math.max(2000, intervalMs);
        let timer = setInterval(next, every);

        function next() {
            index = (index + 1) % slides.length;
            crossfade(slides[index]);
        }
        function prev() {
            index = (index - 1 + slides.length) % slides.length;
            crossfade(slides[index]);
        }

        // Manual navigation via arrows
        const prevBtn = document.getElementById('showcasePrev');
        const nextBtn = document.getElementById('showcaseNext');
        const reset = () => { clearInterval(timer); timer = setInterval(next, every); };
        if (prevBtn) prevBtn.addEventListener('click', () => { prev(); reset(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { next(); reset(); });
    });
})();

