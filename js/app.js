(function (global) {
  'use strict';

  const CardPlatform = (global.CardPlatform = global.CardPlatform || {});
  const { occasions, templates, animations, cardGenerator, sharing } = CardPlatform;

  const MAX_NAME_LENGTH = 60;
  const MAX_MESSAGE_LENGTH = 400;
  const MAX_SENDER_LENGTH = 50;
  const DEFAULT_TITLE = 'Celebria — Make Every Celebration Unforgettable | Personalized Greeting Cards';

  const state = {
    view: 'home', // 'home' | 'studio' | 'card'
    step: 1, // 1 | 2 | 3
    occasionId: 'christmas',
    templateId: 'classic',
    homeCategory: 'all',
    homeSearch: '',
    studioCategory: 'all',
    studioSearch: '',
    heroPreviewId: 'christmas',
    lastPayload: null,
    shareUrl: window.location.href,
  };

  // DOM References
  const homeView = document.getElementById('home-view');
  const studioView = document.getElementById('studio-view');
  const cardView = document.getElementById('card-view');

  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const brandHomeLink = document.getElementById('brand-home-link');
  const navCreateBtn = document.getElementById('nav-create-btn');
  const heroCreateBtn = document.getElementById('hero-create-btn');
  const heroExploreLink = document.getElementById('hero-explore-link');
  const studioHomeBtn = document.getElementById('studio-home-btn');
  const footerCreateBtn = document.getElementById('footer-create-btn');

  const heroPreviewTabs = document.getElementById('hero-preview-tabs');
  const heroPreviewCard = document.getElementById('hero-preview-card');
  const featuredOccasionsGrid = document.getElementById('featured-occasions-grid');
  const featuredGrid = document.getElementById('featured-grid');
  const homeOccasionsGrid = document.getElementById('home-occasions-grid');
  const homeEmptySearch = document.getElementById('home-empty-search');
  const occasionSearchInput = document.getElementById('occasion-search');
  const homeCategoryTabs = document.getElementById('home-category-tabs');

  const stepperEl = document.getElementById('wizard-stepper');
  const stepPanels = {
    1: document.getElementById('step-1-panel'),
    2: document.getElementById('step-2-panel'),
    3: document.getElementById('step-3-panel'),
  };

  const studioOccasionSearch = document.getElementById('studio-occasion-search');
  const studioCategoryTabs = document.getElementById('studio-category-tabs');
  const studioOccasionsGrid = document.getElementById('studio-occasions-grid');
  const studioEmptySearch = document.getElementById('studio-empty-search');

  const step2OccasionName = document.getElementById('step2-occasion-name');
  const templatesGrid = document.getElementById('templates-grid');
  const step2BackBtn = document.getElementById('step2-back-btn');
  const step2NextBtn = document.getElementById('step2-next-btn');

  const personalizeArtwork = document.getElementById('personalize-artwork');
  const personalizeOccasionBadge = document.getElementById('personalize-occasion-badge');
  const personalizeOccasionTitle = document.getElementById('personalize-occasion-title');
  const personalizeTemplateName = document.getElementById('personalize-template-name');
  const liveMiniRecipient = document.getElementById('live-mini-recipient');
  const liveMiniMessage = document.getElementById('live-mini-message');
  const liveMiniSender = document.getElementById('live-mini-sender');
  const quickOccasionSelect = document.getElementById('quick-occasion-select');
  const quickTemplateSelect = document.getElementById('quick-template-select');
  const presetOccasionLabel = document.getElementById('preset-occasion-label');
  const presetChipsContainer = document.getElementById('preset-chips');

  const cardForm = document.getElementById('card-form');
  const nameInput = document.getElementById('recipient-name');
  const messageInput = document.getElementById('custom-message');
  const senderInput = document.getElementById('sender-name');
  const nameError = document.getElementById('name-error');
  const messageError = document.getElementById('message-error');
  const charCount = document.getElementById('char-count');
  const step3BackBtn = document.getElementById('step3-back-btn');

  const greetingCardEl = document.getElementById('greeting-card');
  const copyLinkBtn = document.getElementById('copy-link-btn');
  const copyBtnLabel = document.getElementById('copy-btn-label');
  const whatsappShareBtn = document.getElementById('whatsapp-share-btn');
  const nativeShareBtn = document.getElementById('native-share-btn');
  const downloadPngBtn = document.getElementById('download-png-btn');
  const downloadBtnLabel = document.getElementById('download-btn-label');
  const editCardBtn = document.getElementById('edit-card-btn');
  const resetCardBtn = document.getElementById('reset-card-btn');
  const statusToast = document.getElementById('status-toast');

  let toastTimer = null;
  let copyTimer = null;

  /* ========================================================================
     1. Utilities & Input Sanitization
     ======================================================================== */

  function sanitizeText(value, maxLength, { allowNewlines = false } = {}) {
    if (typeof value !== 'string') return '';
    // Strip ASCII control characters while optionally preserving newlines
    const cleaned = allowNewlines
      ? value.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
      : value.replace(/[\u0000-\u001F\u007F]/g, ' ');
    return Array.from(cleaned.trim()).slice(0, maxLength).join('');
  }

  function pushHistory(stateObj, targetUrl) {
    try {
      window.history.pushState(stateObj, '', targetUrl);
    } catch {
      // Ignore history restriction on sandboxed or file:// protocols
    }
  }

  function showToast(message, isError = false) {
    if (!statusToast) return;
    clearTimeout(toastTimer);
    statusToast.textContent = message;
    statusToast.style.color = isError ? 'var(--error-soft)' : 'var(--success-soft)';
    statusToast.classList.add('is-visible');

    toastTimer = setTimeout(() => {
      statusToast.classList.remove('is-visible');
    }, 3400);
  }

  function closeMobileNav() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  /* ========================================================================
     2. View & Stepper Transitions
     ======================================================================== */

  function switchView(viewName, { pushCleanUrl = false } = {}) {
    state.view = viewName;
    document.body.setAttribute('data-view', viewName);

    homeView.hidden = viewName !== 'home';
    studioView.hidden = viewName !== 'studio';
    cardView.hidden = viewName !== 'card';

    if (pushCleanUrl) {
      pushHistory({ view: viewName }, sharing.buildCleanBaseUrl());
    }

    if (viewName === 'home') {
      document.title = DEFAULT_TITLE;
      animations.applyOccasionTheme(occasions.getById(state.heroPreviewId), { showGarland: false });
    } else if (viewName === 'studio') {
      document.title = DEFAULT_TITLE;
      animations.applyOccasionTheme(occasions.getById(state.occasionId), { showGarland: false });
    }

    closeMobileNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goToStep(stepNumber) {
    state.step = stepNumber;
    Object.keys(stepPanels).forEach((k) => {
      const panel = stepPanels[k];
      if (panel) panel.hidden = Number(k) !== stepNumber;
    });

    if (stepperEl) {
      const items = stepperEl.querySelectorAll('.stepper-item');
      items.forEach((item) => {
        const s = Number(item.getAttribute('data-step'));
        item.classList.toggle('is-active', s === stepNumber);
        item.classList.toggle('is-done', s < stepNumber);
      });
    }

    if (stepNumber === 1) {
      renderStudioOccasions();
    } else if (stepNumber === 2) {
      renderStep2Designs();
    } else if (stepNumber === 3) {
      renderStep3Personalize();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openStudioAt(occasionId, templateId, step = 2) {
    if (occasionId && occasions.has(occasionId)) {
      state.occasionId = occasionId;
    }
    if (templateId && templates.has(templateId)) {
      state.templateId = templateId;
    }
    switchView('studio');
    goToStep(step);
  }

  /* ========================================================================
     3. Homepage Rendering
     ======================================================================== */

  function renderHeroShowcase() {
    if (!heroPreviewTabs || !heroPreviewCard) return;

    const showcaseIds = ['christmas', 'diwali', 'eid-al-adha', 'birthday', 'new-year', 'wedding'];
    heroPreviewTabs.innerHTML = '';

    showcaseIds.forEach((id) => {
      const occ = occasions.getById(id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `showcase-tab${state.heroPreviewId === id ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', state.heroPreviewId === id ? 'true' : 'false');
      btn.textContent = occ.name;
      btn.addEventListener('click', () => {
        state.heroPreviewId = id;
        renderHeroShowcase();
        if (state.view === 'home') {
          animations.applyOccasionTheme(occ, { showGarland: false });
        }
      });
      heroPreviewTabs.appendChild(btn);
    });

    const activeOcc = occasions.getById(state.heroPreviewId);
    heroPreviewCard.innerHTML = `
      <div class="showcase-art-wrap" aria-hidden="true">
        ${occasions.getIllustration(activeOcc.id, 'hero')}
      </div>
      <div class="showcase-copy">
        <span class="showcase-copy-eyebrow"></span>
        <h3 class="showcase-copy-title"></h3>
        <p class="showcase-copy-desc"></p>
        <button type="button" class="btn-card-mini js-hero-use-btn">Customize ${activeOcc.name} Card</button>
      </div>
    `;

    heroPreviewCard.querySelector('.showcase-copy-eyebrow').textContent = activeOcc.badge;
    heroPreviewCard.querySelector('.showcase-copy-title').textContent = activeOcc.headline;
    heroPreviewCard.querySelector('.showcase-copy-desc').textContent = activeOcc.tagline;
    heroPreviewCard.querySelector('.js-hero-use-btn').addEventListener('click', () => {
      openStudioAt(activeOcc.id, 'classic', 2);
    });
  }

  function renderFeaturedOccasions() {
    if (!featuredOccasionsGrid) return;
    const spotlightIds = ['christmas', 'diwali', 'eid-al-adha', 'birthday'];
    featuredOccasionsGrid.innerHTML = '';

    spotlightIds.forEach((id) => {
      const occ = occasions.getById(id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'spotlight-card';
      card.innerHTML = `
        <div class="spotlight-head">
          <div class="spotlight-art" aria-hidden="true">${occasions.getIllustration(occ.id, `spot-${occ.id}`)}</div>
          <div>
            <span class="spotlight-badge"></span>
            <h3 class="spotlight-title"></h3>
          </div>
        </div>
        <p class="spotlight-desc"></p>
      `;

      card.querySelector('.spotlight-badge').textContent = occ.badge;
      card.querySelector('.spotlight-title').textContent = occ.name;
      card.querySelector('.spotlight-desc').textContent = occ.tagline;
      card.addEventListener('click', () => openStudioAt(occ.id, 'classic', 2));
      featuredOccasionsGrid.appendChild(card);
    });
  }

  function renderFeaturedDesigns() {
    if (!featuredGrid) return;
    const featured = [
      { occasionId: 'christmas', templateId: 'classic', label: 'Classic Holiday Tree' },
      { occasionId: 'diwali', templateId: 'premium', label: 'Royal Diya Showcase' },
      { occasionId: 'eid-al-adha', templateId: 'modern', label: 'Crescent & Lantern Editorial' },
      { occasionId: 'birthday', templateId: 'premium', label: 'Confetti Cake Celebration' },
      { occasionId: 'wedding', templateId: 'classic', label: 'Botanical Floral Arch' },
      { occasionId: 'new-year', templateId: 'modern', label: 'Midnight Fireworks' },
    ];

    featuredGrid.innerHTML = '';
    featured.forEach((item) => {
      const occ = occasions.getById(item.occasionId);
      const tpl = templates.getById(item.templateId);

      const card = document.createElement('article');
      card.className = 'featured-card';
      card.innerHTML = `
        <div class="featured-card-top">
          <div class="featured-art" aria-hidden="true">${occasions.getIllustration(occ.id, `feat-${occ.id}`)}</div>
          <div>
            <span class="featured-badge"></span>
            <h3 class="featured-title"></h3>
            <p class="featured-desc"></p>
          </div>
        </div>
        <button type="button" class="btn-card-mini">Use ${tpl.name} Design</button>
      `;

      card.querySelector('.featured-badge').textContent = `${occ.name} • ${tpl.name}`;
      card.querySelector('.featured-title').textContent = item.label;
      card.querySelector('.featured-desc').textContent = occ.tagline;
      card.querySelector('.btn-card-mini').addEventListener('click', () => {
        openStudioAt(occ.id, tpl.id, 3);
      });

      featuredGrid.appendChild(card);
    });
  }

  function filterOccasionsList(category, queryText) {
    const q = queryText.trim().toLowerCase();
    return occasions.list.filter((occ) => {
      const catMatch = category === 'all' || occ.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        occ.name.toLowerCase().includes(q) ||
        occ.badge.toLowerCase().includes(q) ||
        occ.tagline.toLowerCase().includes(q) ||
        occ.keywords.toLowerCase().includes(q)
      );
    });
  }

  function buildOccasionCardNode(occ, scopePrefix, isSelected, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `occasion-card${isSelected ? ' is-selected' : ''}`;
    btn.style.setProperty('--card-accent', occ.palette.accent);
    btn.innerHTML = `
      <div class="occasion-card-art" aria-hidden="true">${occasions.getIllustration(occ.id, scopePrefix)}</div>
      <span class="occasion-card-cat"></span>
      <h3 class="occasion-card-title"></h3>
      <p class="occasion-card-tagline"></p>
    `;

    btn.querySelector('.occasion-card-cat').textContent = occ.category === 'festival' ? 'Festival' : 'Celebration';
    btn.querySelector('.occasion-card-title').textContent = occ.name;
    btn.querySelector('.occasion-card-tagline').textContent = occ.tagline;
    btn.addEventListener('click', onClick);
    return btn;
  }

  function renderHomeOccasions() {
    if (!homeOccasionsGrid) return;
    const filtered = filterOccasionsList(state.homeCategory, state.homeSearch);
    homeOccasionsGrid.innerHTML = '';

    filtered.forEach((occ) => {
      const node = buildOccasionCardNode(occ, `home-${occ.id}`, false, () => {
        openStudioAt(occ.id, state.templateId, 2);
      });
      homeOccasionsGrid.appendChild(node);
    });

    if (homeEmptySearch) {
      homeEmptySearch.hidden = filtered.length > 0;
    }
  }

  /* ========================================================================
     4. Studio Steps 1, 2, 3 Rendering & Live Mini-Preview
     ======================================================================== */

  function renderStudioOccasions() {
    if (!studioOccasionsGrid) return;
    const filtered = filterOccasionsList(state.studioCategory, state.studioSearch);
    studioOccasionsGrid.innerHTML = '';

    filtered.forEach((occ) => {
      const isSelected = occ.id === state.occasionId;
      const node = buildOccasionCardNode(occ, `studio-${occ.id}`, isSelected, () => {
        state.occasionId = occ.id;
        animations.applyOccasionTheme(occ, { showGarland: false });
        goToStep(2);
      });
      studioOccasionsGrid.appendChild(node);
    });

    if (studioEmptySearch) {
      studioEmptySearch.hidden = filtered.length > 0;
    }
  }

  function renderStep2Designs() {
    const occ = occasions.getById(state.occasionId);
    if (step2OccasionName) step2OccasionName.textContent = occ.name;
    if (!templatesGrid) return;

    templatesGrid.innerHTML = '';
    templates.list.forEach((tpl) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `template-card${state.templateId === tpl.id ? ' is-selected' : ''}`;
      card.innerHTML = `
        ${tpl.previewHtml}
        <span class="template-badge"></span>
        <h3 class="template-title"></h3>
        <p class="template-desc"></p>
      `;

      card.querySelector('.template-badge').textContent = tpl.badge;
      card.querySelector('.template-title').textContent = tpl.label;
      card.querySelector('.template-desc').textContent = tpl.description;
      card.addEventListener('click', () => {
        state.templateId = tpl.id;
        renderStep2Designs();
        goToStep(3);
      });

      templatesGrid.appendChild(card);
    });
  }

  function populateSelectOptions() {
    if (quickOccasionSelect && quickOccasionSelect.options.length === 0) {
      occasions.list.forEach((occ) => {
        const opt = document.createElement('option');
        opt.value = occ.id;
        opt.textContent = `${occ.name} (${occ.category === 'festival' ? 'Festival' : 'Celebration'})`;
        quickOccasionSelect.appendChild(opt);
      });
    }

    if (quickTemplateSelect && quickTemplateSelect.options.length === 0) {
      templates.list.forEach((tpl) => {
        const opt = document.createElement('option');
        opt.value = tpl.id;
        opt.textContent = tpl.label;
        quickTemplateSelect.appendChild(opt);
      });
    }
  }

  function updateLiveMiniPreview() {
    const occ = occasions.getById(state.occasionId);
    const typedName = sanitizeText(nameInput.value, MAX_NAME_LENGTH);
    const typedMsg = sanitizeText(messageInput.value, MAX_MESSAGE_LENGTH, { allowNewlines: true });
    const typedFrom = sanitizeText(senderInput ? senderInput.value : '', MAX_SENDER_LENGTH);

    if (liveMiniRecipient) {
      liveMiniRecipient.textContent = typedName ? `For ${typedName}` : 'For Recipient';
    }
    if (liveMiniMessage) {
      liveMiniMessage.textContent = typedMsg || occ.presets[0];
    }
    if (liveMiniSender) {
      if (typedFrom) {
        liveMiniSender.textContent = `Warmly from ${typedFrom}`;
        liveMiniSender.hidden = false;
      } else {
        liveMiniSender.hidden = true;
      }
    }
  }

  function renderStep3Personalize() {
    populateSelectOptions();
    const occ = occasions.getById(state.occasionId);
    const tpl = templates.getById(state.templateId);

    animations.applyOccasionTheme(occ, { showGarland: false });

    if (personalizeArtwork) {
      personalizeArtwork.innerHTML = occasions.getIllustration(occ.id, 'step3');
    }
    if (personalizeOccasionBadge) personalizeOccasionBadge.textContent = occ.badge;
    if (personalizeOccasionTitle) personalizeOccasionTitle.textContent = occ.headline;
    if (personalizeTemplateName) personalizeTemplateName.textContent = tpl.label;
    if (presetOccasionLabel) presetOccasionLabel.textContent = occ.name;

    if (quickOccasionSelect) quickOccasionSelect.value = occ.id;
    if (quickTemplateSelect) quickTemplateSelect.value = tpl.id;

    if (presetChipsContainer) {
      presetChipsContainer.innerHTML = '';
      const labels = ['Warm & Classic', 'Heartfelt', 'Short & Sweet'];
      occ.presets.forEach((presetText, idx) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'preset-chip';
        chip.textContent = labels[idx] || `Idea ${idx + 1}`;
        chip.addEventListener('click', () => {
          messageInput.value = presetText;
          updateCharCount();
          updateLiveMiniPreview();
          clearFieldError(messageInput, messageError);
          messageInput.focus();
        });
        presetChipsContainer.appendChild(chip);
      });
    }

    updateLiveMiniPreview();
  }

  /* ========================================================================
     5. Form Validation & Card Generation
     ======================================================================== */

  function setFieldError(inputEl, errorEl, text) {
    inputEl.classList.add('is-invalid');
    inputEl.setAttribute('aria-invalid', 'true');
    errorEl.textContent = text;
  }

  function clearFieldError(inputEl, errorEl) {
    inputEl.classList.remove('is-invalid');
    inputEl.removeAttribute('aria-invalid');
    errorEl.textContent = '';
  }

  function updateCharCount() {
    if (!charCount || !messageInput) return;
    charCount.textContent = `${messageInput.value.length} / ${MAX_MESSAGE_LENGTH}`;
  }

  function validateForm() {
    const name = sanitizeText(nameInput.value, MAX_NAME_LENGTH);
    const message = sanitizeText(messageInput.value, MAX_MESSAGE_LENGTH, { allowNewlines: true });
    const from = sanitizeText(senderInput ? senderInput.value : '', MAX_SENDER_LENGTH);

    let firstInvalid = null;
    if (!name) {
      setFieldError(nameInput, nameError, "Please enter the recipient's name.");
      firstInvalid = nameInput;
    } else {
      clearFieldError(nameInput, nameError);
    }

    if (!message) {
      setFieldError(messageInput, messageError, 'Please write a personalized greeting message.');
      if (!firstInvalid) firstInvalid = messageInput;
    } else {
      clearFieldError(messageInput, messageError);
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return null;
    }

    return {
      occasionId: state.occasionId,
      templateId: state.templateId,
      name,
      message,
      from,
    };
  }

  function showGeneratedCard(payload, { updateHistory = true } = {}) {
    const validOccasion = occasions.getById(payload.occasionId);
    const validTemplate = templates.getById(payload.templateId);

    const normalized = {
      occasionId: validOccasion.id,
      templateId: validTemplate.id,
      name: sanitizeText(payload.name, MAX_NAME_LENGTH),
      message: sanitizeText(payload.message, MAX_MESSAGE_LENGTH, { allowNewlines: true }),
      from: sanitizeText(payload.from || '', MAX_SENDER_LENGTH),
    };

    state.occasionId = normalized.occasionId;
    state.templateId = normalized.templateId;
    state.lastPayload = normalized;
    state.shareUrl = sharing.buildShareUrl(normalized);

    switchView('card');
    cardGenerator.render(greetingCardEl, normalized);

    if (whatsappShareBtn) {
      whatsappShareBtn.href = sharing.buildWhatsappUrl(normalized, state.shareUrl);
    }

    document.title = `${validOccasion.headline}, ${normalized.name}! — Celebria`;

    if (updateHistory) {
      pushHistory({ view: 'card', payload: normalized }, state.shareUrl);
    }

    copyLinkBtn.classList.remove('is-copied');
    copyBtnLabel.textContent = 'Copy Card Link';
  }

  /* ========================================================================
     6. Resilient URL Parameter Parsing (Backwards Compatible with Christmas)
     ======================================================================== */

  function readPayloadFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const rawOccasion = (params.get('occasion') || '').trim().toLowerCase();
      const rawTemplate = (params.get('template') || '').trim().toLowerCase();
      const name = sanitizeText(params.get('name') || '', MAX_NAME_LENGTH);
      const message = sanitizeText(params.get('message') || '', MAX_MESSAGE_LENGTH, { allowNewlines: true });
      const from = sanitizeText(params.get('from') || '', MAX_SENDER_LENGTH);

      const occasionId = occasions.has(rawOccasion) ? rawOccasion : 'christmas';
      const templateId = templates.has(rawTemplate) ? rawTemplate : 'classic';

      return {
        hasOccasionParam: Boolean(rawOccasion),
        occasionId,
        templateId,
        name,
        message,
        from,
      };
    } catch {
      return {
        hasOccasionParam: false,
        occasionId: 'christmas',
        templateId: 'classic',
        name: '',
        message: '',
        from: '',
      };
    }
  }

  /* ========================================================================
     7. Accessible Keyboard Tab Navigation & Event Wiring
     ======================================================================== */

  function enableTablistKeyboard(tablistEl) {
    if (!tablistEl) return;
    tablistEl.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const tabs = Array.from(tablistEl.querySelectorAll('[role="tab"]'));
      const currentIdx = tabs.indexOf(document.activeElement);
      if (currentIdx === -1 || tabs.length === 0) return;

      e.preventDefault();
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      const nextTab = tabs[(currentIdx + delta + tabs.length) % tabs.length];
      nextTab.focus();
      nextTab.click();
    });
  }

  function bindEvents() {
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    document.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (state.view !== 'home') {
          e.preventDefault();
          switchView('home', { pushCleanUrl: true });
          const targetId = link.getAttribute('href').slice(1);
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth' }), 60);
          }
        }
        closeMobileNav();
      });
    });

    if (brandHomeLink) {
      brandHomeLink.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('home', { pushCleanUrl: true });
      });
    }

    if (navCreateBtn) navCreateBtn.addEventListener('click', () => openStudioAt(state.occasionId, state.templateId, 1));
    if (heroCreateBtn) heroCreateBtn.addEventListener('click', () => openStudioAt(state.heroPreviewId || 'christmas', 'classic', 1));
    if (footerCreateBtn) footerCreateBtn.addEventListener('click', () => openStudioAt('christmas', 'classic', 1));
    if (studioHomeBtn) studioHomeBtn.addEventListener('click', () => switchView('home', { pushCleanUrl: true }));
    if (heroExploreLink) heroExploreLink.addEventListener('click', () => closeMobileNav());

    document.querySelectorAll('[data-footer-category]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-footer-category');
        state.homeCategory = cat;
        if (homeCategoryTabs) {
          homeCategoryTabs.querySelectorAll('.category-tab').forEach((t) => {
            const active = t.getAttribute('data-category') === cat;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', active ? 'true' : 'false');
          });
        }
        switchView('home', { pushCleanUrl: true });
        renderHomeOccasions();
        const section = document.getElementById('occasions-section');
        if (section) setTimeout(() => section.scrollIntoView({ behavior: 'smooth' }), 80);
      });
    });

    if (occasionSearchInput) {
      occasionSearchInput.addEventListener('input', () => {
        state.homeSearch = occasionSearchInput.value;
        renderHomeOccasions();
      });
    }

    if (homeCategoryTabs) {
      homeCategoryTabs.addEventListener('click', (e) => {
        const tab = e.target.closest('.category-tab');
        if (!tab) return;
        state.homeCategory = tab.getAttribute('data-category') || 'all';
        homeCategoryTabs.querySelectorAll('.category-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderHomeOccasions();
      });
      enableTablistKeyboard(homeCategoryTabs);
    }

    if (studioOccasionSearch) {
      studioOccasionSearch.addEventListener('input', () => {
        state.studioSearch = studioOccasionSearch.value;
        renderStudioOccasions();
      });
    }

    if (studioCategoryTabs) {
      studioCategoryTabs.addEventListener('click', (e) => {
        const tab = e.target.closest('.category-tab');
        if (!tab) return;
        state.studioCategory = tab.getAttribute('data-category') || 'all';
        studioCategoryTabs.querySelectorAll('.category-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderStudioOccasions();
      });
      enableTablistKeyboard(studioCategoryTabs);
    }

    enableTablistKeyboard(heroPreviewTabs);

    if (stepperEl) {
      stepperEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-step-target]');
        if (!btn) return;
        const targetStep = Number(btn.getAttribute('data-step-target'));
        if (targetStep >= 1 && targetStep <= 3) {
          goToStep(targetStep);
        }
      });
    }

    if (step2BackBtn) step2BackBtn.addEventListener('click', () => goToStep(1));
    if (step2NextBtn) step2NextBtn.addEventListener('click', () => goToStep(3));
    if (step3BackBtn) step3BackBtn.addEventListener('click', () => goToStep(2));

    if (quickOccasionSelect) {
      quickOccasionSelect.addEventListener('change', () => {
        state.occasionId = quickOccasionSelect.value;
        renderStep3Personalize();
      });
    }

    if (quickTemplateSelect) {
      quickTemplateSelect.addEventListener('change', () => {
        state.templateId = quickTemplateSelect.value;
        renderStep3Personalize();
      });
    }

    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim()) clearFieldError(nameInput, nameError);
      updateLiveMiniPreview();
    });

    messageInput.addEventListener('input', () => {
      updateCharCount();
      if (messageInput.value.trim()) clearFieldError(messageInput, messageError);
      updateLiveMiniPreview();
    });

    if (senderInput) {
      senderInput.addEventListener('input', updateLiveMiniPreview);
    }

    cardForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const validated = validateForm();
      if (!validated) return;
      showGeneratedCard(validated, { updateHistory: true });
    });

    copyLinkBtn.addEventListener('click', async () => {
      try {
        await sharing.copyToClipboard(state.shareUrl);
        clearTimeout(copyTimer);
        copyLinkBtn.classList.add('is-copied');
        copyBtnLabel.textContent = 'Link Copied!';
        showToast('Personalized card link copied to clipboard!');

        copyTimer = setTimeout(() => {
          copyLinkBtn.classList.remove('is-copied');
          copyBtnLabel.textContent = 'Copy Card Link';
        }, 2500);
      } catch {
        showToast('Unable to copy automatically. Please copy from the address bar.', true);
      }
    });

    if (nativeShareBtn) {
      nativeShareBtn.addEventListener('click', async () => {
        if (!state.lastPayload) return;
        try {
          const outcome = await sharing.triggerNativeShare(state.lastPayload, state.shareUrl);
          if (outcome === 'copied') {
            showToast('Share sheet unavailable on this browser — link copied instead!');
          }
        } catch (err) {
          if (err && err.name !== 'AbortError') {
            showToast('Could not share link. Try Copy Card Link or WhatsApp.', true);
          }
        }
      });
    }

    if (downloadPngBtn) {
      downloadPngBtn.addEventListener('click', async () => {
        if (!state.lastPayload) return;
        try {
          downloadPngBtn.disabled = true;
          if (downloadBtnLabel) downloadBtnLabel.textContent = 'Generating PNG...';
          await sharing.downloadCardAsPng(state.lastPayload);
          showToast('High-resolution PNG card downloaded!');
        } catch {
          showToast('PNG export could not complete on this browser.', true);
        } finally {
          downloadPngBtn.disabled = false;
          if (downloadBtnLabel) downloadBtnLabel.textContent = 'Download PNG';
        }
      });
    }

    if (editCardBtn) {
      editCardBtn.addEventListener('click', () => {
        openStudioAt(state.occasionId, state.templateId, 3);
        pushHistory({ view: 'studio' }, sharing.buildCleanBaseUrl());
      });
    }

    resetCardBtn.addEventListener('click', () => {
      cardForm.reset();
      updateCharCount();
      clearFieldError(nameInput, nameError);
      clearFieldError(messageInput, messageError);
      state.lastPayload = null;
      openStudioAt('christmas', 'classic', 1);
      pushHistory({ view: 'studio' }, sharing.buildCleanBaseUrl());
    });

    window.addEventListener('popstate', () => {
      const parsed = readPayloadFromUrl();
      if (parsed.name && parsed.message) {
        showGeneratedCard(parsed, { updateHistory: false });
      } else {
        switchView('home', { pushCleanUrl: false });
      }
    });
  }

  /* ========================================================================
     8. Boot Application
     ======================================================================== */

  function init() {
    animations.init();
    renderHeroShowcase();
    renderFeaturedOccasions();
    renderFeaturedDesigns();
    renderHomeOccasions();
    bindEvents();

    const parsed = readPayloadFromUrl();
    if (parsed.name && parsed.message) {
      nameInput.value = parsed.name;
      messageInput.value = parsed.message;
      if (senderInput) senderInput.value = parsed.from;
      updateCharCount();
      showGeneratedCard(parsed, { updateHistory: false });
    } else if (parsed.hasOccasionParam && occasions.has(parsed.occasionId)) {
      if (parsed.name) nameInput.value = parsed.name;
      if (parsed.message) messageInput.value = parsed.message;
      if (senderInput && parsed.from) senderInput.value = parsed.from;
      updateCharCount();
      openStudioAt(parsed.occasionId, parsed.templateId, 3);
    } else {
      updateCharCount();
      switchView('home', { pushCleanUrl: false });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
