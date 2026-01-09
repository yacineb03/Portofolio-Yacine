const projects = [
    {
        id: 1,
        title: "AirBot Airbnb",
        description: "Solution d'automatisation intelligente pour optimiser la gestion des réservations et l'expérience voyageur.",
        tags: ["Node.js", "Automation", "IA"],
        category: "personnel",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Auto-École PaCa",
        description: "Plateforme de gestion complète pour auto-écoles : suivi dossiers, planning et facturation automatisée.",
        tags: ["React", "Firebase", "Dashboard"],
        category: "personnel",
        image: "https://images.unsplash.com/photo-1591115765373-520b7a21769b?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Conciergerie Airbnb",
        description: "Système de conciergerie digitale pour automatiser les check-in/out et la communication hôte.",
        tags: ["API REST", "SaaS", "Real-time"],
        category: "personnel",
        image: "https://images.unsplash.com/photo-1555854817-40e074299ec7?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Spam Mail Detector",
        description: "Algorithme de détection et filtrage de spam pour sécuriser les boites mail professionnelles.",
        tags: ["JavaScript", "Security", "Regex"],
        category: "personnel",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 5,
        title: "AMINE Parfum",
        description: "E-commerce de luxe pour une marque de parfumerie orientale premium.",
        tags: ["Design Luxe", "E-commerce", "UI/UX"],
        category: "client",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 6,
        title: "Site Klivio",
        description: "Projet de refonte et développement d'une plateforme web moderne pour la marque Klivio.",
        tags: ["Epitech", "HTML/CSS", "Interactivité"],
        category: "webacademie",
        image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 7,
        title: "Projet Quizz Interactive",
        description: "Application de quiz dynamique avec gestion de score et landing page moderne.",
        tags: ["PHP", "JavaScript", "SQL"],
        category: "webacademie",
        image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=800&auto=format&fit=crop"
    }
];

// Register GSAP Plugins
if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

function renderProjects(filter = "all") {
    const container = document.getElementById('projects-container');
    if (!container) return;
    container.innerHTML = '';

    const filteredProjects = filter === "all"
        ? projects
        : projects.filter(p => p.category === filter);

    filteredProjects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
            <div class="project-info">
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-footer" style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px;">
                    <a href="project-detail.html?id=${project.id}" class="btn btn-primary btn-sm">Détails <i class="fas fa-plus"></i></a>
                    <a href="https://github.com/yacineb03" target="_blank" class="btn btn-outline btn-sm"><i class="fab fa-github"></i></a>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Logic for Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.background = 'rgba(13, 17, 23, 0.95)';
        } else {
            navbar.style.padding = '20px 0';
            navbar.style.background = 'rgba(13, 17, 23, 0.7)';
        }
    }
});

// Logic for Project Filtering
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const activeBtn = document.querySelector('.filter-btn.active');
        if (activeBtn) activeBtn.classList.remove('active');
        btn.classList.add('active');
        renderProjects(btn.dataset.filter);
    });
});

function initAnimations() {
    if (typeof gsap === 'undefined') return;

    // Hero Animations
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".logo", { y: -20, opacity: 0, duration: 1 })
        .from(".nav-links li", { y: -20, opacity: 0, stagger: 0.1, duration: 0.8 }, "-=0.5")
        .from(".nav-actions", { scale: 0.8, opacity: 0, duration: 0.6 }, "-=0.5")
        .from(".hero-title", { x: -30, opacity: 0, duration: 1 }, "-=0.5")
        .from(".hero-subtitle", { x: -30, opacity: 0, duration: 1 }, "-=0.8")
        .from(".hero-actions", { y: 20, opacity: 0, duration: 0.8 }, "-=0.8")
        .from(".hero-image", { scale: 0.9, opacity: 0, duration: 1.2, ease: "back.out(1.7)" }, "-=1");

    // Scroll Reveal for Sections
    gsap.utils.toArray('.section').forEach(section => {
        const revealElements = section.querySelectorAll('.section-header, .about-grid, .services-grid, .projects-grid, .testimonials-grid, .mission-control, .skills-grid-bars');
        if (revealElements.length > 0) {
            gsap.from(revealElements, {
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.2
            });
        }
    });

    // Skill Bars Animation
    gsap.utils.toArray('.progress-bar').forEach(bar => {
        gsap.to(bar, {
            scrollTrigger: {
                trigger: '.skills-grid-bars',
                start: "top 80%",
            },
            width: bar.dataset.percent + "%",
            duration: 2,
            ease: "power4.out"
        });
    });
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    initAnimations();

    // Tab switching logic for About section
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;

            // Update buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update contents
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `tab-${tabId}`) {
                    content.classList.add('active');
                }
            });
        });
    });
});

// Contact form handling (Simulation)
document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.innerHTML;

    btn.innerHTML = 'Envoi en cours...';
    btn.disabled = true;

    setTimeout(() => {
        btn.innerHTML = 'Message envoyé ! <i class="fas fa-check"></i>';
        btn.style.background = '#10b981';
        e.target.reset();

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.disabled = false;
        }, 3000);
    }, 1500);
});
