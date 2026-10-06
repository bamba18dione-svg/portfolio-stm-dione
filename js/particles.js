/**
 * CyberSphere & Particle Galaxy Engine v3.0
 * Renders an interactive 3D Holographic Globe, Constellation Particles, and Dakar Geo-Beacon.
 */
class ParticleNetwork {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: -1000, y: -1000, radius: 160 };
    this.primaryColor = { r: 255, g: 121, b: 0 }; // Sonatel Orange
    this.maxParticles = 55;
    this.connectionDistance = 120;
    this.animationFrameId = null;
    this.isRunning = true;

    // 3D Globe properties
    this.globeAngle = 0;
    this.globeTilt = 0.35;
    this.globeRadius = 260;
    this.globePoints = [];
    this.initGlobe();

    this.init();
  }

  setThemeColor(r, g, b) {
    this.primaryColor = { r, g, b };
  }

  initGlobe() {
    this.globePoints = [];
    const numLat = 14;
    const numLon = 24;

    for (let i = 0; i <= numLat; i++) {
      const lat = (Math.PI * i) / numLat - Math.PI / 2;
      for (let j = 0; j < numLon; j++) {
        const lon = (2 * Math.PI * j) / numLon;
        const x = Math.cos(lat) * Math.sin(lon);
        const y = Math.sin(lat);
        const z = Math.cos(lat) * Math.cos(lon);
        this.globePoints.push({ x, y, z });
      }
    }
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.isRunning = false;
        cancelAnimationFrame(this.animationFrameId);
      } else {
        this.isRunning = true;
        this.animate();
      }
    });

    this.createParticles();
    this.animate();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
    this.maxParticles = window.innerWidth < 768 ? 28 : 55;
    this.connectionDistance = window.innerWidth < 768 ? 90 : 130;
    this.globeRadius = window.innerWidth < 768 ? 160 : Math.min(this.width * 0.22, 280);
    if (this.particles.length === 0) {
      this.createParticles();
    }
  }

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        size: Math.random() * 2 + 0.8,
        baseAlpha: Math.random() * 0.4 + 0.15
      });
    }
  }

  draw3DGlobe() {
    const { r, g, b } = this.primaryColor;
    // Globe centered slightly to the right on desktop, centered on mobile
    const globeCenterX = window.innerWidth < 992 ? this.width * 0.5 : this.width * 0.72;
    const globeCenterY = window.innerWidth < 992 ? this.height * 0.38 : this.height * 0.48;

    this.globeAngle += 0.0035;

    // Subtle ambient sphere aura
    const auraGrad = this.ctx.createRadialGradient(
      globeCenterX, globeCenterY, this.globeRadius * 0.2,
      globeCenterX, globeCenterY, this.globeRadius * 1.2
    );
    auraGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.08)`);
    auraGrad.addColorStop(0.6, `rgba(${r}, ${g}, ${b}, 0.02)`);
    auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    this.ctx.fillStyle = auraGrad;
    this.ctx.beginPath();
    this.ctx.arc(globeCenterX, globeCenterY, this.globeRadius * 1.2, 0, Math.PI * 2);
    this.ctx.fill();

    // Render points in 3D rotation
    const cosA = Math.cos(this.globeAngle);
    const sinA = Math.sin(this.globeAngle);
    const cosT = Math.cos(this.globeTilt);
    const sinT = Math.sin(this.globeTilt);

    for (let i = 0; i < this.globePoints.length; i++) {
      const pt = this.globePoints[i];

      // Rotate Y
      const x1 = pt.x * cosA - pt.z * sinA;
      const z1 = pt.x * sinA + pt.z * cosA;

      // Rotate X (tilt)
      const y2 = pt.y * cosT - z1 * sinT;
      const z2 = pt.y * sinT + z1 * cosT;

      // Perspective projection
      const fov = 400;
      const scale = fov / (fov + z2 * this.globeRadius);
      const projX = globeCenterX + x1 * this.globeRadius * scale;
      const projY = globeCenterY + y2 * this.globeRadius * scale;

      // Only draw points on the front or subtle on back
      const depthAlpha = z2 > 0 ? (z2 * 0.4 + 0.1) : 0.04;
      const ptSize = (z2 > 0 ? 1.6 : 0.8) * scale;

      this.ctx.beginPath();
      this.ctx.arc(projX, projY, Math.max(ptSize, 0.5), 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${depthAlpha})`;
      this.ctx.fill();
    }

    // Outer orbital ring
    this.ctx.save();
    this.ctx.translate(globeCenterX, globeCenterY);
    this.ctx.rotate(this.globeTilt);
    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, this.globeRadius * 1.15, this.globeRadius * 0.35, 0, 0, Math.PI * 2);
    this.ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.15)`;
    this.ctx.lineWidth = 1;
    this.ctx.setLineDash([6, 10]);
    this.ctx.stroke();
    this.ctx.restore();
  }

  animate() {
    if (!this.isRunning) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    // 1. Draw 3D Globe
    this.draw3DGlobe();

    // 2. Draw Connected Particles
    const { r, g, b } = this.primaryColor;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = this.width;
      else if (p.x > this.width) p.x = 0;
      if (p.y < 0) p.y = this.height;
      else if (p.y > this.height) p.y = 0;

      // Mouse repulsion / attraction
      const dx = this.mouse.x - p.x;
      const dy = this.mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < this.mouse.radius) {
        const force = (1 - dist / this.mouse.radius) * 1.8;
        p.x -= (dx / dist) * force;
        p.y -= (dy / dist) * force;
      }

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.baseAlpha})`;
      this.ctx.fill();

      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dX = p.x - p2.x;
        const dY = p.y - p2.y;
        const dist2 = Math.sqrt(dX * dX + dY * dY);

        if (dist2 < this.connectionDistance) {
          const alpha = (1 - dist2 / this.connectionDistance) * 0.18;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          this.ctx.lineWidth = 0.75;
          this.ctx.stroke();
        }
      }
    }

    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }
}

window.ParticleNetwork = ParticleNetwork;
