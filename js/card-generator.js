(function (global) {
  'use strict';

  const CardPlatform = (global.CardPlatform = global.CardPlatform || {});

  /**
   * Renders the full animated greeting card into #greeting-card using safe textContent
   * assignments for all user-supplied strings.
   */
  function renderCardIntoDom(containerEl, payload) {
    if (!containerEl) return;

    const occasion = CardPlatform.occasions.getById(payload.occasionId);
    const template = CardPlatform.templates.getById(payload.templateId);

    const recipientName = payload.name || '';
    const customMessage = payload.message || '';
    const senderName = payload.from || '';

    containerEl.className = `greeting-card ${template.layoutClass}`;
    containerEl.setAttribute('data-occasion', occasion.id);
    containerEl.setAttribute('data-template', template.id);

    const artMarkup = CardPlatform.occasions.getIllustration(occasion.id, `card-${template.id}`);

    // Build structural frame (only static trusted markup, user strings injected via textContent)
    containerEl.innerHTML = `
      <div class="card-inner-frame">
        <div class="corner-flourish corner-tl" aria-hidden="true"></div>
        <div class="corner-flourish corner-tr" aria-hidden="true"></div>
        <div class="corner-flourish corner-bl" aria-hidden="true"></div>
        <div class="corner-flourish corner-br" aria-hidden="true"></div>

        <div class="card-visual-pane" aria-hidden="true">
          <div class="tree-aurora"></div>
          ${artMarkup}
        </div>

        <div class="card-content-pane">
          <div class="card-eyebrow">
            <span class="eyebrow-line" aria-hidden="true"></span>
            <span class="js-card-eyebrow"></span>
            <span class="eyebrow-line" aria-hidden="true"></span>
          </div>

          <h1 id="card-greeting-heading" class="card-merry js-card-headline"></h1>

          <div class="recipient-block">
            <span class="recipient-prefix">For</span>
            <h2 id="card-recipient-name" class="card-recipient js-card-recipient"></h2>
          </div>

          <div class="gold-divider" aria-hidden="true">
            <span class="divider-wing"></span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" fill="currentColor" />
            </svg>
            <span class="divider-wing"></span>
          </div>

          <p id="card-custom-message" class="card-message js-card-message"></p>

          <div class="sender-block js-sender-block" hidden>
            <span class="sender-label">Warmly from</span>
            <span class="sender-name js-card-sender"></span>
          </div>

          <footer class="card-footer">
            <p class="card-signature">Made with Love ❤️</p>
          </footer>
        </div>
      </div>
    `;

    containerEl.querySelector('.js-card-eyebrow').textContent = occasion.eyebrow;
    containerEl.querySelector('.js-card-headline').textContent = occasion.headline;
    containerEl.querySelector('.js-card-recipient').textContent = recipientName;
    containerEl.querySelector('.js-card-message').textContent = customMessage;

    const senderBlock = containerEl.querySelector('.js-sender-block');
    const senderEl = containerEl.querySelector('.js-card-sender');
    if (senderName) {
      senderEl.textContent = senderName;
      senderBlock.hidden = false;
    } else {
      senderBlock.hidden = true;
    }

    // Apply occasion theme & particle animation
    CardPlatform.animations.applyOccasionTheme(occasion);
  }

  CardPlatform.cardGenerator = {
    render: renderCardIntoDom,
  };
})(window);
