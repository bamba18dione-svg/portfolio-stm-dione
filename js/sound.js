/**
 * CyberFX Engine v3.0 — Synthèse Sonore Haute Fidélité pour Serigne Touba Mbacke Dione
 * Synthétise les effets cybernétiques et le drone spatial ambiant via Web Audio API.
 */
const SoundFX = (function () {
  let audioCtx = null;
  let isMuted = false;
  let ambientOsc1 = null;
  let ambientOsc2 = null;
  let ambientGain = null;
  let ambientRunning = false;

  function getContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  return {
    init() {
      const saved = localStorage.getItem('stm_sfx_muted');
      if (saved === '1') isMuted = true;
    },

    toggleMute() {
      isMuted = !isMuted;
      localStorage.setItem('stm_sfx_muted', isMuted ? '1' : '0');
      if (isMuted && ambientRunning) {
        this.stopAmbient();
      }
      return !isMuted;
    },

    isMuted() {
      return isMuted;
    },

    playClick() {
      if (isMuted) return;
      try {
        const ctx = getContext();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1100, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.045);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.045);
      } catch (e) {}
    },

    playHover() {
      if (isMuted) return;
      try {
        const ctx = getContext();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(480, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(740, ctx.currentTime + 0.04);
        gain.gain.setValueAtTime(0.02, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.04);
      } catch (e) {}
    },

    playGlitch() {
      if (isMuted) return;
      try {
        const ctx = getContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        for (let i = 0; i < 4; i++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = i % 2 === 0 ? 'sawtooth' : 'square';
          osc.frequency.setValueAtTime(200 + Math.random() * 800, now + i * 0.015);
          gain.gain.setValueAtTime(0.03, now + i * 0.015);
          gain.gain.linearRampToValueAtTime(0.001, now + (i + 1) * 0.015);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.015);
          osc.stop(now + (i + 1) * 0.015);
        }
      } catch (e) {}
    },

    playSuccess() {
      if (isMuted) return;
      try {
        const ctx = getContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        // Majestic Cyber Major Chords
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.05);
          gain.gain.setValueAtTime(0.06, now + idx * 0.05);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.05 + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.05);
          osc.stop(now + idx * 0.05 + 0.25);
        });
      } catch (e) {}
    },

    playModalOpen() {
      if (isMuted) return;
      try {
        const ctx = getContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.16);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.16);
      } catch (e) {}
    },

    playTerminalKey() {
      if (isMuted) return;
      try {
        const ctx = getContext();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const randFreq = 800 + (Math.random() - 0.5) * 350;
        osc.frequency.setValueAtTime(randFreq, ctx.currentTime);
        gain.gain.setValueAtTime(0.018, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.025);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.025);
      } catch (e) {}
    },

    playLaserScan() {
      if (isMuted) return;
      try {
        const ctx = getContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(2400, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.12);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
      } catch (e) {}
    },

    toggleAmbient() {
      if (ambientRunning) {
        this.stopAmbient();
        return false;
      } else {
        this.startAmbient();
        return true;
      }
    },

    startAmbient() {
      if (isMuted) return;
      try {
        const ctx = getContext();
        if (!ctx) return;
        ambientOsc1 = ctx.createOscillator();
        ambientOsc2 = ctx.createOscillator();
        ambientGain = ctx.createGain();

        ambientOsc1.type = 'sine';
        ambientOsc1.frequency.setValueAtTime(108, ctx.currentTime); // Deep resonant root
        ambientOsc2.type = 'triangle';
        ambientOsc2.frequency.setValueAtTime(216, ctx.currentTime); // Octave overtone

        ambientGain.gain.setValueAtTime(0.018, ctx.currentTime);

        ambientOsc1.connect(ambientGain);
        ambientOsc2.connect(ambientGain);
        ambientGain.connect(ctx.destination);

        ambientOsc1.start();
        ambientOsc2.start();
        ambientRunning = true;
      } catch (e) {}
    },

    stopAmbient() {
      try {
        if (ambientOsc1) ambientOsc1.stop();
        if (ambientOsc2) ambientOsc2.stop();
        ambientOsc1 = null;
        ambientOsc2 = null;
        ambientRunning = false;
      } catch (e) {}
    },

    isAmbientRunning() {
      return ambientRunning;
    }
  };
})();

SoundFX.init();
