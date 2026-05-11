import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import ThumbnailCard from '@/components/ui/ThumbnailCard';
import EmptyState from '@/components/ui/EmptyState';
import { useAuth } from '@/contexts/AuthContext';
import { store } from '@/lib/store';
import { Thumbnail } from '@/types';
import { timeAgo } from '@/lib/utils';

export default function History() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [thumbs, setThumbs] = useState<Thumbnail[]>([]);
  const [q, setQ] = useState('');
  const [tag, setTag] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setThumbs(store.listThumbnails(user.id));
  }, [user]);

  const tags = useMemo(() => {
    const s = new Set<string>();
    thumbs.forEach(t => t.style_tags?.forEach(x => s.add(x)));
    return Array.from(s);
  }, [thumbs]);

  const filtered = useMemo(() => {
    return thumbs.filter(t => {
      if (tag && !t.style_tags?.includes(tag)) return false;
      if (!q) return true;
      const hay = `${t.text_overlay ?? ''} ${t.prompt_used} ${t.style_tags?.join(' ')}`.toLowerCase();
      return hay.includes(q.toLowerCase());
    });
  }, [thumbs, q, tag]);

  return (
    <div>
      <PageHeader
        eyebrow="History"
        title="Everything you've made"
        subtitle="Search your archive, remix old work, or download what shipped."
      />

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="h-4 w-4 absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            className="input pl-10"
            placeholder="Search by title, tag, or prompt"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setTag(null)}
            className={`chip whitespace-nowrap ${!tag ? 'border-accent/40 bg-accent/10 text-accent' : ''}`}
          >
            All
          </button>
          {tags.map(t => (
            <button
              key={t}
              onClick={() => setTag(t === tag ? null : t)}
              className={`chip whitespace-nowrap ${t === tag ? 'border-accent/40 bg-accent/10 text-accent' : ''}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Sparkles}
          title={thumbs.length ? 'No results' : 'Nothing here yet'}
          body={thumbs.length ? 'Try a broader search or clear filters.' : 'Generate your first thumbnail and it will land here.'}
          action={!thumbs.length && <button onClick={() => navigate('/create')} className="btn-primary">Create thumbnail</button>}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(t => (
            <ThumbnailCard
              key={t.id}
              imageUrl={t.image_url}
              title={t.text_overlay}
              meta={timeAgo(t.created_at)}
              ctr={t.ctr_score}
              onClick={() => navigate(`/editor/${t.id}`)}
              onRemix={() => navigate('/create', { state: { remix: t.text_overlay } })}
            />
          ))}
        </div>
      )}
    </div>
  );
}
