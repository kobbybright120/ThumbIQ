import { Niche } from '@/types';

/**
 * Curated Unsplash photo IDs grouped by niche.
 *
 * Each entry is a stable Unsplash photo ID. We hit images.unsplash.com directly
 * with crop + quality params; Unsplash sends `Access-Control-Allow-Origin: *`
 * so canvas can read the pixels without taint.
 *
 * Unsplash license:
 *   https://unsplash.com/license — free for commercial use, no attribution
 *   required (but appreciated). Swap any ID below by editing this map.
 */
const W = 1280;
const H = 720;

function unsplash(id: string): string {
  return `https://images.unsplash.com/photo-${id}?w=${W}&h=${H}&fit=crop&crop=entropy&q=72&auto=format`;
}

const RAW: Record<Niche, string[]> = {
  gaming: [
    '1542751371-adc38448a05e', // RGB gaming setup
    '1511512578047-dfb367046420', // controller close-up
    '1538481199705-c710c4e965fc', // gaming screen / esports
  ],
  finance: [
    '1611974789855-9c2a0a7236a3', // stock charts on screens
    '1554260570-e9689a3418b8',     // gold coins
    '1551288049-bebda4e38f71',     // laptop with charts
  ],
  vlog: [
    '1492691527719-9d1e07e534b4', // travel / sunlit forest
    '1469854523086-cc02fe5d8800', // open road / vista
    '1488646953014-85cb44e25828', // city travel
  ],
  commentary: [
    '1518791841217-8f162f1e1131', // kitten portrait (high-emotion subject)
    '1503342217505-b0a15ec3261c', // person at desk
    '1500648767791-00dcc994a43e', // face portrait, dramatic light
  ],
  storytelling: [
    '1481349518771-20055b2a7b24', // foggy, mysterious
    '1518709268805-4e9042af2176', // dark cinematic
    '1505059126661-3a4886e58dde', // lone figure
  ],
  tech: [
    '1518770660439-4636190af475', // circuit / hardware
    '1581094794329-c8112a89af12', // code on screen
    '1517694712202-14dd9538aa97', // laptop, dark
  ],
  fitness: [
    '1571019613454-1cb2f99b2d8b', // gym weights
    '1517836357463-d25dfeac3438', // runner silhouette
    '1534438327276-14e5300c3a48', // workout
  ],
  education: [
    '1503676260728-1c00da094a0b', // study lamp
    '1488998427799-e3362cec87c3', // books stack
    '1456513080510-7bf3a84b82f8', // chalkboard
  ],
  food: [
    '1504674900247-0877df9cc836', // burger / food close-up
    '1495474472287-4d71bcdd2085', // chef cooking
    '1567620905732-2d1ec7ab7445', // food styling
  ],
  music: [
    '1493225457124-a3eb161ffa5f', // concert crowd
    '1511671782779-c97d3d27a1d4', // headphones
    '1470225620780-dba8ba36b745', // live performance
  ],
};

const PHOTO_LIBRARY: Record<Niche, string[]> = Object.fromEntries(
  (Object.entries(RAW) as [Niche, string[]][]).map(([niche, ids]) => [
    niche,
    ids.map(unsplash),
  ]),
) as Record<Niche, string[]>;

/**
 * Pick a photo URL from the curated library for a given niche.
 * `seed` is any positive integer — modulo'd into the list so the same
 * (niche, seed) pair always returns the same photo. Used to keep generations
 * deterministic between renders.
 */
export function pickPhoto(niche: Niche, seed: number): string {
  const list = PHOTO_LIBRARY[niche] ?? PHOTO_LIBRARY.storytelling;
  return list[seed % list.length];
}

/** Module cache so the same URL never decodes twice */
const imageCache = new Map<string, HTMLImageElement | null>();

/**
 * Load an image as an HTMLImageElement for use on a canvas. Sets crossOrigin
 * so we can read pixels (Unsplash serves CORS-friendly responses). On any
 * failure, resolves to null so the caller can fall back gracefully.
 */
export function loadCorsImage(url: string): Promise<HTMLImageElement | null> {
  if (imageCache.has(url)) return Promise.resolve(imageCache.get(url) ?? null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => { imageCache.set(url, img); resolve(img); };
    img.onerror = () => { imageCache.set(url, null); resolve(null); };
    img.src = url;
  });
}
