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
      `✨ ${occasion.headline}, ${payload.name}!\n\n` +
      `I created a personalized ${occasion.name} greeting card just for you.${fromLine}\n\n` +
      `Open your animated card here:\n${shareUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  async function triggerNativeShare(payload, shareUrl) {
    const occasion = CardPlatform.occasions.getById(payload.occasionId);
    if (typeof navigator.share === 'function') {
      await navigator.share({
        title: `${occasion.headline}, ${payload.name}!`,
        text: `Open your personalized ${occasion.name} greeting card ✨`,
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
   * Renders the current personalized greeting card to a high-res PNG and triggers download.
   */
  async function downloadCardAsPng(payload) {
    const occasion = CardPlatform.occasions.getById(payload.occasionId);
    const pal = occasion.palette;
    const width = 1400;
    const height = 920;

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

    // Subtle soft aura behind artwork
    const aura = ctx.createRadialGradient(340, 450, 20, 340, 450, 320);
    aura.addColorStop(0, pal.auroraB);
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, width, height);

    // Outer Champagne Border Frame
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, width - 72, height - 72);
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(52, 52, width - 104, height - 104);
    ctx.globalAlpha = 1;

    // Rasterize SVG Artwork cleanly onto Left Pane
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
      ctx.drawImage(img, 120, 180, 420, 495);
    } catch {
      // Continue text rendering even if browser blocks SVG-to-Image rasterization
    } finally {
      URL.revokeObjectURL(svgUrl);
    }

    // Right Typography Column
    const centerX = 950;
    ctx.textAlign = 'center';

    ctx.fillStyle = pal.accent;
    ctx.font = '600 18px Poppins, sans-serif';
    ctx.fillText(occasion.eyebrow.toUpperCase(), centerX, 175);

    ctx.fillStyle = pal.accentBright;
    ctx.font = '400 76px "Great Vibes", Georgia, serif';
    ctx.fillText(occasion.headline, centerX, 265);

    ctx.fillStyle = '#9db1d4';
    ctx.font = '500 16px Poppins, sans-serif';
    ctx.fillText('FOR', centerX, 325);

    ctx.fillStyle = '#f8f3e8';
    ctx.font = '400 58px "Great Vibes", Georgia, serif';
    ctx.fillText(payload.name, centerX, 392);

    // Divider line
    ctx.strokeStyle = pal.accent;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(centerX - 130, 428);
    ctx.lineTo(centerX + 130, 428);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Message Lines
    ctx.fillStyle = '#dce5f7';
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

    const dataUrl = exportCanvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `${occasion.id}-card-${payload.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'greeting'}.png`;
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
