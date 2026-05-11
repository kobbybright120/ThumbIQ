import { Niche } from '@/types';

/**
 * Convert a video idea into a structured creative brief that can be sent to
 * any image-generation backend. This is intentionally provider-agnostic — the
 * `lib/ai.ts` layer consumes this brief and either calls a real model or
 * renders a mock thumbnail.
 */
export interface CreativeBrief {
  hook: string;            // emotional hook line ("HE LOST $1M")
  curiosity_gap: string;   // why a viewer must click
  visual_conflict: string; // the central tension shown in the image
  composition: string;     // rule-of-thirds, centered subject, etc.
  expression: string;      // shocked, smug, terrified...
  palette: string[];       // 3-5 hex colors
  text_overlay: string;    // big-text overlay (3-6 words max)
  human_look_directives: string[]; // instructions for the post-process layer
  niche: Niche;            // creator niche — drives bg photo + palette
  prompt: string;          // final flattened prompt
}

const HOOK_PATTERNS = [
  (t: string) => `THE TRUTH ABOUT ${t.toUpperCase()}`,
  (t: string) => `I TRIED ${t.toUpperCase()} FOR 30 DAYS`,
  (t: string) => `${t.toUpperCase()} GONE WRONG`,
  (t: string) => `NOBODY TALKS ABOUT THIS`,
  (t: string) => `${t.toUpperCase()}?!`,
  (t: string) => `WHY ${t.toUpperCase()} CHANGED EVERYTHING`,
];

const NICHE_PALETTE: Record<Niche, string[][]> = {
  gaming: [['#FF2D55', '#0A0A0A', '#F5C400'], ['#00E0FF', '#1B1B3A', '#FF3D6E']],
  finance: [['#00C566', '#0A0A0A', '#F5C400'], ['#0A2540', '#FFD300', '#FFFFFF']],
  vlog: [['#FFB199', '#0A0A0A', '#F5C400'], ['#FFD8A8', '#222', '#F5C400']],
  commentary: [['#0A0A0A', '#F5C400', '#FFFFFF'], ['#1A1A1A', '#FF3D3D', '#EDEDED']],
  storytelling: [['#1F1147', '#F5C400', '#FF7A59'], ['#0A0A0A', '#9D4EDD', '#F5C400']],
  tech: [['#00E0FF', '#0A0A0A', '#F5C400'], ['#0A0A0A', '#7A5CFF', '#FFFFFF']],
  fitness: [['#FF6B00', '#0A0A0A', '#F5C400'], ['#0A0A0A', '#00E676', '#FFFFFF']],
  education: [['#0A2540', '#F5C400', '#FFFFFF'], ['#0A0A0A', '#3DDC97', '#F5C400']],
  food: [['#FF3D3D', '#FFB400', '#0A0A0A'], ['#1A0F00', '#F5C400', '#FF7A59']],
  music: [['#9D4EDD', '#FF006E', '#0A0A0A'], ['#0A0A0A', '#F5C400', '#00E0FF']],
};

const COMPOSITIONS = [
  'subject left, large bold text right (rule of thirds)',
  'centered face close-up, text top + bottom split',
  'object hero center, hand reaching from edge',
  'split-screen before / after with arrow',
  'low-angle hero shot with city / room behind',
];

const EXPRESSIONS = [
  'wide-eyed shocked',
  'smug knowing smirk',
  'serious determined glare',
  'mouth-open disbelief',
  'concerned squint',
];

const HUMAN_LOOK = [
  'natural skin texture, visible pores, no plastic skin',
  'realistic three-point lighting, soft key + warm rim',
  'slight motion in hair / fabric — no frozen mannequin pose',
  'asymmetric composition — avoid perfectly mirrored AI symmetry',
  'high mobile-thumbnail readability — focal point under 40% area',
  'one strong color contrast — avoid AI rainbow-vomit palettes',
  'subtle film grain + chromatic aberration to break AI cleanness',
];

function pickFrom<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

export function buildBrief(input: {
  title: string;
  description?: string;
  niche: Niche;
  styleHint?: string;
}): CreativeBrief {
  const { title, description, niche, styleHint } = input;
  const seed = Math.floor(Math.random() * 1000);
  const palette = pickFrom(NICHE_PALETTE[niche], seed);
  const composition = pickFrom(COMPOSITIONS, seed + 1);
  const expression = pickFrom(EXPRESSIONS, seed + 2);
  const text_overlay = pickFrom(HOOK_PATTERNS, seed + 3)(
    title.split(' ').slice(0, 3).join(' '),
  );
  const hook = `Open loop: viewer must know what happens next in "${title}".`;
  const curiosity_gap =
    'Show the result before showing the cause — viewer scrolls back to find out why.';
  const visual_conflict =
    description?.slice(0, 80) ||
    `${title} — surprising outcome contradicts expectation`;

  const directives = HUMAN_LOOK;

  const prompt = [
    `YouTube thumbnail, 1280x720, niche: ${niche}.`,
    `Concept: ${visual_conflict}.`,
    `Composition: ${composition}.`,
    `Subject expression: ${expression}.`,
    `Text overlay (large bold sans, 3-5 words): "${text_overlay}".`,
    `Color palette: ${palette.join(', ')}.`,
    styleHint ? `Match creator style: ${styleHint}.` : '',
    `Human-look directives: ${directives.join('; ')}.`,
    'Negative: AI-generic, plastic skin, symmetrical, low contrast, busy background, 6-finger hands, melted text.',
  ]
    .filter(Boolean)
    .join(' ');

  return {
    hook,
    curiosity_gap,
    visual_conflict,
    composition,
    expression,
    palette,
    text_overlay,
    human_look_directives: directives,
    niche,
    prompt,
  };
}

/**
 * Refinement engine: takes a chat command and a current brief, returns a
 * patched brief. Keeps things deterministic-ish so the UI feels responsive.
 */
export function refineBrief(brief: CreativeBrief, command: string): CreativeBrief {
  const c = command.toLowerCase();
  const next = { ...brief, palette: [...brief.palette] };

  if (/\b(shock|surpris|disbelief)\b/.test(c)) next.expression = 'wide-eyed shocked';
  if (/\b(angry|mad|rage)\b/.test(c)) next.expression = 'furious glare';
  if (/\b(smug|smirk)\b/.test(c)) next.expression = 'smug knowing smirk';
  if (/\b(scared|terrified|fear)\b/.test(c)) next.expression = 'mouth-open disbelief';

  if (/\bcontrast\b/.test(c)) next.palette = [next.palette[0], '#FFFFFF', '#0A0A0A'];
  if (/\bclutter|simpl|minimal\b/.test(c))
    next.composition = 'centered face close-up, single text line bottom';
  if (/\bbigger text|larger text|text bigger\b/.test(c))
    next.text_overlay = next.text_overlay.toUpperCase();
  if (/\bmrbeast\b/.test(c)) {
    next.palette = ['#FF2D55', '#0A0A0A', '#F5C400'];
    next.expression = 'wide-eyed shocked';
    next.composition = 'subject left, huge bold yellow text right, money/object hero';
  }
  if (/\bcinematic|moody|dark\b/.test(c)) {
    next.palette = ['#0A0A0A', '#F5C400', '#1A1A1A'];
    next.composition = 'low-key lighting, subject rim-lit, deep shadows';
  }

  next.prompt = `${brief.prompt}\nRefinement: ${command}`;
  return next;
}
