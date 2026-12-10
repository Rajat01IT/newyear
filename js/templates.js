(function (global) {
  'use strict';

  const CardPlatform = (global.CardPlatform = global.CardPlatform || {});

  const TEMPLATES = [
    {
      id: 'classic',
      name: 'Classic',
      label: 'Classic Heirloom',
      badge: 'Timeless Favorite',
      description:
        'A horizontal two-pane greeting card featuring the animated illustration beside calligraphic typography and delicate gold filigree.',
      layoutClass: 'template-classic',
      previewHtml: `
        <div class="tpl-wireframe tpl-wire-classic" aria-hidden="true">
          <div class="wf-pane-art"><span></span></div>
          <div class="wf-pane-copy">
            <i class="wf-script"></i>
            <i class="wf-line"></i>
            <i class="wf-line short"></i>
          </div>
        </div>
      `,
    },
    {
      id: 'premium',
      name: 'Premium',
      label: 'Premium Royal',
      badge: 'Luxury Edition',
      description:
        'A centered ceremonial showcase framed by double-gold borders, arched glow stage, quote accents, and a formal ribbon seal.',
      layoutClass: 'template-premium',
      previewHtml: `
        <div class="tpl-wireframe tpl-wire-premium" aria-hidden="true">
          <div class="wf-arch"><span></span></div>
          <i class="wf-script center"></i>
          <i class="wf-line center"></i>
          <i class="wf-seal"></i>
        </div>
      `,
    },
    {
      id: 'modern',
      name: 'Modern',
      label: 'Modern Editorial',
      badge: 'Contemporary',
      description:
        'An asymmetric editorial layout pairing bold typography, frosted message surface, vibrant accent bar, and floating artwork stage.',
      layoutClass: 'template-modern',
      previewHtml: `
        <div class="tpl-wireframe tpl-wire-modern" aria-hidden="true">
          <div class="wf-mod-left">
            <i class="wf-pill"></i>
            <i class="wf-script"></i>
            <i class="wf-box"></i>
          </div>
          <div class="wf-mod-right"><span></span></div>
        </div>
      `,
    },
  ];

  const TEMPLATE_MAP = new Map(TEMPLATES.map((t) => [t.id, t]));

  CardPlatform.templates = {
    list: TEMPLATES,
    getById(id) {
      return TEMPLATE_MAP.get(id) || TEMPLATE_MAP.get('classic');
    },
    has(id) {
      return TEMPLATE_MAP.has(id);
    },
  };
})(window);
