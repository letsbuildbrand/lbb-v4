import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Lets Build Brand LLP",
  description:
    "Privacy Policy for Lets Build Brand LLP, covering Meta Lead Ads, website enquiries, CRM, retention defaults, consent-based marketing, UK GDPR, and PECR.",
  alternates: {
    canonical: "https://letsbuildbrand.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-orange-500 selection:text-white">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tighter text-white hover:text-orange-400 transition-colors"
          >
            LBB.
          </Link>
          <nav aria-label="Primary navigation" className="flex items-center gap-6 text-sm">
            <Link href="/" className="text-slate-300 hover:text-white transition-colors">
              Home
            </Link>
            <Link
              href="/landing-video-editing"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Services
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12 md:py-16">
        <article className="space-y-10">
          <div className="border-b border-white/10 pb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">
              Legal &amp; Compliance
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-slate-400">
              Lets Build Brand LLP | Website: https://letsbuildbrand.com | Effective Date: December 7, 2026
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">1. Who We Are</h2>
            <p className="leading-relaxed text-slate-300">
              Lets Build Brand LLP (&quot;LBB&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;)
              is a creative and brand growth agency providing video production, content systems,
              and related digital services. This Privacy Policy explains how we collect, use,
              store, and protect personal data when you interact with our website, submit an
              enquiry, book an appointment, or submit your information through Meta Lead Ads.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              2. Meta Lead Ads Data Collection and Usage
            </h2>
            <p className="leading-relaxed text-slate-300">
              When you submit a form through our Meta Lead Ads (on Facebook or Instagram), we
              collect the personal information you voluntarily provide, which may include your
              name, email address, phone number, company or brand name, and campaign-specific
              responses.
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>
                <strong>Retrieval:</strong> Lead data is retrieved securely from Meta via
                authorized Meta Graph API integrations and webhooks.
              </li>
              <li>
                <strong>Processing and Storage:</strong> Lead data is stored in our customer
                relationship management (CRM) and internal workflow systems with restricted
                access.
              </li>
              <li>
                <strong>Permitted Usage:</strong> We use Meta Lead Ads data solely to respond to
                your enquiry, qualify your project needs, schedule discovery or strategy calls,
                and deliver requested services or information.
              </li>
              <li>
                <strong>No Unauthorized Sale:</strong> We do not sell, rent, or trade your Meta
                Lead Ads data to third parties.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              3. Website Enquiries, Booking, Communications, and Marketing
            </h2>
            <p className="leading-relaxed text-slate-300">
              We collect personal data when you contact us through our website, schedule an
              appointment, communicate with us via email, or engage us for services. We clearly
              distinguish operational and contractual communications from optional promotional
              marketing:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>
                <strong>Operational and Service Communications:</strong> Responses to submitted
                enquiries, appointment-related communications, proposal and agreement
                communications, payment and transactional notifications, and client onboarding
                and service delivery.
              </li>
              <li>
                <strong>Optional Promotional Marketing:</strong> Submitting an enquiry, booking
                an appointment, or becoming a client is not treated as automatic consent to
                promotional marketing. Promotional marketing communications are sent only where
                you have provided freely given, specific, and informed consent, which is recorded
                and can be withdrawn at any time.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              4. Cookies, Meta Pixel, and Consent Withdrawal
            </h2>
            <p className="leading-relaxed text-slate-300">
              We use non-essential advertising cookies and measurement tools (Meta Pixel) only
              after you provide explicit consent through our cookie consent banner. When
              consented, Meta Pixel helps us measure website visits and advertising
              effectiveness.
            </p>
            <p className="leading-relaxed text-slate-300">
              You can accept, reject, or withdraw your consent at any time using the{" "}
              <strong>Cookie Settings</strong> button in the website footer, which reopens the
              consent banner. Withdrawing or rejecting consent prevents subsequent Meta Pixel
              tracking and calls Meta&apos;s consent revocation signal. You may also clear any
              previously stored cookies directly through your browser settings.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">5. Third-Party Service Providers</h2>
            <p className="leading-relaxed text-slate-300">
              To operate our business and deliver services, we use third-party service providers
              strictly as necessary. We distinguish currently active services from planned
              integrations:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>
                <strong>Active Website, Advertising, and Infrastructure:</strong> Vercel
                (website hosting), Meta Platforms (Meta Pixel deployed with consent controls for
                advertising measurement), Google Workspace (Google Sheets, Drive, Docs, Gmail,
                Calendar, Meet for CRM, documents, and communications), Cal.com (appointment
                scheduling), Zoho Mail (official business email), Wise (payment processing),
                Telegram (internal Founder operational notifications, such as lead and booking
                alerts containing contact name and enquiry summary), and cloud/database
                infrastructure (Railway, n8n, and Supabase).
              </li>
              <li>
                <strong>Configured / Pending Production Rollout:</strong> Meta Lead Ads
                (integration configured, pending production acceptance) and Resend (connected and
                internally tested, with production transactional email automation pending).
              </li>
            </ul>
            <p className="leading-relaxed text-slate-300">
              These providers process personal data only as necessary to perform services on our
              behalf or in accordance with their respective roles as independent controllers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              6. UK GDPR, EU GDPR, PECR, and Applicable Laws
            </h2>
            <p className="leading-relaxed text-slate-300">
              Where the UK General Data Protection Regulation (UK GDPR), EU GDPR, and the Privacy
              and Electronic Communications Regulations (PECR) apply, we process personal data
              under lawful bases including your consent, performance of a contract (or steps
              prior to entering a contract), compliance with legal obligations, and our
              legitimate business interests in responding to enquiries and operating our services.
            </p>
            <p className="leading-relaxed text-slate-300">
              In accordance with PECR, we only send electronic marketing communications where
              permitted by law, and you may opt out or unsubscribe at any time. If you are in the
              UK, you have the right to lodge a complaint with the Information Commissioner&apos;s
              Office (ICO) at{" "}
              <a
                href="https://ico.org.uk/make-a-complaint/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 underline hover:text-orange-300"
              >
                https://ico.org.uk/make-a-complaint/
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              7. Data Retention, Security, and International Processing
            </h2>
            <p className="leading-relaxed text-slate-300">
              <strong>Retention Defaults:</strong> Subject to applicable legal and statutory
              obligations, our business retention defaults are:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>
                <strong>Unconverted leads and enquiries:</strong> 12 months after last meaningful
                interaction.
              </li>
              <li>
                <strong>Former client project records:</strong> 24 months after project
                completion or contract termination.
              </li>
              <li>
                <strong>Accounting and financial records:</strong> 8 financial years, subject to
                statutory requirements.
              </li>
              <li>
                <strong>Technical and automation logs:</strong> 90 days from creation.
              </li>
              <li>
                <strong>Inactive marketing contacts:</strong> 24 months after last meaningful
                engagement.
              </li>
            </ul>
            <p className="leading-relaxed text-slate-300">
              We may retain data longer where required by law, to resolve disputes, or for fraud
              prevention. Where you opt out of marketing, we retain only the minimum necessary
              suppression information to respect your opt-out preference.
            </p>
            <p className="leading-relaxed text-slate-300">
              <strong>Security:</strong> We implement reasonable technical and organizational
              measures to protect personal data against unauthorized access, loss, or misuse.
            </p>
            <p className="leading-relaxed text-slate-300">
              <strong>International Data Processing:</strong> International service providers
              used to operate our website and business workflows may process personal
              information outside your country of residence.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">8. Your Privacy Rights</h2>
            <p className="leading-relaxed text-slate-300">
              Depending on your location, you may have the right to:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>Request access to the personal data we hold about you.</li>
              <li>Request correction of inaccurate or incomplete personal data.</li>
              <li>Request deletion of your personal data.</li>
              <li>Request data portability where applicable.</li>
              <li>Object to or request restriction of processing.</li>
              <li>Withdraw consent where processing is based on consent.</li>
            </ul>
          </section>

          <section
            id="data-deletion"
            className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-6"
          >
            <h2 className="text-xl font-semibold text-white">9. Data Deletion Instructions</h2>
            <p className="leading-relaxed text-slate-300">
              You may request deletion of your personal data (including any data submitted via
              Meta Lead Ads) at any time by emailing{" "}
              <a
                href="mailto:info@letsbuildbrand.com?subject=Data%20Deletion%20Request"
                className="text-orange-400 underline hover:text-orange-300"
              >
                info@letsbuildbrand.com
              </a>{" "}
              or{" "}
              <a
                href="mailto:letsbuildbrand.in@gmail.com?subject=Data%20Deletion%20Request"
                className="text-orange-400 underline hover:text-orange-300"
              >
                letsbuildbrand.in@gmail.com
              </a>
              . Please include your full name, the email address or phone number you submitted,
              and &quot;Data Deletion Request&quot; in the subject line. We will verify your
              request and process the deletion from our active systems in accordance with
              applicable law.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">10. Contact Information</h2>
            <p className="leading-relaxed text-slate-300">
              If you have any questions about this Privacy Policy or how we handle your data,
              please contact us:
            </p>
            <div className="space-y-2 text-sm text-slate-300">
              <p>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:info@letsbuildbrand.com"
                  className="text-orange-400 hover:underline"
                >
                  info@letsbuildbrand.com
                </a>{" "}
                |{" "}
                <a
                  href="mailto:letsbuildbrand.in@gmail.com"
                  className="text-orange-400 hover:underline"
                >
                  letsbuildbrand.in@gmail.com
                </a>
              </p>
              <p>
                <strong>India Headquarters:</strong> 201, Wing-B, Cube Vastu, Kanchanwadi,
                Chhatrapati Sambhajinagar (Aurangabad), Maharashtra - 431011, India
              </p>
            </div>
          </section>
        </article>
      </main>

      <footer className="border-t border-white/10 bg-slate-950 py-8 text-center text-xs text-slate-400">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Lets Build Brand LLP. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
