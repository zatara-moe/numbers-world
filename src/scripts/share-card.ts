/**
 * share-card.ts: the square share card (angel numbers, the life timeline).
 *
 * Drawn in the browser on a canvas, 1080 by 1080, sized for Stories and posts.
 * The preview image IS the file that gets shared, so what you see is what goes
 * out. Nothing personal is ever drawn: no birth date, no name. The timeline
 * card shows chapter numbers only.
 *
 * Data comes from data-* attributes on [data-share-card]:
 *   data-kind="number"    data-big="111" data-line="..." data-path="/angel-numbers/111/"
 *   data-kind="timeline"  data-bars="9,1,1,9" data-widths="31,9,9,27" data-now="2" data-line="..."
 * The card redraws whenever those attributes change (the timeline sets them
 * after the visitor enters a date).
 */

const W = 1080;
const PLUM_DARK = '#2e2438';
const PLUM = '#4b3a5a';
const LILAC = '#e9dcee';
const BAR_COLORS = ['#4a7a8c', '#5b8c7e', '#6d6491', '#7c5a86'];
const SERIF = '"Source Serif 4 Variable", "Source Serif 4", Georgia, serif';
const SANS = '"DM Sans", Inter, system-ui, sans-serif';

async function fontsReady() {
  try {
    await Promise.all([
      document.fonts.load(`500 300px ${SANS}`),
      document.fonts.load(`400 56px ${SERIF}`),
    ]);
  } catch {}
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}

function base(ctx: CanvasRenderingContext2D, path: string) {
  const g = ctx.createLinearGradient(0, 0, W * 0.4, W);
  g.addColorStop(0, PLUM_DARK);
  g.addColorStop(1, PLUM);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, W);
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = `500 30px ${SANS}`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('NUMBERS WORLD', 80, 120);
  ctx.font = `400 30px ${SANS}`;
  ctx.fillText(`numbersworld.org${path}`, 80, W - 80);
}

function drawNumber(ctx: CanvasRenderingContext2D, d: DOMStringMap) {
  base(ctx, d.path || '/');
  const big = d.big || '';
  let size = 300;
  ctx.font = `500 ${size}px ${SANS}`;
  while (ctx.measureText(big).width > W - 160 && size > 120) { size -= 10; ctx.font = `500 ${size}px ${SANS}`; }
  ctx.fillStyle = LILAC;
  ctx.fillText(big, 72, 520);
  ctx.fillStyle = '#ffffff';
  ctx.font = `400 58px ${SERIF}`;
  wrap(ctx, d.line || '', W - 160).slice(0, 4).forEach((l, i) => ctx.fillText(l, 80, 640 + i * 76));
}

function drawTimeline(ctx: CanvasRenderingContext2D, d: DOMStringMap) {
  base(ctx, '/pinnacles/');
  ctx.fillStyle = '#ffffff';
  ctx.font = `400 64px ${SERIF}`;
  ctx.fillText('My life in four chapters', 80, 300);
  const bars = (d.bars || '').split(',');
  const widths = (d.widths || '').split(',').map(Number);
  const total = widths.reduce((a, b) => a + b, 0) || 1;
  const now = Number(d.now || -1);
  let x = 80;
  const y = 380, h = 120, span = W - 160;
  bars.forEach((n, i) => {
    const w = Math.max(70, (widths[i] / total) * span);
    ctx.globalAlpha = now >= 0 && i > now ? 0.5 : 1;
    ctx.fillStyle = BAR_COLORS[i % 4];
    ctx.fillRect(x, y, w - 6, h);
    if (i === now) { ctx.globalAlpha = 1; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.strokeRect(x + 3, y + 3, w - 12, h - 6); }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffffff';
    ctx.font = `500 64px ${SANS}`;
    const tw = ctx.measureText(n).width;
    ctx.fillText(n, x + (w - 6) / 2 - tw / 2, y + 84);
    x += w;
  });
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.font = `400 54px ${SERIF}`;
  wrap(ctx, d.line || '', W - 160).slice(0, 4).forEach((l, i) => ctx.fillText(l, 80, 640 + i * 72));
}

class Card {
  private canvas = document.createElement('canvas');
  private img: HTMLImageElement;
  private blob: Blob | null = null;
  constructor(private el: HTMLElement) {
    this.canvas.width = this.canvas.height = W;
    this.img = el.querySelector('[data-shc-img]')!;
    el.querySelector('[data-shc-share]')?.addEventListener('click', () => this.share());
    el.querySelector('[data-shc-save]')?.addEventListener('click', () => this.save());
    new MutationObserver(() => this.draw()).observe(el, { attributes: true, attributeFilter: ['data-big', 'data-line', 'data-bars', 'data-widths', 'data-now'] });
    this.draw();
  }

  private ready() {
    const d = this.el.dataset;
    return d.kind === 'timeline' ? !!d.bars : !!d.big;
  }

  async draw() {
    if (!this.ready()) return;
    await fontsReady();
    const ctx = this.canvas.getContext('2d')!;
    if (this.el.dataset.kind === 'timeline') drawTimeline(ctx, this.el.dataset); else drawNumber(ctx, this.el.dataset);
    this.img.src = this.canvas.toDataURL('image/png');
    this.blob = await new Promise((r) => this.canvas.toBlob((b) => r(b), 'image/png'));
    this.el.hidden = false;
  }

  private fileName() {
    const d = this.el.dataset;
    return d.kind === 'timeline' ? 'my-life-in-four-chapters.png' : `numbers-world-${d.big}.png`;
  }

  private async share() {
    const status = this.el.querySelector<HTMLElement>('[data-shc-status]');
    const url = location.origin + (this.el.dataset.kind === 'timeline' ? '/pinnacles/' : this.el.dataset.path || location.pathname);
    try {
      if (this.blob) {
        const file = new File([this.blob], this.fileName(), { type: 'image/png' });
        if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], url }); return; }
      }
      if (navigator.share) { await navigator.share({ url, title: document.title }); return; }
    } catch (e) {
      if ((e as DOMException).name === 'AbortError') return;
    }
    this.save();
    if (status) status.textContent = 'This browser cannot share images directly, so the card was saved instead.';
  }

  private save() {
    const a = document.createElement('a');
    a.href = this.img.src;
    a.download = this.fileName();
    a.click();
  }
}

document.querySelectorAll<HTMLElement>('[data-share-card]').forEach((el) => new Card(el));
