import { useEffect, useState } from 'react';
import { mockProvider } from '@/lib/ai';
import { buildBrief } from '@/lib/prompt-engine';
import { Niche } from '@/types';

export interface ShowcaseItem {
  id: string;
  title: string;
  niche: string;
  image_url: string;
  ctr: number;
  label?: 'thumbiq' | 'ai-generic';
}

const SOURCES: Array<{ id: string; title: string; niche: Niche; ctr: number; label: ShowcaseItem['label'] }> = [
  { id: 'hero-1', title: 'He Lost $1M In 30 Seconds', niche: 'finance', ctr: 87, label: 'thumbiq' },
  { id: 'hero-2', title: 'The Last Boss Glitch', niche: 'gaming', ctr: 74, label: 'thumbiq' },
  { id: 'hero-3', title: 'I Tried Faceless For 30 Days', niche: 'commentary', ctr: 21, label: 'ai-generic' },
  { id: 'demo-1', title: 'Hidden Camera In Tokyo', niche: 'vlog', ctr: 21, label: 'ai-generic' },
  { id: 'demo-2', title: 'Hidden Camera In Tokyo', niche: 'vlog', ctr: 87, label: 'thumbiq' },
];

let cache: ShowcaseItem[] | null = null;

export function useShowcase() {
  const [items, setItems] = useState<ShowcaseItem[]>(cache ?? []);
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    if (cache) return;
    let cancelled = false;
    (async () => {
      const rendered = await Promise.all(
        SOURCES.map(async (s) => {
          const brief = buildBrief({ title: s.title, niche: s.niche });
          const url = await mockProvider.generate(brief);
          return { ...s, image_url: url } as ShowcaseItem;
        }),
      );
      if (cancelled) return;
      cache = rendered;
      setItems(rendered);
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, []);

  return { items, loading };
}
