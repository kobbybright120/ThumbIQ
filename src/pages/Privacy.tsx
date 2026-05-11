/*
  Privacy Policy — STARTING TEMPLATE

  This is a sensible default for an AI SaaS using Supabase + Stripe + a third-party
  image-generation API. Have a qualified privacy attorney review before launch,
  especially if you serve EU/UK users (GDPR), California users (CCPA/CPRA), or minors.

  TODOs:
    • Replace [Company Address] with the registered business address.
    • Replace legal@thumbiq.com with the live contact / DPO address.
    • Update the "Sub-processors" list to reflect the actual services you use
      (Supabase, Stripe, Replicate / OpenAI / Flux, Vercel, Resend, etc.).
    • If you use cookies for analytics or advertising, add a cookie-consent banner
      and link to a Cookie Policy.
    • For EU users, prepare a separate Data Processing Addendum (DPA).
*/

import LegalLayout, { P, Section, Strong, UL, L } from '@/components/legal/LegalLayout';

const TOC = [
  { id: 'overview', label: 'Overview' },
  { id: 'collect', label: '1. Information We Collect' },
  { id: 'use', label: '2. How We Use Information' },
  { id: 'ai', label: '3. AI Processing' },
  { id: 'share', label: '4. Sharing & Sub-processors' },
  { id: 'cookies', label: '5. Cookies & Analytics' },
  { id: 'storage', label: '6. Storage & Retention' },
  { id: 'security', label: '7. Security' },
  { id: 'rights', label: '8. Your Rights' },
  { id: 'transfers', label: '9. International Transfers' },
  { id: 'children', label: '10. Children' },
  { id: 'changes', label: '11. Changes' },
  { id: 'contact', label: '12. Contact' },
];

export default function Privacy() {
  return (
    <LegalLayout title="Privacy Policy" updated="May 10, 2026" toc={TOC}>
      <Section id="overview" title="Overview">
        <P>
          ThumbIQ ("<Strong>we</Strong>", "<Strong>us</Strong>") builds an AI-powered tool for
          generating YouTube thumbnails. This Privacy Policy explains what personal information we
          collect, why we collect it, how we use and share it, and the choices you have.
        </P>
        <P>
          Plain-English summary:{' '}
          <Strong>
            we collect what we need to run your account, generate your thumbnails, charge you
            correctly, and improve the product — nothing more.
          </Strong>{' '}
          We don't sell your data. We don't use your prompts or thumbnails to train other people's
          models.
        </P>
      </Section>

      <Section id="collect" title="1. Information We Collect">
        <P>We collect three categories of information:</P>
        <UL>
          <L>
            <Strong>Account information.</Strong> Email address, password (stored as a hashed value),
            display name, and onboarding preferences (creator niche, goal). If you sign in with a
            third-party provider, we receive your email and a stable user ID from that provider.
          </L>
          <L>
            <Strong>Content you provide.</Strong> Video titles, descriptions, niche selections,
            uploaded reference images, style profiles, chat refinement commands, and the thumbnails
            generated for you in response.
          </L>
          <L>
            <Strong>Usage and device information.</Strong> Pages viewed, features used, generation
            quotas consumed, IP address, browser type, OS, approximate location (derived from IP),
            timestamps, and basic error logs. Used for security, abuse prevention, and product
            analytics.
          </L>
          <L>
            <Strong>Billing information.</Strong> If you purchase a paid plan, our payment processor
            collects payment-card details directly. We receive only a transaction reference,
            subscription status, and the last four digits of the card — never the full card number.
          </L>
          <L>
            <Strong>Communications.</Strong> Messages you send to support, survey responses, and (with
            consent) product-update emails.
          </L>
        </UL>
      </Section>

      <Section id="use" title="2. How We Use Information">
        <P>We use the information above to:</P>
        <UL>
          <L>operate the Service, generate thumbnails, and store your work;</L>
          <L>authenticate your account and prevent unauthorized access;</L>
          <L>process payments, enforce quotas, and manage subscriptions;</L>
          <L>communicate with you about your account, security incidents, and product updates;</L>
          <L>improve the product (e.g., diagnosing bugs, measuring which features are useful);</L>
          <L>detect, prevent, and investigate abuse, fraud, or security incidents;</L>
          <L>comply with legal obligations and enforce our{' '}
            <a href="/terms" className="text-accent hover:underline">Terms of Service</a>.</L>
        </UL>
        <P>
          We rely on the following legal bases (where GDPR applies): performance of our contract with
          you, our legitimate interests in operating and improving the Service, your consent (for
          marketing emails and optional analytics), and compliance with legal obligations.
        </P>
      </Section>

      <Section id="ai" title="3. AI Processing">
        <UL>
          <L>
            Your prompts, descriptions, and uploaded reference images are sent to our AI model
            providers solely to generate the thumbnails you request.
          </L>
          <L>
            <Strong>We do not use your prompts, references, or generated thumbnails to train
            third-party AI models.</Strong> We may use aggregated, de-identified usage signals
            (e.g., "users who selected niche X most often refined with command Y") to improve our own
            prompt-engineering layer.
          </L>
          <L>
            Model providers may temporarily process and log your inputs to operate their services
            and detect abuse. They are contractually restricted from retaining your inputs longer
            than necessary or using them for their own training.
          </L>
          <L>
            You can delete any prompt, reference, or thumbnail at any time. Deletion removes the item
            from active systems immediately and from backups within a commercially reasonable period.
          </L>
        </UL>
      </Section>

      <Section id="share" title="4. Sharing & Sub-processors">
        <P>We do not sell personal information. We share information only with:</P>
        <UL>
          <L>
            <Strong>Service providers</Strong> who process data on our behalf under written contracts.
            Current sub-processors include:
            <UL>
              <L><Strong>Supabase</Strong> — authentication, database, file storage</L>
              <L><Strong>Stripe</Strong> — payment processing</L>
              <L><Strong>AI model providers</Strong> (e.g., the configured image-generation API) — generation requests</L>
              <L><Strong>Email provider</Strong> — transactional and (opt-in) marketing email</L>
              <L><Strong>Hosting / CDN</Strong> — application delivery</L>
              <L><Strong>Analytics</Strong> — privacy-respecting product analytics</L>
            </UL>
          </L>
          <L>
            <Strong>Authorities</Strong> when required by law, court order, or to protect the rights,
            safety, or property of ThumbIQ, our users, or the public.
          </L>
          <L>
            <Strong>A successor</Strong> in the event of a merger, acquisition, or sale of assets,
            in which case we will notify you and offer meaningful choices where required.
          </L>
        </UL>
      </Section>

      <Section id="cookies" title="5. Cookies & Analytics">
        <P>
          We use a small number of essential cookies to keep you signed in and to remember your
          preferences. We may also use privacy-respecting product analytics to understand which
          features matter. Where required by law, we will ask for your consent before setting
          non-essential cookies. You can manage cookies in your browser settings; disabling essential
          cookies will break sign-in and other core features.
        </P>
      </Section>

      <Section id="storage" title="6. Storage & Retention">
        <UL>
          <L>
            <Strong>Account data</Strong> is retained for as long as your account is active. If you
            delete your account, we delete account data within 30 days, except where we must retain
            limited records for legal, tax, or fraud-prevention purposes.
          </L>
          <L>
            <Strong>Generated thumbnails and references</Strong> remain in your account until you
            delete them or delete your account.
          </L>
          <L>
            <Strong>Server logs</Strong> are typically retained for 90 days for security and
            debugging, then deleted or aggregated.
          </L>
          <L>
            <Strong>Billing records</Strong> are retained for the period required by tax and accounting law (commonly 6–10 years).
          </L>
        </UL>
      </Section>

      <Section id="security" title="7. Security">
        <P>
          We use industry-standard safeguards: encryption in transit (TLS), encryption at rest for
          stored data, hashed passwords, scoped database policies (Row-Level Security on Supabase),
          access controls, and regular dependency updates. No system is perfectly secure — if you
          believe your account has been compromised, contact{' '}
          <a href="mailto:legal@thumbiq.com" className="text-accent hover:underline">
            legal@thumbiq.com
          </a>{' '}
          immediately.
        </P>
      </Section>

      <Section id="rights" title="8. Your Rights">
        <P>
          Depending on where you live, you may have the right to:
        </P>
        <UL>
          <L><Strong>Access</Strong> the personal information we hold about you;</L>
          <L><Strong>Correct</Strong> inaccurate information;</L>
          <L><Strong>Delete</Strong> your account and associated personal information;</L>
          <L><Strong>Export</Strong> your content and data in a portable format;</L>
          <L><Strong>Object</Strong> to or restrict certain processing;</L>
          <L><Strong>Withdraw consent</Strong> for marketing emails or optional analytics at any time;</L>
          <L><Strong>Lodge a complaint</Strong> with your local data-protection authority.</L>
        </UL>
        <P>
          You can exercise most of these rights directly in Settings (Profile, Export, Delete Account),
          or by emailing{' '}
          <a href="mailto:legal@thumbiq.com" className="text-accent hover:underline">
            legal@thumbiq.com
          </a>. We will respond within 30 days.
        </P>
        <P>
          <Strong>California residents:</Strong> the California Consumer Privacy Act (as amended by
          the CPRA) gives you the rights to know, delete, correct, and limit use of certain personal
          information, and a right to non-discrimination for exercising these rights. We do not sell
          or share personal information for cross-context behavioral advertising.
        </P>
      </Section>

      <Section id="transfers" title="9. International Transfers">
        <P>
          We and our sub-processors operate globally. Your information may be transferred to and
          processed in countries other than your own, including the United States. Where required, we
          rely on appropriate safeguards such as the European Commission's Standard Contractual
          Clauses or equivalent mechanisms.
        </P>
      </Section>

      <Section id="children" title="10. Children">
        <P>
          ThumbIQ is not directed to children under 16 (or the equivalent minimum age in your
          jurisdiction), and we do not knowingly collect personal information from them. If you
          believe a child has provided us with personal information, contact us and we will delete it.
        </P>
      </Section>

      <Section id="changes" title="11. Changes to This Policy">
        <P>
          We may update this Privacy Policy from time to time. If a change is material, we will
          notify you in the product or by email at least 14 days before it takes effect. The "Last
          updated" date at the top of this page indicates when the policy was last revised.
        </P>
      </Section>

      <Section id="contact" title="12. Contact">
        <P>
          Questions, requests, or concerns about your privacy? Email{' '}
          <a href="mailto:legal@thumbiq.com" className="text-accent hover:underline">
            legal@thumbiq.com
          </a>{' '}
          or write to us at our registered business address. For EU/UK users, this address also
          serves as our point of contact for data-protection matters.
        </P>
      </Section>
    </LegalLayout>
  );
}
