document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader
    const loader = document.querySelector('.loader-wrapper');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        }, 800);
    });

    // 2. Dark/Light Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark-theme';
    body.className = savedTheme;
    updateThemeIcon(savedTheme === 'dark-theme');

    themeToggle.addEventListener('click', () => {
        const isDark = body.classList.toggle('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark-theme' : 'light-theme');
        updateThemeIcon(isDark);
    });

    function updateThemeIcon(isDark) {
        icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }

    // 3. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link on Scroll
        let current = '';
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 4. Mobile Menu (Simple Sidebar)
    const menuBtn = document.querySelector('.menu-btn');
    const navBarLinks = document.querySelector('.nav-links');

    menuBtn.addEventListener('click', () => {
        navBarLinks.style.display = navBarLinks.style.display === 'flex' ? 'none' : 'flex';
        // Add more complex animation if needed, for now simple toggle
        if (navBarLinks.style.display === 'flex') {
            navBarLinks.style.position = 'absolute';
            navBarLinks.style.top = '100%';
            navBarLinks.style.left = '0';
            navBarLinks.style.width = '100%';
            navBarLinks.style.background = 'var(--bg-card)';
            navBarLinks.style.flexDirection = 'column';
            navBarLinks.style.padding = '2rem';
            navBarLinks.style.textAlign = 'center';
            navBarLinks.style.gap = '1.5rem';
            navBarLinks.style.boxShadow = 'var(--shadow-lg)';
        }
    });

    // 5. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => observer.observe(el));

    // 6. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            if (window.innerWidth <= 992) {
                navBarLinks.style.display = 'none';
            }
        });
    });

    // 7. Contact Form Handling (Simple UX)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'جاري الإرسال...';
            btn.disabled = true;
            
            setTimeout(() => {
                alert('شكراً لتواصلك د. ياسر. تم استلام رسالتك وسوف يتم الرد عليك قريباً.');
                btn.innerText = 'تم الإرسال بنجاح ✅';
                contactForm.reset();
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }
});
