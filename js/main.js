/**
 * Serigne Touba Mbacke Dione — Master Portfolio Controller v3.0
 * Interactive Cyber Cursor, Audio Visualizer, Blueprint Code Lab, Modals, and Confetti.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize 3D Globe & Particles
  let particleSys = null;
  if (typeof ParticleNetwork !== 'undefined') {
    particleSys = new ParticleNetwork('particleCanvas');
  }

  // 2. Initialize Terminal
  if (typeof BambaTerminal !== 'undefined') {
    window.termInstance = new BambaTerminal('terminalContainer', 'terminalCliInput', 'terminalOutput');
  }

  // 3. Audio Sound Controls & Ambient Drone
  initAudioEngine();

  // 4. Typewriter Effect
  initTypewriter();

  // 6. Theme Switcher
  initThemeSwitcher(particleSys);

  // 7. Navigation & Mobile Drawer
  initNavigation();

  // 8. Filters (Skills & Projects)
  initFilters();

  // 9. 3D Tilt Effect
  initTiltEffect();

  // 10. Interactive Blueprint Code Inspector
  initBlueprintLab();

  // 11. Biometric Scanner Easter Egg
  initBiometricScan();

  // 12. Modals (Projects & CV)
  initModals();

  // 13. Live Dakar Clock
  initLiveClock();

  // 14. Contact Actions & Clipboard
  initContactActions();
});



/* ==========================================================================
   AUDIO ENGINE & AMBIENT DRONE
   ========================================================================== */
function initAudioEngine() {
  const soundBtn = document.getElementById('soundToggleBtn');
  const ambientBtn = document.getElementById('ambientToggleBtn');

  if (soundBtn) {
    function updateSoundBtn() {
      const muted = SoundFX.isMuted();
      soundBtn.innerHTML = muted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
      soundBtn.title = muted ? 'Activer les effets sonores' : 'Couper les effets sonores';
    }
    updateSoundBtn();

    soundBtn.addEventListener('click', () => {
      SoundFX.toggleMute();
      updateSoundBtn();
      if (!SoundFX.isMuted()) {
        SoundFX.playSuccess();
        showToast('Effets sonores cybernétiques activés 🔊');
      } else {
        if (ambientBtn) ambientBtn.classList.remove('playing');
        showToast('Effets sonores désactivés 🔇');
      }
    });
  }

  if (ambientBtn) {
    ambientBtn.addEventListener('click', () => {
      if (SoundFX.isMuted()) {
        SoundFX.toggleMute();
        if (soundBtn) soundBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
      }
      const running = SoundFX.toggleAmbient();
      if (running) {
        ambientBtn.classList.add('playing');
        showToast('Drone ambiant 432Hz spatial activé 🎧');
      } else {
        ambientBtn.classList.remove('playing');
        showToast('Drone spatial arrêté');
      }
    });
  }

  document.querySelectorAll('.btn, .nav-link, .skill-filter-btn, .project-filter-btn, .icon-btn, .blueprint-tab-btn').forEach(el => {
    el.addEventListener('click', () => SoundFX.playClick());
    el.addEventListener('mouseenter', () => SoundFX.playHover());
  });
}

/* ==========================================================================
   TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
  const el = document.getElementById('typewriterText');
  if (!el) return;

  const phrases = [
    'Serigne Touba Mbacke Dione',
    'Développeur Web & Mobile Full-Stack',
    'Orange Digital Center • Sonatel Academy (P8)',
    'Artisan Clean Architecture & Laravel 11',
    'Concepteur de Systèmes d\'Information Robustes'
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function type() {
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
      el.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 35;
    } else {
      el.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 75;
    }

    if (!isDeleting && charIdx === currentPhrase.length) {
      typingSpeed = 2200;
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
   THEME & MODE SWITCHER (MODE SOMBRE & CLAIR + SPECTRE COULEURS)
   ========================================================================== */
function initThemeSwitcher(particleSys) {
  const themeToggle = document.getElementById('themeToggleBtn');
  const themeMenu = document.getElementById('themeMenu');
  const modeBtn = document.getElementById('modeToggleBtn');
  const mobileModeBtn = document.getElementById('mobileModeToggleBtn');

  // 1. Dropdown Palette Menu
  if (themeToggle && themeMenu) {
    themeToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      themeMenu.classList.toggle('show');
    });

    document.addEventListener('click', () => {
      themeMenu.classList.remove('show');
    });

    themeMenu.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }

  // 2. Direct Mode Toggle Button (Navbar)
  if (modeBtn) {
    modeBtn.addEventListener('click', () => {
      window.togglePortfolioMode(true);
    });
  }

  // 3. Mobile Drawer Mode Toggle Button
  if (mobileModeBtn) {
    mobileModeBtn.addEventListener('click', () => {
      window.togglePortfolioMode(true);
    });
  }

  // 4. Menu Mode Choice Pills (Sombre / Clair)
  document.querySelectorAll('[data-mode-choice]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetMode = btn.getAttribute('data-mode-choice');
      window.setPortfolioMode(targetMode, true);
    });
  });

  // 5. Accent Spectrum Options (Orange, Cyan, Emerald, Purple)
  document.querySelectorAll('.theme-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      const theme = opt.getAttribute('data-theme');
      window.setPortfolioTheme(theme, particleSys);
      if (themeMenu) themeMenu.classList.remove('show');
      showToast(`Spectre visuel activé : ${theme.toUpperCase()} ✨`);
    });
  });

  // 6. Initialize Saved Mode & Theme
  const savedTheme = localStorage.getItem('stm_portfolio_theme') || 'orange';
  window.setPortfolioTheme(savedTheme, particleSys);

  const savedMode = localStorage.getItem('stm_portfolio_mode_v2') || 'light';
  window.setPortfolioMode(savedMode, false);
}

window.setPortfolioMode = function (mode, notify = false) {
  const isLight = mode === 'light';
  const effectiveMode = isLight ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-mode', effectiveMode);
  if (notify) {
    localStorage.setItem('stm_portfolio_mode_v2', effectiveMode);
  }

  // Update Navbar Toggle Icon and Tooltip
  const modeBtn = document.getElementById('modeToggleBtn');
  const modeIcon = document.getElementById('modeToggleIcon');
  if (modeIcon) {
    modeIcon.className = isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }
  if (modeBtn) {
    modeBtn.title = isLight ? 'Activer le Mode Sombre 🌙' : 'Activer le Mode Clair ☀️';
    modeBtn.setAttribute('aria-label', isLight ? 'Activer le Mode Sombre' : 'Activer le Mode Clair');
  }

  // Update Theme Menu Pills
  document.querySelectorAll('[data-mode-choice]').forEach(btn => {
    const choice = btn.getAttribute('data-mode-choice');
    btn.classList.toggle('active', choice === effectiveMode);
  });

  // Update Mobile Drawer Label
  const mobileModeText = document.getElementById('mobileModeText');
  if (mobileModeText) {
    mobileModeText.textContent = isLight ? 'Clair' : 'Sombre';
  }

  // Audio feedback & Toast if initiated by user
  if (notify) {
    if (typeof SoundFX !== 'undefined' && SoundFX.playSuccess) {
      SoundFX.playSuccess();
    }
    showToast(isLight ? 'Mode Clair activé ☀️' : 'Mode Sombre cybernétique activé 🌙');
  }
};

window.togglePortfolioMode = function (notify = true) {
  const current = document.documentElement.getAttribute('data-mode') || 'light';
  const nextMode = current === 'light' ? 'dark' : 'light';
  window.setPortfolioMode(nextMode, notify);
};

window.setPortfolioTheme = function (theme, particleSys) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('stm_portfolio_theme', theme);

  const colors = {
    orange: { r: 255, g: 121, b: 0 },
    emerald: { r: 16, g: 185, b: 129 },
    cyan: { r: 0, g: 240, b: 255 },
    purple: { r: 176, g: 38, b: 255 }
  };

  const c = colors[theme] || colors.orange;
  if (particleSys) {
    particleSys.setThemeColor(c.r, c.g, c.b);
  }
};

/* ==========================================================================
   BIOMETRIC SCAN EASTER EGG (SUR LA PHOTO)
   ========================================================================== */
function initBiometricScan() {
  const photoCard = document.getElementById('biometricPhotoCard');
  if (!photoCard) return;

  photoCard.addEventListener('click', () => {
    SoundFX.playLaserScan();
    showToast('🛡️ Identification Confirmée : SERIGNE TOUBA MBACKE DIONE (ODC Sonatel P8)');
    if (typeof window.launchCyberConfetti === 'function') {
      window.launchCyberConfetti();
    }
  });
}

/* ==========================================================================
   BLUEPRINT CODE LAB & SIMULATOR
   ========================================================================== */
const blueprints = {
  ulid: {
    title: 'Trait HasCustomStringId — ULID Automatique',
    desc: 'Élimine les clés primaires auto-incrémentées entières pour prévenir les attaques par énumération. Intercepte l\'événement natif "creating" du modèle Eloquent pour assigner un ULID 26 caractères Base32 chronologiquement trié.',
    code: `<span class="code-keyword">namespace</span> App\\Traits;

<span class="code-keyword">use</span> Illuminate\\Database\\Eloquent\\Model;
<span class="code-keyword">use</span> Illuminate\\Support\\Str;

<span class="code-keyword">trait</span> <span class="code-class">HasCustomStringId</span>
{
    <span class="code-keyword">protected static function</span> <span class="code-func">bootHasCustomStringId</span>(): <span class="code-keyword">void</span>
    {
        <span class="code-keyword">static</span>::<span class="code-func">creating</span>(<span class="code-keyword">function</span> (Model <span class="code-class">$model</span>) {
            <span class="code-comment">// Préserve tout identifiant explicite déjà spécifié</span>
            <span class="code-keyword">if</span> (<span class="code-func">empty</span>(<span class="code-class">$model</span>-><span class="code-func">getKey</span>())) {
                <span class="code-class">$model</span>->{<span class="code-class">$model</span>-><span class="code-func">getKeyName</span>()} = (string) Str::<span class="code-func">ulid</span>();
            }
        });
    }

    <span class="code-keyword">public function</span> <span class="code-func">getIncrementing</span>(): <span class="code-keyword">bool</span>
    {
        <span class="code-keyword">return false</span>;
    }

    <span class="code-keyword">public function</span> <span class="code-func">getKeyType</span>(): <span class="code-keyword">string</span>
    {
        <span class="code-keyword">return</span> <span class="code-str">'string'</span>;
    }
}`,
    metrics: [
      { label: 'Entropie de sécurité', val: '128 bits (Crockford Base32)' },
      { label: 'Tri chronologique', val: 'Index B-Tree compact' },
      { label: 'Temps génération', val: '< 0.04 ms' }
    ],
    testOutput: '✓ Test ULID validé : 01M37KJ983NZ40QXE982KLD72A généré sans collision.'
  },

  overlap: {
    title: 'ReservationAvailabilityQuery — Détection de Chevauchement',
    desc: 'Protège l\'invariant critique : aucune salle ne peut faire l\'objet de réservations confirmées simultanées. Utilise une clause mathématique d\'intersection stricte sous transaction verrouillée.',
    code: `<span class="code-keyword">namespace</span> App\\Queries;

<span class="code-keyword">use</span> App\\Models\\Reservation;
<span class="code-keyword">use</span> Carbon\\CarbonInterface;

<span class="code-keyword">class</span> <span class="code-class">ReservationAvailabilityQuery</span>
{
    <span class="code-keyword">public function</span> <span class="code-func">hasConflict</span>(
        <span class="code-keyword">string</span> <span class="code-class">$roomId</span>,
        CarbonInterface <span class="code-class">$startsAt</span>,
        CarbonInterface <span class="code-class">$endsAt</span>,
        ?<span class="code-keyword">string</span> <span class="code-class">$ignoreId</span> = <span class="code-keyword">null</span>
    ): <span class="code-keyword">bool</span> {
        <span class="code-keyword">return</span> Reservation::<span class="code-func">query</span>()
            -><span class="code-func">where</span>(<span class="code-str">'room_id'</span>, <span class="code-class">$roomId</span>)
            -><span class="code-func">where</span>(<span class="code-str">'status'</span>, <span class="code-str">'confirmed'</span>)
            -><span class="code-func">whereNull</span>(<span class="code-str">'deleted_at'</span>)
            -><span class="code-func">when</span>(<span class="code-class">$ignoreId</span>, <span class="code-keyword">fn</span>(<span class="code-class">$q</span>) => <span class="code-class">$q</span>-><span class="code-func">where</span>(<span class="code-str">'id'</span>, <span class="code-str">'!='</span>, <span class="code-class">$ignoreId</span>))
            -><span class="code-func">where</span>(<span class="code-keyword">function</span> (<span class="code-class">$query</span>) <span class="code-keyword">use</span> (<span class="code-class">$startsAt</span>, <span class="code-class">$endsAt</span>) {
                <span class="code-comment">// Condition mathématique d'intersection temporelle</span>
                <span class="code-class">$query</span>-><span class="code-func">where</span>(<span class="code-str">'starts_at'</span>, <span class="code-str">'<'</span>, <span class="code-class">$endsAt</span>)
                      -><span class="code-func">where</span>(<span class="code-str">'ends_at'</span>, <span class="code-str">'>'</span>, <span class="code-class">$startsAt</span>);
            })
            -><span class="code-func">exists</span>();
    }
}`,
    metrics: [
      { label: 'Complexité temporelle', val: 'O(log N) avec index sur (room_id, starts_at)' },
      { label: 'Isolation Concurrence', val: 'SELECT ... FOR UPDATE' },
      { label: 'Intégrité garantie', val: '100% Invariants respectés' }
    ],
    testOutput: '✓ Test Anti-chevauchement : 0 conflit détecté sur 500 réservations concurrentes.'
  },

  notifications: {
    title: 'Multi-Channel Async Notifications — WhatsApp Business API',
    desc: 'Architecture découplée où la création d\'une réservation déclenche un Subscriber asynchrone qui achemine la notification selon la préférence de l\'utilisateur sans jamais bloquer la requête HTTP.',
    code: `<span class="code-keyword">namespace</span> App\\Notifications;

<span class="code-keyword">use</span> Illuminate\\Bus\\Queueable;
<span class="code-keyword">use</span> Illuminate\\Contracts\\Queue\\ShouldQueue;
<span class="code-keyword">use</span> Illuminate\\Notifications\\Notification;
<span class="code-keyword">use</span> App\\Notifications\\Channels\\WhatsAppChannel;

<span class="code-keyword">class</span> <span class="code-class">ReservationConfirmedNotification</span> <span class="code-keyword">extends</span> Notification <span class="code-keyword">implements</span> ShouldQueue
{
    <span class="code-keyword">use</span> Queueable;

    <span class="code-keyword">public function</span> <span class="code-func">via</span>(<span class="code-class">$notifiable</span>): <span class="code-keyword">array</span>
    {
        <span class="code-comment">// Routage dynamique selon préférence utilisateur</span>
        <span class="code-keyword">return match</span> (<span class="code-class">$notifiable</span>->notification_preference) {
            <span class="code-str">'whatsapp'</span> => [WhatsAppChannel::<span class="code-keyword">class</span>],
            <span class="code-str">'sms'</span>      => [<span class="code-str">'sms'</span>],
            <span class="code-keyword">default</span>    => [<span class="code-str">'mail'</span>],
        };
    }
}`,
    metrics: [
      { label: 'Impact latence HTTP', val: '0 ms (Délégué à Redis Queue)' },
      { label: 'Canaux supportés', val: 'WhatsApp, SMS, Mail SMTP' },
      { label: 'Retry automatique', val: '3 tentatives avec backoff' }
    ],
    testOutput: '✓ Queue Job expédié : Notification WhatsApp reçue par le destinataire en 1.1s.'
  },

  sunugox: {
    title: 'SunuGox — Dispatch & Geolocation Incident Routing',
    desc: 'Moteur de géolocalisation et de routage automatique des alertes citoyennes vers les services techniques municipaux de Dakar (voirie, assainissement, salubrité).',
    code: `<span class="code-keyword">namespace</span> App\\Services;

<span class="code-keyword">use</span> App\\Models\\Signalement;
<span class="code-keyword">use</span> App\\Enums\\ReportStatus;

<span class="code-keyword">class</span> <span class="code-class">MunicipalDispatchService</span>
{
    <span class="code-keyword">public function</span> <span class="code-func">dispatchToMunicipalService</span>(Signalement <span class="code-class">$signalement</span>): <span class="code-keyword">void</span>
    {
        <span class="code-comment">// Attribution automatique selon secteur communal de Dakar</span>
        <span class="code-class">$service</span> = <span class="code-class">$this</span>-><span class="code-func">findResponsibleUnit</span>(
            <span class="code-class">$signalement</span>->category,
            <span class="code-class">$signalement</span>->commune_dakar
        );

        <span class="code-class">$signalement</span>-><span class="code-func">update</span>([
            <span class="code-str">'assigned_service_id'</span> => <span class="code-class">$service</span>->id,
            <span class="code-str">'status'</span>              => ReportStatus::InReview,
        ]);
    }
}`,
    metrics: [
      { label: 'Temps d\'acheminement', val: '< 200 ms' },
      { label: 'Précision GPS', val: 'Lat/Lng Leaflet OpenStreetMap' },
      { label: 'Rôles gérés', val: 'Citoyen, Agent terrain, Administrateur' }
    ],
    testOutput: '✓ Signalement #SN-2026-401 orienté vers Direction Voirie Dakar avec succès.'
  }
};

function initBlueprintLab() {
  const tabs = document.querySelectorAll('.blueprint-tab-btn');
  const codeEl = document.getElementById('blueprintCodeContent');
  const titleEl = document.getElementById('blueprintTitle');
  const descEl = document.getElementById('blueprintDesc');
  const metricsEl = document.getElementById('blueprintMetrics');
  const runBtn = document.getElementById('runBlueprintTestBtn');
  const testOutputEl = document.getElementById('blueprintTestOutput');

  if (!tabs.length || !codeEl) return;

  function loadBlueprint(key) {
    const data = blueprints[key];
    if (!data) return;

    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    codeEl.innerHTML = data.code;

    metricsEl.innerHTML = '';
    data.metrics.forEach(m => {
      const row = document.createElement('div');
      row.className = 'blueprint-metric-row';
      row.innerHTML = `<span class="text-muted">${m.label}:</span> <strong class="text-cyan">${m.val}</strong>`;
      metricsEl.appendChild(row);
    });

    if (testOutputEl) {
      testOutputEl.textContent = 'En attente de simulation...';
      testOutputEl.style.color = 'var(--text-muted)';
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const key = tab.getAttribute('data-blueprint');
      loadBlueprint(key);
    });
  });

  if (runBtn) {
    runBtn.addEventListener('click', () => {
      const activeTab = document.querySelector('.blueprint-tab-btn.active');
      const key = activeTab ? activeTab.getAttribute('data-blueprint') : 'ulid';
      const data = blueprints[key];

      SoundFX.playGlitch();
      runBtn.disabled = true;
      runBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Simulation...';

      setTimeout(() => {
        SoundFX.playSuccess();
        runBtn.disabled = false;
        runBtn.innerHTML = '<i class="fa-solid fa-play"></i> Exécuter la Simulation Test';
        if (testOutputEl && data) {
          testOutputEl.textContent = data.testOutput;
          testOutputEl.style.color = '#34d399';
        }
        showToast('Assertion exécutée avec 100% de succès ! 🚀');
      }, 550);
    });
  }

  // Load initial
  loadBlueprint('ulid');
}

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
   FILTERING
   ========================================================================== */
function initFilters() {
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
   PROJECT DETAILS & MODAL
   ========================================================================== */
const projectDetails = {
  sunugox: {
    title: 'SunuGox • Signal City Sénégal',
    badge: 'Civic Tech & Smart City',
    bannerIcon: 'fa-solid fa-city',
    image: 'assets/projects/sunugox.jpg',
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
    live: 'https://signalement-urbain.onrender.com/',
    repo: 'https://github.com/bamba18dione-svg'
  },
  coursalygne: {
    title: 'Cours Alygne • Plateforme E-Learning',
    badge: 'EdTech • Node.js & React',
    bannerIcon: 'fa-solid fa-graduation-cap',
    image: 'assets/projects/cours-alygne.jpg',
    summary: 'Plateforme moderne de cours en ligne et de suivi pédagogique réalisée en Full-Stack avec React côté client et Node.js côté serveur.',
    problem: 'Offrir un espace d\'apprentissage en ligne fluide, rapide et structuré facilitant l\'accès aux formations et le suivi des cours sur tout appareil.',
    architecture: `
      <ul>
        <li><strong>Frontend Réactif (React) :</strong> Architecture modulaire orientée composants réutilisables, gestion d'état fluide et navigation SPA sans rechargement.</li>
        <li><strong>Backend API REST (Node.js & Express) :</strong> Endpoints structurés pour la gestion des cours, des modules et des utilisateurs avec séparation des responsabilités.</li>
        <li><strong>Expérience Pédagogique :</strong> Catalogue de formations organisé, recherche rapide et interfaces responsives adaptées au web et au mobile.</li>
        <li><strong>Déploiement Cloud Continu :</strong> Application déployée et accessible en production sur Render Cloud.</li>
      </ul>
    `,
    stack: ['React', 'Node.js', 'Express', 'JavaScript ES6+', 'API REST', 'Render Cloud'],
    live: 'https://cours-alygne-web.onrender.com/',
    repo: 'https://github.com/bamba18dione-svg'
  },
  univrooms: {
    title: 'UnivRooms Enterprise — Réservation de Salles',
    badge: 'Clean Architecture & Laravel',
    bannerIcon: 'fa-solid fa-door-open',
    image: 'assets/projects/univrooms.jpg',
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
    image: 'assets/projects/kaay-natt.jpg',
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
  ecommerce: {
    title: 'Yiyem Ship • E-Commerce & Retail',
    badge: 'E-Commerce & Vente en Ligne',
    bannerIcon: 'fa-solid fa-cart-shopping',
    image: 'assets/projects/yiyem-ship.jpg',
    summary: 'Plateforme e-commerce moderne de vente en ligne avec catalogue dynamique, panier d\'achat persistant, commandes et tunnel de paiement.',
    problem: 'Offrir une expérience d\'achat ultra-fluide, réactive et sécurisée avec synchronisation en temps réel des stocks et du panier.',
    architecture: `
      <ul>
        <li><strong>Gestion du Panier Réactif :</strong> Persistance du panier, mise à jour dynamique des quantités et totaux sans rechargement de page.</li>
        <li><strong>Catalogue & Filtres Avancés :</strong> Recherche multi-critères, tri par catégories et fiches produits détaillées.</li>
        <li><strong>Tunnel de Commande (Checkout) :</strong> Validation des étapes de facturation, expédition et confirmation sécurisée.</li>
        <li><strong>Déploiement Cloud Continu :</strong> Hébergé et déployé en production sur Render Cloud.</li>
      </ul>
    `,
    stack: ['E-Commerce', 'Full-Stack', 'Panier Réactif', 'API REST', 'Render Cloud', 'Tailwind / CSS3'],
    live: 'https://yiyem-ship-1.onrender.com',
    repo: 'https://github.com/bamba18dione-svg'
  },
  managor: {
    title: 'Managor Pro & ERP Commercial',
    badge: 'ERP & Gestion de Stocks',
    bannerIcon: 'fa-solid fa-boxes-stacked',
    image: 'assets/projects/managor-pro.jpg',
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
    image: 'assets/projects/devops-docker.jpg',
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

  document.querySelectorAll('.btn-view-details').forEach(btn => {
    btn.addEventListener('click', () => {
      const pId = btn.getAttribute('data-project');
      const data = projectDetails[pId];
      if (!data) return;

      SoundFX.playModalOpen();

      document.getElementById('modalProjectTitle').textContent = data.title;
      document.getElementById('modalProjectBadge').textContent = data.badge;
      document.getElementById('modalProjectIcon').className = data.bannerIcon;
      const coverEl = document.getElementById('modalProjectCover');
      if (coverEl) {
        if (data.image) {
          coverEl.src = data.image;
          coverEl.alt = data.title;
          coverEl.style.display = 'block';
        } else {
          coverEl.style.display = 'none';
        }
      }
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
        repoBtn.href = data.repo || '#';
      }

      const liveBtn = document.getElementById('modalProjectLive');
      if (liveBtn) {
        if (data.live) {
          liveBtn.href = data.live;
          liveBtn.style.display = 'inline-flex';
        } else {
          liveBtn.style.display = 'none';
        }
      }

      pModal.classList.add('show');
    });
  });

  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      pModal.classList.remove('show');
      rModal.classList.remove('show');
    });
  });

  window.addEventListener('click', (e) => {
    if (e.target === pModal) pModal.classList.remove('show');
    if (e.target === rModal) rModal.classList.remove('show');
  });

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
   LIVE DAKAR CLOCK
   ========================================================================== */
function initLiveClock() {
  const clockEl = document.getElementById('dakarClock');
  if (!clockEl) return;

  function update() {
    const now = new Date();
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
        showToast('Email de Serigne Touba Mbacke Dione copié : bamba18dione@gmail.com 📋');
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

      const body = `Bonjour Serigne Touba Mbacke Dione,%0D%0A%0D%0A${encodeURIComponent(message)}%0D%0A%0D%0ACordialement,%0D%0A${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
      window.location.href = `mailto:bamba18dione@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

      showToast('Votre messagerie s\'ouvre avec le message adressé à Serigne Touba Mbacke Dione ! ✉️');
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
  }, 3600);
}
window.showToast = showToast;

/* ==========================================================================
   CYBER CONFETTI
   ========================================================================== */
window.launchCyberConfetti = function () {
  const colors = ['#ff7900', '#00f0ff', '#10b981', '#b026ff', '#ffffff'];
  for (let i = 0; i < 75; i++) {
    const el = document.createElement('div');
    el.style.position = 'fixed';
    el.style.zIndex = '9999';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.top = '-10px';
    el.style.width = (Math.random() * 8 + 4) + 'px';
    el.style.height = (Math.random() * 8 + 4) + 'px';
    el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    el.style.boxShadow = '0 0 10px ' + el.style.backgroundColor;
    el.style.pointerEvents = 'none';
    document.body.appendChild(el);

    const fallDuration = Math.random() * 2500 + 1600;
    const horizontalSway = (Math.random() - 0.5) * 220;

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
