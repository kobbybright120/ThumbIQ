import { useEffect, useState } from 'react';
import { mockProvider } from '@/lib/ai';
import { buildBrief } from '@/lib/prompt-engine';
import { getDemoFeed } from '@/lib/store';
import { FeedItem, Niche } from '@/types';

let cache: FeedItem[] | null = null;

export function useDemoFeed() {
  const [feed, setFeed] = useState<FeedItem[]>(cache ?? []);
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    if (cache) return;
    let cancelled = false;
    (async () => {
      const items = getDemoFeed((title, niche) => '');
      const rendered = await Promise.all(
        items.map(async (it) => {
          const brief = buildBrief({ title: it.title, niche: it.niche as Niche });
          const url = await mockProvider.generate(brief);
          return { ...it, image_url: url };
        }),
      );
      if (cancelled) return;
      cache = rendered;
      setFeed(rendered);
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, []);

  return { feed, loading };
}
