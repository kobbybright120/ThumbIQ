/*
  Terms of Service — STARTING TEMPLATE

  This is a sensible default for a B2C SaaS that generates AI imagery.
  Have a qualified attorney in your jurisdiction review before launch.

  TODOs:
    • Replace [Jurisdiction] with the actual governing-law jurisdiction
      (Delaware is a common default for US-incorporated SaaS).
    • Replace legal@thumbiq.com with the live contact address.
    • Verify the AI-content-ownership clause matches your model provider's
      terms (some providers retain rights — confirm before promising
      "you own the output").
    • If you operate in the EU/UK, add a separate DPA + SCC reference.
*/

import LegalLayout, { P, Section, Strong, UL, L } from '@/components/legal/LegalLayout';

const TOC = [
  { id: 'acceptance', label: '1. Acceptance' },
  { id: 'service', label: '2. The Service' },
  { id: 'accounts', label: '3. Accounts' },
  { id: 'subscriptions', label: '4. Subscriptions & Billing' },
  { id: 'use', label: '5. Acceptable Use' },
  { id: 'content', label: '6. Your Content & AI Output' },
  { id: 'ip', label: '7. Our Intellectual Property' },
  { id: 'ai', label: '8. AI-Generated Content' },
  { id: 'termination', label: '9. Termination' },
  { id: 'disclaimers', label: '10. Disclaimers' },
  { id: 'liability', label: '11. Limitation of Liability' },
  { id: 'indemnity', label: '12. Indemnification' },
  { id: 'changes', label: '13. Changes' },
  { id: 'law', label: '14. Governing Law' },
  { id: 'contact', label: '15. Contact' },
];

export default function Terms() {
  return (
    <LegalLayout title="Terms of Service" updated="May 10, 2026" toc={TOC}>
      <P>
        Welcome to ThumbIQ. These Terms of Service (the <Strong>"Terms"</Strong>) govern your access to
        and use of the ThumbIQ website, applications, and related services (collectively, the{' '}
        <Strong>"Service"</Strong>) operated by ThumbIQ ("<Strong>we</Strong>", "<Strong>us</Strong>",
        or "<Strong>our</Strong>"). By using the Service you agree to be bound by these Terms.
      </P>

      <Section id="acceptance" title="1. Acceptance of these Terms">
        <P>
          By creating an account, accessing, or using the Service, you confirm that you are at least
          16 years old (or the age of digital consent in your jurisdiction) and that you have read,
          understood, and agree to be bound by these Terms and our{' '}
          <a href="/privacy" className="text-accent hover:underline">Privacy Policy</a>. If you are
          using the Service on behalf of an organization, you represent that you have authority to
          bind that organization to these Terms.
        </P>
      </Section>

      <Section id="service" title="2. The Service">
        <P>
          ThumbIQ is an AI-powered tool that generates, refines, and stores YouTube thumbnail concepts
          based on prompts and reference materials you provide. The Service may evolve over time —
          features may be added, modified, or removed. We will give reasonable notice of material
          changes that affect paid plans.
        </P>
      </Section>

      <Section id="accounts" title="3. Accounts">
        <UL>
          <L>You are responsible for safeguarding your account credentials and for all activity that occurs under your account.</L>
          <L>You agree to provide accurate information and to keep it up to date.</L>
          <L>You may not share your account, sell access, or use another person's account without permission.</L>
          <L>Notify us immediately at <a href="mailto:legal@thumbiq.com" className="text-accent hover:underline">legal@thumbiq.com</a> if you suspect unauthorized access.</L>
        </UL>
      </Section>

      <Section id="subscriptions" title="4. Subscriptions, Billing & Refunds">
        <P>
          ThumbIQ offers a free tier and paid subscription plans (currently <Strong>Creator</Strong>{' '}
          and <Strong>Pro</Strong>), plus a one-time <Strong>Founding Creator Lifetime</Strong> license.
          Pricing and quotas are described on our{' '}
          <a href="/pricing" className="text-accent hover:underline">Pricing page</a> and are subject
          to change for new sign-ups.
        </P>
        <UL>
          <L><Strong>Billing.</Strong> Paid plans renew automatically each billing period (monthly or annual) until cancelled. Payment is processed by our third-party payment provider.</L>
          <L><Strong>Trials.</Strong> Free trials, where offered, convert to paid subscriptions at the end of the trial unless cancelled before the trial ends.</L>
          <L><Strong>Cancellation.</Strong> You may cancel any time from Settings. Cancellation stops future charges; you retain access through the end of the current billing period.</L>
          <L><Strong>Refunds.</Strong> Except where required by law, fees are non-refundable. We may, at our discretion, issue pro-rated refunds for service outages or for the unused portion of a recently-paid annual plan within 14 days of purchase.</L>
          <L><Strong>Quotas.</Strong> Generations exceeding your plan's quota may be paused until the next billing period or until you upgrade. Unused quota does not roll over.</L>
          <L><Strong>Founding Lifetime.</Strong> The Founding Creator Lifetime license grants Pro-tier access for as long as the Service is operated by us. It is non-transferable and not refundable after 14 days from purchase.</L>
          <L><Strong>Taxes.</Strong> Prices are exclusive of taxes. You are responsible for any sales, VAT, GST, or similar taxes assessed on your purchase.</L>
        </UL>
      </Section>

      <Section id="use" title="5. Acceptable Use">
        <P>You agree not to use the Service to create, upload, or distribute content that:</P>
        <UL>
          <L>infringes any copyright, trademark, right of publicity, or other intellectual-property right;</L>
          <L>depicts a real, identifiable person without their consent (including likenesses of public figures used in misleading ways);</L>
          <L>is sexually explicit, depicts minors in a sexualized context, or constitutes child sexual-abuse material;</L>
          <L>promotes violence, self-harm, terrorism, or hate against a protected group;</L>
          <L>is intentionally deceptive in a way that could cause real-world harm (e.g., political disinformation, financial fraud, fake news);</L>
          <L>violates applicable law or third-party rights.</L>
        </UL>
        <P>
          You also agree not to (a) reverse-engineer, decompile, or attempt to extract the source code
          of the Service; (b) use the Service to train a competing AI model; (c) circumvent quotas,
          rate limits, or watermarks; (d) probe, scan, or test the vulnerability of our systems;
          (e) use bots, scrapers, or automated means except via our official API on a paid plan that
          permits it.
        </P>
        <P>
          We may suspend or terminate accounts that violate this section, with or without notice,
          and we may report serious abuse to law-enforcement authorities.
        </P>
      </Section>

      <Section id="content" title="6. Your Content & AI Output">
        <P>
          "<Strong>Your Content</Strong>" means anything you submit to the Service — prompts,
          descriptions, uploaded reference images, and the thumbnails generated for you in response.
          You retain all ownership of Your Content.
        </P>
        <UL>
          <L>You grant us a worldwide, non-exclusive, royalty-free license to host, store, process, transmit, and display Your Content solely as needed to provide and improve the Service.</L>
          <L>You may export, download, or delete Your Content at any time. Deleted content is purged from active systems promptly and from backups within a commercially reasonable period.</L>
          <L>Subject to your compliance with these Terms, you may use thumbnails generated by the Service for any lawful commercial or non-commercial purpose (a "<Strong>Commercial-Use License</Strong>"). The free tier exports include a small ThumbIQ watermark; paid tiers do not.</L>
          <L>You represent that you own or have the necessary rights to all reference material you upload.</L>
        </UL>
      </Section>

      <Section id="ip" title="7. Our Intellectual Property">
        <P>
          The Service, including the ThumbIQ name, logo, design, code, and all related materials
          (other than Your Content) is owned by us or our licensors and is protected by intellectual-property
          laws. These Terms do not grant you any right or license to our trademarks, branding, or
          underlying technology, except the limited right to use the Service in accordance with these Terms.
        </P>
      </Section>

      <Section id="ai" title="8. AI-Generated Content — Important Disclosures">
        <UL>
          <L><Strong>Probabilistic output.</Strong> AI-generated thumbnails are produced by machine-learning models. Output may contain errors, distortions, or unexpected elements. Always review before publishing.</L>
          <L><Strong>Similarity to other works.</Strong> Generative models can occasionally produce output that resembles existing imagery. You are responsible for ensuring your published thumbnails do not infringe third-party rights.</L>
          <L><Strong>No likeness guarantee.</Strong> When you ask for a person's likeness, the model may approximate. Do not use ThumbIQ to impersonate, defame, or mislead viewers about a real person.</L>
          <L><Strong>Model providers.</Strong> The Service may route generation requests through third-party model providers. Your prompts and reference images may be transmitted to those providers solely for the purpose of fulfilling your request, subject to their terms and our{' '}
            <a href="/privacy" className="text-accent hover:underline">Privacy Policy</a>.</L>
          <L><Strong>CTR scores.</Strong> The "IQ score" shown on each thumbnail is a heuristic estimate of click-through potential, not a guarantee of performance.</L>
        </UL>
      </Section>

      <Section id="termination" title="9. Termination">
        <P>
          You may stop using the Service at any time and may delete your account from Settings. We may
          suspend or terminate your access if you breach these Terms, if required by law, or if we
          discontinue the Service. On termination, your right to access the Service ends immediately,
          but Sections 6–14 survive.
        </P>
      </Section>

      <Section id="disclaimers" title="10. Disclaimers">
        <P>
          THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR
          IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND
          NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR
          THAT GENERATED THUMBNAILS WILL ACHIEVE ANY SPECIFIC RESULT.
        </P>
      </Section>

      <Section id="liability" title="11. Limitation of Liability">
        <P>
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT WILL WE BE LIABLE FOR ANY INDIRECT,
          INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, REVENUE,
          DATA, OR GOODWILL. OUR AGGREGATE LIABILITY ARISING OUT OF OR RELATING TO THESE TERMS OR THE
          SERVICE WILL NOT EXCEED THE GREATER OF (A) THE AMOUNT YOU PAID US IN THE 12 MONTHS PRECEDING
          THE CLAIM, OR (B) USD $100. SOME JURISDICTIONS DO NOT ALLOW SUCH LIMITATIONS, IN WHICH CASE
          THIS SECTION APPLIES TO THE MAXIMUM EXTENT PERMITTED.
        </P>
      </Section>

      <Section id="indemnity" title="12. Indemnification">
        <P>
          You agree to defend, indemnify, and hold harmless ThumbIQ and its officers, employees, and
          agents from any claim, demand, loss, or expense (including reasonable attorneys' fees)
          arising out of (a) Your Content, (b) your use of the Service in violation of these Terms,
          (c) your violation of any law or third-party right, or (d) your use of generated thumbnails.
        </P>
      </Section>

      <Section id="changes" title="13. Changes to the Service or Terms">
        <P>
          We may update these Terms from time to time. If a change is material, we will notify you in
          the product or by email at least 14 days before it takes effect. Continued use of the Service
          after the effective date constitutes acceptance of the updated Terms.
        </P>
      </Section>

      <Section id="law" title="14. Governing Law & Disputes">
        <P>
          These Terms are governed by the laws of the State of Delaware, USA, without regard to its
          conflict-of-laws principles. You and ThumbIQ agree that any dispute arising from these Terms
          or the Service will be resolved exclusively in the state or federal courts located in
          Delaware, except where applicable consumer-protection law gives you the right to bring
          claims in your local jurisdiction.
        </P>
      </Section>

      <Section id="contact" title="15. Contact">
        <P>
          Questions about these Terms? Email{' '}
          <a href="mailto:legal@thumbiq.com" className="text-accent hover:underline">legal@thumbiq.com</a>.
          We typically respond within two business days.
        </P>
      </Section>
    </LegalLayout>
  );
}
