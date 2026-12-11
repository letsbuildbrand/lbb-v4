import Link from "next/link";

export const metadata = {
  title: "Terms of Service - SalesOps by Yadish | Lets Build Brand LLP",
  description:
    "Internal Terms of Service for SalesOps by Yadish, operated by Lets Build Brand LLP.",
  alternates: {
    canonical: "https://letsbuildbrand.com/salesops/terms-of-service",
  },
};

export default function SalesOpsTermsPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-orange-500 selection:text-white">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <Link
            href="/salesops"
            className="text-2xl font-bold tracking-tighter text-white hover:text-orange-400 transition-colors"
          >
            SalesOps.
          </Link>
          <nav aria-label="SalesOps navigation" className="flex items-center gap-6 text-sm">
            <Link href="/salesops" className="text-slate-300 hover:text-white transition-colors">
              Overview
            </Link>
            <Link
              href="/salesops/privacy-policy"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12 md:py-16">
        <article className="space-y-10">
          <div className="border-b border-white/10 pb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">
              Application Terms
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              SalesOps by Yadish Terms of Service
            </h1>
            <p className="mt-3 text-sm text-slate-400">
              Lets Build Brand LLP | Effective Date: December 11, 2026
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">1. Internal Purpose</h2>
            <p className="leading-relaxed text-slate-300">
              SalesOps by Yadish is an internal sales operations tool operated by Lets Build Brand
              LLP (&quot;LBB&quot;) solely for internal business workflows, including lead
              management, appointment coordination, customer communications, CRM records, and
              document generation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              2. Authorized Usage &amp; Access Restrictions
            </h2>
            <p className="leading-relaxed text-slate-300">
              Access is restricted strictly to authorized LBB staff and designated personnel.
              Unauthorized access, credential sharing, or external distribution of application
              access is prohibited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">3. Confidentiality</h2>
            <p className="leading-relaxed text-slate-300">
              All prospect, client, and operational data processed through SalesOps by Yadish is
              confidential business information of Lets Build Brand LLP and must be handled in
              accordance with LBB&apos;s internal confidentiality and data protection standards.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">4. Prohibited Activities</h2>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>Using the application for any purpose outside authorized LBB operations.</li>
              <li>Exporting, selling, or disclosing client or lead data to unauthorized parties.</li>
              <li>Attempting to bypass access controls, rate limits, or security safeguards.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              5. Service Availability &amp; Access Termination
            </h2>
            <p className="leading-relaxed text-slate-300">
              SalesOps by Yadish is provided on an as-is internal operational basis without
              service-level guarantees. LBB may modify, suspend, or terminate access for any user
              at any time, including upon role change or end of engagement.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">6. Support Contact</h2>
            <p className="leading-relaxed text-slate-300">
              For internal support or questions regarding these Terms, contact{" "}
              <a
                href="mailto:info@letsbuildbrand.com"
                className="text-orange-400 underline hover:text-orange-300"
              >
                info@letsbuildbrand.com
              </a>{" "}
              or{" "}
              <a
                href="mailto:letsbuildbrand.in@gmail.com"
                className="text-orange-400 underline hover:text-orange-300"
              >
                letsbuildbrand.in@gmail.com
              </a>
              .
            </p>
          </section>
        </article>
      </main>

      <footer className="border-t border-white/10 bg-slate-950 py-8 text-center text-xs text-slate-400">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Lets Build Brand LLP. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/salesops" className="hover:text-white transition-colors">
              SalesOps
            </Link>
            <Link href="/salesops/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/salesops/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
