(function () {
  'use strict';

  const MAX_NAME_LENGTH = 60;
  const MAX_MESSAGE_LENGTH = 400;
  const DEFAULT_TITLE = 'Send a Little Christmas Magic — Personalized Animated Christmas Card';

  // DOM Elements
  const composerView = document.getElementById('composer-view');
  const cardView = document.getElementById('card-view');
  const cardForm = document.getElementById('card-form');
  const nameInput = document.getElementById('recipient-name');
  const messageInput = document.getElementById('custom-message');
  const nameError = document.getElementById('name-error');
  const messageError = document.getElementById('message-error');
  const charCount = document.getElementById('char-count');
  const presetChips = document.querySelectorAll('.preset-chip');

  const cardRecipientEl = document.getElementById('card-recipient-name');
  const cardMessageEl = document.getElementById('card-custom-message');
  const copyLinkBtn = document.getElementById('copy-link-btn');
  const copyBtnLabel = document.getElementById('copy-btn-label');
  const whatsappShareBtn = document.getElementById('whatsapp-share-btn');
  const resetCardBtn = document.getElementById('reset-card-btn');
  const statusToast = document.getElementById('status-toast');

  const starfieldEl = document.getElementById('starfield');
  const garlandBulbsEl = document.getElementById('garland-bulbs');
  const snowCanvas = document.getElementById('snow-canvas');

  let currentShareUrl = window.location.href;
  let toastTimer = null;
  let copyLabelTimer = null;

  /* ========================================================================
     1. Utilities & URL Personalization Helpers
     ======================================================================== */

  function sanitizeText(value, maxLength) {
    if (typeof value !== 'string') return '';
    const trimmed = value.trim();
    return Array.from(trimmed).slice(0, maxLength).join('');
  }

  function buildShareUrl(name, message) {
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = '';
    url.searchParams.set('name', name);
    url.searchParams.set('message', message);
    return url.toString();
  }

  function buildCleanBaseUrl() {
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = '';
    return url.toString();
  }

  function getParamsFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return {
      name: sanitizeText(params.get('name') || '', MAX_NAME_LENGTH),
      message: sanitizeText(params.get('message') || '', MAX_MESSAGE_LENGTH),
    };
  }

  function showToast(text, isError) {
    if (!statusToast) return;
    clearTimeout(toastTimer);
    statusToast.textContent = text;
    statusToast.style.color = isError ? 'var(--error-soft)' : 'var(--success-soft)';
    statusToast.classList.add('is-visible');

    toastTimer = setTimeout(() => {
      statusToast.classList.remove('is-visible');
    }, 3200);
  }

  /* ========================================================================
     2. View Switching & Card Rendering
     ======================================================================== */

  function pushHistoryState(state, targetUrl) {
    try {
      window.history.pushState(state, '', targetUrl);
    } catch {
      // Ignore history restriction in sandboxed or file:// environments
    }
  }

  function renderCard(name, message, { pushHistory = true } = {}) {
    cardRecipientEl.textContent = name;
    cardMessageEl.textContent = message;

    currentShareUrl = buildShareUrl(name, message);

    const whatsappText =
      `🎄 Merry Christmas, ${name}!\n\n` +
      `I created a personalized Christmas card just for you ✨\n` +
      `Open your card here:\n${currentShareUrl}`;
    whatsappShareBtn.href = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

    document.title = `Merry Christmas, ${name}! — Personalized Christmas Card`;

    if (pushHistory) {
      pushHistoryState({ view: 'card', name, message }, currentShareUrl);
    }

    composerView.hidden = true;
    cardView.hidden = false;

    // Reset copy button state when switching to a card
    copyLinkBtn.classList.remove('is-copied');
    copyBtnLabel.textContent = 'Copy Card Link';

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderComposer({ pushHistory = true, clearFields = false, focusInput = false } = {}) {
    if (clearFields) {
      cardForm.reset();
      updateCharCount();
      clearFieldError(nameInput, nameError);
      clearFieldError(messageInput, messageError);
    }

    document.title = DEFAULT_TITLE;

    if (pushHistory) {
      pushHistoryState({ view: 'composer' }, buildCleanBaseUrl());
    }

    cardView.hidden = true;
    composerView.hidden = false;
    statusToast.classList.remove('is-visible');

    if (focusInput) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      nameInput.focus({ preventScroll: true });
    }
  }

  /* ========================================================================
     3. Form Validation & Composer Interactions
     ======================================================================== */

  function setFieldError(inputEl, errorEl, message) {
    inputEl.classList.add('is-invalid');
    inputEl.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
  }

  function clearFieldError(inputEl, errorEl) {
    inputEl.classList.remove('is-invalid');
    inputEl.removeAttribute('aria-invalid');
    errorEl.textContent = '';
  }

  function updateCharCount() {
    charCount.textContent = `${messageInput.value.length} / ${MAX_MESSAGE_LENGTH}`;
  }

  function validateForm() {
    const name = sanitizeText(nameInput.value, MAX_NAME_LENGTH);
    const message = sanitizeText(messageInput.value, MAX_MESSAGE_LENGTH);
    let firstInvalid = null;

    if (!name) {
      setFieldError(nameInput, nameError, "Please enter the recipient's name.");
      firstInvalid = nameInput;
    } else {
      clearFieldError(nameInput, nameError);
    }

    if (!message) {
      setFieldError(messageInput, messageError, 'Please write a personal Christmas message.');
      if (!firstInvalid) firstInvalid = messageInput;
    } else {
      clearFieldError(messageInput, messageError);
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return null;
    }

    return { name, message };
  }

  cardForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const validated = validateForm();
    if (!validated) return;

    renderCard(validated.name, validated.message, { pushHistory: true });
  });

  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim()) {
      clearFieldError(nameInput, nameError);
    }
  });

  messageInput.addEventListener('input', () => {
    updateCharCount();
    if (messageInput.value.trim()) {
      clearFieldError(messageInput, messageError);
    }
  });

  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const preset = chip.getAttribute('data-preset') || '';
      messageInput.value = preset;
      updateCharCount();
      clearFieldError(messageInput, messageError);
      messageInput.focus();
    });
  });

  /* ========================================================================
     4. Copy Link (Clipboard API + Fallback) & Reset
     ======================================================================== */

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    // Fallback for non-HTTPS or legacy browsers
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.top = '-9999px';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } finally {
      document.body.removeChild(tempInput);
    }

    if (!copied) {
      throw new Error('Copy command failed');
    }
    return true;
  }

  copyLinkBtn.addEventListener('click', async () => {
    try {
      await copyToClipboard(currentShareUrl);
      clearTimeout(copyLabelTimer);
      copyLinkBtn.classList.add('is-copied');
      copyBtnLabel.textContent = 'Link Copied!';
      showToast('Personalized card link copied to clipboard!', false);

      copyLabelTimer = setTimeout(() => {
        copyLinkBtn.classList.remove('is-copied');
        copyBtnLabel.textContent = 'Copy Card Link';
      }, 2500);
    } catch {
      showToast('Could not copy automatically. Please copy the URL from your browser address bar.', true);
    }
  });

  resetCardBtn.addEventListener('click', () => {
    renderComposer({ pushHistory: true, clearFields: true, focusInput: true });
  });

  window.addEventListener('popstate', () => {
    const { name, message } = getParamsFromUrl();
    if (name && message) {
      renderCard(name, message, { pushHistory: false });
    } else {
      nameInput.value = name;
      messageInput.value = message;
      updateCharCount();
      renderComposer({ pushHistory: false, clearFields: false });
    }
  });

  /* ========================================================================
     5. Ambient Night Sky Stars & Top Fairy Light Garland
     ======================================================================== */

  function initStarfield() {
    if (!starfieldEl) return;
    const starCount = 38;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < starCount; i += 1) {
      const star = document.createElement('span');
      star.className = 'sky-star';
      const size = (Math.random() * 2.5 + 1.5).toFixed(1);
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      star.style.top = `${(Math.random() * 68).toFixed(2)}%`;
      star.style.setProperty('--twinkle-duration', `${(Math.random() * 3.5 + 2.5).toFixed(2)}s`);
      star.style.setProperty('--twinkle-delay', `${(Math.random() * 4).toFixed(2)}s`);
      fragment.appendChild(star);
    }

    starfieldEl.appendChild(fragment);
  }

  function initGarlandBulbs() {
    if (!garlandBulbsEl) return;
    const colors = ['#FFE38F', '#FF6B7A', '#7BF1B8', '#FFB84D', '#FFF5D1'];
    const totalBulbs = 20;
    const fragment = document.createDocumentFragment();

    // Matches the 4 quadratic bezier arches across viewBox 0..1200 x 0..72 scaled to 56px height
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

      const leftPct = (xSvg / 1200) * 100;
      const topPx = ySvg * (56 / 72);

      const bulb = document.createElement('li');
      bulb.className = 'garland-bulb';
      bulb.style.left = `${leftPct.toFixed(2)}%`;
      bulb.style.top = `${topPx.toFixed(1)}px`;
      bulb.style.color = colors[i % colors.length];
      bulb.style.backgroundColor = colors[i % colors.length];
      bulb.style.animationDelay = `${((i % 5) * 0.55).toFixed(2)}s`;

      fragment.appendChild(bulb);
    }

    garlandBulbsEl.appendChild(fragment);
  }

  /* ========================================================================
     6. Smooth Multi-Layer Canvas Snowfall
     ======================================================================== */

  function initSnowfall() {
    if (!snowCanvas) return;
    const ctx = snowCanvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let snowflakes = [];
    let animationId = null;

    function getFlakeCount() {
      if (window.innerWidth < 600) return 55;
      if (window.innerWidth < 1024) return 85;
      return 115;
    }

    function createFlake(startRandomY) {
      const isGoldenDust = Math.random() < 0.14;
      const radius = isGoldenDust ? Math.random() * 1.6 + 0.8 : Math.random() * 2.8 + 1.1;
      return {
        x: Math.random() * width,
        y: startRandomY ? Math.random() * height : -10,
        radius,
        speedY: isGoldenDust ? Math.random() * 0.45 + 0.25 : Math.random() * 0.95 + 0.45,
        speedX: (Math.random() - 0.5) * 0.35,
        swayAmp: Math.random() * 0.45 + 0.15,
        swayFreq: Math.random() * 0.015 + 0.008,
        phase: Math.random() * Math.PI * 2,
        opacity: isGoldenDust ? Math.random() * 0.45 + 0.25 : Math.random() * 0.6 + 0.25,
        isGoldenDust,
      };
    }

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      snowCanvas.width = Math.floor(width * dpr);
      snowCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getFlakeCount();
      if (snowflakes.length === 0) {
        snowflakes = Array.from({ length: targetCount }, () => createFlake(true));
      } else if (snowflakes.length < targetCount) {
        while (snowflakes.length < targetCount) {
          snowflakes.push(createFlake(true));
        }
      } else if (snowflakes.length > targetCount) {
        snowflakes.length = targetCount;
      }
    }

    function drawFrame(animate) {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < snowflakes.length; i += 1) {
        const f = snowflakes[i];

        if (animate) {
          f.phase += f.swayFreq;
          f.y += f.speedY;
          f.x += f.speedX + Math.sin(f.phase) * f.swayAmp;

          if (f.y > height + 12) {
            snowflakes[i] = createFlake(false);
          } else if (f.x > width + 12) {
            f.x = -10;
          } else if (f.x < -12) {
            f.x = width + 10;
          }
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = f.isGoldenDust
          ? `rgba(255, 228, 150, ${f.opacity})`
          : `rgba(236, 245, 255, ${f.opacity})`;
        ctx.fill();
      }
    }

    function tick() {
      drawFrame(true);
      animationId = window.requestAnimationFrame(tick);
    }

    function startSnow() {
      stopSnow();
      if (reducedMotionQuery.matches) {
        drawFrame(false);
      } else if (!document.hidden) {
        animationId = window.requestAnimationFrame(tick);
      }
    }

    function stopSnow() {
      if (animationId !== null) {
        window.cancelAnimationFrame(animationId);
        animationId = null;
      }
    }

    resizeCanvas();
    startSnow();

    let resizeTimeout = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        resizeCanvas();
        if (reducedMotionQuery.matches) {
          drawFrame(false);
        }
      }, 120);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopSnow();
      } else {
        startSnow();
      }
    });

    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', startSnow);
    }
  }

  /* ========================================================================
     7. Boot Application
     ======================================================================== */

  function init() {
    initStarfield();
    initGarlandBulbs();
    initSnowfall();

    const { name, message } = getParamsFromUrl();
    if (name && message) {
      renderCard(name, message, { pushHistory: false });
    } else {
      if (name) nameInput.value = name;
      if (message) messageInput.value = message;
      updateCharCount();
      renderComposer({ pushHistory: false, clearFields: false });
    }
  }

  init();
})();
