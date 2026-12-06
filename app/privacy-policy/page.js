import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Let's Build Brand (LBB)",
  description:
    "Privacy Policy for Let's Build Brand (LBB), covering Meta Lead Ads, website enquiries, CRM, data deletion, UK GDPR, and PECR.",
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
            <Link href="/landing-video-editing" className="text-slate-300 hover:text-white transition-colors">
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
              Lets Build Brand LLP | Website: https://letsbuildbrand.com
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
              3. Website Enquiries, Booking, CRM, and Service Delivery
            </h2>
            <p className="leading-relaxed text-slate-300">
              We also collect personal data when you contact us through our website, schedule an
              appointment, communicate with us via email, or engage us for services. This
              information is used to:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>Respond to enquiries and provide requested proposals or consultations.</li>
              <li>Schedule and manage discovery calls and client meetings.</li>
              <li>Maintain accurate records in our CRM and project management systems.</li>
              <li>Send service-related email communications, updates, and deliverables.</li>
              <li>Fulfill contractual obligations and deliver creative and brand services.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">4. Third-Party Processors</h2>
            <p className="leading-relaxed text-slate-300">
              To operate our business and deliver services, we may share personal data with
              trusted third-party service providers (processors) strictly as necessary, including:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>Meta Platforms (for Lead Ads delivery and lead retrieval).</li>
              <li>Website hosting, cloud infrastructure, and analytics providers.</li>
              <li>CRM, appointment scheduling, and email communication platforms.</li>
            </ul>
            <p className="leading-relaxed text-slate-300">
              These providers are only permitted to process your data on our instructions and for
              the purposes described in this policy.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              5. UK GDPR and PECR Compliance
            </h2>
            <p className="leading-relaxed text-slate-300">
              Where the UK General Data Protection Regulation (UK GDPR) and the Privacy and
              Electronic Communications Regulations (PECR) apply, we process personal data under
              lawful bases including your consent, performance of a contract (or steps prior to
              entering a contract), and our legitimate business interests in responding to
              enquiries and operating our services.
            </p>
            <p className="leading-relaxed text-slate-300">
              In accordance with PECR, we only send electronic marketing communications where
              permitted by law, and you may opt out or unsubscribe at any time. If you are in the
              UK, you also have the right to lodge a complaint with the Information
              Commissioner&apos;s Office (ICO).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              6. Data Retention, Security, and International Processing
            </h2>
            <p className="leading-relaxed text-slate-300">
              <strong>Retention:</strong> We retain personal data only for as long as necessary
              to fulfill the purposes for which it was collected, including responding to
              enquiries, delivering services, and meeting applicable legal or accounting
              requirements.
            </p>
            <p className="leading-relaxed text-slate-300">
              <strong>Security:</strong> We implement reasonable technical and organizational
              measures to protect personal data against unauthorized access, loss, or misuse.
            </p>
            <p className="leading-relaxed text-slate-300">
              <strong>International Data Processing:</strong> LBB operates across India and the
              United States. Your data may be transferred to and processed in countries outside
              your jurisdiction, subject to appropriate safeguards.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">7. Your Privacy Rights</h2>
            <p className="leading-relaxed text-slate-300">
              Depending on your location, you may have the right to:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>Request access to the personal data we hold about you.</li>
              <li>Request correction of inaccurate or incomplete personal data.</li>
              <li>Request deletion of your personal data.</li>
              <li>Object to or request restriction of processing.</li>
              <li>Withdraw consent where processing is based on consent.</li>
            </ul>
          </section>

          <section id="data-deletion" className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">8. Data Deletion Instructions</h2>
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
            <h2 className="text-xl font-semibold text-white">9. Contact Information</h2>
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
              <p>
                <strong>USA Office:</strong> 555 California Street, Suite 4900, San Francisco, CA
                94104, United States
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
