import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { NICHES, Niche } from '@/types';
import { cn } from '@/lib/utils';

const STEPS = ['You', 'Niche', 'Goal'] as const;

export default function Onboarding() {
  const { user, setOnboarded, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(user?.name ?? '');
  const [niche, setNiche] = useState<Niche>('storytelling');
  const [goal, setGoal] = useState<'more-views' | 'consistent-style' | 'iterate-faster'>('more-views');

  function next() {
    if (step < STEPS.length - 1) { setStep(step + 1); return; }
    updateProfile({ name });
    setOnboarded();
    navigate('/dashboard', { replace: true });
  }

  return (
    <div className="min-h-screen bg-ink-900 grid place-items-center p-6">
      <div className="w-full max-w-xl">
        <Steps current={step} />

        <div className="card p-8 md:p-10 mt-6 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {step === 0 && (
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">What should we call you?</h2>
                  <p className="text-text-muted text-sm mt-1.5">We'll use this on your dashboard.</p>
                  <input
                    autoFocus
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Your creator name"
                    className="input mt-6"
                  />
                </div>
              )}
              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">What kind of channel?</h2>
                  <p className="text-text-muted text-sm mt-1.5">We'll tune defaults for your niche.</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-6">
                    {NICHES.map(n => (
                      <button
                        key={n.value}
                        onClick={() => setNiche(n.value)}
                        className={cn(
                          'rounded-2xl border px-3 py-3 text-sm transition text-left',
                          niche === n.value
                            ? 'border-accent/50 bg-accent/10 text-text'
                            : 'border-white/[0.06] bg-white/[0.02] text-text-muted hover:text-text hover:border-white/15',
                        )}
                      >
                        {n.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {step === 2 && (
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">What's your main goal?</h2>
                  <p className="text-text-muted text-sm mt-1.5">We'll subtly bias suggestions toward this.</p>
                  <div className="space-y-2 mt-6">
                    {[
                      { v: 'more-views', t: 'More views', d: 'Bias toward bold, high-contrast, curiosity-driven concepts.' },
                      { v: 'consistent-style', t: 'Consistent brand style', d: 'Stick close to your existing palette and tone.' },
                      { v: 'iterate-faster', t: 'Iterate faster', d: 'Show more variations per generation.' },
                    ].map(o => (
                      <button
                        key={o.v}
                        onClick={() => setGoal(o.v as typeof goal)}
                        className={cn(
                          'w-full text-left rounded-2xl border px-4 py-3 transition flex items-start gap-3',
                          goal === o.v
                            ? 'border-accent/50 bg-accent/10'
                            : 'border-white/[0.06] bg-white/[0.02] hover:border-white/15',
                        )}
                      >
                        <div className={cn(
                          'mt-0.5 h-4 w-4 rounded-full border grid place-items-center',
                          goal === o.v ? 'border-accent bg-accent text-ink-900' : 'border-white/20',
                        )}>
                          {goal === o.v && <Check className="h-3 w-3" />}
                        </div>
                        <div>
                          <div className="text-sm font-medium">{o.t}</div>
                          <div className="text-xs text-text-muted mt-0.5">{o.d}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between">
            <button
              onClick={() => setStep(s => Math.max(0, s - 1))}
              className="btn-ghost"
              disabled={step === 0}
            >
              Back
            </button>
            <button onClick={next} className="btn-primary">
              {step === STEPS.length - 1 ? 'Enter Studio' : 'Continue'} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Steps({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-text-muted">
      {STEPS.map((s, i) => (
        <div key={s} className="flex items-center gap-3">
          <div className={cn(
            'h-6 w-6 rounded-full grid place-items-center text-[11px]',
            i <= current ? 'bg-accent text-ink-900' : 'bg-white/[0.05] text-text-muted',
          )}>
            {i + 1}
          </div>
          <span className={i === current ? 'text-text' : ''}>{s}</span>
          {i < STEPS.length - 1 && <span className="h-px w-6 bg-white/[0.08]" />}
        </div>
      ))}
    </div>
  );
}
