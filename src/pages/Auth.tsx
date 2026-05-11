import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { isSupabaseConfigured } from '@/lib/supabase';
import { LogoMark, Wordmark } from '@/components/ui/Logo';
import AuroraBg from '@/components/ui/AuroraBg';

export default function Auth() {
  const [params, setParams] = useSearchParams();
  const initialMode = params.get('mode') === 'signup' ? 'signup' : 'signin';
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const { signIn, signUp, user } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation() as { state?: { from?: string } };

  useEffect(() => {
    setParams(p => { p.set('mode', mode); return p; }, { replace: true });
  }, [mode, setParams]);

  useEffect(() => {
    if (user) {
      const next = user.onboarded === false ? '/onboarding' : (loc.state?.from || '/dashboard');
      navigate(next, { replace: true });
    }
  }, [user, navigate, loc.state]);

  const heading = useMemo(
    () => (mode === 'signin' ? 'Welcome back.' : 'Make your first thumbnail.'),
    [mode],
  );
  const sub = useMemo(
    () =>
      mode === 'signin'
        ? 'Pick up where you left off.'
        : 'Free to start. No credit card. Cancel anytime.',
    [mode],
  );

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === 'signup') await signUp(email, password);
      else await signIn(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen grid md:grid-cols-2 relative">
      <AuroraBg variant="subtle" />
      {/* form */}
      <div className="flex items-center justify-center p-6 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md card p-8 md:p-10"
        >
          <Link to="/" className="inline-flex items-center gap-2 mb-7">
            <LogoMark size={32} />
            <Wordmark className="text-sm" />
          </Link>

          <h1 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-gradient">{heading}</h1>
          <p className="text-text-muted text-sm mt-2">{sub}</p>

          {!isSupabaseConfigured && (
            <div className="mt-5 rounded-2xl glass-pill p-3 text-xs text-text-muted">
              <span className="text-text">Demo mode active.</span> Add{' '}
              <code className="text-accent">VITE_SUPABASE_URL</code> &amp;{' '}
              <code className="text-accent">VITE_SUPABASE_ANON_KEY</code> to enable real auth.
              Otherwise any email/password works locally.
            </div>
          )}

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@studio.com"
                className="input"
                autoComplete="email"
                required
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="label !mb-0">Password</label>
                {mode === 'signin' && (
                  <Link to="/forgot-password" className="text-[11px] text-text-muted hover:text-text">
                    Forgot?
                  </Link>
                )}
              </div>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input"
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                required
                minLength={6}
              />
            </div>
            {error && (
              <div className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-3 py-2">
                {error}
              </div>
            )}
            <button type="submit" className="btn-primary w-full justify-center" disabled={busy}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> :
                <>{mode === 'signup' ? 'Create account' : 'Sign in'} <ArrowRight className="h-4 w-4" /></>}
            </button>
            {mode === 'signup' && (
              <p className="text-[11px] text-text-dim text-center leading-relaxed">
                By creating an account you agree to our{' '}
                <Link to="/terms" className="text-text-muted hover:text-text underline underline-offset-2">Terms</Link>
                {' '}and{' '}
                <Link to="/privacy" className="text-text-muted hover:text-text underline underline-offset-2">Privacy Policy</Link>.
              </p>
            )}
          </form>

          <div className="mt-6 text-sm text-text-muted">
            {mode === 'signup' ? (
              <>Already have an account?{' '}
                <button onClick={() => setMode('signin')} className="text-accent hover:underline">Sign in</button>
              </>
            ) : (
              <>New here?{' '}
                <button onClick={() => setMode('signup')} className="text-accent hover:underline">Create an account</button>
              </>
            )}
          </div>
        </motion.div>
      </div>

      {/* visual side */}
      <div className="hidden md:block relative overflow-hidden">
        <div className="absolute inset-0 grid place-items-center p-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-md w-full card p-10"
          >
            <div className="text-accent text-[11px] uppercase tracking-[0.2em]">Creator quote</div>
            <blockquote className="mt-4 text-2xl leading-snug font-medium tracking-[-0.01em] text-gradient">
              "First tool that made AI thumbnails actually look human.
              CTR jumped 38% on my last 12 uploads."
            </blockquote>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent-warm to-accent text-ink-900 grid place-items-center font-bold text-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4)]">
                M
              </div>
              <div>
                <div className="text-sm font-medium">Maya K.</div>
                <div className="text-xs text-text-muted">412k subs · Storytelling</div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2 text-center">
              {[
                { v: '38%', l: 'CTR lift' },
                { v: '90s', l: 'Per thumbnail' },
                { v: '6', l: 'Concepts' },
              ].map(s => (
                <div key={s.l} className="rounded-xl glass-pill p-3">
                  <div className="text-lg font-semibold text-accent">{s.v}</div>
                  <div className="text-[10px] uppercase tracking-wider text-text-muted mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
