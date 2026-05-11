import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2, Sparkles, Eye, Layers, Wand2 } from 'lucide-react';
import { Thumbnail } from '@/types';

const STAGES = [
  { icon: Sparkles, label: 'Analyzing emotional hook' },
  { icon: Eye,      label: 'Mapping curiosity gap' },
  { icon: Layers,   label: 'Composing focal hierarchy' },
  { icon: Wand2,    label: 'Applying human-look layer' },
];

interface Props {
  /** Number of concepts being generated (used for skeleton slot count). */
  count: number;
  /** Items as they "stream in". Show actual thumbnails when present. */
  ready: Thumbnail[];
  /** True while still generating. Component will show all skeletons + cycle stages. */
  active: boolean;
}

export default function GeneratingState({ count, ready, active }: Props) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (!active) return;
    setStage(0);
    const t = setInterval(() => setStage((s) => Math.min(s + 1, STAGES.length - 1)), 950);
    return () => clearInterval(t);
  }, [active]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* AI thinking strip */}
      <div className="card p-5 md:p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="relative h-10 w-10 rounded-2xl bg-accent/15 grid place-items-center">
            <Loader2 className="h-5 w-5 text-accent animate-spin" />
            <span
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{ boxShadow: '0 0 24px -4px rgba(245,196,0,0.5)' }}
            />
          </div>
          <div>
            <div className="text-sm font-medium">Generating six concepts</div>
            <div className="text-xs text-text-muted">Each explores a different hook, expression, and composition.</div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {STAGES.map((s, i) => {
            const done = i < stage;
            const current = i === stage;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className={`relative rounded-2xl border px-3 py-3 flex items-center gap-2.5 transition-colors duration-200 ${
                  done
                    ? 'border-accent/30 bg-accent/[0.04]'
                    : current
                    ? 'border-white/[0.14] bg-white/[0.03]'
                    : 'border-white/[0.06] bg-white/[0.015]'
                }`}
              >
                <div
                  className={`h-7 w-7 rounded-lg grid place-items-center shrink-0 ${
                    done ? 'bg-accent/15' : current ? 'bg-white/[0.05]' : 'bg-white/[0.03]'
                  }`}
                >
                  {done ? (
                    <Check className="h-3.5 w-3.5 text-accent" />
                  ) : current ? (
                    <Loader2 className="h-3.5 w-3.5 text-text-muted animate-spin" />
                  ) : (
                    <s.icon className="h-3.5 w-3.5 text-text-dim" />
                  )}
                </div>
                <div className={`text-xs leading-tight ${done || current ? 'text-text' : 'text-text-dim'}`}>
                  {s.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Concept slots — fill as `ready` streams in */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: count }).map((_, i) => (
          <ConceptSlot key={i} index={i} thumb={ready[i]} active={active} />
        ))}
      </div>
    </motion.section>
  );
}

function ConceptSlot({ index, thumb, active }: { index: number; thumb?: Thumbnail; active: boolean }) {
  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/[0.06] bg-ink-700 aspect-video">
      <AnimatePresence mode="wait">
        {thumb ? (
          <motion.img
            key="img"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            src={thumb.image_url}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <motion.div
            key="skeleton"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 skeleton"
          />
        )}
      </AnimatePresence>

      {/* index label */}
      <div className="absolute top-2.5 left-2.5 chip bg-black/55 border-white/[0.06] text-text-muted">
        Concept {index + 1}
      </div>

      {/* shimmer line while waiting */}
      {!thumb && active && (
        <div
          className="absolute inset-x-0 h-1 top-1/2 -translate-y-1/2 opacity-50"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(245,196,0,0.5), transparent)',
            animation: 'shimmer 1.6s linear infinite',
          }}
        />
      )}
    </div>
  );
}
