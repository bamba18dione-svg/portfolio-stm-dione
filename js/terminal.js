/**
 * Bamba Shell v2.6 — Interactive In-Browser Developer Terminal
 * Features: command history (Arrow Up/Down), Tab autocompletion, matrix effect, sound FX integration.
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
      help: 'Afficher la liste des commandes disponibles',
      whoami: 'Identité et bio de Bamba Dione',
      about: 'À propos de mon parcours et vision logicielle',
      skills: 'Consulter la matrice des compétences techniques',
      projects: 'Lister les réalisations majeures (Civic tech, Laravel, etc.)',
      odc: 'Immersion à Orange Digital Center • Sonatel Academy (Promo 8)',
      contact: 'Coordonnées directes (Email, GitHub, WhatsApp)',
      cv: 'Ouvrir le Curriculum Vitae interactif',
      matrix: 'Activer la pluie de code Matrix dans le terminal',
      theme: 'Changer le thème: theme [orange|emerald|cyan|purple]',
      hire: 'Envoyer une proposition d\'embauche ou de mission',
      clear: 'Effacer l\'historique du terminal'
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
          this.appendOutput(`<div class="term-line"><span class="term-prompt">bamba@odc-senegal:~$</span></div>`);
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
  ____                       _               ____   _                      
 | __ )   __ _  _ __ ___   | |__    __ _   |  _ \\ (_)  ___   _ __    ___  
 |  _ \\  / _\` || '_ \` _ \\  | '_ \\  / _\` |  | | | || | / _ \\ | '_ \\  / _ \\ 
 | |_) || (_| || | | | | | | |_) || (_| |  | |_| || || (_) || | | ||  __/ 
 |____/  \\__,_||_| |_| |_| |_.__/  \\__,_|  |____/ |_| \\___/ |_| |_| \\___| 
      </div>
      <div class="term-text text-muted mb-2">
        Système: <span class="text-orange">Bamba-OS v2.6 [Orange Digital Center Edition]</span> • Dakar, Sénégal<br>
        Tapez <span class="term-cmd-highlight">help</span> pour voir la liste des commandes ou explorez les projets.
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
      this.appendOutput(`<div class="term-line"><span class="term-prompt">bamba@odc-senegal:~$</span> ${val}</div>`);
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
        <span class="term-prompt">bamba@odc-senegal:~$</span>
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
      case 'about':
        this.appendOutput(`
          <div class="term-box">
            <p><strong>👤 Nom complet :</strong> Bamba Dione (Ahmadoul Khadim)</p>
            <p><strong>🚀 Spécialité :</strong> Développeur Full-Stack & Concepteur d'Architectures Web</p>
            <p><strong>🏛️ Institution :</strong> Orange Digital Center • Sonatel Academy (Promo 8), Dakar, Sénégal 🇸🇳</p>
            <p><strong>💡 Philosophie :</strong> Respect strict des invariants métier, Clean Code, Clean Architecture, découplage HTTP / Domaine, tests automatisés.</p>
            <p><strong>⚡ Points forts :</strong> Laravel 11, PHP 8+, Node.js, DDD/DTOs, ULIDs, Soft Deletes, Notifications Asynchrones multi-canaux, Docker, PostgreSQL/MySQL.</p>
          </div>
        `);
        break;

      case 'odc':
        this.appendOutput(`
          <div class="term-box">
            <h4 class="text-orange">🟠 Orange Digital Center • Sonatel Academy (Cohorte P8)</h4>
            <p>Immersion intensive dans les meilleures pratiques de développement logiciel de calibre international :</p>
            <ul>
              <li>Maîtrise approfondie du framework <strong>Laravel</strong> & écosystème PHP moderne.</li>
              <li>Pratiques avancées : <em>Form Requests, DTOs, Event-Driven Architecture, Repositories</em>.</li>
              <li>Culture d'ingénierie : Git Flow, pipelines GitLab CI/CD, conteneurisation Docker.</li>
              <li>Réalisations concrètes : Civic tech (SunuGox), système universitaire de réservation (UnivRooms), tontine collaborative (KaaY NaTT).</li>
            </ul>
          </div>
        `);
        break;

      case 'skills':
        this.appendOutput(`
          <div class="term-grid">
            <div class="term-col">
              <span class="term-cat">⚙️ BACKEND & ARCHITECTURE</span>
              • PHP 8.3 / Laravel 11<br>
              • Node.js / Express / FastRoute<br>
              • Clean Architecture / DDD / DTOs<br>
              • Invariants Métier & Transactions<br>
              • Event-Driven & Queue Workers<br>
              • APIs RESTful & Middlewares
            </div>
            <div class="term-col">
              <span class="term-cat">🎨 FRONTEND & UI/UX</span>
              • JavaScript ES6+ / TypeScript<br>
              • Blade Templating Engine<br>
              • HTML5 Sémantique & CSS3 / Flex / Grid<br>
              • Tailwind CSS & Glassmorphism<br>
              • Single Page Applications (SPA)
            </div>
            <div class="term-col">
              <span class="term-cat">🗄️ BASES DE DONNÉES & DEVOPS</span>
              • PostgreSQL & MySQL<br>
              • Eloquent ORM & Capsule Manager<br>
              • Docker & Docker Compose<br>
              • GitLab CI/CD & Pint / PHPStan<br>
              • Tests automatisés (PHPUnit)
            </div>
          </div>
        `);
        break;

      case 'projects':
        this.appendOutput(`
          <div class="term-box">
            <div class="mb-2">
              <strong class="text-cyan">1. SunuGox • Signal City Sénégal</strong><br>
              <em>Civic Tech & Gouvernance Municipale Unifiée (Laravel, Blade, MySQL, Maps)</em><br>
              Signale voirie, éclairage, salubrité, objets trouvés. 3 dashboards (Citoyen, Agent, Admin).
            </div>
            <div class="mb-2">
              <strong class="text-cyan">2. UnivRooms Enterprise</strong><br>
              <em>Réservation de Salles Universitaires (Laravel 11, Clean Architecture, ULIDs, Queues)</em><br>
              Validation form requests, invariants sans chevauchement, notifications async (WhatsApp, SMS, Mail).
            </div>
            <div class="mb-2">
              <strong class="text-cyan">3. KaaY NaTT</strong><br>
              <em>Fintech & Tontine Collaborative (Modern JS, SPA, JSON Server, Export Data)</em><br>
              Gestion des tours d'épargne, pénalités automatisées et reçus de versement.
            </div>
            <div class="mb-2">
              <strong class="text-cyan">4. Managor Pro & ERP Commercial</strong><br>
              <em>Gestion Commerciale & Stocks (PHP OO, PostgreSQL, MVC)</em><br>
              Suivi caisse, flux de réapprovisionnement, facturation et gestion du catalogue.
            </div>
          </div>
        `);
        break;

      case 'contact':
        this.appendOutput(`
          <div class="term-box">
            <p><strong>📧 Email :</strong> <a href="mailto:bamba18dione@gmail.com" class="term-link">bamba18dione@gmail.com</a></p>
            <p><strong>🐙 GitHub :</strong> <a href="https://github.com/bamba18dione-svg" target="_blank" class="term-link">github.com/bamba18dione-svg</a></p>
            <p><strong>📍 Localisation :</strong> Dakar, Sénégal 🇸🇳</p>
            <p><strong>💼 Statut :</strong> Disponible pour opportunités CDI / Freelance / Projets d'innovation</p>
          </div>
        `);
        break;

      case 'cv':
        this.appendOutput('<div class="term-line text-emerald">Ouverture du Curriculum Vitae interactif...</div>');
        if (typeof window.openResumeModal === 'function') {
          window.openResumeModal();
        }
        break;

      case 'hire':
      case 'sudo':
        if (cmd === 'sudo' && arg !== 'hire') {
          this.appendOutput('<div class="term-line text-danger">Accès refusé. Essayez "sudo hire" 😉</div>');
          return;
        }
        this.appendOutput(`
          <div class="term-box term-highlight-box">
            <h4 class="text-orange">🎉 Excellent choix de collaboration !</h4>
            <p>Bamba Dione est prêt à apporter toute son expertise en ingénierie logicielle, rigueur d'architecture et culture de tests à votre organisation.</p>
            <p>👉 Contactez-le immédiatement par email : <a href="mailto:bamba18dione@gmail.com?subject=Opportunite%20de%20recrutement%20Bamba%20Dione" class="term-link">bamba18dione@gmail.com</a></p>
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
            this.appendOutput(`<div class="term-line text-emerald">Thème modifié avec succès : <strong>${arg}</strong></div>`);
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
            Commande non reconnue : "${this.escapeHTML(rawCmd)}". Tapez <span class="term-cmd-highlight">help</span> pour la liste.
          </div>
        `);
        break;
    }
  }

  runMatrixRain() {
    this.appendOutput('<div class="term-line text-emerald">[Matrix Mode démarré — tapez n\'importe quelle touche pour stopper]</div>');
    const chars = '01ABCDEFΩΨΞλ010101BAMBATIONETOKENPROMO8ODC';
    let count = 0;
    this.matrixInterval = setInterval(() => {
      let line = '';
      for (let i = 0; i < 48; i++) {
        line += chars[Math.floor(Math.random() * chars.length)];
      }
      this.appendOutput(`<div class="term-matrix-line">${line}</div>`);
      this.scrollToBottom();
      count++;
      if (count > 25) {
        clearInterval(this.matrixInterval);
        this.matrixInterval = null;
        this.appendOutput('<div class="term-line text-orange">[Fin de la transmission Matrix]</div>');
        this.scrollToBottom();
      }
    }, 70);
  }

  escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }
}

window.BambaTerminal = BambaTerminal;
