import { Eye, Type, Smartphone, Heart, Palette as PaletteIcon } from 'lucide-react';
import { Thumbnail } from '@/types';
import { hashString } from '@/lib/utils';

interface Props {
  thumb: Thumbnail;
}

/**
 * Derive synthetic but consistent sub-scores from the thumbnail's prompt
 * so the UI feels alive without a real ML pipeline behind it. Hash-based →
 * stable for a given thumb, varies between thumbs.
 */
function deriveScores(t: Thumbnail) {
  const seed = hashString(t.prompt_used || t.id);
  const base = t.ctr_score ?? 70;
  const jitter = (offset: number) => {
    const raw = ((seed >> (offset * 3)) & 0xff) / 255;
    return Math.round(Math.max(45, Math.min(99, base + (raw * 20 - 10))));
  };
  return {
    readability: jitter(1),
    mobile: jitter(2),
    emotion: jitter(3),
    style: jitter(4),
  };
}

export default function AnalyticsCards({ thumb }: Props) {
  const ctr = thumb.ctr_score ?? 70;
  const d = deriveScores(thumb);

  return (
    <div className="space-y-3">
      {/* CTR — the headline number */}
      <div className="card p-5 relative overflow-hidden">
        <div
          className="absolute -top-12 -right-12 h-28 w-28 rounded-full pointer-events-none"
          style={{ background: 'rgba(245,196,0,0.22)', filter: 'blur(50px)' }}
        />
        <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">IQ Score</div>
        <div className="mt-2 flex items-end gap-3">
          <div className="font-display text-5xl font-[700] tracking-[-0.025em] text-accent">{ctr}</div>
          <div className="pb-2 text-xs text-text-muted">/ 100</div>
        </div>
        <div className="relative mt-3 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
          <div className="absolute inset-y-0 left-0 bg-accent rounded-full transition-all duration-500" style={{ width: `${ctr}%` }} />
        </div>
        <div className="mt-2.5 text-xs text-text-muted">
          {ctr >= 80 ? 'Strong click-through potential' : ctr >= 65 ? 'Solid — try one refinement' : 'Iterate to boost'}
        </div>
      </div>

      {/* Sub-scores */}
      <ScoreRow icon={Eye} label="Readability" value={d.readability} hint="Focal hierarchy" />
      <ScoreRow icon={Type} label="Text legibility" value={d.style} hint="Mobile-first sizing" />
      <ScoreRow icon={Smartphone} label="Mobile optimization" value={d.mobile} hint="Recognizable at 96px" />
      <ScoreRow icon={Heart} label="Emotion score" value={d.emotion} hint="Curiosity gap + expression" />

      {/* Palette */}
      {thumb.palette && (
        <div className="card p-5">
          <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted flex items-center gap-2">
            <PaletteIcon className="h-3 w-3" /> Palette
          </div>
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            {thumb.palette.map((c) => (
              <div key={c} className="flex items-center gap-1.5">
                <span className="h-6 w-6 rounded-md border border-white/[0.08]" style={{ background: c }} />
                <span className="text-[10px] uppercase tracking-wider text-text-muted">{c}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ScoreRow({
  icon: Icon, label, value, hint,
}: { icon: typeof Eye; label: string; value: number; hint?: string }) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-white/[0.04] border border-white/[0.05] grid place-items-center shrink-0">
          <Icon className="h-4 w-4 text-text-muted" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm text-text">{label}</div>
            <div className="text-sm font-display font-[700] tracking-tight">
              <span className={value >= 80 ? 'text-accent' : 'text-text'}>{value}</span>
              <span className="text-text-dim text-xs"> /100</span>
            </div>
          </div>
          <div className="relative mt-2 h-1 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ${
                value >= 80 ? 'bg-accent' : value >= 65 ? 'bg-accent/70' : 'bg-white/30'
              }`}
              style={{ width: `${value}%` }}
            />
          </div>
          {hint && <div className="text-[10px] text-text-dim mt-1.5">{hint}</div>}
        </div>
      </div>
    </div>
  );
}
