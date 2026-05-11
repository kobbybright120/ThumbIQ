import { Sparkles, Wand2, Download, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props {
  imageUrl: string;
  title?: string;
  meta?: string;
  ctr?: number;
  onClick?: () => void;
  onRemix?: () => void;
  onDownload?: () => void;
  selected?: boolean;
  loading?: boolean;
  className?: string;
}

/**
 * Perf notes:
 *  - No framer-motion `layout` prop (caused per-mount layout diffing in grids).
 *  - Hover lift uses CSS `transform: translateY()` instead of framer-motion
 *    whileHover, which avoids extra React state churn on every pointer move.
 *  - Removed the `ring-gradient` mask + diagonal sheen sweep — both used
 *    expensive compositing (mask-composite, big linear-gradient layer).
 *  - Image scale on hover stays (small cost, big payoff visually).
 */
export default function ThumbnailCard({
  imageUrl, title, meta, ctr, onClick, onRemix, onDownload, selected, loading, className,
}: Props) {
  return (
    <div
      className={cn(
        'group relative rounded-2xl overflow-hidden cursor-pointer',
        'bg-ink-700 border border-white/[0.06]',
        'shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04),0_8px_24px_-12px_rgba(0,0,0,0.55)]',
        'hover:-translate-y-1 hover:border-white/[0.12]',
        'transition-[transform,border-color] duration-200 ease-out',
        'will-change-transform',
        selected && 'accent-glow',
        className,
      )}
      onClick={onClick}
    >
      <div className="aspect-video w-full overflow-hidden bg-ink-700">
        {loading ? (
          <div className="h-full w-full skeleton" />
        ) : (
          <img
            src={imageUrl}
            alt={title || 'thumbnail'}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            loading="lazy"
            decoding="async"
          />
        )}
      </div>

      {/* gradient overlay — single solid layer, cheap */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-transparent opacity-90" />

      {/* CTR badge */}
      {typeof ctr === 'number' && !loading && (
        <div className="absolute top-3 left-3 chip bg-black/60 border-white/10 text-text">
          <Sparkles className="h-3 w-3 text-accent" />
          {ctr} IQ
        </div>
      )}

      {/* hover actions */}
      {!loading && (
        <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          {onRemix && (
            <button
              onClick={(e) => { e.stopPropagation(); onRemix(); }}
              className="btn-icon bg-black/60 border border-white/10"
              title="Remix"
            >
              <Wand2 className="h-4 w-4" />
            </button>
          )}
          {onDownload && (
            <button
              onClick={(e) => { e.stopPropagation(); onDownload(); }}
              className="btn-icon bg-black/60 border border-white/10"
              title="Download"
            >
              <Download className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={(e) => e.stopPropagation()}
            className="btn-icon bg-black/60 border border-white/10"
            title="More"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* footer */}
      {(title || meta) && !loading && (
        <div className="absolute bottom-0 left-0 right-0 p-3.5">
          {title && <div className="text-sm text-text font-medium truncate">{title}</div>}
          {meta && <div className="text-[11px] text-text-muted truncate mt-0.5">{meta}</div>}
        </div>
      )}
    </div>
  );
}
