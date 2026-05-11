import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Download, Image as ImageIcon, X, Youtube, Calendar, Sparkles } from 'lucide-react';
import { Thumbnail } from '@/types';
import { cn } from '@/lib/utils';

interface Props {
  open: boolean;
  onClose: () => void;
  thumb: Thumbnail;
}

type Format = 'png' | 'jpg' | 'hd' | 'youtube';

const FORMATS: { id: Format; label: string; sub: string; icon: typeof Download }[] = [
  { id: 'youtube', label: 'YouTube optimized', sub: '1280 × 720 · sRGB · < 2MB', icon: Youtube },
  { id: 'hd',      label: 'HD Export',         sub: '1920 × 1080 · highest quality', icon: ImageIcon },
  { id: 'png',     label: 'PNG',               sub: 'Lossless · transparency-safe', icon: Download },
  { id: 'jpg',     label: 'JPG',               sub: 'Compressed · smaller file', icon: Download },
];

export default function ExportModal({ open, onClose, thumb }: Props) {
  const [format, setFormat] = useState<Format>('youtube');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  function download() {
    const a = document.createElement('a');
    a.href = thumb.image_url;
    a.download = `thumbiq-${thumb.id}-${format}.jpg`;
    a.click();
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(thumb.image_url.slice(0, 1024) + '…');
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* ignore */ }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 grid place-items-center bg-black/65 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="card w-full max-w-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-white/[0.05] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <div className="text-base font-medium">Export thumbnail</div>
              </div>
              <button onClick={onClose} className="btn-icon"><X className="h-4 w-4" /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Preview */}
              <div className="p-6 border-r border-white/[0.05]">
                <div className="rounded-2xl overflow-hidden border border-white/[0.08] aspect-video bg-ink-700">
                  <img src={thumb.image_url} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-text-muted text-center">
                  <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-2.5">
                    <div className="text-text font-medium">{thumb.ctr_score} IQ</div>
                    <div className="text-[10px] uppercase tracking-wider mt-0.5">Score</div>
                  </div>
                  <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-2.5">
                    <div className="text-text font-medium">16:9</div>
                    <div className="text-[10px] uppercase tracking-wider mt-0.5">Ratio</div>
                  </div>
                  <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-2.5">
                    <div className="text-text font-medium">~1.4MB</div>
                    <div className="text-[10px] uppercase tracking-wider mt-0.5">Size</div>
                  </div>
                </div>
              </div>

              {/* Format picker */}
              <div className="p-6">
                <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted mb-3">Format</div>
                <div className="space-y-2">
                  {FORMATS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFormat(f.id)}
                      className={cn(
                        'w-full text-left rounded-xl border px-3 py-2.5 flex items-center gap-3 transition-colors',
                        format === f.id
                          ? 'border-accent/45 bg-accent/[0.06]'
                          : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.14]',
                      )}
                    >
                      <div className={cn(
                        'h-8 w-8 rounded-lg grid place-items-center',
                        format === f.id ? 'bg-accent/15 text-accent' : 'bg-white/[0.04] text-text-muted',
                      )}>
                        <f.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-text">{f.label}</div>
                        <div className="text-[11px] text-text-muted">{f.sub}</div>
                      </div>
                      <div className={cn(
                        'h-4 w-4 rounded-full border grid place-items-center',
                        format === f.id ? 'border-accent bg-accent text-ink-900' : 'border-white/20',
                      )}>
                        {format === f.id && <Check className="h-2.5 w-2.5" />}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-6 space-y-2">
                  <button onClick={download} className="btn-primary w-full justify-center">
                    <Download className="h-4 w-4" /> Download
                  </button>
                  <button onClick={copyLink} className="btn-ghost w-full justify-center">
                    {copied ? <><Check className="h-4 w-4 text-accent" /> Copied</> : <><Copy className="h-4 w-4" /> Copy link</>}
                  </button>
                  <button className="btn-ghost w-full justify-center" disabled>
                    <Calendar className="h-4 w-4" /> Schedule publish
                    <span className="chip ml-1 text-[9px] py-0 border-accent/40 bg-accent/10 text-accent">Soon</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
