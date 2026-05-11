import { CreativeBrief, buildBrief } from './prompt-engine';
import { Niche, Thumbnail } from '@/types';
import { uid, hashString, clamp } from './utils';
import { pickPhoto, loadCorsImage } from './photoLibrary';

/**
 * Provider-agnostic image generation. Swap `mockProvider` with `openaiProvider`
 * / `replicateProvider` later — interface stays identical.
 */
export interface ImageProvider {
  name: string;
  generate(brief: CreativeBrief): Promise<string>; // returns image URL or data URI
}

/**
 * Mock provider:
 *   1. Picks a curated Unsplash photo for the brief's niche.
 *   2. Draws it as the background on a canvas.
 *   3. Composites the ThumbIQ overlay (dim scrim, bold text, accent stripe,
 *      grain, vignette) — same overlay our real provider will apply later.
 *
 * If Unsplash fails (offline, CORS hiccup), falls back to the geometric
 * gradient + silhouette renderer so the UI never breaks.
 */
export const mockProvider: ImageProvider = {
  name: 'mock-canvas',
  async generate(brief: CreativeBrief): Promise<string> {
    return renderMockThumbnail(brief);
  },
};

let activeProvider: ImageProvider = mockProvider;
export function setProvider(p: ImageProvider) { activeProvider = p; }

/**
 * The "human-look optimization layer" — conceptually a post-process pipeline.
 * Real provider would chain through skin-detail / lighting / composition
 * refiners. Mock pipeline applies grain + vignette inside renderMockThumbnail.
 */
export async function humanLookPostProcess(dataUri: string): Promise<string> {
  return dataUri;
}

export async function generateThumbnails(input: {
  title: string;
  description?: string;
  niche: Niche;
  count?: number;
  styleHint?: string;
  projectId: string;
  userId: string;
}): Promise<Thumbnail[]> {
  const { title, description, niche, count = 6, styleHint, projectId, userId } = input;
  const briefs: CreativeBrief[] = Array.from({ length: count }, () =>
    buildBrief({ title, description, niche, styleHint }),
  );

  const results = await Promise.all(
    briefs.map(async (brief, i) => {
      const raw = await activeProvider.generate(brief);
      const polished = await humanLookPostProcess(raw);
      const score = clamp(
        65 + (hashString(brief.prompt) % 30) - i,
        50,
        99,
      );
      const thumb: Thumbnail = {
        id: uid('thb'),
        project_id: projectId,
        user_id: userId,
        image_url: polished,
        prompt_used: brief.prompt,
        style_tags: [niche, brief.expression.split(' ')[0], 'human-look'],
        hook: brief.hook,
        composition: brief.composition,
        expression: brief.expression,
        palette: brief.palette,
        text_overlay: brief.text_overlay,
        ctr_score: score,
        created_at: new Date().toISOString(),
      };
      return thumb;
    }),
  );
  return results;
}

// ============================================================
// Mock canvas renderer
// ============================================================

const W = 1280;
const H = 720;

async function renderMockThumbnail(brief: CreativeBrief): Promise<string> {
  const seed = hashString(brief.prompt);
  const photoUrl = pickPhoto(brief.niche, seed);
  const photo = await loadCorsImage(photoUrl);

  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;

  // Pick text side from seed → also dictates scrim side
  const textSide: 'left' | 'right' = seed % 2 === 0 ? 'right' : 'left';
  const [c1, c2, accent] = brief.palette;

  if (photo) {
    // ---- Photo path: real cinematic background + ThumbIQ overlay ----
    drawCover(ctx, photo, W, H);
    // Side scrim — directional gradient that hides the photo behind the text
    drawSideScrim(ctx, W, H, textSide);
    // Subtle warm-glow from accent side to give photo a "color-graded" feel
    drawWarmHighlight(ctx, W, H, textSide, accent || '#F5C400');
    // Bold accent stripe behind text band — thin, tasteful
    drawAccentRail(ctx, W, H, textSide, accent || '#F5C400');
    // Text overlay
    drawText(ctx, brief.text_overlay, textSide, accent || '#F5C400', W, H);
    // Niche badge (small chip top-left)
    drawNicheBadge(ctx, brief.niche);
    // ThumbIQ "human-look" pass — grain + vignette
    applyGrain(ctx, W, H, 0.04);
    applyVignette(ctx, W, H, 0.55);
  } else {
    // ---- Fallback path: original geometric renderer ----
    renderFallback(ctx, brief, seed, c1, c2, accent);
  }

  return c.toDataURL('image/jpeg', 0.84);
}

// ----------------- Photo-path helpers -----------------

function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, W: number, H: number) {
  // Object-fit: cover, center
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const target = W / H;
  const source = iw / ih;
  let sx = 0, sy = 0, sw = iw, sh = ih;
  if (source > target) {
    // image wider than target → crop sides
    sw = ih * target;
    sx = (iw - sw) / 2;
  } else {
    // image taller → crop top/bottom
    sh = iw / target;
    sy = (ih - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
}

function drawSideScrim(ctx: CanvasRenderingContext2D, W: number, H: number, side: 'left' | 'right') {
  const grad = ctx.createLinearGradient(
    side === 'left' ? 0 : W, 0,
    side === 'left' ? W * 0.7 : W * 0.3, 0,
  );
  grad.addColorStop(0, 'rgba(0,0,0,0.78)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.45)');
  grad.addColorStop(1, 'rgba(0,0,0,0.05)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
}

function drawWarmHighlight(ctx: CanvasRenderingContext2D, W: number, H: number, side: 'left' | 'right', accent: string) {
  // Soft accent-color glow opposite the text — gives the photo a cinematic warm rim
  const cx = side === 'left' ? W * 0.78 : W * 0.22;
  const cy = H * 0.55;
  const grad = ctx.createRadialGradient(cx, cy, 30, cx, cy, 520);
  grad.addColorStop(0, hexA(accent, 0.22));
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
}

function drawAccentRail(ctx: CanvasRenderingContext2D, W: number, H: number, side: 'left' | 'right', accent: string) {
  const x = side === 'left' ? 38 : W - 46;
  const grad = ctx.createLinearGradient(x, H * 0.18, x, H * 0.82);
  grad.addColorStop(0, hexA(accent, 0));
  grad.addColorStop(0.4, hexA(accent, 0.9));
  grad.addColorStop(0.6, hexA(accent, 0.9));
  grad.addColorStop(1, hexA(accent, 0));
  ctx.fillStyle = grad;
  ctx.fillRect(x, H * 0.18, 6, H * 0.64);
}

function drawNicheBadge(ctx: CanvasRenderingContext2D, niche: string) {
  const label = niche.toUpperCase();
  ctx.font = '700 22px Inter, ui-sans-serif, system-ui';
  const w = ctx.measureText(label).width + 24;
  const x = 32, y = 28;
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  roundRect(ctx, x, y, w, 30, 8);
  ctx.fill();
  ctx.fillStyle = '#F5C400';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(label, x + 12, y + 15);
}

// ----------------- Shared helpers -----------------

function hexA(hex: string, a: number) {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

function drawText(
  ctx: CanvasRenderingContext2D,
  text: string,
  side: 'left' | 'right',
  accent: string,
  W: number, H: number,
) {
  const words = text.split(' ');
  const fontSize = words.length > 3 ? 110 : 140;
  ctx.textBaseline = 'middle';
  ctx.textAlign = side === 'left' ? 'left' : 'right';
  const x = side === 'left' ? 70 : W - 70;

  ctx.font = `900 ${fontSize}px Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial`;

  const lines = chunkWords(words, 2);
  let y = H / 2 - ((lines.length - 1) * fontSize) / 2;
  for (const line of lines) {
    // outline
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#0A0A0A';
    ctx.strokeText(line, x, y);
    // fill
    ctx.fillStyle = accent;
    ctx.fillText(line, x, y);
    y += fontSize * 0.95;
  }
}

function chunkWords(words: string[], per: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < words.length; i += per) out.push(words.slice(i, i + per).join(' '));
  return out;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function applyGrain(ctx: CanvasRenderingContext2D, W: number, H: number, intensity: number) {
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 255 * intensity;
    d[i] = clamp255(d[i] + n);
    d[i + 1] = clamp255(d[i + 1] + n);
    d[i + 2] = clamp255(d[i + 2] + n);
  }
  ctx.putImageData(img, 0, 0);
}

function clamp255(n: number) { return n < 0 ? 0 : n > 255 ? 255 : n; }

function applyVignette(ctx: CanvasRenderingContext2D, W: number, H: number, strength: number) {
  const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.7);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(0,0,0,${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

// ----------------- Geometric fallback (if photo fails) -----------------

function renderFallback(
  ctx: CanvasRenderingContext2D,
  brief: CreativeBrief,
  seed: number,
  c1: string, c2: string, c3: string,
) {
  // base gradient background
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, c2 || '#0A0A0A');
  grad.addColorStop(1, '#000');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // accent radial blob
  const blobX = (seed % 2 === 0) ? W * 0.32 : W * 0.7;
  const blobY = H * 0.55;
  const radial = ctx.createRadialGradient(blobX, blobY, 40, blobX, blobY, 520);
  radial.addColorStop(0, hexA(c1, 0.85));
  radial.addColorStop(0.6, hexA(c1, 0.15));
  radial.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, W, H);

  // diagonal accent stripe
  ctx.save();
  ctx.translate(W * 0.5, H * 0.5);
  ctx.rotate(-0.18);
  ctx.fillStyle = hexA(c3 || '#F5C400', 0.18);
  ctx.fillRect(-W, -40, W * 2, 80);
  ctx.restore();

  // subject silhouette
  drawSubject(ctx, blobX, blobY + 40, c1, c3 || '#F5C400');
  drawText(ctx, brief.text_overlay, blobX < W / 2 ? 'right' : 'left', c3 || '#F5C400', W, H);

  applyGrain(ctx, W, H, 0.06);
  applyVignette(ctx, W, H, 0.55);
}

function drawSubject(
  ctx: CanvasRenderingContext2D,
  x: number, y: number,
  fill: string, rim: string,
) {
  ctx.fillStyle = '#0A0A0A';
  ctx.beginPath();
  ctx.moveTo(x - 280, y + 360);
  ctx.quadraticCurveTo(x, y + 80, x + 280, y + 360);
  ctx.lineTo(x + 280, y + 600);
  ctx.lineTo(x - 280, y + 600);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = hexA(fill, 0.95);
  ctx.beginPath();
  ctx.arc(x, y, 150, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = rim;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x + 24, y - 8, 150, Math.PI * 1.3, Math.PI * 1.85);
  ctx.stroke();

  ctx.fillStyle = '#0A0A0A';
  ctx.beginPath();
  ctx.ellipse(x - 50, y - 20, 18, 22, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 50, y - 20, 18, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(x - 46, y - 24, 6, 0, Math.PI * 2);
  ctx.arc(x + 54, y - 24, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1a0a0a';
  ctx.beginPath();
  ctx.ellipse(x, y + 50, 32, 22, 0, 0, Math.PI * 2);
  ctx.fill();
}
