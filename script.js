// ===== Initialize GSAP ====
gsap.registerPlugin(ScrollTrigger);

// ===== Language System =====
let currentLang = 'zh';

function toggleLanguage() {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    updateLanguage();
    updateLangButton();
    localStorage.setItem('language', currentLang);
}

function updateLanguage() {
    document.querySelectorAll('[data-en][data-zh]').forEach(element => {
        const text = currentLang === 'en' ? element.getAttribute('data-en') : element.getAttribute('data-zh');
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.setAttribute('placeholder', text);
        } else {
            element.textContent = text;
        }
    });
}

function updateLangButton() {
    const langBtn = document.getElementById('langToggle');
    langBtn.textContent = currentLang === 'zh' ? '中' : 'EN';
}

document.getElementById('langToggle').addEventListener('click', toggleLanguage);

// ===== Theme System =====
let currentTheme = localStorage.getItem('theme') || 'light';

function initTheme() {
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-theme');
        updateThemeIcon();
    }
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const themeIcon = document.querySelector('.theme-icon');
    themeIcon.textContent = currentTheme === 'dark' ? '🌙' : '☀️';
}

document.getElementById('themeToggle').addEventListener('click', toggleTheme);

// Initialize theme on load
initTheme();
updateThemeIcon();

// Restore language from localStorage
const savedLang = localStorage.getItem('language');
if (savedLang) {
    currentLang = savedLang;
    updateLangButton();
}
updateLanguage();

// ===== Mobile Menu =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(8px, 8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    }
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    });
});

// ===== Scroll Progress Bar =====
window.addEventListener('scroll', () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.pageYOffset / scrollHeight) * 100;
    document.querySelector('.scroll-progress').style.width = scrolled + '%';
});

// ===== Custom Cursor =====
const customCursor = document.querySelector('.custom-cursor');

document.addEventListener('mousemove', (e) => {
    gsap.to(customCursor, {
        left: e.clientX - 10,
        top: e.clientY - 10,
        duration: 0.1,
        overwrite: 'auto'
    });
});

document.addEventListener('mouseenter', () => {
    customCursor.style.opacity = '1';
});

document.addEventListener('mouseleave', () => {
    customCursor.style.opacity = '0';
});

// Add scale effect on hover of interactive elements
document.querySelectorAll('a, button, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        gsap.to(customCursor, {
            scale: 1.5,
            borderColor: 'var(--secondary-color)',
            duration: 0.3
        });
    });

    el.addEventListener('mouseleave', () => {
        gsap.to(customCursor, {
            scale: 1,
            borderColor: 'var(--accent-color)',
            duration: 0.3
        });
    });
});

// ===== Hero Section Animations =====
function animateHero() {
    const heroContent = document.querySelector('.hero-content');
    const heroText = document.querySelector('.hero-text');
    const heroVisual = document.querySelector('.hero-visual');

    gsap.timeline()
        .from(heroText, {
            opacity: 0,
            x: -50,
            duration: 1,
            ease: 'power3.out'
        }, 0)
        .from(heroVisual, {
            opacity: 0,
            x: 50,
            duration: 1,
            ease: 'power3.out'
        }, 0.2)
        .from('h1', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power3.out'
        }, 0.3)
        .from('.hero-subtitle', {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: 'power3.out'
        }, 0.5)
        .from('.hero-description', {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: 'power3.out'
        }, 0.7)
        .from('.hero-buttons button', {
            opacity: 0,
            y: 20,
            stagger: 0.2,
            duration: 0.6,
            ease: 'power3.out'
        }, 0.9);

    // Animate fairytale scene elements
    animateFairyTaleScene();
}

function animateFairyTaleScene() {
    // Animate clouds
    document.querySelectorAll('.cloud').forEach((cloud, index) => {
        const duration = 8 + index * 2;
        gsap.to(cloud, {
            x: 100,
            duration: duration,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });

    // Animate flowers swaying
    document.querySelectorAll('.flower').forEach((flower, index) => {
        gsap.to(flower, {
            rotation: Math.sin(index) * 3,
            y: Math.sin(Date.now() / 1000 + index) * 5,
            duration: 3 + index * 0.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });

    // Animate trees swaying slightly
    document.querySelectorAll('.tree').forEach((tree, index) => {
        gsap.to(tree, {
            rotation: Math.sin(Date.now() / 2000 + index) * 2,
            transformOrigin: '50% 100%',
            duration: 4 + index,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });

    // Animate animals
    // Bunny hopping
    document.querySelector('.bunny') && gsap.to('.bunny', {
        y: -10,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
    });

    // Deer walking
    document.querySelector('.deer') && gsap.timeline({ repeat: -1 })
        .to('.deer', { x: 20, duration: 2, ease: 'sine.inOut' })
        .to('.deer', { x: -20, duration: 2, ease: 'sine.inOut' });

    // Bird flying
    document.querySelector('.bird') && gsap.to('.bird', {
        y: -30,
        x: 40,
        rotation: 15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    // Butterfly fluttering
    document.querySelector('.butterfly') && gsap.to('.butterfly', {
        y: -50,
        x: 60,
        rotation: 360,
        duration: 4,
        repeat: -1,
        ease: 'sine.inOut'
    });

    // Ladybug crawling
    document.querySelector('.ladybug') && gsap.timeline({ repeat: -1 })
        .to('.ladybug', { x: -40, duration: 3, ease: 'sine.inOut' })
        .to('.ladybug', { x: 40, duration: 3, ease: 'sine.inOut' });

    // Hedgehog curling slightly
    document.querySelector('.hedgehog') && gsap.to('.hedgehog', {
        scale: 1.05,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    // Sparkles twinkling
    document.querySelectorAll('.sparkle').forEach((sparkle, index) => {
        gsap.to(sparkle, {
            opacity: 0.2,
            scale: 0.5,
            duration: 1.5 + Math.random(),
            repeat: -1,
            yoyo: true,
            delay: index * 0.3,
            ease: 'sine.inOut'
        });
    });
}

// ===== Scroll Animations =====
function setupScrollAnimations() {
    // Animate about section
    const aboutText = document.querySelector('.about-text');
    const skillCards = document.querySelectorAll('.skill-card');
    const statBoxes = document.querySelectorAll('.stat-box');

    gsap.from(aboutText, {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            end: 'top 50%',
            scrub: 0.5
        },
        opacity: 0,
        x: -50,
        duration: 1
    });

    skillCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: '.about',
                start: 'top 60%'
            },
            opacity: 0,
            y: 30,
            stagger: 0.1,
            delay: index * 0.1,
            duration: 0.8
        });
    });

    statBoxes.forEach((box, index) => {
        gsap.from(box, {
            scrollTrigger: {
                trigger: '.about',
                start: 'top 50%'
            },
            opacity: 0,
            scale: 0.8,
            stagger: 0.1,
            delay: index * 0.1,
            duration: 0.8
        });

        // Count animation
        const number = box.querySelector('.stat-number').textContent;
        const finalNumber = parseInt(number);
        
        gsap.from({ value: 0 }, {
            scrollTrigger: {
                trigger: box,
                start: 'top 80%'
            },
            value: finalNumber,
            duration: 2,
            ease: 'power1.out',
            onUpdate: function() {
                box.querySelector('.stat-number').textContent = Math.floor(this.targets()[0].value) + (number.includes('+') ? '+' : number.includes('年') ? '' : '');
            }
        });
    });

    // Project cards animation
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: '.achievements',
                start: 'top 80%'
            },
            opacity: 0,
            y: 50,
            stagger: 0.15,
            delay: index * 0.15,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // Contact section animation
    const contactInfo = document.querySelector('.contact-info');
    const contactForm = document.querySelector('.contact-form');

    gsap.from(contactInfo, {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 70%'
        },
        opacity: 0,
        x: -50,
        duration: 1
    });

    gsap.from(contactForm, {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 70%'
        },
        opacity: 0,
        x: 50,
        duration: 1,
        delay: 0.2
    });
}

// ===== Project Card Hover Animation =====
function setupProjectHovers() {
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                boxShadow: '0 30px 60px rgba(0, 113, 227, 0.3)',
                duration: 0.4
            });

            const image = card.querySelector('.project-image');
            const painting = card.querySelector('.artist-painting');
            
            gsap.to(image, {
                scale: 1.05,
                duration: 0.6
            });

            if (painting) {
                gsap.to(painting, {
                    scale: 1.1,
                    duration: 0.6
                });
            }
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
                duration: 0.4
            });

            const image = card.querySelector('.project-image');
            const painting = card.querySelector('.artist-painting');
            
            gsap.to(image, {
                scale: 1,
                duration: 0.6
            });

            if (painting) {
                gsap.to(painting, {
                    scale: 1,
                    duration: 0.6
                });
            }
        });
    });
}

// ===== Skill Cards Hover =====
function setupSkillHovers() {
    document.querySelectorAll('.skill-card').forEach(card => {
        const icon = card.querySelector('.skill-icon');

        card.addEventListener('mouseenter', () => {
            gsap.to(icon, {
                scale: 1.2,
                rotation: 10,
                duration: 0.4
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(icon, {
                scale: 1,
                rotation: 0,
                duration: 0.4
            });
        });
    });
}

// ===== Contact Methods Hover =====
function setupContactHovers() {
    document.querySelectorAll('.contact-method').forEach(method => {
        method.addEventListener('mouseenter', () => {
            gsap.to(method, {
                backgroundColor: 'var(--secondary-bg)',
                duration: 0.3
            });
        });

        method.addEventListener('mouseleave', () => {
            gsap.to(method, {
                backgroundColor: 'var(--primary-bg)',
                duration: 0.3
            });
        });
    });
}

// ===== Form Submission =====
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const formData = new FormData(this);
    const inputs = this.querySelectorAll('input, textarea');

    // Create animation timeline
    const timeline = gsap.timeline();

    // Add success animation
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    timeline
        .to(submitBtn, {
            background: 'var(--secondary-color)',
            duration: 0.3
        })
        .to(submitBtn, {
            scale: 0.95,
            duration: 0.2
        }, 0)
        .to(submitBtn, {
            scale: 1,
            duration: 0.2
        });

    // Change button text
    submitBtn.textContent = currentLang === 'en' ? '✓ Sent!' : '✓ 已發送!';

    // Reset form
    setTimeout(() => {
        this.reset();
        submitBtn.textContent = originalText;
        gsap.to(submitBtn, {
            background: 'var(--accent-color)',
            duration: 0.3
        });
    }, 2000);

    // Show success message in console
    console.log('Form submitted with data:', {
        name: inputs[0].value,
        email: inputs[1].value,
        subject: inputs[2].value,
        message: inputs[3].value
    });
});

// ===== Button Click Animations =====
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        ripple.style.position = 'absolute';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.pointerEvents = 'none';

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        gsap.to(ripple, {
            width: 300,
            height: 300,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            onComplete: () => {
                ripple.remove();
            }
        });
    });
});

// ===== Navigation Active State =====
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.style.color = 'var(--accent-color)';
        } else {
            link.style.color = 'var(--text-secondary)';
        }
    });
});

// ===== Smooth Scroll Handling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                scrollTo: {
                    y: target.offsetTop - 70,
                    autoKill: false
                },
                duration: 0.8,
                ease: 'power3.inOut'
            });
        }
    });
});

// ===== Initialize Animations on Page Load =====
window.addEventListener('load', () => {
    animateHero();
    setupScrollAnimations();
    setupProjectHovers();
    setupSkillHovers();
    setupContactHovers();

    // Refresh ScrollTrigger
    ScrollTrigger.refresh();
});

// ===== Particle Background Animation (subtle) =====
function createParticles() {
    // Particles integrated into SVG scene - no need for separate elements
}

// ===== Window Resize Handler =====
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
    }, 250);
});

// ===== Preload Page =====
window.addEventListener('load', () => {
    createParticles();
    gsap.to('body', {
        opacity: 1,
        duration: 0.5
    });
});