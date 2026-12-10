(function (global) {
  'use strict';

  const CardPlatform = (global.CardPlatform = global.CardPlatform || {});

  function buildShareUrl(payload) {
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = '';

    url.searchParams.set('occasion', payload.occasionId);
    url.searchParams.set('template', payload.templateId);
    url.searchParams.set('name', payload.name);
    url.searchParams.set('message', payload.message);
    if (payload.from) {
      url.searchParams.set('from', payload.from);
    }
    return url.toString();
  }

  function buildCleanBaseUrl() {
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = '';
    return url.toString();
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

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
      throw new Error('Clipboard copy failed');
    }
    return true;
  }

  function buildWhatsappUrl(payload, shareUrl) {
    const occasion = CardPlatform.occasions.getById(payload.occasionId);
    const fromLine = payload.from ? `\n— From ${payload.from}` : '';
    const text =
      `${occasion.headline}, ${payload.name}!\n\n` +
      `I created a personalized ${occasion.name} greeting card just for you.${fromLine}\n\n` +
      `Open your animated card here:\n${shareUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  async function triggerNativeShare(payload, shareUrl) {
    const occasion = CardPlatform.occasions.getById(payload.occasionId);
    if (typeof navigator.share === 'function') {
      await navigator.share({
        title: `${occasion.headline}, ${payload.name}!`,
        text: `Open your personalized ${occasion.name} greeting card`,
        url: shareUrl,
      });
      return 'shared';
    }
    await copyToClipboard(shareUrl);
    return 'copied';
  }

  function wrapLines(ctx, text, maxWidth) {
    const paragraphs = String(text || '').split(/\r?\n/);
    const lines = [];

    paragraphs.forEach((para) => {
      if (!para.trim()) {
        lines.push('');
        return;
      }
      const words = para.split(/\s+/);
      let currentLine = '';

      words.forEach((word) => {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        if (ctx.measureText(testLine).width > maxWidth && currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      });

      if (currentLine) lines.push(currentLine);
    });

    return lines;
  }

  /**
   * Renders the current personalized greeting card to a high-res PNG matching
   * the selected occasion and design template (classic | premium | modern).
   */
  async function downloadCardAsPng(payload) {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
        // Proceed with fallback fonts if font promise rejects
      }
    }

    const occasion = CardPlatform.occasions.getById(payload.occasionId);
    const tpl = payload.templateId || 'classic';
    const pal = occasion.palette;
    const isPremium = tpl === 'premium';
    const isModern = tpl === 'modern';

    const width = isPremium ? 1040 : 1400;
    const height = isPremium ? 1320 : 920;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = width;
    exportCanvas.height = height;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D unavailable');

    // Background Gradient
    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, pal.bgStart);
    bg.addColorStop(0.55, pal.bgMid);
    bg.addColorStop(1, pal.bgEnd);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Aura behind artwork
    const auraX = isPremium ? width / 2 : isModern ? 1080 : 340;
    const auraY = isPremium ? 310 : 450;
    const aura = ctx.createRadialGradient(auraX, auraY, 20, auraX, auraY, 320);
    aura.addColorStop(0, pal.auroraB);
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, width, height);

    // Borders
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = isPremium ? 4 : 3;
    ctx.strokeRect(36, 36, width - 72, height - 72);
    ctx.globalAlpha = 0.38;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(52, 52, width - 104, height - 104);
    ctx.globalAlpha = 1;

    // Rasterize SVG Artwork
    const rawSvg = CardPlatform.occasions
      .getIllustration(occasion.id, 'pngexport')
      .replace('<svg ', '<svg width="340" height="400" ');

    const svgBlob = new Blob([rawSvg], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);

    try {
      const img = await new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = svgUrl;
      });
      if (isPremium) {
        ctx.drawImage(img, (width - 340) / 2, 95, 340, 400);
      } else if (isModern) {
        ctx.drawImage(img, 880, 210, 390, 460);
      } else {
        ctx.drawImage(img, 120, 195, 420, 495);
      }
    } catch {
      // Continue text rendering if browser blocks SVG-to-Image rasterization
    } finally {
      URL.revokeObjectURL(svgUrl);
    }

    if (isPremium) {
      const centerX = width / 2;
      ctx.textAlign = 'center';

      ctx.fillStyle = pal.accent;
      ctx.font = '600 18px Poppins, sans-serif';
      ctx.fillText(occasion.eyebrow.toUpperCase(), centerX, 560);

      ctx.fillStyle = pal.accentBright;
      ctx.font = '400 78px "Great Vibes", Georgia, serif';
      ctx.fillText(occasion.headline, centerX, 650);

      ctx.fillStyle = '#a7b8d8';
      ctx.font = '500 16px Poppins, sans-serif';
      ctx.fillText('FOR', centerX, 710);

      ctx.fillStyle = '#f8f4ec';
      ctx.font = '400 58px "Great Vibes", Georgia, serif';
      ctx.fillText(payload.name, centerX, 775);

      ctx.fillStyle = '#d5e0f4';
      ctx.font = '300 24px Poppins, sans-serif';
      const lines = wrapLines(ctx, payload.message, 740).slice(0, 7);
      let y = 855;
      lines.forEach((line) => {
        ctx.fillText(line, centerX, y);
        y += 40;
      });

      if (payload.from) {
        ctx.fillStyle = pal.accentBright;
        ctx.font = '500 22px Poppins, sans-serif';
        ctx.fillText(`Warmly from ${payload.from}`, centerX, 1175);
      }

      ctx.fillStyle = pal.accent;
      ctx.font = '500 18px Poppins, sans-serif';
      ctx.fillText('Made with Love ❤️', centerX, 1235);
    } else if (isModern) {
      const leftX = 110;
      ctx.textAlign = 'left';

      ctx.fillStyle = pal.accent;
      ctx.font = '600 16px Poppins, sans-serif';
      ctx.fillText(occasion.eyebrow.toUpperCase(), leftX, 180);

      ctx.fillStyle = pal.accentBright;
      ctx.font = '700 56px Poppins, sans-serif';
      ctx.fillText(occasion.headline, leftX, 255);

      ctx.fillStyle = '#a7b8d8';
      ctx.font = '500 15px Poppins, sans-serif';
      ctx.fillText('FOR', leftX, 315);

      ctx.fillStyle = '#f8f4ec';
      ctx.font = '400 52px "Great Vibes", Georgia, serif';
      ctx.fillText(payload.name, leftX, 378);

      // Accent bar next to message
      ctx.fillStyle = pal.accent;
      ctx.fillRect(leftX, 425, 5, 220);

      ctx.fillStyle = '#d5e0f4';
      ctx.font = '300 23px Poppins, sans-serif';
      const lines = wrapLines(ctx, payload.message, 640).slice(0, 6);
      let y = 460;
      lines.forEach((line) => {
        ctx.fillText(line, leftX + 26, y);
        y += 38;
      });

      if (payload.from) {
        ctx.fillStyle = pal.accentBright;
        ctx.font = '500 20px Poppins, sans-serif';
        ctx.fillText(`Warmly from ${payload.from}`, leftX, 740);
      }

      ctx.fillStyle = pal.accent;
      ctx.font = '500 18px Poppins, sans-serif';
      ctx.fillText('Made with Love ❤️', leftX, 815);
    } else {
      const centerX = 950;
      ctx.textAlign = 'center';

      ctx.fillStyle = pal.accent;
      ctx.font = '600 18px Poppins, sans-serif';
      ctx.fillText(occasion.eyebrow.toUpperCase(), centerX, 175);

      ctx.fillStyle = pal.accentBright;
      ctx.font = '400 76px "Great Vibes", Georgia, serif';
      ctx.fillText(occasion.headline, centerX, 265);

      ctx.fillStyle = '#a7b8d8';
      ctx.font = '500 16px Poppins, sans-serif';
      ctx.fillText('FOR', centerX, 325);

      ctx.fillStyle = '#f8f4ec';
      ctx.font = '400 58px "Great Vibes", Georgia, serif';
      ctx.fillText(payload.name, centerX, 392);

      ctx.strokeStyle = pal.accent;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.moveTo(centerX - 130, 428);
      ctx.lineTo(centerX + 130, 428);
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.fillStyle = '#d5e0f4';
      ctx.font = '300 24px Poppins, sans-serif';
      const lines = wrapLines(ctx, payload.message, 600).slice(0, 7);
      let y = 486;
      lines.forEach((line) => {
        ctx.fillText(line, centerX, y);
        y += 38;
      });

      if (payload.from) {
        ctx.fillStyle = pal.accentBright;
        ctx.font = '500 22px Poppins, sans-serif';
        ctx.fillText(`Warmly from ${payload.from}`, centerX, 760);
      }

      ctx.fillStyle = pal.accent;
      ctx.font = '500 18px Poppins, sans-serif';
      ctx.fillText('Made with Love ❤️', centerX, 825);
    }

    const dataUrl = exportCanvas.toDataURL('image/png');
    const link = document.createElement('a');
    const safeName = payload.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'greeting';
    link.download = `${occasion.id}-${tpl}-card-${safeName}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  CardPlatform.sharing = {
    buildShareUrl,
    buildCleanBaseUrl,
    buildWhatsappUrl,
    copyToClipboard,
    triggerNativeShare,
    downloadCardAsPng,
  };
})(window);
