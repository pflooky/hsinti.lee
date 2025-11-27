/**
 * HSINTI LEE - Personal Website
 * Interactive JavaScript Features
 */

// ========================================
// CUSTOM CURSOR
// ========================================
class CustomCursor {
    constructor() {
        this.cursor = document.querySelector('.cursor');
        this.follower = document.querySelector('.cursor-follower');
        this.cursorX = 0;
        this.cursorY = 0;
        this.followerX = 0;
        this.followerY = 0;
        
        this.init();
    }
    
    init() {
        // Check if touch device
        if ('ontouchstart' in window) {
            this.cursor.style.display = 'none';
            this.follower.style.display = 'none';
            return;
        }
        
        document.addEventListener('mousemove', (e) => {
            this.cursorX = e.clientX;
            this.cursorY = e.clientY;
        });
        
        // Add hover effects
        const hoverElements = document.querySelectorAll('a, button, .info-card, .interest-orb, .social-link, .timeline-content');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                this.follower.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
                this.follower.classList.remove('hover');
            });
        });
        
        this.animate();
    }
    
    animate() {
        // Smooth follow for cursor
        this.cursor.style.left = `${this.cursorX}px`;
        this.cursor.style.top = `${this.cursorY}px`;
        
        // Delayed follow for follower
        this.followerX += (this.cursorX - this.followerX) * 0.1;
        this.followerY += (this.cursorY - this.followerY) * 0.1;
        this.follower.style.left = `${this.followerX}px`;
        this.follower.style.top = `${this.followerY}px`;
        
        requestAnimationFrame(() => this.animate());
    }
}

// ========================================
// PARTICLE SYSTEM
// ========================================
class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.particleCount = window.innerWidth < 768 ? 30 : 60;
        
        this.init();
    }
    
    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
        
        // Create particles
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(this.createParticle());
        }
        
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 2 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.2,
            color: this.getRandomColor()
        };
    }
    
    getRandomColor() {
        const colors = ['#e07a5f', '#3d5a80', '#81b29a', '#f2cc8f'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Mouse interaction
            const dx = this.mouseX - particle.x;
            const dy = this.mouseY - particle.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < 150) {
                const force = (150 - dist) / 150;
                particle.x -= dx * force * 0.02;
                particle.y -= dy * force * 0.02;
            }
            
            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = particle.color;
            this.ctx.globalAlpha = particle.opacity;
            this.ctx.fill();
            
            // Draw connections
            this.particles.slice(index + 1).forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 120) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(otherParticle.x, otherParticle.y);
                    this.ctx.strokeStyle = particle.color;
                    this.ctx.globalAlpha = (1 - dist / 120) * 0.2;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            });
        });
        
        this.ctx.globalAlpha = 1;
        requestAnimationFrame(() => this.animate());
    }
}

// ========================================
// NAVIGATION
// ========================================
class Navigation {
    constructor() {
        this.navDots = document.querySelectorAll('.nav-dot');
        this.sections = document.querySelectorAll('.section');
        this.currentSection = 'hero';
        
        this.init();
    }
    
    init() {
        // Smooth scroll on click
        this.navDots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = dot.getAttribute('data-section');
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
        
        // Intersection Observer for active state
        const options = {
            root: null,
            rootMargin: '-50% 0px',
            threshold: 0
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    this.setActiveNav(sectionId);
                }
            });
        }, options);
        
        this.sections.forEach(section => observer.observe(section));
    }
    
    setActiveNav(sectionId) {
        this.navDots.forEach(dot => {
            dot.classList.remove('active');
            if (dot.getAttribute('data-section') === sectionId) {
                dot.classList.add('active');
            }
        });
    }
}

// ========================================
// SCROLL ANIMATIONS
// ========================================
class ScrollAnimations {
    constructor() {
        this.revealElements = document.querySelectorAll('.reveal-text');
        this.timelineItems = document.querySelectorAll('.timeline-item');
        this.timelineProgress = document.querySelector('.timeline-progress');
        
        this.init();
    }
    
    init() {
        // Reveal text animations
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 150);
                }
            });
        }, { threshold: 0.2 });
        
        this.revealElements.forEach(el => revealObserver.observe(el));
        
        // Timeline animations
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                }
            });
        }, { threshold: 0.3 });
        
        this.timelineItems.forEach(item => timelineObserver.observe(item));
        
        // Timeline progress bar
        if (this.timelineProgress) {
            window.addEventListener('scroll', () => this.updateTimelineProgress());
        }
    }
    
    updateTimelineProgress() {
        const timeline = document.querySelector('.timeline');
        if (!timeline) return;
        
        const rect = timeline.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (rect.top < windowHeight && rect.bottom > 0) {
            const progress = Math.min(1, Math.max(0, 
                (windowHeight - rect.top) / (rect.height + windowHeight)
            ));
            this.timelineProgress.style.height = `${progress * 100}%`;
        }
    }
}

// ========================================
// INTEREST ORBS
// ========================================
class InterestOrbs {
    constructor() {
        this.orbs = document.querySelectorAll('.interest-orb');
        this.detailText = document.querySelector('.detail-text');
        this.defaultText = 'Hover over the orbs to explore my passions';
        
        this.descriptions = {
            travel: 'Exploring new places and cultures, collecting memories from around the world.',
            food: 'Discovering culinary delights and sharing meals with loved ones.',
            photography: 'Capturing moments and telling stories through images.',
            connection: 'Building meaningful relationships and connecting with people.',
            culture: 'Appreciating art, literature, and the richness of human expression.',
            music: 'Finding rhythm and melody in everyday life.'
        };
        
        this.init();
    }
    
    init() {
        this.orbs.forEach(orb => {
            orb.addEventListener('mouseenter', () => {
                const interest = orb.getAttribute('data-interest');
                if (this.detailText && this.descriptions[interest]) {
                    this.detailText.textContent = this.descriptions[interest];
                    this.detailText.style.color = 'var(--color-text-secondary)';
                }
            });
            
            orb.addEventListener('mouseleave', () => {
                if (this.detailText) {
                    this.detailText.textContent = this.defaultText;
                    this.detailText.style.color = 'var(--color-text-muted)';
                }
            });
            
            // Touch support
            orb.addEventListener('touchstart', (e) => {
                e.preventDefault();
                const interest = orb.getAttribute('data-interest');
                if (this.detailText && this.descriptions[interest]) {
                    this.detailText.textContent = this.descriptions[interest];
                    this.detailText.style.color = 'var(--color-text-secondary)';
                }
                
                // Reset other orbs
                this.orbs.forEach(o => o.classList.remove('active'));
                orb.classList.add('active');
            });
        });
        
        // Reset on touch outside
        document.addEventListener('touchstart', (e) => {
            if (!e.target.closest('.interest-orb')) {
                this.orbs.forEach(o => o.classList.remove('active'));
                if (this.detailText) {
                    this.detailText.textContent = this.defaultText;
                    this.detailText.style.color = 'var(--color-text-muted)';
                }
            }
        });
    }
}

// ========================================
// TILT EFFECT
// ========================================
class TiltEffect {
    constructor() {
        this.elements = document.querySelectorAll('[data-tilt]');
        this.init();
    }
    
    init() {
        // Skip on touch devices
        if ('ontouchstart' in window) return;
        
        this.elements.forEach(el => {
            el.addEventListener('mousemove', (e) => this.handleMove(e, el));
            el.addEventListener('mouseleave', (e) => this.handleLeave(e, el));
        });
    }
    
    handleMove(e, el) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    }
    
    handleLeave(e, el) {
        el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    }
}

// ========================================
// CONTACT FORM
// ========================================
class ContactForm {
    constructor() {
        this.form = document.getElementById('contact-form');
        this.init();
    }
    
    init() {
        if (!this.form) return;
        
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }
    
    handleSubmit() {
        const name = this.form.querySelector('#name').value;
        const email = this.form.querySelector('#email').value;
        const message = this.form.querySelector('#message').value;
        
        // Create mailto link
        const subject = encodeURIComponent(`Message from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        
        // Show feedback
        const btn = this.form.querySelector('.submit-btn');
        const originalText = btn.querySelector('.btn-text').textContent;
        btn.querySelector('.btn-text').textContent = 'Opening email...';
        
        setTimeout(() => {
            // Open mail client
            window.location.href = `mailto:?subject=${subject}&body=${body}`;
            
            // Reset button
            setTimeout(() => {
                btn.querySelector('.btn-text').textContent = originalText;
            }, 2000);
        }, 500);
    }
}

// ========================================
// SOUND TOGGLE (Visual only - no actual audio)
// ========================================
class SoundToggle {
    constructor() {
        this.button = document.querySelector('.sound-toggle');
        this.isMuted = true;
        
        this.init();
    }
    
    init() {
        if (!this.button) return;
        
        this.button.classList.add('muted');
        
        this.button.addEventListener('click', () => {
            this.isMuted = !this.isMuted;
            this.button.classList.toggle('muted', this.isMuted);
        });
    }
}

// ========================================
// PARALLAX EFFECT
// ========================================
class ParallaxEffect {
    constructor() {
        this.heroContent = document.querySelector('.hero-content');
        this.orbs = document.querySelectorAll('.gradient-orb');
        
        this.init();
    }
    
    init() {
        if ('ontouchstart' in window) return;
        
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            
            if (this.heroContent && scrollY < window.innerHeight) {
                this.heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
                this.heroContent.style.opacity = 1 - (scrollY / window.innerHeight);
            }
            
            this.orbs.forEach((orb, index) => {
                const speed = 0.1 + (index * 0.05);
                orb.style.transform = `translateY(${scrollY * speed}px)`;
            });
        });
    }
}

// ========================================
// MAGNETIC BUTTONS
// ========================================
class MagneticButtons {
    constructor() {
        this.buttons = document.querySelectorAll('.submit-btn, .social-link');
        this.init();
    }
    
    init() {
        if ('ontouchstart' in window) return;
        
        this.buttons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });
            
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    }
}

// ========================================
// TEXT SCRAMBLE EFFECT
// ========================================
class TextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
        this.update = this.update.bind(this);
    }
    
    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => this.resolve = resolve);
        this.queue = [];
        
        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 40);
            const end = start + Math.floor(Math.random() * 40);
            this.queue.push({ from, to, start, end });
        }
        
        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }
    
    update() {
        let output = '';
        let complete = 0;
        
        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];
            
            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span class="scramble-char">${char}</span>`;
            } else {
                output += from;
            }
        }
        
        this.el.innerHTML = output;
        
        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }
    
    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

// ========================================
// SMOOTH REVEAL ON LOAD
// ========================================
class LoadReveal {
    constructor() {
        this.init();
    }
    
    init() {
        // Add loaded class to body after everything is ready
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
            
            // Trigger initial animations
            setTimeout(() => {
                document.querySelectorAll('.reveal-text').forEach((el, index) => {
                    if (this.isInViewport(el)) {
                        setTimeout(() => {
                            el.classList.add('visible');
                        }, index * 150);
                    }
                });
            }, 500);
        });
    }
    
    isInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
}

// ========================================
// INITIALIZE EVERYTHING
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    new CustomCursor();
    new ParticleSystem('particles-canvas');
    new Navigation();
    new ScrollAnimations();
    new InterestOrbs();
    new TiltEffect();
    new ContactForm();
    new SoundToggle();
    new ParallaxEffect();
    new MagneticButtons();
    new LoadReveal();
    
    // Console Easter Egg
    console.log('%c✨ Hello there, curious one! ✨', 'font-size: 20px; color: #e07a5f; font-weight: bold;');
    console.log('%cThanks for checking out my website!', 'font-size: 14px; color: #81b29a;');
    console.log('%c- Hsinti Lee (李莘禔)', 'font-size: 12px; color: #f2cc8f; font-style: italic;');
});

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Debounce function for scroll events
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

// Throttle function for mouse events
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

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

