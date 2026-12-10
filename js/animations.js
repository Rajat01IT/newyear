(function (global) {
  'use strict';

  const CardPlatform = (global.CardPlatform = global.CardPlatform || {});

  const starfieldEl = document.getElementById('starfield');
  const garlandEl = document.getElementById('light-garland');
  const garlandBulbsEl = document.getElementById('garland-bulbs');
  const patternOverlayEl = document.getElementById('pattern-overlay');
  const canvas = document.getElementById('particle-canvas');

  let currentMode = 'snow';
  let currentPalette = null;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let fireworks = [];
  let animationId = null;
  let initialized = false;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  function initStarfield() {
    if (!starfieldEl || starfieldEl.childElementCount > 0) return;
    const fragment = document.createDocumentFragment();
    const count = 40;

    for (let i = 0; i < count; i += 1) {
      const star = document.createElement('span');
      star.className = 'sky-star';
      const size = (Math.random() * 2.4 + 1.3).toFixed(1);
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      star.style.top = `${(Math.random() * 70).toFixed(2)}%`;
      star.style.setProperty('--twinkle-duration', `${(Math.random() * 3.5 + 2.4).toFixed(2)}s`);
      star.style.setProperty('--twinkle-delay', `${(Math.random() * 4).toFixed(2)}s`);
      fragment.appendChild(star);
    }

    starfieldEl.appendChild(fragment);
  }

  function renderGarland(show, colors) {
    if (!garlandEl || !garlandBulbsEl) return;
    garlandEl.hidden = !show;
    if (!show) return;

    const paletteColors = Array.isArray(colors) && colors.length > 0
      ? colors
      : ['#FFE38F', '#FF6B7A', '#7BF1B8', '#FFB84D', '#FFF5D1'];

    if (garlandBulbsEl.childElementCount === 0) {
      const totalBulbs = 20;
      const fragment = document.createDocumentFragment();
      const segments = [
        { p0: [0, 12], p1: [150, 52], p2: [300, 14] },
        { p0: [300, 14], p1: [450, 52], p2: [600, 14] },
        { p0: [600, 14], p1: [750, 52], p2: [900, 14] },
        { p0: [900, 14], p1: [1050, 52], p2: [1200, 12] },
      ];

      for (let i = 0; i < totalBulbs; i += 1) {
        const ratio = (i + 0.5) / totalBulbs;
        const segIndex = Math.min(3, Math.floor(ratio * 4));
        const t = ratio * 4 - segIndex;
        const { p0, p1, p2 } = segments[segIndex];

        const xSvg = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0];
        const ySvg = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1];

        const bulb = document.createElement('li');
        bulb.className = 'garland-bulb';
        bulb.style.left = `${((xSvg / 1200) * 100).toFixed(2)}%`;
        bulb.style.top = `${(ySvg * (56 / 72)).toFixed(1)}px`;
        bulb.style.animationDelay = `${((i % 5) * 0.52).toFixed(2)}s`;
        fragment.appendChild(bulb);
      }

      garlandBulbsEl.appendChild(fragment);
    }

    const bulbs = garlandBulbsEl.children;
    for (let i = 0; i < bulbs.length; i += 1) {
      const col = paletteColors[i % paletteColors.length];
      bulbs[i].style.color = col;
      bulbs[i].style.backgroundColor = col;
    }
  }

  function applyOccasionTheme(occasion, { showGarland } = {}) {
    if (!occasion) return;

    const pal = occasion.palette;
    const root = document.documentElement;
    root.style.setProperty('--bg-start', pal.bgStart);
    root.style.setProperty('--bg-mid', pal.bgMid);
    root.style.setProperty('--bg-end', pal.bgEnd);
    root.style.setProperty('--aurora-a', pal.auroraA);
    root.style.setProperty('--aurora-b', pal.auroraB);
    root.style.setProperty('--occ-accent', pal.accent);
    root.style.setProperty('--occ-accent-bright', pal.accentBright);
    root.style.setProperty('--occ-accent-deep', pal.accentDeep);
    root.style.setProperty('--occ-card-tint', pal.cardTint);

    document.body.setAttribute('data-occasion', occasion.id);

    if (patternOverlayEl) {
      patternOverlayEl.className = `pattern-overlay pattern-${occasion.pattern || 'stars'}`;
    }

    const shouldShowGarland = typeof showGarland === 'boolean' ? showGarland : occasion.showGarland;
    renderGarland(shouldShowGarland, occasion.garlandColors);

    if (currentMode !== occasion.particleMode || currentPalette !== pal) {
      currentMode = occasion.particleMode || 'snow';
      currentPalette = pal;
      rebuildParticles();
    }
  }

  function getParticleCount() {
    const base = window.innerWidth < 600 ? 34 : window.innerWidth < 1024 ? 56 : 76;
    if (currentMode === 'bats' || currentMode === 'lanterns') return Math.round(base * 0.35);
    if (currentMode === 'confetti') return Math.round(base * 0.75);
    return base;
  }

  function pickColor(palette) {
    if (currentMode === 'confetti') {
      return palette[Math.floor(Math.random() * palette.length)];
    }
    return palette[Math.floor(Math.random() * palette.length)];
  }

  function getModePalette() {
    switch (currentMode) {
      case 'confetti':
        return ['#FF6B9A', '#FFD15C', '#5CE0B8', '#69B3FF', '#C48CFF', '#FFF2B2'];
      case 'hearts':
        return ['#FF6B93', '#FF9BB8', '#FFD1DF', '#E82E5C'];
      case 'petals':
        return ['#FFE0EB', '#FFD1DC', '#FFF6DB', '#F7B8CC'];
      case 'leaves':
        return ['#E66C2C', '#F2A338', '#C94128', '#D9822B'];
      case 'shamrocks':
        return ['#5BF09B', '#28C76F', '#FFE282'];
      case 'diyas':
        return ['#FFD46B', '#FF9436', '#FFF2B2', '#E06EFF'];
      case 'lanterns':
        return ['#FF5C6C', '#FFD45E', '#FF9642'];
      case 'bats':
        return ['#24133D', '#FF9A2E', '#B46EFF'];
      case 'fireworks':
        return ['#FFE48F', '#FF789B', '#69B3FF', '#7BF1B8', '#FFF5D1'];
      default:
        return ['#ECF5FF', '#FFF1C2'];
    }
  }

  function createParticle(randomY) {
    const colors = getModePalette();
    const upward = currentMode === 'diyas' || currentMode === 'lanterns' || currentMode === 'sunbeams';
    const radius =
      currentMode === 'lanterns'
        ? Math.random() * 6 + 6
        : currentMode === 'hearts' || currentMode === 'leaves' || currentMode === 'shamrocks'
        ? Math.random() * 4.5 + 4
        : currentMode === 'bats'
        ? Math.random() * 5 + 6
        : Math.random() * 2.8 + 1.2;

    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : upward ? height + 20 : -18,
      radius,
      w: Math.random() * 6 + 4,
      h: Math.random() * 4 + 3,
      speedY: upward ? -(Math.random() * 0.75 + 0.35) : Math.random() * 0.95 + 0.4,
      speedX: (Math.random() - 0.5) * (currentMode === 'bats' ? 1.4 : 0.4),
      swayAmp: Math.random() * 0.5 + 0.15,
      swayFreq: Math.random() * 0.018 + 0.008,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.04,
      opacity: Math.random() * 0.55 + 0.3,
      color: pickColor(colors),
      isGoldenDust: currentMode === 'snow' && Math.random() < 0.16,
    };
  }

  function spawnFirework() {
    const colors = getModePalette();
    const cx = Math.random() * width * 0.8 + width * 0.1;
    const cy = Math.random() * height * 0.45 + height * 0.1;
    const color = pickColor(colors);
    const sparks = [];
    const sparkCount = 24;

    for (let i = 0; i < sparkCount; i += 1) {
      const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.15;
      const speed = Math.random() * 2.2 + 1.1;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: Math.random() * 0.014 + 0.012,
        color,
      });
    }
    fireworks.push(sparks);
  }

  function rebuildParticles() {
    if (!canvas) return;
    const count = getParticleCount();
    particles = Array.from({ length: count }, () => createParticle(true));
    fireworks = [];
    if (currentMode === 'fireworks') {
      spawnFirework();
      spawnFirework();
    }
    if (reducedMotionQuery.matches) {
      drawFrame(false);
    }
  }

  function resizeCanvas() {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const target = getParticleCount();
    if (particles.length === 0) {
      particles = Array.from({ length: target }, () => createParticle(true));
    } else if (particles.length < target) {
      while (particles.length < target) particles.push(createParticle(true));
    } else if (particles.length > target) {
      particles.length = target;
    }
  }

  function drawHeart(ctx, x, y, size, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot * 0.25);
    ctx.beginPath();
    const s = size * 0.65;
    ctx.moveTo(0, s);
    ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.7, -s * 1.3, 0, -s * 0.45);
    ctx.bezierCurveTo(s * 0.7, -s * 1.3, s * 1.4, -s * 0.2, 0, s);
    ctx.fill();
    ctx.restore();
  }

  function drawBat(ctx, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(-size, 0);
    ctx.quadraticCurveTo(-size * 0.45, -size * 0.65, 0, -size * 0.15);
    ctx.quadraticCurveTo(size * 0.45, -size * 0.65, size, 0);
    ctx.quadraticCurveTo(size * 0.35, size * 0.25, 0, size * 0.4);
    ctx.quadraticCurveTo(-size * 0.35, size * 0.25, -size, 0);
    ctx.fill();
    ctx.restore();
  }

  function drawLeafOrPetal(ctx, x, y, w, h, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawShamrock(ctx, x, y, size, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const r = size * 0.45;
    for (let k = 0; k < 3; k += 1) {
      const a = (k * Math.PI * 2) / 3;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r, Math.sin(a) * r, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawFrame(animate) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const f = particles[i];

      if (animate) {
        f.phase += f.swayFreq;
        f.rot += f.rotSpeed;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.phase) * f.swayAmp;

        if (f.speedY > 0 && f.y > height + 22) {
          particles[i] = createParticle(false);
          continue;
        } else if (f.speedY < 0 && f.y < -26) {
          particles[i] = createParticle(false);
          continue;
        }
        if (f.x > width + 22) f.x = -18;
        if (f.x < -22) f.x = width + 18;
      }

      ctx.globalAlpha = f.opacity;
      if (currentMode === 'snow') {
        ctx.fillStyle = f.isGoldenDust ? '#FFE496' : '#ECF5FF';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
      } else if (currentMode === 'confetti') {
        ctx.fillStyle = f.color;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.fillRect(-f.w / 2, -f.h / 2, f.w, f.h);
        ctx.restore();
      } else if (currentMode === 'hearts') {
        ctx.fillStyle = f.color;
        drawHeart(ctx, f.x, f.y, f.radius, f.rot);
      } else if (currentMode === 'petals' || currentMode === 'leaves') {
        ctx.fillStyle = f.color;
        drawLeafOrPetal(ctx, f.x, f.y, f.radius, f.radius * 0.55, f.rot);
      } else if (currentMode === 'shamrocks') {
        ctx.fillStyle = f.color;
        drawShamrock(ctx, f.x, f.y, f.radius, f.rot);
      } else if (currentMode === 'bats') {
        ctx.fillStyle = i % 3 === 0 ? '#2C1847' : f.color;
        if (i % 3 === 0) {
          drawBat(ctx, f.x, f.y, f.radius * 1.4);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 0.32, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (currentMode === 'lanterns') {
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.roundRect
          ? ctx.roundRect(f.x - f.radius * 0.65, f.y - f.radius, f.radius * 1.3, f.radius * 1.7, 4)
          : ctx.rect(f.x - f.radius * 0.65, f.y - f.radius, f.radius * 1.3, f.radius * 1.7);
        ctx.fill();
      } else {
        // diyas, stars, sunbeams, fireworks ambient motes
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Fireworks burst layer
    if (currentMode === 'fireworks') {
      if (animate && Math.random() < 0.025 && fireworks.length < 3) {
        spawnFirework();
      }
      for (let g = fireworks.length - 1; g >= 0; g -= 1) {
        const group = fireworks[g];
        let alive = false;
        for (let s = 0; s < group.length; s += 1) {
          const sp = group[s];
          if (sp.life <= 0) continue;
          alive = true;
          if (animate) {
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.vy += 0.025;
            sp.life -= sp.decay;
          }
          ctx.globalAlpha = Math.max(0, sp.life);
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        if (!alive) fireworks.splice(g, 1);
      }
    }

    ctx.globalAlpha = 1;
  }

  function tick() {
    drawFrame(true);
    animationId = window.requestAnimationFrame(tick);
  }

  function start() {
    stop();
    if (reducedMotionQuery.matches) {
      drawFrame(false);
    } else if (!document.hidden) {
      animationId = window.requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (animationId !== null) {
      window.cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  function init() {
    if (initialized) return;
    initialized = true;
    initStarfield();
    resizeCanvas();
    start();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeCanvas();
        if (reducedMotionQuery.matches) drawFrame(false);
      }, 120);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', start);
    }
  }

  CardPlatform.animations = {
    init,
    applyOccasionTheme,
  };
})(window);
