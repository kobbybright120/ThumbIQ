import { ReactNode, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LogoMark, Wordmark } from '@/components/ui/Logo';
import AuroraBg from '@/components/ui/AuroraBg';
import { cn } from '@/lib/utils';

export interface TocItem { id: string; label: string }

export default function LegalLayout({
  title, updated, toc, children,
}: {
  title: string;
  updated: string;
  toc: TocItem[];
  children: ReactNode;
}) {
  const [active, setActive] = useState(toc[0]?.id ?? '');

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: [0, 1] },
    );
    toc.forEach(t => {
      const el = document.getElementById(t.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [toc]);

  return (
    <div className="min-h-screen text-text">
      <AuroraBg variant="subtle" />
      <header className="sticky top-3 z-40 mx-3 md:mx-6">
        <div className="max-w-7xl mx-auto glass rounded-2xl px-4 md:px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <LogoMark size={32} />
            <Wordmark className="text-sm" />
          </Link>
          <Link to="/" className="btn-ghost">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-10">
        {/* sidebar TOC */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <div className="text-[11px] uppercase tracking-[0.2em] text-text-muted mb-3">On this page</div>
            <nav className="space-y-1.5">
              {toc.map(t => (
                <a
                  key={t.id}
                  href={`#${t.id}`}
                  className={cn(
                    'block text-sm rounded-lg px-3 py-1.5 transition border-l-2',
                    active === t.id
                      ? 'border-accent text-text bg-white/[0.03]'
                      : 'border-transparent text-text-muted hover:text-text',
                  )}
                >
                  {t.label}
                </a>
              ))}
            </nav>
            <div className="mt-8 text-[11px] text-text-dim leading-relaxed">
              Need help with a specific clause?{' '}
              <a href="mailto:legal@thumbiq.com" className="text-accent hover:underline">
                legal@thumbiq.com
              </a>
            </div>
          </div>
        </aside>

        {/* content */}
        <article className="max-w-3xl">
          <div className="text-[11px] uppercase tracking-[0.2em] text-text-muted">Legal</div>
          <h1 className="mt-2 text-4xl md:text-5xl font-semibold tracking-tight text-gradient">{title}</h1>
          <div className="mt-3 text-sm text-text-muted">
            Last updated <time>{updated}</time>
          </div>

          <div className="mt-10 space-y-12 legal-content">
            {children}
          </div>

          <div className="mt-16 pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-text-muted">
            <div>© {new Date().getFullYear()} ThumbIQ — Thumbnails with an IQ.</div>
            <div className="flex gap-5">
              <Link to="/pricing" className="hover:text-text">Pricing</Link>
              <Link to="/terms" className="hover:text-text">Terms</Link>
              <Link to="/privacy" className="hover:text-text">Privacy</Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-4">{title}</h2>
      <div className="space-y-4 text-text-muted text-[15px] leading-relaxed">
        {children}
      </div>
    </section>
  );
}

export function L({ children }: { children: ReactNode }) {
  return <li className="pl-1">{children}</li>;
}

export function UL({ children }: { children: ReactNode }) {
  return (
    <ul className="list-disc pl-5 marker:text-text-dim space-y-2">
      {children}
    </ul>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-text-muted">{children}</p>;
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="text-text font-medium">{children}</strong>;
}
