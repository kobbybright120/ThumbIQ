import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Upload, Wand2, X, Fingerprint } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import EmptyState from '@/components/ui/EmptyState';
import StyleDNA from '@/components/style/StyleDNA';
import { useAuth } from '@/contexts/AuthContext';
import { store } from '@/lib/store';
import { StyleProfile as Profile } from '@/types';
import { cn, uid } from '@/lib/utils';

const TONES = ['energetic', 'cinematic', 'cozy', 'shocking', 'authoritative', 'playful'];
const COMPOSITIONS = ['Centered face', 'Subject left + big text right', 'Object hero', 'Split before/after'];
const TEXT_STYLES = ['Bold sans + outline', 'Condensed all-caps', 'Handwritten accent', 'Two-tone split'];
const PRESET_PALETTES = [
  ['#FF2D55', '#0A0A0A', '#F5C400'],
  ['#0A2540', '#FFD300', '#FFFFFF'],
  ['#9D4EDD', '#FF006E', '#0A0A0A'],
  ['#00C566', '#0A0A0A', '#F5C400'],
];

export default function StyleProfile() {
  const { user } = useAuth();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!user) return;
    setProfiles(store.listStyleProfiles(user.id));
  }, [user]);

  function refresh() {
    if (!user) return;
    setProfiles(store.listStyleProfiles(user.id));
  }

  function remove(id: string) {
    store.deleteStyleProfile(id);
    refresh();
  }

  return (
    <div>
      <PageHeader
        eyebrow="Style profile"
        title="Train your look"
        subtitle="Upload 3–10 thumbnails. We extract palette, composition, text style and tone — then bias every generation toward it."
        actions={
          <button onClick={() => setOpen(true)} className="btn-primary">
            <Plus className="h-4 w-4" /> New profile
          </button>
        }
      />

      {profiles.length === 0 ? (
        <EmptyState
          icon={Fingerprint}
          title="Your Style DNA isn't trained yet"
          body="Upload 3–10 of your existing thumbnails. ThumbIQ will extract your palette, composition, text style and tone — then lock every future generation to it."
          action={<button onClick={() => setOpen(true)} className="btn-primary">Train your Style DNA</button>}
        />
      ) : (
        <div className="space-y-6">
          {/* Featured: most recent profile gets the Style DNA viz */}
          <StyleDNA profile={profiles[0]} />

          {/* Other profiles as cards */}
          {profiles.length > 1 && (
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted mb-3">Other profiles</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profiles.slice(1).map(p => (
                  <ProfileCard key={p.id} profile={p} onDelete={() => remove(p.id)} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {open && user && (
        <NewProfile
          onClose={() => setOpen(false)}
          onSave={(p) => {
            store.upsertStyleProfile({ ...p, user_id: user.id });
            setOpen(false);
            refresh();
          }}
        />
      )}
    </div>
  );
}

function ProfileCard({ profile, onDelete }: { profile: Profile; onDelete: () => void }) {
  return (
    <motion.div layout className="card p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-base font-medium truncate">{profile.name}</div>
          <div className="text-xs text-text-muted">{profile.reference_images.length} references</div>
        </div>
        <button onClick={onDelete} className="btn-icon" title="Delete">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {profile.reference_images.slice(0, 3).map((src, i) => (
          <div key={i} className="aspect-video rounded-xl overflow-hidden border border-white/[0.05] bg-ink-700">
            <img src={src} alt="" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2">
        {profile.extracted_style.palette.map(c => (
          <span key={c} className="h-6 w-6 rounded-full border border-white/10" style={{ background: c }} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3 text-[11px]">
        <Meta label="Composition" value={profile.extracted_style.composition} />
        <Meta label="Text" value={profile.extracted_style.text_style} />
        <Meta label="Tone" value={profile.extracted_style.emotional_tone} />
      </div>
    </motion.div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-2.5">
      <div className="text-text-muted uppercase tracking-wider text-[10px]">{label}</div>
      <div className="mt-1 text-text leading-snug truncate">{value}</div>
    </div>
  );
}

function NewProfile({
  onClose, onSave,
}: { onClose: () => void; onSave: (p: Omit<Profile, 'id' | 'created_at' | 'user_id'> & { user_id?: string }) => void }) {
  const [name, setName] = useState('My channel');
  const [refs, setRefs] = useState<string[]>([]);
  const [palette, setPalette] = useState<string[]>(PRESET_PALETTES[0]);
  const [composition, setComposition] = useState(COMPOSITIONS[0]);
  const [textStyle, setTextStyle] = useState(TEXT_STYLES[0]);
  const [tone, setTone] = useState(TONES[0]);

  function onUpload(files: FileList | null) {
    if (!files) return;
    const promises = Array.from(files).slice(0, 10 - refs.length).map(
      f => new Promise<string>((res) => {
        const r = new FileReader();
        r.onload = () => res(r.result as string);
        r.readAsDataURL(f);
      }),
    );
    Promise.all(promises).then(arr => setRefs(prev => [...prev, ...arr]));
  }

  function save() {
    onSave({
      name,
      reference_images: refs,
      extracted_style: {
        palette,
        composition,
        text_style: textStyle,
        emotional_tone: tone,
      },
    });
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/65 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="px-6 py-4 border-b border-white/[0.05] flex items-center justify-between">
          <div>
            <div className="text-base font-medium">New style profile</div>
            <div className="text-xs text-text-muted">Future generations will lean on these signals.</div>
          </div>
          <button onClick={onClose} className="btn-icon"><X className="h-4 w-4" /></button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <label className="label">Name</label>
            <input className="input" value={name} onChange={e => setName(e.target.value)} />
          </div>

          <div>
            <label className="label">Reference thumbnails ({refs.length}/10)</label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {refs.map((src, i) => (
                <div key={i} className="relative aspect-video rounded-xl overflow-hidden border border-white/[0.06]">
                  <img src={src} alt="" className="h-full w-full object-cover" />
                  <button
                    onClick={() => setRefs(refs.filter((_, idx) => idx !== i))}
                    className="absolute top-1 right-1 btn-icon h-7 w-7 bg-black/55 border border-white/10"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
              {refs.length < 10 && (
                <label className="aspect-video rounded-xl border border-dashed border-white/[0.12] bg-white/[0.02] hover:bg-white/[0.04] grid place-items-center cursor-pointer">
                  <Upload className="h-4 w-4 text-text-muted" />
                  <input type="file" accept="image/*" multiple className="hidden" onChange={e => onUpload(e.target.files)} />
                </label>
              )}
            </div>
          </div>

          <div>
            <label className="label">Palette</label>
            <div className="flex flex-wrap gap-2">
              {PRESET_PALETTES.map((pal, i) => (
                <button
                  key={i}
                  onClick={() => setPalette(pal)}
                  className={cn(
                    'flex gap-1 rounded-xl border p-1.5 transition',
                    palette === pal ? 'border-accent/50' : 'border-white/[0.07] hover:border-white/20',
                  )}
                >
                  {pal.map(c => (
                    <span key={c} className="h-6 w-6 rounded-md border border-white/10" style={{ background: c }} />
                  ))}
                </button>
              ))}
            </div>
          </div>

          <Selector label="Composition" options={COMPOSITIONS} value={composition} onChange={setComposition} />
          <Selector label="Text style" options={TEXT_STYLES} value={textStyle} onChange={setTextStyle} />
          <Selector label="Emotional tone" options={TONES} value={tone} onChange={setTone} />
        </div>

        <div className="px-6 py-4 border-t border-white/[0.05] flex justify-end gap-2">
          <button onClick={onClose} className="btn-ghost">Cancel</button>
          <button onClick={save} className="btn-primary" disabled={!name.trim()}>Save profile</button>
        </div>
      </motion.div>
    </div>
  );
}

function Selector({
  label, options, value, onChange,
}: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="label">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map(o => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={cn(
              'rounded-xl border px-3 py-2 text-xs transition',
              o === value
                ? 'border-accent/50 bg-accent/10 text-text'
                : 'border-white/[0.06] bg-white/[0.02] text-text-muted hover:text-text hover:border-white/15',
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

void uid; // (kept for parity if a future field needs ids client-side)
