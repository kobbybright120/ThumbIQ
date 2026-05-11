import { FormEvent, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, Sparkles, Upload, X, Wand2, RefreshCw, Crown, Image as ImageIcon,
  Gauge,
} from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import StylePresets, { STYLE_PRESETS, StylePresetKey } from '@/components/create/StylePresets';
import GeneratingState from '@/components/create/GeneratingState';
import { useAuth } from '@/contexts/AuthContext';
import { NICHES, Niche, Thumbnail } from '@/types';
import { generateThumbnails } from '@/lib/ai';
import { store } from '@/lib/store';
import { cn } from '@/lib/utils';

type Phase = 'input' | 'generating' | 'preview';

export default function Create() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation() as { state?: { prefillTitle?: string; remix?: string } };

  const [phase, setPhase] = useState<Phase>('input');
  const [title, setTitle] = useState(loc.state?.prefillTitle ?? loc.state?.remix ?? '');
  const [description, setDescription] = useState('');
  const [niche, setNiche] = useState<Niche>('storytelling');
  const [preset, setPreset] = useState<StylePresetKey>('mrbeast');
  const [refImage, setRefImage] = useState<string | null>(null);
  const [styleHint, setStyleHint] = useState<string | undefined>();
  const [results, setResults] = useState<Thumbnail[]>([]);
  const [ready, setReady] = useState<Thumbnail[]>([]);

  // sync niche → preset
  useEffect(() => {
    const presetDef = STYLE_PRESETS.find((p) => p.key === preset);
    if (presetDef) setNiche(presetDef.niche);
  }, [preset]);

  useEffect(() => {
    if (!user) return;
    const profiles = store.listStyleProfiles(user.id);
    if (profiles[0]) setStyleHint(JSON.stringify(profiles[0].extracted_style));
  }, [user]);

  async function onGenerate(e?: FormEvent) {
    e?.preventDefault();
    if (!title.trim() || !user) return;
    setPhase('generating');
    setReady([]);
    setResults([]);

    const project = store.createProject({
      user_id: user.id,
      title: title.trim(),
      description: description.trim() || undefined,
      niche,
    });

    const thumbs = await generateThumbnails({
      title: title.trim(),
      description: description.trim() || undefined,
      niche,
      count: 6,
      styleHint,
      projectId: project.id,
      userId: user.id,
    });

    // simulate streaming reveal so the UI feels alive
    for (let i = 0; i < thumbs.length; i++) {
      // eslint-disable-next-line @typescript-eslint/no-loop-func
      await new Promise((r) => setTimeout(r, 240));
      setReady((prev) => [...prev, thumbs[i]]);
    }

    store.saveThumbnails(thumbs);
    setResults(thumbs);
    setTimeout(() => setPhase('preview'), 400);
  }

  function onUpload(file: File) {
    const reader = new FileReader();
    reader.onload = () => setRefImage(reader.result as string);
    reader.readAsDataURL(file);
  }

  const presetDef = STYLE_PRESETS.find((p) => p.key === preset)!;

  return (
    <div>
      <PageHeader
        eyebrow="Create"
        title="New thumbnail"
        subtitle="Six on-brief concepts in under ten seconds. Click any to refine in the editor."
      />

      <AnimatePresence mode="wait">
        {phase === 'input' && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 xl:grid-cols-3 gap-6"
          >
            <form onSubmit={onGenerate} className="xl:col-span-2 card p-6 md:p-8 space-y-7">
              {/* Title */}
              <div>
                <label className="label">Video title <span className="text-accent">*</span></label>
                <input
                  className="input text-[15px] py-3"
                  placeholder='e.g. "He Lost $1M In 30 Seconds"'
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  autoFocus
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="label">Description / script <span className="text-text-dim normal-case tracking-normal">(optional)</span></label>
                <textarea
                  className="input min-h-[110px] resize-none"
                  placeholder="The surprising beat, the visual, the moment you want to lead with."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {/* Style presets */}
              <div>
                <label className="label">Style preset</label>
                <StylePresets value={preset} onChange={setPreset} />
              </div>

              {/* Niche */}
              <div>
                <label className="label">Niche</label>
                <div className="flex flex-wrap gap-1.5">
                  {NICHES.map((n) => (
                    <button
                      type="button"
                      key={n.value}
                      onClick={() => setNiche(n.value)}
                      className={cn(
                        'rounded-xl border px-3 py-2 text-xs transition-colors',
                        niche === n.value
                          ? 'border-accent/45 bg-accent/10 text-text'
                          : 'border-white/[0.06] bg-white/[0.02] text-text-muted hover:text-text hover:border-white/[0.14]',
                      )}
                    >
                      {n.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reference upload */}
              <div>
                <label className="label">Reference / face <span className="text-text-dim normal-case tracking-normal">(optional)</span></label>
                {refImage ? (
                  <div className="relative w-full max-w-xs aspect-video rounded-2xl overflow-hidden border border-white/[0.06]">
                    <img src={refImage} alt="" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setRefImage(null)}
                      className="absolute top-2 right-2 btn-icon bg-black/55 border border-white/10"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label className="block cursor-pointer rounded-2xl border border-dashed border-white/[0.1] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20 transition px-5 py-7 text-center">
                    <Upload className="h-5 w-5 mx-auto text-text-muted" />
                    <div className="mt-2 text-sm text-text">Drop or click to upload</div>
                    <div className="text-xs text-text-muted mt-1">JPG/PNG · we'll match its tone</div>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])}
                    />
                  </label>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/[0.05]">
                <div className="text-xs text-text-muted">
                  {styleHint ? (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      Using your saved Style Profile
                    </span>
                  ) : (
                    <button type="button" onClick={() => navigate('/style')} className="hover:text-text underline underline-offset-2">
                      Add a Style Profile
                    </button>
                  )}
                </div>
                <button className="btn-primary px-5 py-3" type="submit" disabled={!title.trim()}>
                  <Sparkles className="h-4 w-4" /> Generate 6 concepts
                </button>
              </div>
            </form>

            {/* Right rail */}
            <aside className="space-y-4 xl:sticky xl:top-24 h-fit">
              <div className="card p-6 relative overflow-hidden">
                <div
                  className="absolute -top-12 -right-12 h-32 w-32 rounded-full pointer-events-none"
                  style={{ background: `${presetDef.accent}40`, filter: 'blur(50px)' }}
                />
                <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">Active style</div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-accent/15 grid place-items-center">
                    <presetDef.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="font-display text-lg font-[600]">{presetDef.label}</div>
                    <div className="text-xs text-text-muted">{presetDef.description}</div>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">CTR principles</div>
                <h3 className="font-display mt-2 text-base font-[600] tracking-tight">Engineered for the click</h3>
                <ul className="mt-4 text-sm text-text-muted space-y-2.5">
                  <li className="flex gap-2"><span className="text-accent">•</span> Curiosity gap — result first, cause hidden</li>
                  <li className="flex gap-2"><span className="text-accent">•</span> One focal point under 40% area</li>
                  <li className="flex gap-2"><span className="text-accent">•</span> High contrast, no AI rainbow</li>
                  <li className="flex gap-2"><span className="text-accent">•</span> Mobile-readable text (3–5 words)</li>
                  <li className="flex gap-2"><span className="text-accent">•</span> Human-look post-process</li>
                </ul>
              </div>
            </aside>
          </motion.div>
        )}

        {phase === 'generating' && (
          <GeneratingState key="gen" count={6} ready={ready} active />
        )}

        {phase === 'preview' && (
          <motion.div
            key="preview"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">Results</div>
                <h2 className="font-display mt-1.5 text-xl md:text-2xl font-[700] tracking-[-0.015em]">
                  Six concepts for <span className="text-accent">"{title}"</span>
                </h2>
                <p className="text-text-muted text-sm mt-1">Hover for actions. Click to refine in the editor.</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setPhase('input')} className="btn-ghost">
                  New brief
                </button>
                <button onClick={() => onGenerate()} className="btn-primary">
                  <RefreshCw className="h-4 w-4" /> Generate again
                </button>
              </div>
            </div>

            <ResultsGrid results={results} onPick={(id) => navigate(`/editor/${id}`)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   ResultsGrid — premium cards with "most clickable" badge,
   emotional intensity, hover actions: Edit / Remix / Upscale / Export
   ============================================================ */
function ResultsGrid({ results, onPick }: { results: Thumbnail[]; onPick: (id: string) => void }) {
  const topIdx = results
    .map((t, i) => ({ i, s: t.ctr_score ?? 0 }))
    .sort((a, b) => b.s - a.s)[0]?.i;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {results.map((t, i) => {
        const intensity = Math.round(((t.ctr_score ?? 70) - 50) / 50 * 100); // 0-100 visual
        const isTop = i === topIdx;
        return (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.35 }}
            onClick={() => onPick(t.id)}
            className={cn(
              'group relative rounded-2xl overflow-hidden cursor-pointer border bg-ink-700',
              'transition-[transform,border-color] duration-200 ease-out will-change-transform',
              'hover:-translate-y-1',
              isTop ? 'border-accent/45 shadow-[0_0_0_1px_rgba(245,196,0,0.25),0_24px_60px_-30px_rgba(245,196,0,0.45)]'
                    : 'border-white/[0.06] hover:border-white/[0.14]',
            )}
          >
            {isTop && (
              <div className="absolute top-3 left-3 z-20 chip border-accent/40 bg-accent text-ink-900 font-semibold">
                <Crown className="h-3 w-3" /> Most clickable
              </div>
            )}

            <div className="aspect-video relative">
              <img src={t.image_url} alt={t.text_overlay ?? ''} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-transparent pointer-events-none" />
            </div>

            {/* Top-right: CTR score */}
            <div className="absolute top-3 right-3 z-20 chip border-accent/40 bg-black/65 text-accent">
              <Gauge className="h-3 w-3" /> {t.ctr_score} IQ
            </div>

            {/* Hover actions */}
            <div className="absolute top-12 right-3 z-20 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              <ActionBtn label="Edit" icon={Wand2} onClick={(e) => { e.stopPropagation(); onPick(t.id); }} />
              <ActionBtn label="Remix" icon={Sparkles} onClick={(e) => e.stopPropagation()} />
              <ActionBtn label="Upscale" icon={ImageIcon} onClick={(e) => e.stopPropagation()} />
              <ActionBtn
                label="Export"
                icon={ArrowRight}
                onClick={(e) => {
                  e.stopPropagation();
                  const a = document.createElement('a');
                  a.href = t.image_url;
                  a.download = `thumbiq-${t.id}.jpg`;
                  a.click();
                }}
              />
            </div>

            {/* Footer meta */}
            <div className="absolute bottom-0 inset-x-0 p-4 z-10">
              <div className="text-sm font-medium truncate">{t.text_overlay}</div>
              <div className="mt-1 flex items-center gap-2 text-[11px] text-text-muted">
                <span className="capitalize">{t.expression?.split(' ').slice(0, 2).join(' ')}</span>
                <span className="text-text-dim">·</span>
                <div className="flex items-center gap-1">
                  <span className="text-text-muted">Emotion</span>
                  <div className="relative h-1 w-12 rounded-full bg-white/[0.08] overflow-hidden">
                    <div className="absolute inset-y-0 left-0 bg-accent rounded-full" style={{ width: `${Math.max(20, intensity)}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function ActionBtn({
  label, icon: Icon, onClick,
}: { label: string; icon: typeof Wand2; onClick: (e: React.MouseEvent) => void }) {
  return (
    <button
      onClick={onClick}
      title={label}
      className="btn-icon h-8 w-8 bg-black/65 border border-white/[0.08]"
    >
      <Icon className="h-3.5 w-3.5" />
    </button>
  );
}
