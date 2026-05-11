import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Loader2, Mail } from 'lucide-react';
import { LogoMark, Wordmark } from '@/components/ui/Logo';
import AuroraBg from '@/components/ui/AuroraBg';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth?mode=signin`,
        });
        if (error) throw error;
      } else {
        // demo mode: pretend
        await new Promise((r) => setTimeout(r, 700));
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send reset email');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen text-text relative">
      <AuroraBg variant="subtle" />
      <div className="min-h-screen grid place-items-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md card p-8 md:p-10"
        >
          <Link to="/" className="inline-flex items-center gap-2 mb-7">
            <LogoMark size={32} />
            <Wordmark className="text-sm" />
          </Link>

          {sent ? (
            <div>
              <div className="h-12 w-12 rounded-2xl bg-accent/15 grid place-items-center mb-5">
                <Check className="h-6 w-6 text-accent" />
              </div>
              <h1 className="font-display text-2xl md:text-3xl font-[700] tracking-[-0.02em] text-gradient">
                Check your inbox.
              </h1>
              <p className="text-text-muted text-sm mt-2 leading-relaxed">
                We sent password-reset instructions to <span className="text-text">{email}</span>.
                The link expires in 30 minutes.
              </p>
              <Link to="/auth" className="btn-ghost w-full justify-center mt-6">
                <ArrowLeft className="h-4 w-4" /> Back to sign in
              </Link>
              <p className="text-[11px] text-text-dim text-center mt-5">
                Didn't get the email?{' '}
                <button onClick={() => setSent(false)} className="text-accent hover:underline">
                  Try again
                </button>
              </p>
            </div>
          ) : (
            <>
              <h1 className="font-display text-2xl md:text-3xl font-[700] tracking-[-0.02em] text-gradient">
                Forgot your password?
              </h1>
              <p className="text-text-muted text-sm mt-2">
                Enter the email you signed up with. We'll send you a link to set a new one.
              </p>

              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="label">Email</label>
                  <div className="relative">
                    <Mail className="h-4 w-4 absolute left-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@studio.com"
                      className="input pl-10"
                      autoComplete="email"
                      required
                      autoFocus
                    />
                  </div>
                </div>
                {error && (
                  <div className="text-xs text-[#FF8080] bg-[#FF5A5A]/10 border border-[#FF5A5A]/20 rounded-xl px-3 py-2">
                    {error}
                  </div>
                )}
                <button type="submit" className="btn-primary w-full justify-center" disabled={busy}>
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : (
                    <>Send reset link <ArrowRight className="h-4 w-4" /></>
                  )}
                </button>
              </form>

              <Link
                to="/auth"
                className="mt-6 inline-flex items-center gap-1 text-sm text-text-muted hover:text-text"
              >
                <ArrowLeft className="h-3 w-3" /> Back to sign in
              </Link>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
