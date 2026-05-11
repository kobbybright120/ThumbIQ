import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PricingPlans from '@/components/landing/PricingPlans';
import { LogoMark, Wordmark } from '@/components/ui/Logo';
import AuroraBg from '@/components/ui/AuroraBg';

export default function Pricing() {
  return (
    <div className="min-h-screen text-text">
      <AuroraBg variant="default" />
      <header className="sticky top-3 z-40 mx-3 md:mx-6">
        <div className="max-w-7xl mx-auto glass rounded-2xl px-4 md:px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <LogoMark size={32} />
            <Wordmark className="text-sm" />
          </Link>
          <Link to="/" className="btn-ghost">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </div>
      </header>

      <PricingPlans />

      <section className="max-w-3xl mx-auto px-5 md:px-8 pb-24">
        <h2 className="text-2xl font-semibold tracking-tight text-center mb-8">
          Frequently asked
        </h2>
        <div className="space-y-3">
          {FAQS.map(f => (
            <details key={f.q} className="card p-5 group">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                <span className="font-medium">{f.q}</span>
                <span className="text-text-muted group-open:rotate-45 transition">+</span>
              </summary>
              <p className="text-text-muted text-sm mt-3 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

const FAQS = [
  {
    q: 'Can I switch plans later?',
    a: 'Yes — upgrade or downgrade any time from Settings. Annual plans are pro-rated. No fees, no calls.',
  },
  {
    q: 'What counts as a "thumbnail"?',
    a: 'Each generation creates six concepts but only counts as one thumbnail against your quota. Refining in chat and downloading don’t cost extra.',
  },
  {
    q: 'Do I own the thumbnails?',
    a: 'Yes. All paid plans include a commercial-use license — use them on YouTube, ads, anywhere.',
  },
  {
    q: 'Is there a free tier forever?',
    a: 'Yes. Five thumbnails per month forever, with a small ThumbIQ watermark. No credit card required.',
  },
  {
    q: 'What is the Founding Creator Lifetime deal?',
    a: 'A one-time $249 payment for every Pro feature, forever — capped at the first 200 customers. Built to reward our earliest believers and skip a year of subscription.',
  },
  {
    q: 'Can I cancel any time?',
    a: 'Two clicks in Settings. No retention calls, no clawbacks. You keep access until the period ends.',
  },
];
