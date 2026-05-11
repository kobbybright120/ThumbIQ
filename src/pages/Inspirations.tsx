import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, Compass, Sparkles, Wand2 } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import { useDemoFeed } from '@/hooks/useDemoFeed';
import { cn } from '@/lib/utils';

const FILTERS = ['All', 'Gaming', 'Finance', 'Storytelling', 'Tech', 'Commentary', 'Vlog', 'Food', 'Music'];

export default function Inspirations() {
  const navigate = useNavigate();
  const { feed, loading } = useDemoFeed();
  const [filter, setFilter] = useState('All');
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    if (filter === 'All') return feed;
    return feed.filter((f) => f.niche === filter.toLowerCase());
  }, [feed, filter]);

  function toggleSaved(id: string) {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Inspirations"
        title="Browse, save, remix"
        subtitle="A live feed of high-CTR thumbnails from the ThumbIQ community. Click any to remix in your style."
      />

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-7">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'rounded-full px-3.5 py-1.5 text-xs uppercase tracking-[0.12em] transition-colors border',
              filter === f
                ? 'border-accent/40 bg-accent/10 text-accent'
                : 'border-white/[0.06] bg-white/[0.02] text-text-muted hover:text-text hover:border-white/[0.14]',
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Pinterest-style masonry via CSS columns */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 [column-fill:_balance]">
        {(loading ? Array.from({ length: 12 }).map((_, i) => ({ id: String(i), title: '', image_url: '', author: '', ctr: 0, niche: '' as never })) : filtered).map((it, i) => (
          <motion.div
            key={it.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ delay: Math.min(i * 0.025, 0.4) }}
            className="break-inside-avoid mb-4 group relative rounded-2xl overflow-hidden border border-white/[0.06] bg-ink-700 cursor-pointer hover:border-white/[0.14] transition-colors"
            style={{ aspectRatio: `16 / ${9 + ((i % 4) * 1.2)}` }}
            onClick={() => navigate('/create', { state: { prefillTitle: it.title } })}
          >
            {loading ? (
              <div className="absolute inset-0 skeleton" />
            ) : (
              <>
                <img src={it.image_url} alt={it.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                {/* gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/0 to-transparent pointer-events-none" />

                {/* CTR top-left */}
                <div className="absolute top-2.5 left-2.5 chip border-accent/40 bg-black/60 text-accent">
                  {(it as { ctr: number }).ctr}% CTR
                </div>

                {/* Save button top-right */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleSaved(it.id); }}
                  className={cn(
                    'absolute top-2.5 right-2.5 btn-icon h-8 w-8 bg-black/60 border border-white/[0.08]',
                    saved.has(it.id) && 'text-accent',
                  )}
                  title={saved.has(it.id) ? 'Saved' : 'Save inspiration'}
                >
                  <Bookmark className={cn('h-3.5 w-3.5', saved.has(it.id) && 'fill-accent')} />
                </button>

                {/* Bottom footer */}
                <div className="absolute bottom-0 inset-x-0 p-3.5 z-10">
                  <div className="text-sm font-medium text-text truncate">{it.title}</div>
                  <div className="text-[11px] text-text-muted mt-0.5 flex items-center justify-between">
                    <span className="truncate">{(it as { author?: string }).author ?? ''}</span>
                    <span className="chip text-[9px] py-0 px-1.5 capitalize">{(it as { niche?: string }).niche ?? ''}</span>
                  </div>
                </div>

                {/* Remix overlay on hover */}
                <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="chip border-accent/40 bg-black/80 text-accent text-xs">
                    <Wand2 className="h-3 w-3" /> Remix this style
                  </div>
                </div>
              </>
            )}
          </motion.div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="mt-12 card p-8 md:p-10 relative overflow-hidden text-center max-w-2xl mx-auto">
        <div
          className="absolute -top-20 -right-20 h-48 w-48 rounded-full pointer-events-none"
          style={{ background: 'rgba(245,196,0,0.16)', filter: 'blur(80px)' }}
        />
        <div className="relative">
          <div className="h-12 w-12 mx-auto rounded-2xl bg-accent/15 grid place-items-center mb-4">
            <Compass className="h-5 w-5 text-accent" />
          </div>
          <h3 className="font-display text-xl md:text-2xl font-[700] tracking-[-0.02em]">
            See something that works?
          </h3>
          <p className="text-text-muted text-sm mt-2 max-w-md mx-auto">
            Click any thumbnail to remix it with your title in your Style Profile.
          </p>
          <button onClick={() => navigate('/create')} className="btn-primary mt-5 inline-flex">
            <Sparkles className="h-4 w-4" /> Try it on your video
          </button>
        </div>
      </div>
    </div>
  );
}
