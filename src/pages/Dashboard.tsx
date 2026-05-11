import { FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles, ArrowRight, TrendingUp, Image as ImageIcon, Wand2, Compass,
} from 'lucide-react';
import ThumbnailCard from '@/components/ui/ThumbnailCard';
import EmptyState from '@/components/ui/EmptyState';
import { useAuth } from '@/contexts/AuthContext';
import { store } from '@/lib/store';
import { Thumbnail } from '@/types';
import { useDemoFeed } from '@/hooks/useDemoFeed';
import { useShowcase } from '@/hooks/useShowcase';
import { timeAgo } from '@/lib/utils';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [thumbs, setThumbs] = useState<Thumbnail[]>([]);
  const { feed, loading: feedLoading } = useDemoFeed();
  const { items: showcase, loading: showcaseLoading } = useShowcase();
  const [quickTitle, setQuickTitle] = useState('');

  useEffect(() => {
    if (!user) return;
    setThumbs(store.listThumbnails(user.id));
  }, [user]);

  const total = thumbs.length;
  const avgCtr = total
    ? Math.round(thumbs.reduce((s, t) => s + (t.ctr_score ?? 0), 0) / total)
    : 0;
  const lastAt = thumbs[0]?.created_at;
  const styleCount = user ? store.listStyleProfiles(user.id).length : 0;

  function quickGenerate(e: FormEvent) {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    navigate('/create', { state: { prefillTitle: quickTitle.trim() } });
  }

  return (
    <div className="space-y-12">
      {/* HERO CARD */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative card overflow-hidden p-7 md:p-10 lg:p-12"
      >
        {/* ambient yellow glow */}
        <div
          className="absolute -top-32 -right-20 h-80 w-80 rounded-full pointer-events-none"
          style={{ background: 'rgba(245,196,0,0.18)', filter: 'blur(110px)' }}
        />
        <div
          className="absolute -bottom-40 -left-20 h-72 w-72 rounded-full pointer-events-none"
          style={{ background: 'rgba(245,196,0,0.10)', filter: 'blur(120px)' }}
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Copy + quick generate */}
          <div className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">
              Welcome back{user?.name ? `, ${user.name}` : ''}
            </div>
            <h1 className="font-display mt-3 text-3xl md:text-5xl font-[700] leading-[1.02] tracking-[-0.025em]">
              <span className="text-gradient">Your next viral thumbnail</span>{' '}
              <span className="text-gradient-warm">starts here.</span>
            </h1>
            <p className="mt-4 text-text-muted text-sm md:text-base max-w-lg leading-relaxed">
              Drop a video idea below — ThumbIQ will generate six on-brief concepts,
              scored for click-through, ready to refine.
            </p>

            <form onSubmit={quickGenerate} className="mt-7 flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Sparkles className="h-4 w-4 absolute left-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
                <input
                  value={quickTitle}
                  onChange={(e) => setQuickTitle(e.target.value)}
                  placeholder='e.g. "He Lost $1M In 30 Seconds"'
                  className="input pl-10 py-3 text-[15px]"
                />
              </div>
              <button
                type="submit"
                className="btn-primary px-5 py-3 shrink-0"
                disabled={!quickTitle.trim()}
              >
                Generate <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <span className="text-[11px] uppercase tracking-[0.18em] text-text-muted">Try:</span>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => setQuickTitle(s)}
                  className="chip hover:border-white/20 hover:text-text transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Showcase preview — uses cached hero thumbnails */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-square max-w-[360px] mx-auto">
              {(showcaseLoading ? Array.from({ length: 3 }).map((_, i) => ({ id: String(i), image_url: '', title: '' })) : showcase.slice(0, 3)).map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute w-[78%] rounded-2xl overflow-hidden border border-white/[0.08] bg-ink-700 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.85)]"
                  style={{
                    top: `${i * 14}%`,
                    left: `${i * 6}%`,
                    transform: `rotate(${(i - 1) * 3}deg)`,
                    zIndex: 10 + i,
                  }}
                >
                  <div className="aspect-video">
                    {showcaseLoading || !s.image_url ? (
                      <div className="h-full w-full skeleton" />
                    ) : (
                      <img src={s.image_url} alt="" className="h-full w-full object-cover" loading="eager" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Stats strip */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat icon={ImageIcon} label="Thumbnails" value={String(total)} hint="Generated total" />
        <Stat
          icon={TrendingUp}
          label="Avg IQ score"
          value={total ? `${avgCtr}` : '—'}
          hint={total ? 'across last 30' : 'no data yet'}
          accent
        />
        <Stat icon={Wand2} label="Style Profiles" value={String(styleCount)} hint="Active brand styles" />
        <Stat icon={Sparkles} label="Last activity" value={lastAt ? timeAgo(lastAt) : '—'} hint="Most recent run" />
      </section>

      {/* Recent Thumbnails */}
      <section>
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">Recent</div>
            <h2 className="font-display mt-1.5 text-xl md:text-2xl font-[700] tracking-[-0.015em]">
              Your latest thumbnails
            </h2>
          </div>
          {total > 0 && (
            <Link to="/history" className="text-sm text-text-muted hover:text-text inline-flex items-center gap-1">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
        {total === 0 ? (
          <EmptyState
            icon={Sparkles}
            title="No thumbnails yet"
            body="Drop your first video idea above and we'll generate six concepts in seconds."
            action={<button onClick={() => navigate('/create')} className="btn-primary">Create your first</button>}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {thumbs.slice(0, 8).map((t) => (
              <ThumbnailCard
                key={t.id}
                imageUrl={t.image_url}
                title={t.text_overlay}
                meta={timeAgo(t.created_at)}
                ctr={t.ctr_score}
                onClick={() => navigate(`/editor/${t.id}`)}
                onRemix={() => navigate('/create', { state: { prefillTitle: t.text_overlay ?? '' } })}
                onDownload={() => {
                  const a = document.createElement('a');
                  a.href = t.image_url;
                  a.download = `thumbnail-${t.id}.jpg`;
                  a.click();
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* Inspirations preview */}
      <section>
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted flex items-center gap-2">
              <Compass className="h-3 w-3" /> Inspirations
            </div>
            <h2 className="font-display mt-1.5 text-xl md:text-2xl font-[700] tracking-[-0.015em]">
              From the community
            </h2>
          </div>
          <Link to="/inspirations" className="text-sm text-text-muted hover:text-text inline-flex items-center gap-1">
            Browse all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(feedLoading ? Array.from({ length: 8 }).map((_, i) => ({ id: `s_${i}`, title: '', image_url: '', ctr: 0 })) : feed.slice(0, 8)).map((it) => (
            <ThumbnailCard
              key={it.id}
              imageUrl={it.image_url}
              title={it.title}
              ctr={feedLoading ? undefined : it.ctr}
              loading={feedLoading}
              onRemix={() => navigate('/create', { state: { prefillTitle: it.title } })}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

const SUGGESTIONS = [
  'My Worst Day Ever',
  'I Tried This For 30 Days',
  '$100 vs $10,000 Setup',
];

function Stat({
  icon: Icon, label, value, hint, accent,
}: { icon: typeof Sparkles; label: string; value: string; hint?: string; accent?: boolean }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 text-text-muted text-[10px] uppercase tracking-[0.18em]">
        <Icon className="h-3.5 w-3.5" /> {label}
      </div>
      <div className={`mt-3 text-2xl md:text-3xl font-display font-[700] tracking-[-0.02em] ${accent ? 'text-accent' : ''}`}>
        {value}
      </div>
      {hint && <div className="mt-1 text-xs text-text-dim">{hint}</div>}
    </div>
  );
}
