import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Sparkles, Play, Star, Eye, Clock, DollarSign, Wand2, Layers, Zap,
  Gauge, Lock, Image as ImageIcon, ShieldCheck, MessageSquareMore,
} from 'lucide-react';
import ThumbnailCard from '@/components/ui/ThumbnailCard';
import { useDemoFeed } from '@/hooks/useDemoFeed';
import { useShowcase, ShowcaseItem } from '@/hooks/useShowcase';
import { LogoMark, Wordmark } from '@/components/ui/Logo';
import PricingPlans from '@/components/landing/PricingPlans';
import AuroraBg from '@/components/ui/AuroraBg';

export default function Landing() {
  return (
    <div className="min-h-screen text-text overflow-x-hidden">
      <AuroraBg variant="hero" />
      <Nav />
      <Hero />
      <Pain />
      <DemoComparison />
      <Solution />
      <LiveFeed />
      <SocialProof />
      <PricingPlans />
      <FinalCTA />
      <Footer />
    </div>
  );
}

/* ============================================================
   NAV — floating glass pill
   ============================================================ */
function Nav() {
  return (
    <header className="sticky top-3 z-40 mx-3 md:mx-6">
      <div className="max-w-7xl mx-auto glass rounded-2xl px-4 md:px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <LogoMark size={32} />
          <Wordmark className="text-sm" />
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm text-text-muted">
          <a href="#pain" className="hover:text-text transition-colors">Why ThumbIQ</a>
          <a href="#demo" className="hover:text-text transition-colors">Demo</a>
          <a href="#feed" className="hover:text-text transition-colors">Examples</a>
          <a href="#pricing" className="hover:text-text transition-colors">Pricing</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/auth" className="btn-ghost hidden sm:inline-flex">Sign in</Link>
          <Link to="/auth?mode=signup" className="btn-primary">Start free</Link>
        </div>
      </div>
    </header>
  );
}

/* ============================================================
   HERO — asymmetric split (text + interactive thumbnail showcase)
   ============================================================ */
function Hero() {
  return (
    <section className="relative isolate">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-16 md:pt-24 pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left — copy */}
          <div className="lg:col-span-6 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 chip border-accent/30 bg-accent/10 text-accent"
            >
              <Sparkles className="h-3 w-3" />
              Thumbnails with an IQ
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-display mt-6 text-[40px] md:text-[64px] xl:text-[76px] font-[700] leading-[0.98] tracking-[-0.035em]"
            >
              <span className="text-gradient">Your thumbnail decides</span>
              <br />
              <span className="text-gradient-warm">whether people click.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 text-text-muted text-base md:text-lg max-w-xl leading-relaxed"
            >
              ThumbIQ generates high-CTR thumbnail concepts that look human-designed — not AI-generated.
              Drop your video idea. Get six clickable concepts in seconds. Refine with plain English. Publish faster.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link to="/auth?mode=signup" className="btn-primary px-5 py-3 text-[15px]">
                Generate Free Thumbnail <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#demo" className="btn-ghost px-5 py-3 text-[15px]">
                <Play className="h-4 w-4" /> Watch Demo
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-7 flex items-center gap-2 text-xs text-text-dim"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              No Photoshop. No freelancers. No prompt engineering.
            </motion.div>

            {/* Mini trust bar — creator counts */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 flex items-center gap-6 flex-wrap"
            >
              <div className="flex -space-x-2">
                {['M', 'D', 'L', 'K'].map((c, i) => (
                  <div
                    key={c}
                    className="h-8 w-8 rounded-full bg-gradient-to-br from-accent-warm to-accent text-ink-900 grid place-items-center text-xs font-bold ring-2 ring-ink-950"
                    style={{ filter: `hue-rotate(${i * 18}deg)` }}
                  >
                    {c}
                  </div>
                ))}
              </div>
              <div className="text-xs text-text-muted leading-tight">
                <div className="flex items-center gap-1 text-text">
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <span className="ml-1 text-text-muted">4.9 from 1,400+ creators</span>
                </div>
                <div className="mt-1">Trusted by faceless channels, gamers, finance creators</div>
              </div>
            </motion.div>
          </div>

          {/* Right — interactive showcase */}
          <div className="lg:col-span-6 xl:col-span-5">
            <HeroShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   HERO SHOWCASE — 3 layered thumbnail cards w/ depth + tilts
   No backdrop-blur, no animated underlays. Pure transforms.
   ============================================================ */
function HeroShowcase() {
  const { items, loading } = useShowcase();
  const heroItems = items.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative w-full aspect-square md:aspect-[4/5] lg:aspect-[5/6] max-w-[520px] mx-auto"
    >
      {/* soft halo behind the stack — single static gradient, no animation */}
      <div
        className="absolute inset-0 rounded-[40%] opacity-60 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(245,196,0,0.18), transparent 60%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Card 1 — AI-looking (bottom-left, tilted back, faded) */}
      <ShowcaseCard
        item={loading ? null : heroItems[2]}
        loading={loading}
        className="absolute left-0 bottom-[2%] w-[58%] -rotate-[7deg] z-10 grayscale-[20%] opacity-90 hover:opacity-100"
        delay={0.35}
        labelText="AI-looking"
        labelTone="muted"
      />

      {/* Card 2 — secondary ThumbIQ (top-right) */}
      <ShowcaseCard
        item={loading ? null : heroItems[1]}
        loading={loading}
        className="absolute right-0 top-[3%] w-[55%] rotate-[6deg] z-20"
        delay={0.45}
        labelText="Gaming"
        labelTone="default"
      />

      {/* Card 3 — primary ThumbIQ (center, in front) */}
      <ShowcaseCard
        item={loading ? null : heroItems[0]}
        loading={loading}
        className="absolute left-[6%] top-[22%] w-[78%] -rotate-[2deg] z-30 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)]"
        delay={0.55}
        labelText="ThumbIQ · Finance"
        labelTone="accent"
        highlight
      />

      {/* Floating CTR delta badge */}
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        className="absolute -right-1 md:right-4 bottom-[14%] z-40 card px-4 py-3 flex items-center gap-3"
      >
        <div className="h-9 w-9 rounded-xl bg-accent/15 grid place-items-center">
          <Eye className="h-4 w-4 text-accent" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-text-muted">CTR lift</div>
          <div className="text-base font-semibold font-display">+38%</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ShowcaseCard({
  item, loading, className, delay, labelText, labelTone, highlight,
}: {
  item: ShowcaseItem | null;
  loading: boolean;
  className?: string;
  delay: number;
  labelText: string;
  labelTone: 'default' | 'accent' | 'muted';
  highlight?: boolean;
}) {
  const labelClass =
    labelTone === 'accent'
      ? 'border-accent/40 bg-accent/15 text-accent'
      : labelTone === 'muted'
      ? 'border-white/[0.07] bg-black/55 text-text-muted'
      : 'border-white/[0.08] bg-black/55 text-text';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`${className} transition-transform duration-300 ease-out hover:rotate-0 hover:scale-[1.02] will-change-transform`}
    >
      <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-ink-700 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)]">
        <div className="aspect-video">
          {loading || !item ? (
            <div className="h-full w-full skeleton" />
          ) : (
            <img
              src={item.image_url}
              alt={item.title}
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
            />
          )}
        </div>

        {!loading && item && (
          <>
            {/* niche/source label */}
            <div className={`absolute top-2.5 left-2.5 chip ${labelClass}`}>
              {highlight && <Sparkles className="h-3 w-3" />}
              {labelText}
            </div>
            {/* CTR badge */}
            <div
              className={`absolute top-2.5 right-2.5 chip ${
                labelTone === 'muted'
                  ? 'border-white/[0.07] bg-black/55 text-text-dim'
                  : 'border-accent/40 bg-black/65 text-accent'
              }`}
            >
              {item.ctr}% CTR
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}

/* ============================================================
   PAIN — why creators are stuck
   ============================================================ */
function Pain() {
  const items = [
    {
      icon: Wand2,
      title: 'AI thumbnails look fake',
      body: 'Plastic skin. Symmetrical AI face. Six-finger hands. Viewers scroll past in 0.4 seconds.',
    },
    {
      icon: Eye,
      title: 'Your CTR is bleeding views',
      body: 'A 2% CTR drop on 100k impressions is 2,000 lost views. Compounded across uploads, it kills momentum.',
    },
    {
      icon: ImageIcon,
      title: 'Photoshop cleanup eats hours',
      body: 'Generate. Mask. Recolor. Re-letter. Re-export. The "fast AI workflow" turned into a four-hour job.',
    },
    {
      icon: DollarSign,
      title: 'Freelancers cost $50–$200',
      body: 'And the good ones are booked out. You ship late, the algorithm punishes you, repeat.',
    },
    {
      icon: Clock,
      title: 'Testing thumbnails is slow',
      body: 'A/B testing in YouTube Studio takes days. By the time data comes back, the trend is over.',
    },
  ];

  return (
    <section id="pain" className="max-w-7xl mx-auto px-5 md:px-8 py-24 md:py-32">
      <div className="max-w-3xl mb-14">
        <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">The thumbnail problem</div>
        <h2 className="font-display mt-4 text-3xl md:text-5xl font-[700] leading-[1.05] tracking-[-0.025em] text-gradient">
          You're shipping great videos.
          <br />
          Bad thumbnails are eating them.
        </h2>
        <p className="mt-5 text-text-muted text-base md:text-lg max-w-xl leading-relaxed">
          Creators don't lose to bad ideas. They lose to a 30 × 17 cm image that decided their video wasn't worth a click.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="card card-hover p-6 md:p-7"
          >
            <div className="h-11 w-11 rounded-xl bg-white/[0.04] border border-white/[0.06] grid place-items-center mb-5">
              <it.icon className="h-5 w-5 text-text-muted" />
            </div>
            <h3 className="text-lg font-[600] tracking-[-0.01em]">{it.title}</h3>
            <p className="text-text-muted text-sm mt-2.5 leading-relaxed">{it.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   DEMO COMPARISON — AI-looking vs ThumbIQ
   ============================================================ */
function DemoComparison() {
  const { items, loading } = useShowcase();
  const generic = items.find((i) => i.id === 'demo-1');
  const thumbiq = items.find((i) => i.id === 'demo-2');

  return (
    <section id="demo" className="relative max-w-7xl mx-auto px-5 md:px-8 py-24 md:py-32">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">See the difference</div>
        <h2 className="font-display mt-4 text-3xl md:text-5xl font-[700] leading-[1.05] tracking-[-0.025em] text-gradient">
          Same idea. Two thumbnails.
          <br />
          <span className="text-gradient-warm">Four times the CTR.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8 items-center">
        {/* Generic AI */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted mb-3">
            Generic AI generator
          </div>
          <div className="relative rounded-3xl overflow-hidden border border-white/[0.06] bg-ink-700 grayscale-[15%] opacity-95">
            <div className="aspect-video">
              {loading || !generic ? (
                <div className="h-full w-full skeleton" />
              ) : (
                <img src={generic.image_url} alt="" className="h-full w-full object-cover" />
              )}
            </div>
            <div className="absolute top-3 left-3 chip bg-black/60 border-white/[0.06] text-text-muted">
              AI-looking
            </div>
            <div className="absolute top-3 right-3 chip bg-black/60 border-white/[0.06] text-text-dim">
              2.1% CTR
            </div>
          </div>
          <ul className="mt-5 space-y-2 text-sm text-text-muted">
            <li className="flex items-start gap-2"><span className="text-text-dim mt-2 h-1 w-1 rounded-full bg-text-dim shrink-0" />Plastic, AI-rendered face</li>
            <li className="flex items-start gap-2"><span className="text-text-dim mt-2 h-1 w-1 rounded-full bg-text-dim shrink-0" />Generic stock-photo composition</li>
            <li className="flex items-start gap-2"><span className="text-text-dim mt-2 h-1 w-1 rounded-full bg-text-dim shrink-0" />No curiosity gap, no hook</li>
          </ul>
        </motion.div>

        {/* ThumbIQ */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="text-[11px] uppercase tracking-[0.22em] text-accent mb-3 flex items-center gap-2">
            <Sparkles className="h-3 w-3" /> With ThumbIQ
          </div>
          <div className="relative rounded-3xl overflow-hidden border border-accent/30 bg-ink-700 shadow-[0_30px_80px_-30px_rgba(245,196,0,0.35),0_0_0_1px_rgba(245,196,0,0.25)]">
            <div className="aspect-video">
              {loading || !thumbiq ? (
                <div className="h-full w-full skeleton" />
              ) : (
                <img src={thumbiq.image_url} alt="" className="h-full w-full object-cover" />
              )}
            </div>
            <div className="absolute top-3 left-3 chip border-accent/40 bg-accent/15 text-accent">
              <Sparkles className="h-3 w-3" /> ThumbIQ
            </div>
            <div className="absolute top-3 right-3 chip border-accent/40 bg-black/65 text-accent">
              8.7% CTR
            </div>
          </div>
          <ul className="mt-5 space-y-2 text-sm">
            {[
              'Human-look post-process: real lighting, natural skin',
              'Strong focal point + curiosity gap',
              'Mobile-readable text overlay (3 words, bold)',
            ].map((t) => (
              <li key={t} className="flex items-start gap-2 text-text">
                <span className="mt-2 h-1 w-1 rounded-full bg-accent shrink-0" />
                <span className="text-text-muted">{t}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Bottom delta strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="mt-12 card p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 max-w-3xl mx-auto"
      >
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-accent/15 grid place-items-center">
            <Gauge className="h-5 w-5 text-accent" />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">CTR delta on this thumbnail</div>
            <div className="font-display text-2xl font-[700] mt-1">
              <span className="text-text-dim">2.1%</span>
              <span className="text-text-muted px-2">→</span>
              <span className="text-accent">8.7%</span>
            </div>
          </div>
        </div>
        <Link to="/auth?mode=signup" className="btn-primary">
          Try it on your video <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </section>
  );
}

/* ============================================================
   SOLUTION — five features
   ============================================================ */
function Solution() {
  const items = [
    {
      icon: Gauge,
      title: 'CTR optimization',
      body: 'Every concept is scored 0–100 on focal hierarchy, contrast, mobile readability, and curiosity gap. Pick the winner objectively.',
    },
    {
      icon: Sparkles,
      title: 'Human-look engine',
      body: 'A post-process layer kills the AI sheen — real lighting, natural skin, asymmetric framing. Your thumbnails stop looking generated.',
    },
    {
      icon: MessageSquareMore,
      title: 'Conversational editing',
      body: '"Make face more shocked." "Bigger text." "More MrBeast." Edit with words, not Photoshop.',
    },
    {
      icon: Lock,
      title: 'Style lock',
      body: 'Upload your last 10 thumbnails. ThumbIQ learns your palette, composition, and tone — and locks every future generation to it.',
    },
    {
      icon: Zap,
      title: 'Instant variations',
      body: 'Six on-brief concepts in eight seconds. Each explores a different hook, expression, and composition.',
    },
    {
      icon: ShieldCheck,
      title: 'Yours forever',
      body: 'PNG/JPG export, ready for upload. Commercial-use license on every paid plan. No watermarks, no surprises.',
    },
  ];

  return (
    <section id="solution" className="max-w-7xl mx-auto px-5 md:px-8 py-24 md:py-32">
      <div className="max-w-3xl mb-14">
        <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">How ThumbIQ flips this</div>
        <h2 className="font-display mt-4 text-3xl md:text-5xl font-[700] leading-[1.05] tracking-[-0.025em]">
          <span className="text-gradient">One tool.</span>{' '}
          <span className="text-gradient-warm">The whole thumbnail.</span>
        </h2>
        <p className="mt-5 text-text-muted text-base md:text-lg max-w-xl leading-relaxed">
          Briefing, generation, refinement, and brand-style memory — in a single creator-native workflow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="card card-hover p-6 md:p-7 group"
          >
            <div className="h-11 w-11 rounded-xl bg-accent/10 border border-accent/20 grid place-items-center mb-5 transition-colors group-hover:bg-accent/15">
              <it.icon className="h-5 w-5 text-accent" />
            </div>
            <h3 className="text-lg font-[600] tracking-[-0.01em]">{it.title}</h3>
            <p className="text-text-muted text-sm mt-2.5 leading-relaxed">{it.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   LIVE FEED — kept from existing
   ============================================================ */
function LiveFeed() {
  const { feed, loading } = useDemoFeed();
  const items = feed.slice(0, 8);

  return (
    <section id="feed" className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-24">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div className="max-w-xl">
          <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">Made with ThumbIQ this week</div>
          <h2 className="font-display mt-3 text-2xl md:text-4xl font-[700] tracking-[-0.025em] text-gradient">
            Real thumbnails. Real IQ scores.
          </h2>
        </div>
        <Link to="/auth?mode=signup" className="btn-ghost self-start md:self-auto">
          Remix any thumbnail <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {(loading
          ? Array.from({ length: 8 }).map((_, i) => ({ id: String(i), title: '', image_url: '', ctr: 0 }))
          : items
        ).map((it) => (
          <ThumbnailCard
            key={it.id}
            imageUrl={it.image_url}
            title={it.title}
            ctr={loading ? undefined : it.ctr}
            loading={loading}
          />
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   SOCIAL PROOF
   ============================================================ */
function SocialProof() {
  const quotes = [
    { q: 'Stopped paying my designer $200 a thumbnail. CTR went up.', who: 'Maya K.', meta: '412k subs · Storytelling' },
    { q: "First AI thumbnails that didn't get roasted in my comments.", who: 'Devon P.', meta: '86k subs · Tech' },
    { q: 'I used to spend 2 hours per thumbnail. Now it\'s 90 seconds.', who: 'Lukas R.', meta: '1.2M subs · Finance' },
  ];

  return (
    <section className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20">
      <div className="text-center mb-12">
        <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">Creators on ThumbIQ</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quotes.map((q, i) => (
          <motion.figure
            key={q.who}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="card p-6 md:p-7"
          >
            <div className="flex gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <blockquote className="mt-4 text-[15px] leading-relaxed text-text">
              "{q.q}"
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-accent-warm to-accent text-ink-900 grid place-items-center text-sm font-bold">
                {q.who[0]}
              </div>
              <div>
                <div className="text-sm font-medium text-text">{q.who}</div>
                <div className="text-xs text-text-muted">{q.meta}</div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   FINAL CTA
   ============================================================ */
function FinalCTA() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-8 pb-24 md:pb-32">
      <div className="card relative overflow-hidden p-10 md:p-16">
        {/* single static glow — no animation */}
        <div
          className="absolute -top-24 -right-24 h-72 w-72 rounded-full pointer-events-none"
          style={{ background: 'rgba(245,196,0,0.22)', filter: 'blur(110px)' }}
        />
        <div className="relative max-w-2xl">
          <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">Ready when you are</div>
          <h3 className="font-display mt-3 text-3xl md:text-5xl font-[700] tracking-[-0.025em]">
            <span className="text-gradient">Your next upload</span>{' '}
            <span className="text-gradient-warm">deserves better.</span>
          </h3>
          <p className="mt-5 text-text-muted text-base md:text-lg leading-relaxed">
            7-day free trial. Cancel in two clicks. No card required.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/auth?mode=signup" className="btn-primary px-5 py-3 text-[15px]">
              Generate Free Thumbnail <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/auth" className="btn-ghost px-5 py-3 text-[15px]">I already have an account</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  return (
    <footer className="border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-xs text-text-muted">
        <div className="flex items-center gap-2">
          <LogoMark size={20} />
          <span>© {new Date().getFullYear()} ThumbIQ — Thumbnails with an IQ.</span>
        </div>
        <div className="flex gap-5">
          <Link to="/pricing" className="hover:text-text">Pricing</Link>
          <Link to="/privacy" className="hover:text-text">Privacy</Link>
          <Link to="/terms" className="hover:text-text">Terms</Link>
          <a href="mailto:hello@thumbiq.com" className="hover:text-text">Contact</a>
        </div>
      </div>
    </footer>
  );
}

void Layers; void ImageIcon; // reserved for future sections
