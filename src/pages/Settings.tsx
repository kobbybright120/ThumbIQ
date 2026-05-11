import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, LogOut, Trash2 } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import { useAuth } from '@/contexts/AuthContext';
import { store } from '@/lib/store';
import { isSupabaseConfigured } from '@/lib/supabase';

export default function Settings() {
  const { user, updateProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name ?? '');
  const [model, setModel] = useState<'mock' | 'sdxl' | 'flux'>('mock');

  return (
    <div>
      <PageHeader eyebrow="Settings" title="Studio preferences" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="card p-6">
            <h3 className="text-base font-medium">Profile</h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Display name</label>
                <input className="input" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div>
                <label className="label">Email</label>
                <input className="input opacity-70" value={user?.email ?? ''} readOnly />
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button onClick={() => updateProfile({ name })} className="btn-primary">Save</button>
            </div>
          </section>

          <section className="card p-6">
            <h3 className="text-base font-medium">AI provider</h3>
            <p className="text-text-muted text-sm mt-1">
              Architecture is provider-agnostic. Swap to a hosted model when you wire one up.
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { v: 'mock', t: 'Mock (canvas)', d: 'Local, free, instant' },
                { v: 'sdxl', t: 'SDXL', d: 'Plug in your endpoint' },
                { v: 'flux', t: 'Flux', d: 'Plug in your endpoint' },
              ].map(o => (
                <button
                  key={o.v}
                  onClick={() => setModel(o.v as typeof model)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    model === o.v ? 'border-accent/50 bg-accent/10' : 'border-white/[0.06] hover:border-white/15'
                  }`}
                >
                  <div className="text-sm font-medium">{o.t}</div>
                  <div className="text-xs text-text-muted mt-1">{o.d}</div>
                </button>
              ))}
            </div>
          </section>

          <section className="card p-6">
            <h3 className="text-base font-medium">Backend</h3>
            <div className="mt-3 text-sm text-text-muted">
              Supabase: {isSupabaseConfigured ? (
                <span className="text-accent">Connected</span>
              ) : (
                <span className="text-text">Demo mode (local storage)</span>
              )}
            </div>
            {!isSupabaseConfigured && (
              <p className="mt-2 text-xs text-text-muted">
                Add <code className="text-accent">VITE_SUPABASE_URL</code> and{' '}
                <code className="text-accent">VITE_SUPABASE_ANON_KEY</code> to <code>.env.local</code> to persist data.
              </p>
            )}
          </section>
        </div>

        <aside className="space-y-6">
          <section className="card p-6">
            <h3 className="text-base font-medium">Account</h3>
            <button onClick={() => { signOut(); navigate('/'); }} className="btn-ghost mt-4 w-full justify-center">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </section>

          <section className="card p-6 border-red-500/20">
            <div className="flex items-center gap-2 text-red-400">
              <AlertTriangle className="h-4 w-4" />
              <h3 className="text-base font-medium">Danger zone</h3>
            </div>
            <p className="text-text-muted text-sm mt-2">
              Wipe all locally stored projects, thumbnails and style profiles.
            </p>
            <button
              onClick={() => { if (confirm('Wipe all local data? This cannot be undone.')) { store.reset(); location.reload(); } }}
              className="btn-ghost mt-4 w-full justify-center text-red-400 border-red-500/20 hover:border-red-500/40"
            >
              <Trash2 className="h-4 w-4" /> Reset local data
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}
