/**
 * STM Shell v3.0 Ultra — Interactive Terminal for Serigne Touba Mbacke Dione
 * Features: command history, autocompletion, telemetry, matrix mode, audio integration.
 */
class BambaTerminal {
  constructor(containerId, inputId, outputId) {
    this.container = document.getElementById(containerId);
    this.input = document.getElementById(inputId);
    this.output = document.getElementById(outputId);
    this.history = [];
    this.historyIndex = -1;
    this.matrixInterval = null;

    this.commands = {
      help: 'Afficher les commandes disponibles',
      whoami: 'Identité officielle de Serigne Touba Mbacke Dione',
      about: 'Vision logicielle, Clean Architecture & Invariants',
      odc: 'Immersion à Orange Digital Center • Sonatel Academy (P8)',
      skills: 'Matrice approfondie des compétences d\'ingénierie',
      projects: 'Réalisations majeures (SunuGox, UnivRooms, etc.)',
      blueprint: 'Inspecter les briques d\'architecture logiques',
      telemetry: 'Afficher les diagnostics système et coordonnées géographiques',
      contact: 'Coordonnées directes (Email, GitHub, Localisation)',
      cv: 'Ouvrir le Curriculum Vitae officiel en haute définition',
      hire: 'Déclencher le protocole de recrutement / collaboration',
      matrix: 'Activer la transmission de code Matrix',
      theme: 'Changer la fréquence visuelle: theme [orange|emerald|cyan|purple]',
      clear: 'Effacer l\'écran du terminal'
    };

    if (this.input) {
      this.init();
    }
  }

  init() {
    this.printWelcome();

    this.input.addEventListener('keydown', (e) => {
      if (window.SoundFX) SoundFX.playTerminalKey();

      if (e.key === 'Enter') {
        const cmd = this.input.value.trim();
        if (cmd) {
          this.history.push(cmd);
          this.historyIndex = this.history.length;
          this.executeCommand(cmd);
        } else {
          this.appendOutput(`<div class="term-line"><span class="term-prompt">stm-dione@odc-senegal:~$</span></div>`);
        }
        this.input.value = '';
        this.scrollToBottom();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this.historyIndex > 0) {
          this.historyIndex--;
          this.input.value = this.history[this.historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (this.historyIndex < this.history.length - 1) {
          this.historyIndex++;
          this.input.value = this.history[this.historyIndex];
        } else {
          this.historyIndex = this.history.length;
          this.input.value = '';
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        this.autoComplete();
      }
    });

    if (this.container) {
      this.container.addEventListener('click', () => {
        this.input.focus();
      });
    }
  }

  printWelcome() {
    const welcomeHtml = `
      <div class="term-banner">
  ____  _____ ____  ___ ____  _   _ _____   _____ ___  _   _ ____    _    
 / ___|| ____|  _ \\|_ _/ ___|| \\ | | ____| |_   _/ _ \\| | | | __ )  / \\   
 \\___ \\|  _| | |_) || | |  _ |  \\| |  _|     | || | | | | | |  _ \\ / _ \\  
  ___) | |___|  _ < | | |_| || |\\  | |___    | || |_| | |_| | |_) / ___ \\ 
 |____/|_____|_| \\_\\___\\____||_| \\_|_____|   |_| \\___/ \\___/|____/_/   \\_\\
  __  __ ____    _    ____ _  _______   ____ ___ ___  _   _ _____         
 |  \\/  | __ )  / \\  / ___| |/ / ____| |  _ \\_ _/ _ \\| \\ | | ____|        
 | |\\/| |  _ \\ / _ \\| |   | ' /|  _|   | | | | | | | |  \\| |  _|          
 | |  | | |_) / ___ \\ |___| . \\| |___  | |_| | | |_| | |\\  | |___         
 |_|  |_|____/_/   \\_\\____|_|\\_\\_____| |____/___\\___/|_| \\_|_____|        
      </div>
      <div class="term-text text-muted mb-2">
        Identifiant : <span class="text-orange">SERIGNE TOUBA MBACKE DIONE</span><br>
        Plateforme : <span class="text-cyan">Orange Digital Center • Sonatel Academy (Promo 8)</span> • Dakar [14.7167° N, 17.4677° W]<br>
        Tapez <span class="term-cmd-highlight">help</span> pour explorer les commandes système.
      </div>
    `;
    this.output.innerHTML = welcomeHtml;
  }

  autoComplete() {
    const val = this.input.value.toLowerCase().trim();
    if (!val) return;
    const matches = Object.keys(this.commands).filter(c => c.startsWith(val));
    if (matches.length === 1) {
      this.input.value = matches[0];
    } else if (matches.length > 1) {
      this.appendOutput(`<div class="term-line"><span class="term-prompt">stm-dione@odc-senegal:~$</span> ${val}</div>`);
      this.appendOutput(`<div class="term-line text-muted">${matches.join('    ')}</div>`);
      this.scrollToBottom();
    }
  }

  appendOutput(html) {
    this.output.innerHTML += html;
  }

  scrollToBottom() {
    if (this.container) {
      this.container.scrollTop = this.container.scrollHeight;
    }
  }

  executeCommand(rawCmd) {
    if (this.matrixInterval) {
      clearInterval(this.matrixInterval);
      this.matrixInterval = null;
    }

    const trimmed = rawCmd.trim();
    const parts = trimmed.split(' ');
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    this.appendOutput(`
      <div class="term-line">
        <span class="term-prompt">stm-dione@odc-senegal:~$</span>
        <span class="term-cmd-text">${this.escapeHTML(trimmed)}</span>
      </div>
    `);

    switch (cmd) {
      case 'help':
        let helpText = '<div class="term-table">';
        for (const [k, v] of Object.entries(this.commands)) {
          helpText += `<div class="term-row"><span class="term-cmd-name">${k}</span><span class="term-cmd-desc">${v}</span></div>`;
        }
        helpText += '</div>';
        this.appendOutput(helpText);
        break;

      case 'whoami':
        this.appendOutput(`
          <div class="term-box">
            <p><strong>👤 Nom complet :</strong> Serigne Touba Mbacke Dione</p>
            <p><strong>🎯 Titre :</strong> Développeur Full-Stack & Concepteur Logiciel</p>
            <p><strong>🏛️ Accélération :</strong> Orange Digital Center • Sonatel Academy (Promo 8), Dakar 🇸🇳</p>
            <p><strong>🎓 Double Cursus :</strong> 3ème année Informatique de Gestion (ISBD Mermoz) & 3ème année Sciences Éco & Gestion (UCAD FASEG - En pause)</p>
            <p><strong>📱 Contact direct :</strong> +221 77 490 78 74 (Appels & WhatsApp)</p>
            <p><strong>⚡ Devise :</strong> « Jëf jël ci kanam — L'excellence et la rigueur dans chaque ligne de code »</p>
          </div>
        `);
        break;

      case 'about':
        this.appendOutput(`
          <div class="term-box">
            <h4 class="text-orange">🌟 Vision d'Ingénierie — Serigne Touba Mbacke Dione</h4>
            <p>Passionné par les systèmes d'information robustes, la conception modulaire et le Clean Code :</p>
            <ul>
              <li><strong>Séparation Étanchée :</strong> Contrôleurs légers, Form Requests pour la validation syntaxique, Services de domaine pour les invariants, et DTOs pour le transport d'objets.</li>
              <li><strong>Sécurité des Clés :</strong> Adoption des ULID (Universally Unique Lexicographically Sortable Identifiers) pour éviter les failles par énumération.</li>
              <li><strong>Haute Disponibilité :</strong> Traitement d'arrière-plan asynchrone (Queues) pour soulager le temps de réponse HTTP.</li>
            </ul>
          </div>
        `);
        break;

      case 'odc':
        this.appendOutput(`
          <div class="term-box">
            <h4 class="text-orange">🟠 Orange Digital Center • Sonatel Academy (Cohorte P8)</h4>
            <p>Centre d'excellence technologique de Sonatel à Dakar :</p>
            <ul>
              <li>Maîtrise approfondie des standards industriels de génie logiciel.</li>
              <li>Pratiques agiles Scrum, revue de code collégiale et revues d'architecture.</li>
              <li>Conception de projets réels déployables (SunuGox, UnivRooms, KaaY NaTT).</li>
            </ul>
          </div>
        `);
        break;

      case 'skills':
        this.appendOutput(`
          <div class="term-grid">
            <div class="term-col">
              <span class="term-cat">⚙️ BACKEND & ARCHITECTURE</span>
              • PHP 8.3 & Laravel 11<br>
              • Node.js & Express<br>
              • Clean Architecture & DDD<br>
              • Form Requests & Invariants<br>
              • ULID Keys & Soft Deletes<br>
              • Event-Driven & Queues
            </div>
            <div class="term-col">
              <span class="term-cat">🎨 FRONTEND & UX</span>
              • JavaScript ES6+ / TypeScript<br>
              • Blade Templating Engine<br>
              • Single Page Applications (SPA)<br>
              • CSS3 / Grid / Tailwind<br>
              • Canvas 2D & Web Audio API
            </div>
            <div class="term-col">
              <span class="term-cat">🗄️ PERSISTANCE & CLOUD</span>
              • PostgreSQL & MySQL<br>
              • Eloquent ORM & Capsule<br>
              • Docker & Docker Compose<br>
              • Nginx Reverse Proxy<br>
              • Tests PHPUnit & GitLab CI
            </div>
          </div>
        `);
        break;

      case 'projects':
        this.appendOutput(`
          <div class="term-box">
            <div class="mb-2">
              <strong class="text-cyan">1. SunuGox • Signal City Sénégal</strong><br>
              Civic Tech & Gouvernance Municipale Unifiée (Laravel, Blade, MySQL, Maps). Dashboards Citoyen, Agent et Administrateur.
            </div>
            <div class="mb-2">
              <strong class="text-cyan">2. UnivRooms Enterprise</strong><br>
              Système de Réservation Universitaire (Clean Architecture, ULID, Queues, WhatsApp API, 100% PHPUnit).
            </div>
            <div class="mb-2">
              <strong class="text-cyan">3. KaaY NaTT</strong><br>
              Plateforme Fintech d'Épargne & Tontine Collaborative (Modern JS, SPA, JSON Server, Export Quittances).
            </div>
            <div class="mb-2">
              <strong class="text-cyan">4. Managor Pro</strong><br>
              ERP & Gestion Commerciale / Caisse / Stocks (PHP OO, PostgreSQL, Transactions SQL).
            </div>
          </div>
        `);
        break;

      case 'blueprint':
        this.appendOutput(`
          <div class="term-box">
            <h4 class="text-orange">📐 Extrait d'Architecture — Trait HasCustomStringId</h4>
            <pre style="color:#a5f3fc; font-size:0.75rem; background:rgba(0,0,0,0.5); padding:0.5rem; border-radius:4px; overflow-x:auto;">
trait HasCustomStringId {
    protected static function bootHasCustomStringId(): void {
        static::creating(function (Model $model) {
            if (empty($model->getKey())) {
                $model->{$model->getKeyName()} = (string) Str::ulid();
            }
        });
    }
}
            </pre>
            <p class="text-muted" style="margin-top:0.4rem; font-size:0.8rem;">Génère des identifiants ULID sécurisés, ordonnés chronologiquement sur 26 caractères Base32.</p>
          </div>
        `);
        break;

      case 'telemetry':
        const now = new Date();
        this.appendOutput(`
          <div class="term-box">
            <h4 class="text-cyan">📡 Télémétrie Système & Coordonnées</h4>
            <p><strong>🛰️ Localisation :</strong> Dakar, Sénégal (Lat: 14.7167° N, Lon: 17.4677° W)</p>
            <p><strong>🕒 Heure Locale :</strong> ${now.toUTCString()}</p>
            <p><strong>💻 Navigateur :</strong> ${navigator.userAgent.slice(0, 55)}...</p>
            <p><strong>🌐 Résolution :</strong> ${window.innerWidth}x${window.innerHeight} px (DPR: ${window.devicePixelRatio})</p>
            <p><strong>⚡ Statut Réseau :</strong> En ligne (Latence optimale)</p>
          </div>
        `);
        break;

      case 'contact':
        this.appendOutput(`
          <div class="term-box">
            <p><strong>📱 Téléphone / WhatsApp :</strong> <a href="tel:+221774907874" class="term-link">+221 77 490 78 74</a></p>
            <p><strong>📧 Email :</strong> <a href="mailto:bamba18dione@gmail.com" class="term-link">bamba18dione@gmail.com</a></p>
            <p><strong>🐙 GitHub :</strong> <a href="https://github.com/bamba18dione-svg" target="_blank" class="term-link">github.com/bamba18dione-svg</a></p>
            <p><strong>📍 Quartier Général :</strong> Dakar, Sénégal 🇸🇳</p>
            <p><strong>💼 Disponibilité :</strong> Ouvert aux recrutements et grands projets d'ingénierie</p>
          </div>
        `);
        break;

      case 'cv':
        this.appendOutput('<div class="term-line text-emerald">Déploiement du Curriculum Vitae officiel de Serigne Touba Mbacke Dione...</div>');
        if (typeof window.openResumeModal === 'function') {
          window.openResumeModal();
        }
        break;

      case 'hire':
      case 'sudo':
        this.appendOutput(`
          <div class="term-box term-highlight-box">
            <h4 class="text-orange">🎉 Protocole de Recrutement Activé !</h4>
            <p>Vous êtes sur le point de recruter un ingénieur d'élite : <strong>Serigne Touba Mbacke Dione</strong>.</p>
            <p>📱 Téléphone / WhatsApp direct : <a href="tel:+221774907874" class="term-link">+221 77 490 78 74</a></p>
            <p>👉 Envoyez votre proposition directement : <a href="mailto:bamba18dione@gmail.com?subject=Recrutement%20Serigne%20Touba%20Mbacke%20Dione" class="term-link">bamba18dione@gmail.com</a></p>
          </div>
        `);
        if (window.SoundFX) SoundFX.playSuccess();
        if (typeof window.launchCyberConfetti === 'function') {
          window.launchCyberConfetti();
        }
        break;

      case 'theme':
        if (['orange', 'emerald', 'cyan', 'purple'].includes(arg)) {
          if (typeof window.setPortfolioTheme === 'function') {
            window.setPortfolioTheme(arg);
            this.appendOutput(`<div class="term-line text-emerald">Fréquence spectrale ajustée : <strong>${arg.toUpperCase()}</strong></div>`);
          }
        } else {
          this.appendOutput('<div class="term-line text-muted">Usage : theme [orange|emerald|cyan|purple]</div>');
        }
        break;

      case 'matrix':
        this.runMatrixRain();
        break;

      case 'clear':
        this.output.innerHTML = '';
        break;

      default:
        this.appendOutput(`
          <div class="term-line text-danger">
            Commande invalide : "${this.escapeHTML(rawCmd)}". Tapez <span class="term-cmd-highlight">help</span> pour le guide.
          </div>
        `);
        break;
    }
  }

  runMatrixRain() {
    this.appendOutput('<div class="term-line text-emerald">[Mode Matrix STM démarré...]</div>');
    const chars = '01SERIGNETOUBAMBACKEDIONEPROMO8SONATELODC';
    let count = 0;
    this.matrixInterval = setInterval(() => {
      let line = '';
      for (let i = 0; i < 52; i++) {
        line += chars[Math.floor(Math.random() * chars.length)];
      }
      this.appendOutput(`<div class="term-matrix-line">${line}</div>`);
      this.scrollToBottom();
      count++;
      if (count > 25) {
        clearInterval(this.matrixInterval);
        this.matrixInterval = null;
        this.appendOutput('<div class="term-line text-orange">[Transmission Matrix terminée]</div>');
        this.scrollToBottom();
      }
    }, 65);
  }

  escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }
}

window.BambaTerminal = BambaTerminal;
