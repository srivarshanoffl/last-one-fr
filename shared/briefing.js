/* Multiverse Crisis — Next-Level Holographic Doomsday Narrator (1 frame per Continue, no audio) */
(() => {
  'use strict';

  const currentScript = document.currentScript;
  const gameKey = currentScript ? currentScript.getAttribute('data-game') : '';
  if (!gameKey) return;

  const params = new URLSearchParams(window.location.search);
  if (params.get('skipBriefing') === '1') return;

  const baseUrl = currentScript.src.replace(/briefing\.js(\?.*)?$/, '');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const HERO_ACCENTS = {
    'spiderman': '#ef4444',
    'sangchi': '#f59e0b',
    'Loki-Game': '#10d894',
    'thor': '#38bdf8',
    'captain-america-safe-passage': '#60a5fa',
    'antman': '#ef4444',
    'black-widow-dead-frequency': '#ef4444',
    'strange': '#f59e0b',
    'hulk webescape': '#84cc16',
    'doom': '#10d894'
  };

  const HERO_BACKGROUNDS = {
    'spiderman': 'assets/bg_spiderman.jpg',
    'sangchi': 'assets/bg_sangchi.jpg',
    'Loki-Game': 'assets/bg_loki.jpg',
    'thor': 'assets/bg_thor.jpg',
    'captain-america-safe-passage': 'assets/bg_cap.jpg',
    'antman': 'assets/bg_antman.jpg',
    'black-widow-dead-frequency': 'assets/bg_widow.jpg',
    'strange': 'assets/bg_strange.jpg',
    'hulk webescape': 'assets/bg_hulk.jpg',
    'doom': 'assets/bg_doom.jpg'
  };

  // Multi-spotlight radial masks bringing ONLY each hero's outer corner elements in front of .cb-frame
  // Kept tight to the viewport corners so the narrator text & buttons remain 100% unobstructed
  const HERO_FG_MASKS = {
    'spiderman': [
      'radial-gradient(circle 16vw at 8% 14%, #000 45%, transparent 78%)',
      'radial-gradient(circle 18vw at 88% 14%, #000 45%, transparent 78%)',
      'radial-gradient(circle 18vw at 10% 84%, #000 44%, transparent 76%)',
      'radial-gradient(circle 16vw at 90% 88%, #000 44%, transparent 76%)'
    ].join(', '),
    'sangchi': [
      'radial-gradient(circle 18vw at 78% 12%, #000 48%, transparent 80%)',
      'radial-gradient(circle 20vw at 89% 82%, #000 48%, transparent 80%)',
      'radial-gradient(circle 14vw at 9% 85%, #000 45%, transparent 78%)'
    ].join(', '),
    'Loki-Game': [
      'radial-gradient(circle 15vw at 9% 14%, #000 48%, transparent 80%)',
      'radial-gradient(circle 16vw at 88% 85%, #000 46%, transparent 78%)'
    ].join(', '),
    'thor': [
      'radial-gradient(circle 22vw at 15% 62%, #000 48%, transparent 80%)',
      'radial-gradient(circle 20vw at 84% 72%, #000 48%, transparent 80%)',
      'radial-gradient(circle 14vw at 88% 18%, #000 46%, transparent 78%)'
    ].join(', '),
    'captain-america-safe-passage': [
      'radial-gradient(circle 16vw at 10% 14%, #000 48%, transparent 80%)',
      'radial-gradient(circle 22vw at 16% 74%, #000 48%, transparent 80%)',
      'radial-gradient(circle 17vw at 88% 58%, #000 46%, transparent 78%)'
    ].join(', '),
    'antman': [
      'radial-gradient(circle 15vw at 9% 14%, #000 48%, transparent 80%)',
      'radial-gradient(circle 16vw at 9% 79%, #000 48%, transparent 80%)'
    ].join(', '),
    'black-widow-dead-frequency': [
      'radial-gradient(circle 15vw at 9% 16%, #000 48%, transparent 80%)',
      'radial-gradient(circle 16vw at 89% 87%, #000 48%, transparent 80%)',
      'radial-gradient(circle 13vw at 9% 87%, #000 45%, transparent 78%)'
    ].join(', '),
    'strange': [
      'radial-gradient(circle 15vw at 10% 16%, #000 48%, transparent 80%)',
      'radial-gradient(circle 18vw at 89% 85%, #000 48%, transparent 80%)',
      'radial-gradient(circle 15vw at 90% 14%, #000 46%, transparent 78%)'
    ].join(', '),
    'hulk webescape': [
      'radial-gradient(circle 17vw at 12% 16%, #000 48%, transparent 80%)',
      'radial-gradient(circle 13vw at 90% 87%, #000 46%, transparent 78%)'
    ].join(', '),
    'doom': [
      'radial-gradient(circle 15vw at 9% 16%, #000 48%, transparent 80%)',
      'radial-gradient(circle 19vw at 88% 18%, #000 48%, transparent 80%)',
      'radial-gradient(circle 18vw at 86% 85%, #000 46%, transparent 78%)'
    ].join(', ')
  };

  if (!document.querySelector('link[data-comic-briefing-css]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = baseUrl + 'briefing.css';
    link.setAttribute('data-comic-briefing-css', '1');
    document.head.appendChild(link);
  }

  const root = document.createElement('div');
  root.id = 'comic-briefing-root';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', 'Mission Comic Briefing');

  const mountRoot = () => {
    if (!document.getElementById('comic-briefing-root') && document.body) {
      document.body.appendChild(root);
    }
  };
  if (document.body) {
    mountRoot();
  } else {
    document.addEventListener('DOMContentLoaded', mountRoot);
  }

  const frameUrls = [1, 2, 3, 4].map((n) => baseUrl + 'assets/narrator_f' + n + '.jpg');
  frameUrls.forEach((url) => {
    const img = new Image();
    img.src = url;
  });

  function setNarratorFrame(portraitEl, frameIdx) {
    const idx = ((frameIdx % frameUrls.length) + frameUrls.length) % frameUrls.length;
    portraitEl.src = frameUrls[idx];
  }

  function buildRuneSvg() {
    return `
      <svg class="cb-rune-ring" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="92" stroke="#10d894" stroke-width="1.2" stroke-dasharray="6 4"/>
        <circle cx="100" cy="100" r="76" stroke="#22c55e" stroke-width="1"/>
        <polygon points="100,12 176,56 176,144 100,188 24,144 24,56" stroke="#10d894" stroke-width="1.1"/>
        <polygon points="100,24 166,138 34,138" stroke="#6ee7b7" stroke-width="0.9"/>
        <polygon points="100,176 166,62 34,62" stroke="#6ee7b7" stroke-width="0.9"/>
      </svg>
    `;
  }

  function initVfxCanvas(canvas, heroKey, accent) {
    if (!canvas || reducedMotion) {
      return { triggerBolt() {}, destroy() {} };
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return { triggerBolt() {}, destroy() {} };

    let rafId = null;
    let width = 0;
    let height = 0;
    let mouseX = 0.5;
    let mouseY = 0.4;
    let camX = 0.5;
    let camY = 0.4;
    let t = 0;
    const bolts = [];
    const shockwaves = [];

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e) => {
      mouseX = e.clientX / Math.max(1, width);
      mouseY = e.clientY / Math.max(1, height);
    };
    window.addEventListener('mousemove', onMouseMove);

    const stars = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.4,
      depth: 0.3 + Math.random() * 0.9,
      alpha: 0.2 + Math.random() * 0.55,
      twinkle: Math.random() * Math.PI * 2
    }));

    const embers = Array.from({ length: 30 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.4,
      vy: -(0.3 + Math.random() * 0.75),
      vx: (Math.random() - 0.5) * 0.35,
      alpha: 0.2 + Math.random() * 0.5
    }));

    // Jagged Doomsday Incursion Sky Rift points
    const riftPts = Array.from({ length: 14 }, (_, i) => ({
      u: i / 13,
      dy: (Math.sin(i * 1.7) * 0.04) + (i % 2 === 0 ? -0.02 : 0.025)
    }));

    function spawnBolt(color) {
      const startX = Math.random() * width;
      const points = [{ x: startX, y: 0 }];
      let x = startX;
      const steps = 7;
      for (let i = 1; i <= steps; i++) {
        x += (Math.random() - 0.5) * 95;
        points.push({ x, y: (height / steps) * i });
      }
      bolts.push({ points, life: 1, color: color || '#6ee7b7' });
    }

    function triggerBolt() {
      if (heroKey === 'thor' || heroKey === 'doom' || heroKey === 'Loki-Game') {
        spawnBolt(heroKey === 'thor' ? '#38bdf8' : '#6ee7b7');
      } else {
        shockwaves.push({
          x: width * 0.5,
          y: height * 0.5,
          r: 30,
          maxR: Math.max(width, height) * 0.6,
          life: 1,
          color: accent
        });
      }
    }

    function drawIncursionRift(offsetX, offsetY) {
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < riftPts.length; i++) {
        const px = riftPts[i].u * width - offsetX * 0.2;
        const py = height * (0.14 + riftPts[i].dy) + Math.sin(t * 1.6 + i) * 4 - offsetY * 0.2;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.24)';
      ctx.lineWidth = 5;
      ctx.shadowColor = '#a855f7';
      ctx.shadowBlur = 22;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(16, 216, 148, 0.34)';
      ctx.lineWidth = 1.6;
      ctx.shadowColor = '#10d894';
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.restore();
    }

    function drawHeroPower(cx, cy, offsetX, offsetY) {
      ctx.save();
      if (heroKey === 'spiderman') {
        // Drifting lime-emerald energy wisps matching the diagonal green streaks in bg_spiderman.jpg
        for (let i = 0; i < 3; i++) {
          const prog = (t * 0.28 + i / 3) % 1;
          const sx = width * (0.45 + prog * 0.55);
          const sy = height * (0.98 - prog * 0.48) + Math.sin(prog * 8 + t) * 14;
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, 48);
          grad.addColorStop(0, 'rgba(132, 204, 22, 0.42)');
          grad.addColorStop(0.5, 'rgba(34, 197, 94, 0.16)');
          grad.addColorStop(1, 'rgba(34, 197, 94, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(sx, sy, 48, 0, Math.PI * 2);
          ctx.fill();
        }
        // Subtle atmospheric green mist across the rooftops
        const mistGrad = ctx.createRadialGradient(
          width * 0.5 - offsetX * 0.5,
          height * 0.55 - offsetY * 0.5,
          20,
          width * 0.5,
          height * 0.55,
          Math.max(width, height) * 0.45
        );
        mistGrad.addColorStop(0, 'rgba(34, 197, 94, 0.09)');
        mistGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = mistGrad;
        ctx.fillRect(0, 0, width, height);
      } else if (heroKey === 'sangchi') {
        // 10 orbiting golden/magenta Ten Rings
        for (let i = 0; i < 10; i++) {
          const a = t * 0.9 + (i * Math.PI * 2) / 10;
          const rx = cx + Math.cos(a) * (width * 0.34);
          const ry = cy + Math.sin(a * 2) * (height * 0.16);
          ctx.beginPath();
          ctx.arc(rx, ry, 18, 0, Math.PI * 2);
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(250, 204, 21, 0.34)' : 'rgba(236, 72, 153, 0.34)';
          ctx.lineWidth = 2.4;
          ctx.stroke();
        }
      } else if (heroKey === 'Loki-Game') {
        // Branching Sacred Timeline threads
        for (let b = -2; b <= 2; b++) {
          ctx.beginPath();
          for (let x = 0; x <= width; x += 40) {
            const y = cy + b * 46 + Math.sin(x * 0.008 + t * 1.4 + b) * 32;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = b === 0 ? 'rgba(234, 179, 8, 0.3)' : 'rgba(16, 216, 148, 0.22)';
          ctx.lineWidth = b === 0 ? 2.2 : 1.3;
          ctx.stroke();
        }
      } else if (heroKey === 'thor') {
        // Bifrost shimmer columns + ambient lightning
        const cols = [0.14, 0.86];
        cols.forEach((u) => {
          const grad = ctx.createLinearGradient(width * u, 0, width * u, height);
          grad.addColorStop(0, 'rgba(6, 182, 212, 0.16)');
          grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.05)');
          grad.addColorStop(1, 'rgba(6, 182, 212, 0.16)');
          ctx.fillStyle = grad;
          ctx.fillRect(width * u - 18, 0, 36, height);
        });
        if (Math.random() < 0.025) spawnBolt('#38bdf8');
      } else if (heroKey === 'captain-america-safe-passage') {
        // Expanding Vibranium shield rings
        for (let i = 0; i < 3; i++) {
          const phase = (t * 0.35 + i / 3) % 1;
          ctx.beginPath();
          ctx.arc(cx, cy, 80 + phase * 380, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(96, 165, 250, ${(1 - phase) * 0.28})`;
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }
      } else if (heroKey === 'antman') {
        // Shrinking / expanding Pym quantum rings
        for (let i = 0; i < 4; i++) {
          const s = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.4);
          ctx.beginPath();
          ctx.arc(cx, cy, 60 + s * 280, 0, Math.PI * 2);
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(239, 68, 68, 0.26)' : 'rgba(56, 189, 248, 0.24)';
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
      } else if (heroKey === 'black-widow-dead-frequency') {
        // Dual Dead Frequency oscilloscope waves
        for (let wIdx = 0; wIdx < 2; wIdx++) {
          ctx.beginPath();
          for (let x = 0; x <= width; x += 20) {
            const y = (wIdx === 0 ? height * 0.22 : height * 0.82) + Math.sin(x * 0.02 + t * (3 + wIdx)) * 22;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = 'rgba(249, 115, 22, 0.28)';
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
      } else if (heroKey === 'strange') {
        // Spinning Eldritch Sling-Ring Mandala
        ctx.translate(cx, cy);
        ctx.rotate(t * 0.35);
        const r = Math.min(width, height) * 0.44;
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.22)';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(-r * 0.7, -r * 0.7, r * 1.4, r * 1.4);
        ctx.rotate(Math.PI / 4);
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.28)';
        ctx.strokeRect(-r * 0.7, -r * 0.7, r * 1.4, r * 1.4);
      } else if (heroKey === 'hulk webescape') {
        // Gamma seismic shockwave pulses
        for (let i = 0; i < 3; i++) {
          const phase = (t * 0.45 + i / 3) % 1;
          ctx.beginPath();
          ctx.arc(cx, cy, 100 + phase * 360, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(34, 197, 94, ${(1 - phase) * 0.32})`;
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      } else {
        // Doctor Doom: Hooded Mask Eye-Flares, Latverian Banner Sigil & Castle Plasma Lightning
        if (Math.random() < 0.08) spawnBolt('#10d894');
        if (Math.random() < 0.03) spawnBolt('#facc15');

        // 1. Top-Right Hooded Mask Emerald Eye-Flares & Arcane Aura
        const maskX = width * 0.855;
        const maskY = height * 0.205;
        const eyePulse = 0.55 + Math.sin(t * 4.2) * 0.35;
        for (const dx of [-24, 24]) {
          const gEye = ctx.createRadialGradient(maskX + dx, maskY, 1, maskX + dx, maskY, 26);
          gEye.addColorStop(0, `rgba(110, 255, 180, ${eyePulse * 0.85})`);
          gEye.addColorStop(0.4, `rgba(16, 216, 148, ${eyePulse * 0.35})`);
          gEye.addColorStop(1, 'rgba(16, 216, 148, 0)');
          ctx.fillStyle = gEye;
          ctx.beginPath();
          ctx.arc(maskX + dx, maskY, 26, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2. Top-Left Latverian Banner Rotating Arcane Crest Ring
        const banX = width * 0.105;
        const banY = height * 0.23;
        ctx.save();
        ctx.translate(banX, banY);
        ctx.rotate(-t * 0.45);
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.28)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, 58, 0, Math.PI * 2);
        ctx.stroke();
        ctx.rotate(t * 0.9);
        ctx.strokeStyle = 'rgba(16, 216, 148, 0.35)';
        ctx.setLineDash([4, 8]);
        ctx.beginPath();
        ctx.arc(0, 0, 44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // 3. Bottom-Right Castle Doom Lightning Surge & Rising Plasma Embers
        const castX = width * 0.88;
        const castY = height * 0.74;
        const stormGlow = 0.25 + Math.max(0, Math.sin(t * 5.8)) * 0.4;
        const gCast = ctx.createRadialGradient(castX, castY, 8, castX, castY, 130);
        gCast.addColorStop(0, `rgba(52, 211, 153, ${stormGlow})`);
        gCast.addColorStop(1, 'rgba(16, 216, 148, 0)');
        ctx.fillStyle = gCast;
        ctx.beginPath();
        ctx.arc(castX, castY, 130, 0, Math.PI * 2);
        ctx.fill();

        // Rising emerald & gold arcane embers along bottom edges
        for (let i = 0; i < 10; i++) {
          const ex = (i < 5 ? width * (0.04 + i * 0.06) : width * (0.68 + (i - 5) * 0.06)) + Math.sin(t * 2 + i) * 14;
          const ey = height - ((t * 48 + i * 37) % (height * 0.34));
          const ea = 0.25 + ((Math.sin(t * 4 + i * 1.7) + 1) * 0.25);
          ctx.fillStyle = i % 3 === 0 ? `rgba(250, 204, 21, ${ea})` : `rgba(52, 211, 153, ${ea})`;
          ctx.beginPath();
          ctx.arc(ex, ey, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    function tick() {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);
      camX += (mouseX - camX) * 0.04;
      camY += (mouseY - camY) * 0.04;
      const offsetX = (camX - 0.5) * 30;
      const offsetY = (camY - 0.5) * 22;

      if (!HERO_BACKGROUNDS[heroKey]) {
        drawIncursionRift(offsetX, offsetY);
      }

      // Rotating Doomsday Incursion Portal Rings
      const cx = width * 0.5 - offsetX * 0.35;
      const cy = height * 0.48 - offsetY * 0.35;
      const maxR = Math.min(width, height) * 0.48;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.11);
      ctx.strokeStyle = 'rgba(16, 216, 148, 0.14)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, maxR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(-t * 0.23);
      ctx.strokeStyle = 'rgba(110, 231, 183, 0.1)';
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, maxR * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      drawHeroPower(cx, cy, offsetX, offsetY);

      // Parallax Starfield
      for (const s of stars) {
        s.twinkle += 0.025;
        const sx = ((s.x * width) - offsetX * s.depth + width) % width;
        const sy = ((s.y * height) - offsetY * s.depth + height) % height;
        const a = s.alpha * (0.65 + 0.35 * Math.sin(s.twinkle));
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(209, 250, 229, ${a})`;
        ctx.fill();
      }

      // Velocity-aligned plasma spark streaks (no simple round dots)
      for (const p of embers) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.atan2(p.vy, p.vx));
        const len = 8 + p.r * 5;
        const grad = ctx.createLinearGradient(-len, 0, len, 0);
        grad.addColorStop(0, 'rgba(16, 216, 148, 0)');
        grad.addColorStop(0.5, `rgba(110, 231, 183, ${p.alpha})`);
        grad.addColorStop(1, 'rgba(236, 253, 245, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-len, 0);
        ctx.lineTo(len, 0);
        ctx.stroke();
        ctx.restore();
      }

      // Burst Shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.r += 14;
        sw.life -= 0.04;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.strokeStyle = sw.color;
        ctx.globalAlpha = Math.max(0, sw.life * 0.5);
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.globalAlpha = 1;
        if (sw.life <= 0) shockwaves.splice(i, 1);
      }

      // Lightning Bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        ctx.beginPath();
        ctx.moveTo(b.points[0].x, b.points[0].y);
        for (let j = 1; j < b.points.length; j++) {
          ctx.lineTo(b.points[j].x, b.points[j].y);
        }
        ctx.strokeStyle = b.color;
        ctx.globalAlpha = Math.max(0, b.life * 0.75);
        ctx.lineWidth = 2.4;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 14;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;

        b.life -= 0.06;
        if (b.life <= 0) bolts.splice(i, 1);
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    return {
      triggerBolt,
      destroy() {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        window.removeEventListener('mousemove', onMouseMove);
      }
    };
  }

  function initForegroundVfx(canvas, heroKey, accent) {
    if (!canvas || reducedMotion) return { triggerSurge() {}, destroy() {} };
    const ctx = canvas.getContext('2d');
    if (!ctx) return { triggerSurge() {}, destroy() {} };

    let rafId = null;
    let width = 0;
    let height = 0;
    let t = 0;
    let surge = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Foreground 4-point anamorphic lens-flare glints & energy streaks (no plain round dots)
    const fgFlares = Array.from({ length: 12 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 10 + Math.random() * 18,
      vx: -0.55 - Math.random() * 0.75,
      vy: -0.35 - Math.random() * 0.55,
      alpha: 0.25 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2
    }));

    function drawAnamorphicFlare(x, y, size, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalCompositeOperation = 'lighter';

      // Horizontal anamorphic streak
      const hGrad = ctx.createLinearGradient(-size * 2.4, 0, size * 2.4, 0);
      hGrad.addColorStop(0, 'rgba(34, 197, 94, 0)');
      hGrad.addColorStop(0.5, `rgba(190, 242, 100, ${alpha})`);
      hGrad.addColorStop(1, 'rgba(34, 197, 94, 0)');
      ctx.fillStyle = hGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 2.4, 1.3, 0, 0, Math.PI * 2);
      ctx.fill();

      // Vertical cross-flare
      const vGrad = ctx.createLinearGradient(0, -size, 0, size);
      vGrad.addColorStop(0, 'rgba(34, 197, 94, 0)');
      vGrad.addColorStop(0.5, `rgba(163, 230, 53, ${alpha * 0.8})`);
      vGrad.addColorStop(1, 'rgba(34, 197, 94, 0)');
      ctx.fillStyle = vGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 1.1, size, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawElectricMicroArc(x0, y0, x1, y1, col) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      const steps = 6;
      for (let i = 1; i < steps; i++) {
        const u = i / steps;
        const px = x0 + (x1 - x0) * u + (Math.random() - 0.5) * 18;
        const py = y0 + (y1 - y0) * u + (Math.random() - 0.5) * 18;
        ctx.lineTo(px, py);
      }
      ctx.lineTo(x1, y1);
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.5;
      ctx.shadowColor = '#84cc16';
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.restore();
    }

    function drawTracedRay(x0, y0, cx1, cy1, x1, y1, progress, coreCol, glowCol) {
      const segs = 18;
      const head = progress;
      const tail = Math.max(0, head - 0.28);
      if (head <= 0 || tail >= 1) return;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Organic jagged plasma ribbon (tapered segments, no rigid stick or round ball)
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < segs; i++) {
          const u0 = tail + (head - tail) * (i / segs);
          const u1 = tail + (head - tail) * ((i + 1) / segs);
          const fade = Math.pow(i / segs, 1.6);

          const inv0 = 1 - u0;
          const inv1 = 1 - u1;
          const jx0 = i === 0 ? 0 : Math.sin(u0 * 38 + t * 14) * (pass === 0 ? 5 : 2.5);
          const jy0 = i === 0 ? 0 : Math.cos(u0 * 31 - t * 12) * (pass === 0 ? 5 : 2.5);
          const jx1 = Math.sin(u1 * 38 + t * 14) * (pass === 0 ? 5 : 2.5);
          const jy1 = Math.cos(u1 * 31 - t * 12) * (pass === 0 ? 5 : 2.5);

          const px0 = inv0 * inv0 * x0 + 2 * inv0 * u0 * cx1 + u0 * u0 * x1 + jx0;
          const py0 = inv0 * inv0 * y0 + 2 * inv0 * u0 * cy1 + u0 * u0 * y1 + jy0;
          const px1 = inv1 * inv1 * x0 + 2 * inv1 * u1 * cx1 + u1 * u1 * x1 + jx1;
          const py1 = inv1 * inv1 * y0 + 2 * inv1 * u1 * cy1 + u1 * u1 * y1 + jy1;

          ctx.beginPath();
          ctx.moveTo(px0, py0);
          ctx.lineTo(px1, py1);
          ctx.globalAlpha = fade * (pass === 0 ? 0.45 : 0.95);
          ctx.strokeStyle = pass === 0 ? glowCol : coreCol;
          ctx.lineWidth = (pass === 0 ? 5.5 : 1.5) * (0.35 + fade * 0.65);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      // Sharp anamorphic 4-point flare at the leading tip (no round ball)
      const invH = 1 - head;
      const hx = invH * invH * x0 + 2 * invH * head * cx1 + head * head * x1;
      const hy = invH * invH * y0 + 2 * invH * head * cy1 + head * head * y1;
      ctx.globalAlpha = 1;
      drawAnamorphicFlare(hx, hy, 14 + surge * 8, 0.85);
      ctx.restore();
    }

    function tick() {
      t += 0.016;
      surge = Math.max(0, surge - 0.025);
      ctx.clearRect(0, 0, width, height);

      if (heroKey === 'spiderman') {
        // Trace 1: Bottom-right green energy ray sweeping IN FRONT of the bottom-right card edge
        const p1 = (t * 0.42) % 1.25;
        drawTracedRay(
          width * 0.46, height * 0.99,
          width * 0.74, height * 0.86,
          width * 1.01, height * 0.52,
          Math.min(1, p1),
          'rgba(163, 230, 53, 0.92)',
          'rgba(34, 197, 94, 0.45)'
        );

        // Trace 2: Top-left diagonal green web ray streaking IN FRONT of the top-left corner
        const p2 = ((t * 0.36) + 0.55) % 1.25;
        drawTracedRay(
          width * 0.0, height * 0.22,
          width * 0.16, height * 0.10,
          width * 0.34, height * 0.0,
          Math.min(1, p2),
          'rgba(132, 204, 22, 0.9)',
          'rgba(16, 185, 129, 0.42)'
        );

        // Trace 3: Right-edge vertical web energy pulse
        const p3 = ((t * 0.31) + 0.2) % 1.25;
        drawTracedRay(
          width * 0.88, height * 0.0,
          width * 0.93, height * 0.24,
          width * 1.0, height * 0.48,
          Math.min(1, p3),
          'rgba(74, 222, 128, 0.85)',
          'rgba(22, 163, 74, 0.38)'
        );

        // Crackling electric micro-arcs along the corner webs
        if (Math.random() < 0.22) {
          drawElectricMicroArc(width * 0.02, height * 0.04, width * 0.14, height * 0.14, 'rgba(190, 242, 100, 0.75)');
        }
        if (Math.random() < 0.22) {
          drawElectricMicroArc(width * 0.84, height * 0.86, width * 0.98, height * 0.72, 'rgba(132, 204, 22, 0.75)');
        }
      } else if (heroKey === 'sangchi') {
        // Golden Ten Rings energy sweep along top-right & dragon chi mist
        const p1 = (t * 0.35) % 1.25;
        drawTracedRay(width * 0.45, height * 0.18, width * 0.72, height * 0.04, width * 0.96, height * 0.32, Math.min(1, p1), 'rgba(253, 224, 71, 0.92)', 'rgba(245, 158, 11, 0.45)');
      } else if (heroKey === 'Loki-Game') {
        // Loki emerald-gold magic wisps & scepter flare
        const p1 = (t * 0.34) % 1.25;
        drawTracedRay(width * 0.02, height * 0.92, width * 0.45, height * 0.86, width * 0.88, height * 0.62, Math.min(1, p1), 'rgba(74, 222, 128, 0.92)', 'rgba(16, 216, 148, 0.45)');
        const p2 = ((t * 0.3) + 0.5) % 1.25;
        drawTracedRay(width * 0.52, height * 0.04, width * 0.88, height * 0.12, width * 0.98, height * 0.46, Math.min(1, p2), 'rgba(163, 230, 53, 0.88)', 'rgba(234, 179, 8, 0.4)');
      } else if (heroKey === 'thor') {
        // Mjolnir electric cyan lightning arcs from top-left hammer & bottom-right
        if (Math.random() < 0.34) {
          drawElectricMicroArc(width * 0.12, height * 0.16, width * 0.36, height * 0.06, 'rgba(125, 211, 252, 0.92)');
        }
        if (Math.random() < 0.28) {
          drawElectricMicroArc(width * 0.72, height * 0.94, width * 0.96, height * 0.72, 'rgba(56, 189, 248, 0.88)');
        }
        const p1 = (t * 0.44) % 1.25;
        drawTracedRay(width * 0.1, height * 0.14, width * 0.24, height * 0.04, width * 0.46, height * 0.03, Math.min(1, p1), 'rgba(186, 230, 253, 0.95)', 'rgba(56, 189, 248, 0.5)');
      } else if (heroKey === 'captain-america-safe-passage') {
        // Vibranium shield rim energy & starlight flares
        const p1 = (t * 0.36) % 1.25;
        drawTracedRay(width * 0.76, height * 0.06, width * 0.82, height * 0.28, width * 0.98, height * 0.38, Math.min(1, p1), 'rgba(147, 197, 253, 0.92)', 'rgba(34, 197, 94, 0.42)');
      } else if (heroKey === 'antman') {
        // Pym particle red-emerald conduit pulse from bottom-left canister
        const p1 = (t * 0.4) % 1.25;
        drawTracedRay(width * 0.06, height * 0.82, width * 0.18, height * 0.94, width * 0.48, height * 0.96, Math.min(1, p1), 'rgba(248, 113, 113, 0.9)', 'rgba(34, 197, 94, 0.45)');
      } else if (heroKey === 'black-widow-dead-frequency') {
        // Crimson Widow Bite & shattered-glass sparks
        const p1 = (t * 0.42) % 1.25;
        drawTracedRay(width * 0.68, height * 0.96, width * 0.82, height * 0.82, width * 0.96, height * 0.64, Math.min(1, p1), 'rgba(248, 113, 113, 0.92)', 'rgba(239, 68, 68, 0.48)');
      } else if (heroKey === 'strange') {
        // Golden Eldritch Sling-Ring & Eye of Agamotto time sparks
        const p1 = (t * 0.34) % 1.25;
        drawTracedRay(width * 0.12, height * 0.24, width * 0.08, height * 0.64, width * 0.38, height * 0.94, Math.min(1, p1), 'rgba(253, 224, 71, 0.92)', 'rgba(245, 158, 11, 0.48)');
        const p2 = ((t * 0.32) + 0.5) % 1.25;
        drawTracedRay(width * 0.68, height * 0.94, width * 0.9, height * 0.86, width * 0.96, height * 0.56, Math.min(1, p2), 'rgba(251, 191, 36, 0.92)', 'rgba(16, 216, 148, 0.42)');
      } else if (heroKey === 'hulk webescape') {
        // Gamma fissure lightning radiating from top-left Hulk fist
        if (Math.random() < 0.3) {
          drawElectricMicroArc(width * 0.16, height * 0.24, width * 0.42, height * 0.06, 'rgba(163, 230, 53, 0.9)');
        }
        const p1 = (t * 0.4) % 1.25;
        drawTracedRay(width * 0.18, height * 0.24, width * 0.08, height * 0.56, width * 0.22, height * 0.92, Math.min(1, p1), 'rgba(190, 242, 100, 0.95)', 'rgba(34, 197, 94, 0.5)');
      }

      // Foreground 4-point anamorphic lens-flare glints passing IN FRONT of the card
      for (const f of fgFlares) {
        f.x += f.vx * (1 + surge * 1.4);
        f.y += f.vy * (1 + surge * 1.4);
        if (f.y < -30) { f.y = height + 30; f.x = Math.random() * width; }
        if (f.x < -30) { f.x = width + 30; f.y = Math.random() * height; }

        const pulse = 0.55 + 0.45 * Math.sin(t * 3.2 + f.phase);
        drawAnamorphicFlare(f.x, f.y, f.size * pulse * (1 + surge * 0.5), f.alpha * pulse + surge * 0.2);
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    return {
      triggerSurge() { surge = 1; },
      destroy() {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      }
    };
  }

  function getPhaseLabel(missionNumber) {
    const n = parseInt(missionNumber, 10) || 1;
    if (n <= 3) return 'INCURSION · PHASE 1/4';
    if (n <= 6) return 'INCURSION · PHASE 2/4';
    if (n <= 9) return 'INCURSION · PHASE 3/4';
    return 'DOOMSDAY · PHASE 4/4';
  }

  function renderBriefing() {
    const allScripts = window.BRIEFING_SCRIPTS || {};
    const mission = allScripts[gameKey];
    if (!mission || !Array.isArray(mission.panels) || mission.panels.length === 0) {
      root.remove();
      return;
    }

    const accent = HERO_ACCENTS[gameKey] || '#10d894';
    const bgAsset = HERO_BACKGROUNDS[gameKey];
    const fgMask = HERO_FG_MASKS[gameKey];
    let index = 0;
    const total = mission.panels.length;
    let typeTimer = null;
    let isTyping = false;
    let currentFullText = '';

    const bgLayerHtml = bgAsset
      ? `<div class="cb-bg-layer" id="cb-bg-layer" style="background-image: url('${baseUrl}${bgAsset}')"></div>`
      : '';
    const fgCutoutHtml = bgAsset && fgMask
      ? `<div class="cb-fg-cutout" style="--cb-accent: ${accent}; background-image: url('${baseUrl}${bgAsset}'); -webkit-mask-image: ${fgMask}; mask-image: ${fgMask};"></div>`
      : '';

    root.innerHTML = `
      ${bgLayerHtml}
      <canvas id="cb-vfx-canvas" aria-hidden="true"></canvas>
      <div class="cb-frame" id="cb-frame" style="--cb-accent: ${accent}">
        <span class="cb-corner tl" aria-hidden="true"></span>
        <span class="cb-corner tr" aria-hidden="true"></span>
        <span class="cb-corner bl" aria-hidden="true"></span>
        <span class="cb-corner br" aria-hidden="true"></span>
        <div class="cb-topbar">
          <div class="cb-issue-tag">
            <span>MISSION ${mission.missionNumber} · ${mission.hero}</span>
          </div>
          <div class="cb-telemetry">${getPhaseLabel(mission.missionNumber)}</div>
          <div class="cb-progress" aria-label="Briefing progress"></div>
        </div>
        <div class="cb-stage">
          <div class="cb-portrait-panel" id="cb-portrait-panel">
            ${buildRuneSvg()}
            <img class="cb-portrait-img" id="cb-portrait" alt="Comic Narrator" />
          </div>
          <div class="cb-story-col">
            <div class="cb-caption-box" id="cb-caption"></div>
            <div class="cb-speech-bubble">
              <h2 class="cb-panel-heading" id="cb-heading"></h2>
              <p class="cb-dialogue" id="cb-dialogue"></p>
            </div>
            <div class="cb-controls">
              <span class="cb-script-note" id="cb-step-label"></span>
              <div class="cb-btn-group">
                <button type="button" class="cb-btn cb-btn-secondary" id="cb-prev-btn">← BACK</button>
                <button type="button" class="cb-btn cb-btn-primary" id="cb-next-btn">NEXT →</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <canvas id="cb-fg-canvas" aria-hidden="true"></canvas>
      ${fgCutoutHtml}
    `;

    if (bgAsset) {
      root.classList.add('has-custom-bg');
    }
    const bgLayerEl = root.querySelector('#cb-bg-layer');
    const vfx = initVfxCanvas(root.querySelector('#cb-vfx-canvas'), gameKey, accent);
    const fgVfx = initForegroundVfx(root.querySelector('#cb-fg-canvas'), gameKey, accent);
    const frameEl = root.querySelector('#cb-frame');
    const progressEl = root.querySelector('.cb-progress');
    const portraitPanel = root.querySelector('#cb-portrait-panel');
    const portraitEl = root.querySelector('#cb-portrait');
    const captionEl = root.querySelector('#cb-caption');
    const headingEl = root.querySelector('#cb-heading');
    const dialogueEl = root.querySelector('#cb-dialogue');
    const stepLabelEl = root.querySelector('#cb-step-label');
    const prevBtn = root.querySelector('#cb-prev-btn');
    const nextBtn = root.querySelector('#cb-next-btn');

    if (!reducedMotion) {
      frameEl.addEventListener('mousemove', (e) => {
        const rect = frameEl.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        frameEl.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        frameEl.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      });
    }

    for (let i = 0; i < total; i++) {
      const pip = document.createElement('span');
      pip.className = 'cb-pip';
      progressEl.appendChild(pip);
    }
    const pips = [...progressEl.querySelectorAll('.cb-pip')];

    function stopTyping() {
      if (typeTimer) {
        clearInterval(typeTimer);
        typeTimer = null;
      }
      isTyping = false;
      dialogueEl.textContent = currentFullText;
    }

    function startTyping(text) {
      stopTyping();
      currentFullText = text || '';
      if (reducedMotion || !currentFullText) {
        dialogueEl.textContent = currentFullText;
        return;
      }
      dialogueEl.textContent = '';
      isTyping = true;
      let pos = 0;
      typeTimer = setInterval(() => {
        pos += 2;
        dialogueEl.textContent = currentFullText.slice(0, pos);
        if (pos >= currentFullText.length) {
          stopTyping();
        }
      }, 16);
    }

    function triggerImpactEffects() {
      portraitPanel.classList.remove('is-flash');
      void portraitPanel.offsetWidth;
      portraitPanel.classList.add('is-flash');
      vfx.triggerBolt();
      fgVfx.triggerSurge();
    }

    function updatePanel() {
      const panel = mission.panels[index];
      setNarratorFrame(portraitEl, index);
      captionEl.textContent = panel.caption || panel.badge || '';
      headingEl.textContent = panel.heading || '';
      stepLabelEl.textContent = `${panel.badge || 'BRIEFING'} · PANEL ${index + 1} / ${total}`;

      pips.forEach((pip, i) => {
        pip.classList.toggle('is-active', i === index);
      });

      prevBtn.disabled = index === 0;
      nextBtn.textContent = index === total - 1 ? 'START MISSION →' : 'NEXT →';

      triggerImpactEffects();
      startTyping(panel.dialogue || '');
    }

    function closeBriefing() {
      stopTyping();
      vfx.destroy();
      fgVfx.destroy();
      window.removeEventListener('keydown', onKeyDown, true);
      root.classList.add('is-closing');
      setTimeout(() => {
        root.remove();
      }, 280);
    }

    function handleAdvance() {
      if (isTyping) {
        stopTyping();
        return;
      }
      if (index < total - 1) {
        index++;
        updatePanel();
      } else {
        closeBriefing();
      }
    }

    function onKeyDown(e) {
      if (!document.getElementById('comic-briefing-root')) return;
      if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        handleAdvance();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        if (index > 0) {
          index--;
          updatePanel();
        }
      }
    }

    prevBtn.addEventListener('click', () => {
      if (index > 0) {
        index--;
        updatePanel();
      }
    });

    nextBtn.addEventListener('click', handleAdvance);

    window.addEventListener('keydown', onKeyDown, true);
    updatePanel();
  }

  if (window.BRIEFING_SCRIPTS) {
    renderBriefing();
  } else {
    const scriptTag = document.createElement('script');
    scriptTag.src = baseUrl + 'scripts.js';
    scriptTag.onload = renderBriefing;
    scriptTag.onerror = () => root.remove();
    document.head.appendChild(scriptTag);
  }
})();
