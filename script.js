// =======================================
// Typing Animation with Blinking Cursor
// =======================================

const roles = [
    "Full Stack Developer",
    "MERN Stack Developer",
    
];

const typingElement = document.getElementById("typing");
const cursor = document.querySelector(".cursor");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
}

// Blinking cursor
function blinkCursor() {
    if (cursor) {
        setInterval(() => {
            cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
        }, 500);
    }
}

typeEffect();
blinkCursor();

// =======================================
// Hamburger Menu Toggle
// =======================================

const hamburger = document.querySelector('.hamburger');
const navUl = document.querySelector('nav ul');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navUl.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            navUl.classList.remove('active');
        });
    });
}

// =======================================
// Navbar Scroll Spy with Intersection Observer
// =======================================

const navLinks = document.querySelectorAll('nav ul li a');
const sections = document.querySelectorAll('section[id]');

// Check for reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
} else {
    // Fallback for reduced motion
    function activateNavLink() {
        let scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`nav ul li a[href="#${id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', activateNavLink);
    activateNavLink();
}

// =======================================
// Resume Tab Navigation
// =======================================

const resumeTabs = document.querySelectorAll('.resume-tab');
const resumeSubSections = ['education', 'skills', 'awards'];

// Tab click handler
resumeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-target');
        const targetSection = document.getElementById(target);

        if (targetSection) {
            // Remove active class from all tabs
            resumeTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            // Smooth scroll to target section
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Tab scroll spy - update active tab based on scroll position
function activateResumeTab() {
    let scrollY = window.pageYOffset;
    let activeSet = false;

    // Iterate in reverse so topmost visible wins
    for (let i = resumeSubSections.length - 1; i >= 0; i--) {
        const id = resumeSubSections[i];
        const el = document.getElementById(id);
        const tabEl = document.getElementById(`tab-${id}`);
        if (!el || !tabEl) continue;

        if (scrollY >= el.offsetTop - 200) {
            // Remove active from all tabs
            resumeTabs.forEach(t => t.classList.remove('active'));
            tabEl.classList.add('active');
            activeSet = true;
            break;
        }
    }

    // If we're above all resume sub-sections, highlight Education by default
    if (!activeSet) {
        const educationTab = document.getElementById('tab-education');
        if (educationTab) {
            resumeTabs.forEach(t => t.classList.remove('active'));
            educationTab.classList.add('active');
        }
    }
}

window.addEventListener('scroll', activateResumeTab);
activateResumeTab();

// =======================================
// Project Filter Tabs
// =======================================

const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// =======================================
// Animated Skill Bars with Intersection Observer
// =======================================

if (!prefersReducedMotion) {
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    const skillsSection = document.getElementById('skills');

    const skillBarObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width + '%';
                });
            }
        });
    }, {
        threshold: 0.3
    });

    if (skillsSection) {
        skillBarObserver.observe(skillsSection);
    }
} else {
    // Show full bars immediately for reduced motion
    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
    });
}

// =======================================
// Fade-in on Scroll Animation
// =======================================

if (!prefersReducedMotion) {
    const fadeElements = document.querySelectorAll('.fade-in');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(el => fadeObserver.observe(el));
} else {
    // Show all elements immediately for reduced motion
    document.querySelectorAll('.fade-in').forEach(el => {
        el.classList.add('visible');
    });
}

// =======================================
// Scroll to Top Button
// =======================================

const scrollToTopBtn = document.getElementById('scrollToTop');

if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}