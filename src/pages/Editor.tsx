import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Download, Loader2, Send, Wand2, Sparkles, History as HistoryIcon, Maximize2,
} from 'lucide-react';
import { store } from '@/lib/store';
import { Thumbnail } from '@/types';
import { mockProvider } from '@/lib/ai';
import { buildBrief, refineBrief } from '@/lib/prompt-engine';
import { uid, timeAgo } from '@/lib/utils';
import AnalyticsCards from '@/components/editor/AnalyticsCards';
import ExportModal from '@/components/editor/ExportModal';

type ChatMsg = { id: string; role: 'user' | 'assistant'; text: string };

const QUICK_PROMPTS = [
  'make face more shocked',
  'increase contrast',
  'remove clutter',
  'make text bigger',
  'more MrBeast style',
  'cinematic moody lighting',
  'more realistic',
];

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [thumb, setThumb] = useState<Thumbnail | null>(null);
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState('');
  const [versions, setVersions] = useState<Thumbnail[]>([]);
  const [exportOpen, setExportOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id) return;
    const t = store.getThumbnail(id);
    if (!t) { navigate('/dashboard'); return; }
    setThumb(t);
    setVersions([t]);
    setMessages([
      {
        id: uid('m'),
        role: 'assistant',
        text: `Loaded. This concept leans ${t.expression}. Tell me what to push — palette, expression, text, mood, composition.`,
      },
    ]);
  }, [id, navigate]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const initialBrief = useMemo(() => {
    if (!thumb) return null;
    return buildBrief({
      title: thumb.text_overlay ?? 'Thumbnail',
      niche: (thumb.style_tags?.[0] as never) ?? 'storytelling',
    });
  }, [thumb]);

  async function send(commandRaw: string) {
    if (!thumb || !initialBrief) return;
    const command = commandRaw.trim();
    if (!command) return;
    setBusy(true);
    setMessages((m) => [...m, { id: uid('m'), role: 'user', text: command }]);
    setInput('');

    const refined = refineBrief(initialBrief, command);
    const url = await mockProvider.generate(refined);
    const updated = store.updateThumbnail(thumb.id, {
      image_url: url,
      prompt_used: refined.prompt,
      expression: refined.expression,
      composition: refined.composition,
      palette: refined.palette,
      text_overlay: refined.text_overlay,
    });
    if (updated) {
      setThumb(updated);
      setVersions((v) => [updated, ...v].slice(0, 8));
    }

    setMessages((m) => [
      ...m,
      {
        id: uid('m'),
        role: 'assistant',
        text: `Applied "${command}". Now ${refined.expression}, ${refined.composition.split(',')[0]}. Push further or lock it in?`,
      },
    ]);
    setBusy(false);
  }

  if (!thumb) return null;

  return (
    <div>
      {/* Top toolbar */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <button onClick={() => navigate(-1)} className="btn-ghost">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <div className="flex items-center gap-2">
          <button onClick={() => send('generate a fresh variation')} className="btn-ghost" disabled={busy}>
            <Sparkles className="h-4 w-4" /> Variation
          </button>
          <button onClick={() => setExportOpen(true)} className="btn-primary">
            <Download className="h-4 w-4" /> Export
          </button>
        </div>
      </div>

      {/* Three-panel layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)_320px] gap-5">
        {/* LEFT — chat */}
        <aside className="card flex flex-col h-[680px] order-2 lg:order-1">
          <div className="px-4 py-3 border-b border-white/[0.05] flex items-center gap-2">
            <Wand2 className="h-4 w-4 text-accent" />
            <div className="text-sm font-medium">Refine with chat</div>
            <span className="ml-auto chip text-[10px]">beta</span>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={
                  m.role === 'user'
                    ? 'ml-auto max-w-[90%] rounded-2xl rounded-tr-sm px-3.5 py-2 text-sm font-medium text-ink-900 bg-gradient-to-b from-accent-warm to-accent shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45)]'
                    : 'max-w-[92%] rounded-2xl rounded-tl-sm px-3.5 py-2 text-sm text-text glass'
                }
              >
                {m.text}
              </motion.div>
            ))}
          </div>
          <div className="px-4 pb-3 flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                disabled={busy}
                className="chip hover:border-white/20 hover:text-text transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e: FormEvent) => { e.preventDefault(); void send(input); }}
            className="p-3 border-t border-white/[0.05] flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Try "more cinematic lighting"'
              className="input flex-1 py-2.5"
              disabled={busy}
            />
            <button type="submit" className="btn-primary px-3" disabled={busy || !input.trim()}>
              <Send className="h-4 w-4" />
            </button>
          </form>
        </aside>

        {/* CENTER — canvas */}
        <section className="space-y-4 order-1 lg:order-2">
          <div className="card overflow-hidden">
            <div className="relative aspect-video bg-ink-700">
              <AnimatePresence mode="wait">
                <motion.img
                  key={thumb.image_url}
                  src={thumb.image_url}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                />
              </AnimatePresence>
              {busy && (
                <div className="absolute inset-0 grid place-items-center bg-black/40">
                  <div className="flex items-center gap-2 chip bg-black/70 border-white/10 text-text">
                    <Loader2 className="h-3 w-3 animate-spin text-accent" /> Refining…
                  </div>
                </div>
              )}
              <button
                onClick={() => window.open(thumb.image_url)}
                className="absolute top-3 right-3 btn-icon bg-black/55 border border-white/10"
                title="Open full size"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4 border-t border-white/[0.05] flex flex-wrap items-center gap-2">
              {thumb.style_tags?.map((tag) => (
                <span key={tag} className="chip">{tag}</span>
              ))}
              <div className="ml-auto text-xs text-text-muted">
                Updated {timeAgo(thumb.created_at)}
              </div>
            </div>
          </div>

          {/* Variation history */}
          {versions.length > 1 && (
            <div className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted flex items-center gap-2">
                  <HistoryIcon className="h-3 w-3" /> Variation history
                </div>
                <span className="text-xs text-text-muted">{versions.length} versions</span>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {versions.map((v, i) => (
                  <button
                    key={`${v.id}-${i}`}
                    onClick={() => setThumb(v)}
                    className={`relative h-16 w-28 shrink-0 rounded-lg overflow-hidden border transition-all ${
                      v.image_url === thumb.image_url
                        ? 'border-accent/50 ring-1 ring-accent/30'
                        : 'border-white/[0.06] hover:border-white/[0.14] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={v.image_url} alt="" className="h-full w-full object-cover" />
                    {i === 0 && (
                      <span className="absolute top-1 left-1 chip text-[9px] py-0 px-1.5 border-accent/40 bg-black/70 text-accent">
                        Latest
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* RIGHT — analytics */}
        <aside className="order-3">
          <AnalyticsCards thumb={thumb} />
        </aside>
      </div>

      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} thumb={thumb} />
    </div>
  );
}
