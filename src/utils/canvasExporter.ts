import { jsPDF } from 'jspdf';
import {
  ENVELOPE_COLORS,
  LETTER_FONTS,
  LETTER_PAPERS,
  RIBBON_COLORS,
  WAX_SEAL_COLORS,
  WRAPPING_PAPERS,
} from '../data/presets';
import { BouquetConfig, ChristmasGift, LetterConfig } from '../types/gift';

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    if (!para.trim()) {
      lines.push('');
      continue;
    }
    const words = para.split(/\s+/);
    let current = '';
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

function drawLetterOnCanvas(
  ctx: CanvasRenderingContext2D,
  letter: LetterConfig,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const paper = LETTER_PAPERS.find((p) => p.id === letter.paper) ?? LETTER_PAPERS[0];
  const fontObj = LETTER_FONTS.find((f) => f.id === letter.font) ?? LETTER_FONTS[0];

  ctx.save();
  ctx.translate(x, y);

  // Paper shadow & background
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = paper.bgHex;
  ctx.beginPath();
  ctx.roundRect(0, 0, w, h, 10);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Soft parchment vignette
  const grad = ctx.createRadialGradient(w * 0.3, h * 0.2, w * 0.1, w * 0.5, h * 0.5, w * 0.85);
  grad.addColorStop(0, 'rgba(255,255,255,0.35)');
  grad.addColorStop(1, 'rgba(130,90,42,0.16)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Outer paper edge
  ctx.strokeStyle = paper.edgeHex;
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, w - 3, h - 3);

  // Decorative Border
  if (letter.border === 'holly-gold' || letter.paper === 'crimson-gold') {
    ctx.strokeStyle = '#7A121C';
    ctx.lineWidth = 5;
    ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.strokeStyle = '#D4AF6A';
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 26, w - 52, h - 52);
  } else if (letter.border === 'gold-filigree') {
    ctx.strokeStyle = '#C8A25B';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(22, 22, w - 44, h - 44);
    ctx.strokeStyle = 'rgba(200,162,91,0.5)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(30, 30, w - 60, h - 60);
  } else if (letter.border === 'vintage-post') {
    ctx.setLineDash([10, 7]);
    ctx.strokeStyle = '#8A6421';
    ctx.lineWidth = 2;
    ctx.strokeRect(22, 22, w - 44, h - 44);
    ctx.setLineDash([]);
  } else if (letter.border === 'snowflake') {
    ctx.strokeStyle = '#8BA3B0';
    ctx.lineWidth = 2;
    ctx.strokeRect(22, 22, w - 44, h - 44);
  } else if (letter.border === 'pine-cabin') {
    ctx.strokeStyle = 'rgba(110,79,44,0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, w - 40, h - 40);
  }

  // Velvet Bow decoration top-left
  if (letter.decorations.includes('velvet-bow')) {
    ctx.save();
    ctx.translate(64, 58);
    ctx.fillStyle = '#7A121C';
    ctx.strokeStyle = '#D4AF6A';
    ctx.lineWidth = 1.6;
    // Tails
    ctx.beginPath();
    ctx.moveTo(-4, 4);
    ctx.lineTo(-26, 48);
    ctx.lineTo(-10, 42);
    ctx.lineTo(-2, 10);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(4, 4);
    ctx.lineTo(26, 48);
    ctx.lineTo(10, 42);
    ctx.lineTo(2, 10);
    ctx.fill();
    // Loops
    ctx.beginPath();
    ctx.ellipse(-18, -4, 18, 11, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(18, -4, 18, 11, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#53070E';
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Holly corner top-right
  if (letter.decorations.includes('holly-corner')) {
    ctx.save();
    ctx.translate(w - 64, 52);
    ctx.fillStyle = '#1E4A2E';
    ctx.beginPath();
    ctx.ellipse(-14, -4, 16, 7, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(14, -2, 16, 7, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9E1621';
    ctx.beginPath();
    ctx.arc(0, 2, 5.5, 0, Math.PI * 2);
    ctx.arc(7, 8, 4.8, 0, Math.PI * 2);
    ctx.arc(-6, 8, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Winter Cabin footer silhouette
  if (letter.decorations.includes('winter-cabin')) {
    ctx.save();
    ctx.globalAlpha = 0.36;
    ctx.fillStyle = '#4A3826';
    const baseY = h - 30;
    // Pine silhouettes
    for (const px of [58, 86, w - 92, w - 62]) {
      ctx.beginPath();
      ctx.moveTo(px, baseY - 46);
      ctx.lineTo(px - 18, baseY);
      ctx.lineTo(px + 18, baseY);
      ctx.closePath();
      ctx.fill();
    }
    // Cabin
    const cx = w / 2;
    ctx.strokeStyle = '#4A3826';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - 28, baseY - 28, 56, 28);
    ctx.beginPath();
    ctx.moveTo(cx - 34, baseY - 28);
    ctx.lineTo(cx, baseY - 50);
    ctx.lineTo(cx + 34, baseY - 28);
    ctx.stroke();
    ctx.fillStyle = '#E8A838';
    ctx.fillRect(cx - 18, baseY - 20, 10, 10);
    ctx.fillRect(cx + 8, baseY - 20, 10, 10);
    ctx.restore();
  }

  // Typography
  const padX = 76;
  const maxTextW = w - padX * 2;
  const scaleRatio = w / 640;
  const bodySize = Math.round(letter.fontSize * 1.45 * scaleRatio);
  const greetingSize = Math.round(bodySize * 1.48);

  const fontFamily = fontObj.cssFamily;
  ctx.fillStyle = letter.textColor;
  ctx.textAlign = letter.alignment;

  const anchorX =
    letter.alignment === 'center'
      ? w / 2
      : letter.alignment === 'right'
        ? w - padX
        : padX;

  let cursorY = letter.decorations.includes('velvet-bow') ? 132 : 98;

  const displayGreeting = letter.recipientName.trim()
    ? letter.greeting.includes(letter.recipientName.trim())
      ? letter.greeting
      : letter.greeting.endsWith(',')
        ? `${letter.greeting.slice(0, -1)} ${letter.recipientName.trim()},`
        : `${letter.greeting} ${letter.recipientName.trim()}`
    : letter.greeting;

  ctx.font = `600 ${greetingSize}px ${fontFamily}`;
  ctx.fillText(displayGreeting, anchorX, cursorY);
  cursorY += greetingSize * 1.45;

  ctx.font = `400 ${bodySize}px ${fontFamily}`;
  const bodyLines = wrapCanvasText(ctx, letter.body, maxTextW);
  const lineHeight = bodySize * 1.62;
  for (const line of bodyLines) {
    if (cursorY > h - 180) break;
    ctx.fillText(line, anchorX, cursorY);
    cursorY += lineHeight;
  }

  // Signature
  cursorY = Math.max(cursorY + 22, h - 155);
  ctx.font = `600 ${Math.round(bodySize * 1.15)}px ${fontFamily}`;
  const sigLines = letter.signature.split('\n');
  for (const sLine of sigLines) {
    ctx.fillText(sLine, anchorX, cursorY);
    cursorY += bodySize * 1.3;
  }

  if (letter.postscript.trim()) {
    ctx.globalAlpha = 0.72;
    ctx.font = `italic 400 ${Math.round(bodySize * 0.78)}px ${fontFamily}`;
    ctx.fillText(letter.postscript, anchorX, cursorY + 8);
  }

  ctx.restore();
}

function drawBouquetOnCanvas(
  ctx: CanvasRenderingContext2D,
  bouquet: BouquetConfig,
  cx: number,
  cy: number,
  scale = 1
) {
  const wrap = WRAPPING_PAPERS.find((w) => w.id === bouquet.wrappingPaper) ?? WRAPPING_PAPERS[0];
  const ribbon = RIBBON_COLORS.find((r) => r.hex === bouquet.ribbonColor) ?? RIBBON_COLORS[0];

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Back wrap
  ctx.fillStyle = wrap.secondaryHex;
  ctx.strokeStyle = wrap.trimHex;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-125, -40);
  ctx.lineTo(-65, -130);
  ctx.lineTo(0, -108);
  ctx.lineTo(65, -130);
  ctx.lineTo(125, -40);
  ctx.lineTo(42, 125);
  ctx.lineTo(-42, 125);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Greenery sprigs
  if (bouquet.foliage.includes('noble-fir')) {
    ctx.fillStyle = '#1B4329';
    for (const deg of [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75]) {
      ctx.save();
      ctx.rotate(deg);
      ctx.beginPath();
      ctx.ellipse(0, -90, 14, 62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Blooms
  const allBlooms: { species: string; color: string }[] = [];
  for (const f of bouquet.flowers) {
    for (let i = 0; i < f.count; i++) {
      allBlooms.push({ species: f.species, color: f.color });
    }
  }

  allBlooms.forEach((b, idx) => {
    const angle = idx * 2.39996;
    const rad = 18 + Math.sqrt((idx + 1) / Math.max(1, allBlooms.length)) * 78;
    const bx = Math.cos(angle) * rad * 1.1;
    const by = -48 + Math.sin(angle) * rad * 0.7;

    ctx.save();
    ctx.translate(bx, by);
    if (b.species === 'babys-breath') {
      ctx.fillStyle = b.color;
      for (const [dx, dy] of [[-7, -5], [6, -6], [0, 4], [-5, 5], [7, 3]]) {
        ctx.beginPath();
        ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (b.species === 'white-lily') {
      ctx.fillStyle = b.color;
      for (let p = 0; p < 6; p++) {
        ctx.save();
        ctx.rotate((p * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, -16, 6, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#D4A838';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.species === 'sunflower') {
      ctx.fillStyle = b.color;
      for (let p = 0; p < 12; p++) {
        ctx.save();
        ctx.rotate((p * Math.PI) / 6);
        ctx.beginPath();
        ctx.ellipse(0, -16, 4.5, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#3B200E';
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.18)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-2, -2, 11, 0, Math.PI * 1.5);
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.stroke();
    }
    ctx.restore();
  });

  // Front Wrap Cone
  ctx.fillStyle = wrap.primaryHex;
  ctx.strokeStyle = wrap.trimHex;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-128, -8);
  ctx.lineTo(-42, 125);
  ctx.lineTo(42, 125);
  ctx.lineTo(128, -8);
  ctx.lineTo(0, 54);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Stem cone bottom
  ctx.fillStyle = wrap.secondaryHex;
  ctx.beginPath();
  ctx.moveTo(-42, 125);
  ctx.lineTo(-26, 208);
  ctx.lineTo(26, 208);
  ctx.lineTo(42, 125);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Ribbon & Bow
  ctx.fillStyle = ribbon.hex;
  ctx.fillRect(-44, 108, 88, 22);
  ctx.beginPath();
  ctx.ellipse(-28, 116, 26, 14, -0.25, 0, Math.PI * 2);
  ctx.ellipse(28, 116, 26, 14, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 118, 10, 0, Math.PI * 2);
  ctx.fillStyle = ribbon.darkHex;
  ctx.fill();

  // Gift Tag
  if (bouquet.showTag) {
    ctx.save();
    ctx.translate(46, 140);
    ctx.rotate(0.14);
    ctx.fillStyle = '#F6EBDA';
    ctx.strokeStyle = '#C5A36E';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(0, 0, 58, 74, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1F462E';
    ctx.beginPath();
    ctx.moveTo(29, 16);
    ctx.lineTo(17, 42);
    ctx.lineTo(41, 42);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3B2314';
    ctx.font = '600 9px Lora, serif';
    ctx.textAlign = 'center';
    ctx.fillText((bouquet.tagMessage || 'With Love').slice(0, 14), 29, 60);
    ctx.restore();
  }

  ctx.restore();
}

export async function renderLetterCanvas(letter: LetterConfig): Promise<HTMLCanvasElement> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1560;
  const ctx = canvas.getContext('2d')!;

  // Rich burgundy matte border around letter
  const bg = ctx.createLinearGradient(0, 0, 1200, 1560);
  bg.addColorStop(0, '#2F090E');
  bg.addColorStop(1, '#160406');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1200, 1560);

  drawLetterOnCanvas(ctx, letter, 90, 90, 1020, 1380);
  return canvas;
}

export async function downloadLetterImage(letter: LetterConfig) {
  const canvas = await renderLetterCanvas(letter);
  const url = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  const name = letter.recipientName.trim() || 'christmas';
  link.download = `dear-christmas-letter-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
  link.href = url;
  link.click();
}

export async function exportLetterPdf(letter: LetterConfig) {
  const canvas = await renderLetterCanvas(letter);
  const imgData = canvas.toDataURL('image/jpeg', 0.94);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: [600, 780],
  });
  pdf.addImage(imgData, 'JPEG', 0, 0, 600, 780);
  const name = letter.recipientName.trim() || 'christmas';
  pdf.save(`dear-christmas-letter-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`);
}

export async function downloadGiftCompositionImage(gift: ChristmasGift) {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 1800;
  canvas.height = 1180;
  const ctx = canvas.getContext('2d')!;

  // Deep Candlelit Burgundy Backdrop
  const bg = ctx.createRadialGradient(900, 520, 120, 900, 590, 1100);
  bg.addColorStop(0, '#541018');
  bg.addColorStop(0.55, '#2A070C');
  bg.addColorStop(1, '#120305');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1800, 1180);

  // Subtle snowfall dots
  ctx.fillStyle = 'rgba(255, 248, 232, 0.35)';
  for (let i = 0; i < 95; i++) {
    const sx = ((i * 197) % 1760) + 20;
    const sy = ((i * 113) % 1140) + 20;
    const sr = (i % 3) + 1.2;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Gold Outer Keepsake Frame
  ctx.strokeStyle = 'rgba(212, 175, 106, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, 1728, 1108);

  // Header
  ctx.fillStyle = '#E8C988';
  ctx.textAlign = 'center';
  ctx.font = "400 66px 'Great Vibes', cursive";
  ctx.fillText('Dear Christmas', 900, 110);

  ctx.fillStyle = 'rgba(250, 244, 232, 0.82)';
  ctx.font = "500 22px 'Cormorant Garamond', Georgia, serif";
  const recipient = gift.letter.recipientName.trim() || 'Someone Special';
  ctx.fillText(`A Keepsake Letter & Bouquet for ${recipient}`, 900, 148);

  // Letter on Left
  drawLetterOnCanvas(ctx, gift.letter, 110, 195, 760, 890);

  // Bouquet on Right
  drawBouquetOnCanvas(ctx, gift.bouquet, 1340, 480, 1.55);

  // Envelope + Wax Seal below Bouquet
  const envColor = ENVELOPE_COLORS.find((c) => c.id === gift.envelope.color) ?? ENVELOPE_COLORS[0];
  const waxColor = WAX_SEAL_COLORS.find((w) => w.id === gift.envelope.waxColor) ?? WAX_SEAL_COLORS[0];

  ctx.save();
  ctx.translate(1150, 825);
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 24;
  ctx.fillStyle = envColor.bodyHex;
  ctx.strokeStyle = envColor.shadowHex;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(0, 0, 380, 240, 8);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.stroke();

  // Flap
  ctx.fillStyle = envColor.flapHex;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(380, 0);
  ctx.lineTo(190, 136);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Wax Seal
  ctx.fillStyle = waxColor.hex;
  ctx.beginPath();
  ctx.arc(190, 132, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = waxColor.darkHex;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = envColor.textHex;
  ctx.textAlign = 'center';
  ctx.font = "400 28px 'Great Vibes', cursive";
  ctx.fillText(gift.envelope.recipientLine || recipient, 190, 206);
  ctx.restore();

  const url = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `dear-christmas-gift-${recipient.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
  link.href = url;
  link.click();
}
