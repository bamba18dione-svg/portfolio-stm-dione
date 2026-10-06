/**
 * Bamba Dione — Main Portfolio Controller
 * Orchestrates animations, modals, filtering, cyber confetti, and reactive UI.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Particles
  let particleSys = null;
  if (typeof ParticleNetwork !== 'undefined') {
    particleSys = new ParticleNetwork('particleCanvas');
  }

  // 2. Initialize Terminal
  if (typeof BambaTerminal !== 'undefined') {
    window.termInstance = new BambaTerminal('terminalContainer', 'terminalCliInput', 'terminalOutput');
  }

  // 3. Audio Sound Feedback Initialization
  initSoundControls();

  // 4. Typewriter Effect
  initTypewriter();

  // 5. Theme Switcher
  initThemeSwitcher(particleSys);

  // 6. Navigation Scroll & Mobile Toggle
  initNavigation();

  // 7. Interactive Filtering (Skills & Projects)
  initFilters();

  // 8. 3D Card Tilt Effect
  initTiltEffect();

  // 9. Modals (Projects & CV)
  initModals();

  // 10. Live Dakar Clock
  initLiveClock();

  // 11. Contact Form & Clipboard
  initContactActions();
});

/* ==========================================================================
   TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
  const el = document.getElementById('typewriterText');
  if (!el) return;

  const phrases = [
    'Développeur Full-Stack',
    'Spécialiste Laravel 11 & PHP 8.3',
    'Artisan Clean Architecture & DDD',
    'Orange Digital Center • Sonatel Academy (P8)',
    'Concepteur de Systèmes Web Robustes'
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 85;

  function type() {
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
      el.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 40;
    } else {
      el.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 85;
    }

    if (!isDeleting && charIdx === currentPhrase.length) {
      typingSpeed = 2200; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 800);
}

/* ==========================================================================
   SOUND CONTROLS
   ========================================================================== */
function initSoundControls() {
  const btn = document.getElementById('soundToggleBtn');
  if (!btn) return;

  function updateIcon() {
    const muted = SoundFX.isMuted();
    btn.innerHTML = muted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
    btn.title = muted ? 'Activer les effets sonores' : 'Couper les effets sonores';
  }

  updateIcon();

  btn.addEventListener('click', () => {
    SoundFX.toggleMute();
    updateIcon();
    if (!SoundFX.isMuted()) {
      SoundFX.playSuccess();
      showToast('Effets sonores activés 🔊');
    } else {
      showToast('Effets sonores désactivés 🔇');
    }
  });

  // Attach sound to interactive elements
  document.querySelectorAll('.btn, .nav-link, .skill-filter-btn, .project-filter-btn, .icon-btn').forEach(el => {
    el.addEventListener('click', () => SoundFX.playClick());
    el.addEventListener('mouseenter', () => SoundFX.playHover());
  });
}

/* ==========================================================================
   THEME SWITCHER
   ========================================================================== */
function initThemeSwitcher(particleSys) {
  const themeToggle = document.getElementById('themeToggleBtn');
  const themeMenu = document.getElementById('themeMenu');
  if (!themeToggle || !themeMenu) return;

  themeToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    themeMenu.classList.toggle('show');
  });

  document.addEventListener('click', () => {
    themeMenu.classList.remove('show');
  });

  document.querySelectorAll('.theme-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      const theme = opt.getAttribute('data-theme');
      window.setPortfolioTheme(theme, particleSys);
      themeMenu.classList.remove('show');
      showToast(`Thème activé : ${theme.toUpperCase()} ✨`);
    });
  });

  // Load saved theme
  const saved = localStorage.getItem('bamba_portfolio_theme') || 'orange';
  window.setPortfolioTheme(saved, particleSys);
}

window.setPortfolioTheme = function (theme, particleSys) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('bamba_portfolio_theme', theme);

  const colors = {
    orange: { r: 255, g: 121, b: 0 },
    emerald: { r: 16, g: 185, b: 129 },
    cyan: { r: 6, g: 182, b: 212 },
    purple: { r: 168, g: 85, b: 247 }
  };

  const c = colors[theme] || colors.orange;
  if (particleSys) {
    particleSys.setThemeColor(c.r, c.g, c.b);
  }
};

/* ==========================================================================
   NAVIGATION
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById('mainNavbar');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
      });
    });
  }
}

/* ==========================================================================
   FILTERING (SKILLS & PROJECTS)
   ========================================================================== */
function initFilters() {
  // Project filter
  const pButtons = document.querySelectorAll('.project-filter-btn');
  const pCards = document.querySelectorAll('.project-card');

  pButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      pButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      pCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat.includes(filter)) {
          card.style.display = 'flex';
          card.style.animation = 'fadeInDown 0.3s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Skills filter
  const sButtons = document.querySelectorAll('.skill-filter-btn');
  const sCards = document.querySelectorAll('.skill-card');

  sButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      sButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      sCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeInDown 0.3s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   3D CARD TILT
   ========================================================================== */
function initTiltEffect() {
  if (window.innerWidth < 992) return;

  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/* ==========================================================================
   PROJECT DATA & MODAL DEEP DIVE
   ========================================================================== */
const projectDetails = {
  sunugox: {
    title: 'SunuGox • Signal City Sénégal',
    badge: 'Civic Tech & Smart City',
    bannerIcon: 'fa-solid fa-city',
    summary: 'Dispositif républicain de signalement citoyen et de gouvernance municipale unifiée pour la République du Sénégal.',
    problem: 'Absence de canal unifié et transparent entre les citoyens de Dakar et les services techniques municipaux pour signaler et traiter les défaillances urbaines.',
    architecture: `
      <ul>
        <li><strong>Architecture Modulaire en Rôles :</strong> 3 espaces d'action distincts (Citoyen, Agent de terrain, Administrateur municipal).</li>
        <li><strong>Catégorisation des Services :</strong> Voirie & Chaussées, Éclairage Public, Salubrité Urbaine, Assainissement et Objets Trouvés / Perdus.</li>
        <li><strong>Workflows & Statuts :</strong> Enums typés (Nouveau, En cours d'analyse, Pris en charge, Résolu, Clôturé).</li>
        <li><strong>Géolocalisation & Média :</strong> Saisie cartographique et téléversement de preuves photographiques.</li>
      </ul>
    `,
    stack: ['Laravel 11', 'Blade Templates', 'MySQL', 'JavaScript ES6+', 'CSS3 Design System', 'Leaflet / Cartographie'],
    repo: 'https://github.com/bamba18dione-svg'
  },
  univrooms: {
    title: 'UnivRooms Enterprise — Réservation de Salles',
    badge: 'Clean Architecture & Laravel',
    bannerIcon: 'fa-solid fa-door-open',
    summary: 'Système robuste de gestion et de réservation de salles universitaires développé selon les plus hauts standards d\'architecture logicielle.',
    problem: 'Éviter impérativement les conflits et chevauchements de réservation en environnement concurrent, avec traçabilité et réactivité en temps réel.',
    architecture: `
      <ul>
        <li><strong>Clean Architecture & Séparation Stricte :</strong> Form Requests pour validation de forme, Services métiers pour vérification des invariants, DTOs pour le transport de données.</li>
        <li><strong>Identifiants Chaînes (ULID) :</strong> Implémentation d'un Trait réutilisable <code>HasCustomStringId</code> pour éliminer les IDs séquentiels auto-incrémentés et prévenir les attaques par énumération.</li>
        <li><strong>Soft Delete Métier :</strong> Méthode métier <code>remove()</code> coordonnant l'annulation logique et la libération instantanée du créneau pour les requêtes d'intersection temporelle.</li>
        <li><strong>Notifications Asynchrones Multi-Canaux :</strong> Écouteurs d'événements Eloquent natifs (<code>created</code>) couplés à un Subscriber et des queues (<code>ShouldQueue</code>) avec routage automatique Mail, SMS et WhatsApp Business API.</li>
        <li><strong>Qualité & Tests :</strong> Suite automatisée de plus de 30 tests Feature & Unit (PHPUnit) avec 127 assertions et 0 échec. Conformité Laravel Pint et PHPStan.</li>
      </ul>
    `,
    stack: ['PHP 8.3', 'Laravel 11', 'Eloquent ORM', 'ULID', 'Queues / Jobs', 'WhatsApp API', 'PHPUnit', 'GitLab CI'],
    repo: 'https://github.com/bamba18dione-svg'
  },
  kaaynatt: {
    title: 'KaaY NaTT — Tontine Digitale Collaborative',
    badge: 'Fintech & Épargne Solidaire',
    bannerIcon: 'fa-solid fa-hand-holding-dollar',
    summary: 'Plateforme moderne de digitalisation et d\'automatisation des cotisations d\'épargne communautaires (tontines).',
    problem: 'Opacité, registres papier, litiges sur les échéances et retards non maîtrisés dans la gestion des tontines traditionnelles.',
    architecture: `
      <ul>
        <li><strong>Architecture Single Page (SPA) :</strong> Navigation fluide et intuitive conçue pour une adoption immédiate.</li>
        <li><strong>Algorithme de Rotation :</strong> Attribution automatisée des tours d'encaissement et ordonnancement équitable.</li>
        <li><strong>Suivi des Pénalités & Quittances :</strong> Calcul automatique des pénalités de retard et génération instantanée des preuves de versement.</li>
        <li><strong>Export de Données :</strong> Téléchargement et synchronisation de relevés financiers au format JSON et rapports périodiques.</li>
      </ul>
    `,
    stack: ['JavaScript Moderne', 'Architecture SPA', 'JSON-Server', 'LocalStorage', 'CSS Grid / Flexbox'],
    repo: 'https://github.com/bamba18dione-svg/Tontine'
  },
  managor: {
    title: 'Managor Pro & ERP Commercial',
    badge: 'ERP & Gestion de Stocks',
    bannerIcon: 'fa-solid fa-boxes-stacked',
    summary: 'Solution complète de gestion commerciale, encaissement, stock en temps réel et réapprovisionnement.',
    problem: 'Suivi difficile des stocks critiques, ruptures imprévues et réconciliation manuelle des caisses de vente.',
    architecture: `
      <ul>
        <li><strong>Modélisation Relationnelle Avancée :</strong> PostgreSQL avec contraintes d'intégrité, triggers et indexation optimisée.</li>
        <li><strong>Architecture MVC Modulaire :</strong> Séparation nette entre contrôleurs d'API, entités métier (LigneVente, Produit, Commande) et dépôts.</li>
        <li><strong>Traçabilité des Flux :</strong> Historisation complète des mouvements de stock et gestion des seuils d'alerte.</li>
      </ul>
    `,
    stack: ['PHP OO', 'PostgreSQL', 'MVC Modulaire', 'Bootstrap / CSS', 'SQL Transactions'],
    repo: 'https://github.com/bamba18dione-svg'
  },
  dockerlab: {
    title: 'DevOps & Conteneurisation Multi-Services',
    badge: 'DevOps & Infrastructure',
    bannerIcon: 'fa-brands fa-docker',
    summary: 'Conception d\'environnements de conteneurs légers et reproductibles pour les architectures backend et frontend.',
    problem: 'Disparités entre environnements de développement local et serveurs de staging/production.',
    architecture: `
      <ul>
        <li><strong>Multi-Stage Dockerfiles :</strong> Réduction drastique du poids des images de production.</li>
        <li><strong>Orchestration Docker Compose :</strong> Isolation des conteneurs PHP-FPM, Nginx, PostgreSQL/MySQL et serveurs Node.</li>
        <li><strong>Reverse Proxy Nginx :</strong> Routage optimal des flux et sécurisation des en-têtes HTTP.</li>
      </ul>
    `,
    stack: ['Docker', 'Docker Compose', 'Nginx', 'Linux CLI', 'GitLab CI/CD'],
    repo: 'https://github.com/bamba18dione-svg'
  }
};

function initModals() {
  const pModal = document.getElementById('projectModal');
  const rModal = document.getElementById('resumeModal');

  // Trigger project details
  document.querySelectorAll('.btn-view-details').forEach(btn => {
    btn.addEventListener('click', () => {
      const pId = btn.getAttribute('data-project');
      const data = projectDetails[pId];
      if (!data) return;

      SoundFX.playModalOpen();

      document.getElementById('modalProjectTitle').textContent = data.title;
      document.getElementById('modalProjectBadge').textContent = data.badge;
      document.getElementById('modalProjectIcon').className = data.bannerIcon;
      document.getElementById('modalProjectSummary').textContent = data.summary;
      document.getElementById('modalProjectProblem').textContent = data.problem;
      document.getElementById('modalProjectArchitecture').innerHTML = data.architecture;

      const stackContainer = document.getElementById('modalProjectStack');
      stackContainer.innerHTML = '';
      data.stack.forEach(tech => {
        const span = document.createElement('span');
        span.className = 'tech-pill';
        span.textContent = tech;
        stackContainer.appendChild(span);
      });

      const repoBtn = document.getElementById('modalProjectRepo');
      if (repoBtn) {
        repoBtn.href = data.repo;
      }

      pModal.classList.add('show');
    });
  });

  // Close buttons
  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      pModal.classList.remove('show');
      rModal.classList.remove('show');
    });
  });

  // Click outside to close
  window.addEventListener('click', (e) => {
    if (e.target === pModal) pModal.classList.remove('show');
    if (e.target === rModal) rModal.classList.remove('show');
  });

  // Resume modal triggers
  window.openResumeModal = function () {
    SoundFX.playModalOpen();
    rModal.classList.add('show');
  };

  const resumeBtn = document.getElementById('openResumeBtn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', () => window.openResumeModal());
  }

  const printBtn = document.getElementById('printResumeBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      SoundFX.playSuccess();
      window.print();
    });
  }
}

/* ==========================================================================
   LIVE DAKAR CLOCK (GMT)
   ========================================================================== */
function initLiveClock() {
  const clockEl = document.getElementById('dakarClock');
  if (!clockEl) return;

  function update() {
    const now = new Date();
    // Dakar is UTC+0 (GMT)
    const hours = String(now.getUTCHours()).padStart(2, '0');
    const mins = String(now.getUTCMinutes()).padStart(2, '0');
    const secs = String(now.getUTCSeconds()).padStart(2, '0');
    clockEl.textContent = `${hours}:${mins}:${secs} GMT (Dakar)`;
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   CONTACT ACTIONS & CLIPBOARD
   ========================================================================== */
function initContactActions() {
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('bamba18dione@gmail.com').then(() => {
        SoundFX.playSuccess();
        showToast('Email copié dans le presse-papier : bamba18dione@gmail.com 📋');
      });
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('c_name').value;
      const email = document.getElementById('c_email').value;
      const subject = document.getElementById('c_subject').value;
      const message = document.getElementById('c_message').value;

      SoundFX.playSuccess();

      // Open mail client with pre-filled content
      const body = `Bonjour Bamba,%0D%0A%0D%0A${encodeURIComponent(message)}%0D%0A%0D%0ACordialement,%0D%0A${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
      window.location.href = `mailto:bamba18dione@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

      showToast('Votre client de messagerie s\'ouvre avec le message pré-rempli ! ✉️');
    });
  }
}

/* ==========================================================================
   TOAST NOTIFICATION ENGINE
   ========================================================================== */
function showToast(msg) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast toast-success';
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${msg}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(40px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
window.showToast = showToast;

/* ==========================================================================
   CYBER CONFETTI (EASTER EGG)
   ========================================================================== */
window.launchCyberConfetti = function () {
  const colors = ['#ff7900', '#10b981', '#06b6d4', '#a855f7', '#ffffff'];
  for (let i = 0; i < 70; i++) {
    const el = document.createElement('div');
    el.style.position = 'fixed';
    el.style.zIndex = '9999';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.top = '-10px';
    el.style.width = (Math.random() * 8 + 4) + 'px';
    el.style.height = (Math.random() * 8 + 4) + 'px';
    el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    el.style.boxShadow = '0 0 8px ' + el.style.backgroundColor;
    el.style.pointerEvents = 'none';
    document.body.appendChild(el);

    const fallDuration = Math.random() * 2500 + 1500;
    const horizontalSway = (Math.random() - 0.5) * 200;

    el.animate([
      { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${horizontalSway}px, 105vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], {
      duration: fallDuration,
      easing: 'cubic-bezier(0.25, 1, 0.5, 1)'
    });

    setTimeout(() => el.remove(), fallDuration);
  }
};
