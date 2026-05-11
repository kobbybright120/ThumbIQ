import { motion } from 'framer-motion';
import { Flame, Gamepad2, Film, TrendingUp, Mic, Ghost, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Niche } from '@/types';

export type StylePresetKey =
  | 'mrbeast' | 'gaming' | 'documentary' | 'finance' | 'commentary' | 'horror' | 'shorts';

export interface StylePreset {
  key: StylePresetKey;
  label: string;
  description: string;
  icon: typeof Flame;
  niche: Niche;
  accent: string; // gradient end color
}

export const STYLE_PRESETS: StylePreset[] = [
  { key: 'mrbeast',     label: 'MrBeast',       description: 'Wide-eyed shock, bold yellow text, hero object', icon: Flame,      niche: 'storytelling', accent: '#FF2D55' },
  { key: 'gaming',      label: 'Gaming',        description: 'Neon contrast, in-game capture, intense face',   icon: Gamepad2,   niche: 'gaming',       accent: '#00E0FF' },
  { key: 'documentary', label: 'Documentary',   description: 'Cinematic, soft lighting, restrained text',      icon: Film,       niche: 'storytelling', accent: '#9D4EDD' },
  { key: 'finance',     label: 'Finance',       description: 'Authority, charts, money, sharp typography',     icon: TrendingUp, niche: 'finance',      accent: '#00C566' },
  { key: 'commentary',  label: 'Commentary',    description: 'Reactive face, split-screen, opinion-forward',   icon: Mic,        niche: 'commentary',   accent: '#F5C400' },
  { key: 'horror',      label: 'Horror',        description: 'Low-key lighting, deep shadows, single subject', icon: Ghost,      niche: 'storytelling', accent: '#7A5CFF' },
  { key: 'shorts',      label: 'Viral Shorts',  description: '9:16 aware, mobile-first, big text, no clutter', icon: Zap,        niche: 'commentary',   accent: '#FFD300' },
];

export default function StylePresets({
  value, onChange,
}: { value: StylePresetKey; onChange: (v: StylePresetKey) => void }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
      {STYLE_PRESETS.map((p, i) => {
        const active = value === p.key;
        return (
          <motion.button
            key={p.key}
            type="button"
            onClick={() => onChange(p.key)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03, duration: 0.3 }}
            className={cn(
              'group relative rounded-2xl p-4 text-left border transition-all duration-200 overflow-hidden',
              active
                ? 'border-accent/45 bg-accent/5'
                : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.14]',
            )}
          >
            {/* accent halo on active */}
            {active && (
              <div
                className="absolute -top-10 -right-10 h-24 w-24 rounded-full pointer-events-none"
                style={{ background: `${p.accent}55`, filter: 'blur(40px)' }}
              />
            )}
            <div
              className={cn(
                'h-9 w-9 rounded-xl grid place-items-center mb-3 transition-colors',
                active ? 'bg-accent/15' : 'bg-white/[0.04] group-hover:bg-white/[0.06]',
              )}
            >
              <p.icon className={cn('h-4 w-4', active ? 'text-accent' : 'text-text-muted')} />
            </div>
            <div className="text-sm font-medium tracking-tight">{p.label}</div>
            <div className="text-[11px] text-text-muted mt-1 leading-relaxed line-clamp-2">
              {p.description}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
