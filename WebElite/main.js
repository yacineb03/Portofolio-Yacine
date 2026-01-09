document.addEventListener('DOMContentLoaded', () => {
    // GSAP Registration
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    const isMobile = window.innerWidth <= 768;

    // --- Background Particles (The Stars) - Optimized ---
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const particleCount = isMobile ? 25 : 60;

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resize);
        resize();

        class Particle {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 1.5 + 0.2;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.alpha = Math.random() * 0.5 + 0.2;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < -10 || this.x > canvas.width + 10 || this.y < -10 || this.y > canvas.height + 10) {
                    this.reset();
                }
            }
            draw() {
                ctx.fillStyle = `rgba(168, 85, 247, ${this.alpha})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) particles.push(new Particle());

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        }
        animate();
    }

    // --- Flatpickr: Custom Inline Calendar ---
    if (typeof flatpickr !== 'undefined') {
        flatpickr("#booking-date", {
            inline: true,
            altInput: true,
            altFormat: "F j, Y",
            dateFormat: "Y-m-d",
            minDate: "today",
            locale: "fr",
            appendTo: document.getElementById('calendar-inline'),
            onChange: function (selectedDates, dateStr, instance) {
                gsap.fromTo("#calendar-inline", { boxShadow: "0 0 0px var(--accent-purple)" }, { boxShadow: "0 0 20px var(--accent-purple)", duration: 0.5 });
            }
        });
    }

    // --- Simple Scroll Progress ---
    const progressBar = document.querySelector('.scroll-progress');
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (progressBar) progressBar.style.width = scrolled + "%";
    });

    // Navbar Appearance
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(11, 14, 20, 0.98)';
            } else {
                navbar.style.background = 'rgba(11, 14, 20, 0.8)';
            }
        }
    });

    // --- Hero Fast Reveal ---
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    tl.from(".logo", { y: -10, opacity: 0, duration: 0.5 })
        .from(".nav-links li", { y: -10, opacity: 0, stagger: 0.05, duration: 0.4 }, "-=0.3")
        .from(".nav-actions", { opacity: 0, duration: 0.4 }, "-=0.4")
        .from(".hero-title", { y: 20, opacity: 0, duration: 0.8 }, "-=0.3")
        .from(".hero-subtitle", { y: 15, opacity: 0, duration: 0.6 }, "-=0.6")
        .from(".hero-actions", { y: 10, opacity: 0, duration: 0.5 }, "-=0.4");

    // --- Terminal Loader Logic (Scrolling Script) ---
    const loader = document.getElementById('terminal-loader');
    const terminalBody = document.getElementById('terminal-body');
    const logs = [
        "> initializing_webelite_core...",
        "> connect_to_digital_matrix...",
        "> load_expertise_seo... [OK]",
        "> load_expertise_saas... [OK]",
        "> load_expertise_ai... [OK]",
        "> optimize_ui_ux...",
        "> access_granted. Welcome, Yacine."
    ];

    if (loader && terminalBody) {
        let lineIndex = 0;
        const cursor = terminalBody.querySelector('.cursor');

        function addLine() {
            if (lineIndex < logs.length) {
                const p = document.createElement('div');
                p.textContent = logs[lineIndex];
                p.style.marginBottom = "5px";
                p.style.fontSize = "0.9rem";
                terminalBody.insertBefore(p, cursor);
                lineIndex++;
                setTimeout(addLine, 120); // Faster scrolling
            } else {
                setTimeout(() => {
                    loader.style.opacity = '0';
                    setTimeout(() => {
                        loader.style.display = 'none';
                        // Force a scroll refresh
                        ScrollTrigger.refresh();
                    }, 600);
                }, 600);
            }
        }
        addLine();

        // Safety timeout: always hide loader after 4s
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 600);
        }, 4000);
    }

    // --- Intelligent Scroll Animation ---
    gsap.utils.toArray('.services-marquee-wrapper, .pricing-card, .process-item, .booking-container, .testimonial-card, .faq-item, .why-card, .punchline-item').forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 95%",
                toggleActions: "play none none none"
            },
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out"
        });
    });

    // --- Services Marquee Clone ---
    const servicesMarquee = document.querySelector('.services-marquee');
    if (servicesMarquee) {
        servicesMarquee.innerHTML += servicesMarquee.innerHTML;
        servicesMarquee.innerHTML += servicesMarquee.innerHTML;
    }

    // --- Performance & Overflow Fix ---
    document.body.style.overflowX = 'hidden';

    // Magnetic Buttons
    if (!isMobile) {
        const magneticBtns = document.querySelectorAll('.btn');
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                gsap.to(btn, { x: x * 0.2, y: y * 0.2, duration: 0.2 });
            });
            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, { x: 0, y: 0, duration: 0.4 });
            });
        });
    }

    // Vanilla Tilt
    if (typeof VanillaTilt !== 'undefined' && window.innerWidth > 1024) {
        VanillaTilt.init(document.querySelectorAll("[data-tilt]"), { max: 5, speed: 400 });
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });
});
