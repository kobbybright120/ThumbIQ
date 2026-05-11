import { motion } from 'framer-motion';
import { Fingerprint } from 'lucide-react';
import { StyleProfile } from '@/types';
import { hashString } from '@/lib/utils';

interface Props {
  profile: StyleProfile;
}

const AXES = ['Contrast', 'Emotion', 'Text', 'Composition', 'Color', 'Motion'] as const;

/**
 * StyleDNA — futuristic "style fingerprint" viz for a creator's Style Profile.
 *  - Animated radar chart (SVG, no chart lib)
 *  - Palette swatches
 *  - Pattern chips
 *  - Identity signature (hash-based geometric mark)
 */
export default function StyleDNA({ profile }: Props) {
  // derive deterministic scores from profile so the viz is stable
  const seed = hashString(profile.id);
  const values = AXES.map((_, i) => {
    const raw = ((seed >> (i * 4)) & 0xff) / 255;
    return Math.round(45 + raw * 50); // 45-95
  });

  const palette = profile.extracted_style.palette;
  const tone = profile.extracted_style.emotional_tone;
  const composition = profile.extracted_style.composition;
  const textStyle = profile.extracted_style.text_style;

  return (
    <div className="card relative overflow-hidden p-6 md:p-8">
      {/* ambient yellow glow */}
      <div
        className="absolute -top-24 -right-24 h-72 w-72 rounded-full pointer-events-none"
        style={{ background: 'rgba(245,196,0,0.16)', filter: 'blur(110px)' }}
      />

      <div className="relative">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-text-muted">
          <Fingerprint className="h-3 w-3 text-accent" />
          Style DNA
        </div>
        <div className="mt-1 flex items-baseline justify-between gap-4 flex-wrap">
          <h2 className="font-display text-2xl md:text-3xl font-[700] tracking-[-0.02em]">
            <span className="text-gradient">{profile.name}</span>
            <span className="text-text-dim text-base ml-3 font-display font-[500] tracking-normal">signature</span>
          </h2>
          <Signature seed={seed} />
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Radar chart */}
          <div className="relative w-full aspect-square max-w-[360px] mx-auto">
            <RadarChart values={values} />
          </div>

          {/* Attributes column */}
          <div className="space-y-5">
            <Attr label="Palette">
              <div className="flex items-center gap-2 flex-wrap">
                {palette.map((c) => (
                  <div
                    key={c}
                    className="flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2 py-1"
                  >
                    <span className="h-4 w-4 rounded-md border border-white/[0.08]" style={{ background: c }} />
                    <span className="text-[10px] uppercase tracking-wider text-text-muted">{c}</span>
                  </div>
                ))}
              </div>
            </Attr>

            <Attr label="Tone">
              <span className="chip border-accent/30 bg-accent/[0.06] text-accent">{tone}</span>
            </Attr>

            <Attr label="Composition">
              <div className="text-sm text-text">{composition}</div>
            </Attr>

            <Attr label="Text style">
              <div className="text-sm text-text">{textStyle}</div>
            </Attr>

            <Attr label="Pattern signals">
              <div className="flex items-center gap-1.5 flex-wrap">
                {derivePatterns(seed).map((p) => (
                  <span key={p} className="chip">{p}</span>
                ))}
              </div>
            </Attr>
          </div>
        </div>

        {/* Axis legend below the chart on mobile */}
        <div className="mt-7 grid grid-cols-3 sm:grid-cols-6 gap-3">
          {AXES.map((a, i) => (
            <div key={a} className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-2.5 text-center">
              <div className="text-[10px] uppercase tracking-wider text-text-muted">{a}</div>
              <div className="mt-1 text-sm font-display font-[700] text-accent">{values[i]}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Attr({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.18em] text-text-muted mb-2">{label}</div>
      {children}
    </div>
  );
}

function Signature({ seed }: { seed: number }) {
  // generate 6 deterministic dot positions to form a creator "mark"
  const dots = Array.from({ length: 6 }).map((_, i) => {
    const a = ((seed >> (i * 5)) & 0x3f) / 0x3f;
    const b = ((seed >> (i * 7)) & 0x3f) / 0x3f;
    return { x: 6 + a * 28, y: 6 + b * 20 };
  });
  return (
    <svg viewBox="0 0 40 32" className="h-7 w-10 text-accent">
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="1.2" fill="currentColor" opacity={0.6 + (i % 3) * 0.15} />
      ))}
      {dots.slice(0, -1).map((d, i) => (
        <line key={`l${i}`} x1={d.x} y1={d.y} x2={dots[i + 1].x} y2={dots[i + 1].y} stroke="currentColor" strokeWidth="0.4" opacity="0.4" />
      ))}
    </svg>
  );
}

function RadarChart({ values }: { values: number[] }) {
  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.4;
  const n = values.length;

  const pointFor = (i: number, v: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const r = radius * (v / 100);
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r] as const;
  };

  const polyPath = values
    .map((v, i) => {
      const [x, y] = pointFor(i, v);
      return `${i === 0 ? 'M' : 'L'}${x},${y}`;
    })
    .join(' ') + ' Z';

  const ringPaths = [0.25, 0.5, 0.75, 1].map((scale) =>
    Array.from({ length: n })
      .map((_, i) => {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        const r = radius * scale;
        return `${i === 0 ? 'M' : 'L'}${cx + Math.cos(angle) * r},${cy + Math.sin(angle) * r}`;
      })
      .join(' ') + ' Z'
  );

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full">
      {/* concentric rings */}
      {ringPaths.map((p, i) => (
        <path key={i} d={p} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      ))}
      {/* axes */}
      {values.map((_, i) => {
        const [x, y] = pointFor(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(255,255,255,0.06)" />;
      })}
      {/* value polygon */}
      <motion.path
        d={polyPath}
        fill="rgba(245,196,0,0.18)"
        stroke="#F5C400"
        strokeWidth="1.5"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'center', filter: 'drop-shadow(0 0 12px rgba(245,196,0,0.4))' }}
      />
      {/* dots */}
      {values.map((v, i) => {
        const [x, y] = pointFor(i, v);
        return (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r="3.5"
            fill="#F5C400"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.05, duration: 0.3 }}
          />
        );
      })}
      {/* axis labels */}
      {AXES.map((label, i) => {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        const x = cx + Math.cos(angle) * (radius + 18);
        const y = cy + Math.sin(angle) * (radius + 18);
        return (
          <text
            key={label}
            x={x}
            y={y}
            fill="#8A8A8A"
            fontSize="10"
            fontFamily="Satoshi, Inter, sans-serif"
            letterSpacing="1.5"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {label.toUpperCase()}
          </text>
        );
      })}
    </svg>
  );
}

function derivePatterns(seed: number): string[] {
  const all = [
    'High-contrast face', 'Hero object', 'Split layout', 'Single subject',
    'Negative space', 'Big arrow', 'Bold yellow text', 'Cinematic light',
    'Rim lighting', 'Reaction zoom', 'Money on screen', 'Chart insert',
  ];
  const out: string[] = [];
  for (let i = 0; i < 4; i++) {
    out.push(all[(seed >> (i * 3)) % all.length]);
  }
  return Array.from(new Set(out));
}
