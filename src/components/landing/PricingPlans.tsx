import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Crown, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

/*
  Pricing math to $10K MRR (target: 90 days post-launch)
  ----------------------------------------------------------
  400 Creator  @ $19  = $7,600
   50 Pro      @ $49  = $2,450
  ────────────────────────────
  Total MRR              $10,050

  Funnel needed at ~3% free → paid conversion:
    ~15,000 free signups in 90 days → 450 paid

  Growth levers (TODOs wired into product):
    • Free tier watermark = passive virality on every shipped thumbnail
    • Affiliate program: 30% recurring for 12 months [TODO: Settings → Affiliate]
    • Annual default-toggled-on at checkout (better LTV, kills churn)
    • In-app upsell: when free user hits 5/5 quota → modal upgrade prompt
*/

type Billing = 'monthly' | 'annual';

interface Plan {
  id: 'free' | 'creator' | 'pro';
  name: string;
  tagline: string;
  monthly: number;
  annual: number; // effective per-month if billed yearly
  annualTotal: number;
  cta: string;
  highlight?: boolean;
  icon: typeof Sparkles;
  features: string[];
}

const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Trying it out',
    monthly: 0,
    annual: 0,
    annualTotal: 0,
    cta: 'Start free',
    icon: Sparkles,
    features: [
      '5 thumbnails / month',
      '1 style profile',
      'Watermark on exports',
      'Community feed access',
    ],
  },
  {
    id: 'creator',
    name: 'Creator',
    tagline: 'Solo YouTubers',
    monthly: 19,
    annual: 15,
    annualTotal: 180,
    cta: 'Start 7-day free trial',
    highlight: true,
    icon: Zap,
    features: [
      '100 thumbnails / month',
      'Unlimited style profiles',
      'No watermark',
      'Chat refinement editor',
      'Full history + search',
      'Commercial-use license',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Power creators + small agencies',
    monthly: 49,
    annual: 39,
    annualTotal: 468,
    cta: 'Start 7-day free trial',
    icon: Crown,
    features: [
      '500 thumbnails / month',
      '3 team seats',
      'Brand kits',
      'API access',
      'Priority generation queue',
      'CTR analytics dashboard',
    ],
  },
];

export default function PricingPlans({ heading = true }: { heading?: boolean }) {
  // TODO: default to "annual" in checkout flow — better LTV
  const [billing, setBilling] = useState<Billing>('monthly');

  return (
    <section id="pricing" className="max-w-7xl mx-auto px-5 md:px-8 py-20">
      {heading && (
        <div className="text-center mb-10">
          <div className="text-[11px] uppercase tracking-[0.2em] text-text-muted">Pricing</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mt-3">
            Pricing built for creators, not enterprises.
          </h2>
          <p className="text-text-muted mt-3 max-w-xl mx-auto">
            Start free. Upgrade when ThumbIQ pays for itself in saved designer hours — usually inside week one.
          </p>
        </div>
      )}

      <BillingToggle value={billing} onChange={setBilling} />

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {PLANS.map((p, i) => (
          <PlanCard key={p.id} plan={p} billing={billing} index={i} />
        ))}
      </div>

      <FoundingLifetime />

      <p className="mt-6 text-center text-xs text-text-muted">
        Prices in USD · Tax may apply · Cancel anytime in two clicks
      </p>
    </section>
  );
}

function BillingToggle({ value, onChange }: { value: Billing; onChange: (v: Billing) => void }) {
  return (
    <div className="flex justify-center">
      <div className="inline-flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.02] p-1">
        {(['monthly', 'annual'] as const).map(opt => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={cn(
              'relative px-5 py-2 text-sm rounded-full transition',
              value === opt ? 'bg-white/[0.06] text-text' : 'text-text-muted hover:text-text',
            )}
          >
            {opt === 'monthly' ? 'Monthly' : 'Annual'}
            {opt === 'annual' && (
              <span className="ml-2 chip border-accent/40 bg-accent/10 text-accent text-[10px] py-0.5">
                Save 20%
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function PlanCard({ plan, billing, index }: { plan: Plan; billing: Billing; index: number }) {
  const price = billing === 'annual' ? plan.annual : plan.monthly;
  const isFree = plan.monthly === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.06 }}
      className={cn(
        'card relative p-6 md:p-7 flex flex-col',
        plan.highlight && 'border-accent/40 ring-1 ring-accent/30 bg-gradient-to-b from-accent/[0.04] to-transparent',
      )}
    >
      {plan.highlight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 chip border-accent/50 bg-accent text-ink-900 font-semibold">
          Most popular
        </div>
      )}

      <div className="flex items-center gap-2">
        <div className="h-9 w-9 rounded-xl bg-white/[0.04] grid place-items-center">
          <plan.icon className={cn('h-4 w-4', plan.highlight ? 'text-accent' : 'text-text-muted')} />
        </div>
        <div>
          <div className="text-base font-medium">{plan.name}</div>
          <div className="text-xs text-text-muted">{plan.tagline}</div>
        </div>
      </div>

      <div className="mt-6 flex items-end gap-2">
        <div className="text-4xl font-semibold tracking-tight">
          ${price}
        </div>
        <div className="text-text-muted text-sm pb-1.5">
          {isFree ? 'forever' : '/ mo'}
        </div>
      </div>
      <div className="mt-1 text-xs text-text-muted h-4">
        {!isFree && billing === 'annual' && `Billed $${plan.annualTotal} yearly`}
        {!isFree && billing === 'monthly' && `Or $${plan.annual}/mo billed yearly`}
      </div>

      <Link
        to="/auth?mode=signup"
        className={cn(
          'mt-6 w-full justify-center',
          plan.highlight ? 'btn-primary' : 'btn-ghost',
        )}
      >
        {plan.cta}
      </Link>

      <ul className="mt-6 space-y-2.5 text-sm">
        {plan.features.map(f => (
          <li key={f} className="flex items-start gap-2">
            <Check className={cn('h-4 w-4 mt-0.5 shrink-0', plan.highlight ? 'text-accent' : 'text-text-muted')} />
            <span className="text-text">{f}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function FoundingLifetime() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      className="mt-8 card relative overflow-hidden p-6 md:p-7 flex flex-col md:flex-row md:items-center gap-5 border-accent/30"
    >
      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-accent/20 blur-[100px] pointer-events-none" />
      <div className="h-12 w-12 rounded-2xl bg-accent/15 grid place-items-center shrink-0">
        <Flame className="h-5 w-5 text-accent" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-lg md:text-xl font-semibold tracking-tight">Founding Creator Lifetime</h3>
          <span className="chip border-accent/40 bg-accent/10 text-accent">First 200 only</span>
        </div>
        <p className="text-text-muted text-sm mt-1.5 max-w-2xl">
          Pay <span className="text-text font-medium">$249 once</span> — get every Pro feature, forever.
          No subscription, no renewal. Locked in for the first 200 founding creators.
        </p>
      </div>
      <Link to="/auth?mode=signup" className="btn-primary shrink-0">
        Claim a founding spot
      </Link>
    </motion.div>
  );
}
