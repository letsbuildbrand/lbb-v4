import Link from "next/link";

export const metadata = {
  title: "Privacy Policy - SalesOps by Yadish | Lets Build Brand LLP",
  description:
    "Application Privacy Policy for SalesOps by Yadish, operated by Lets Build Brand LLP, including Google API Services User Data Policy and Limited Use compliance.",
  alternates: {
    canonical: "https://letsbuildbrand.com/salesops/privacy-policy",
  },
};

export default function SalesOpsPrivacyPolicyPage() {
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
              href="/salesops/terms-of-service"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12 md:py-16">
        <article className="space-y-10">
          <div className="border-b border-white/10 pb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">
              Application Privacy Policy
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              SalesOps by Yadish Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-slate-400">
              Lets Build Brand LLP | Effective Date: December 11, 2026
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">1. Operator &amp; Scope</h2>
            <p className="leading-relaxed text-slate-300">
              SalesOps by Yadish is a private internal sales operations application operated by
              Lets Build Brand LLP (&quot;LBB&quot;, &quot;we&quot;, &quot;us&quot;). This
              Privacy Policy explains how the application accesses, uses, stores, and protects
              Google user data and operational sales records.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">2. Google User Data Accessed</h2>
            <p className="leading-relaxed text-slate-300">
              With explicit OAuth authorization from an authorized LBB staff account, SalesOps by
              Yadish accesses only the Google Workspace data necessary for internal sales
              operations:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>
                <strong>Google Sheets:</strong> Reading and updating internal CRM and lead
                tracking spreadsheets.
              </li>
              <li>
                <strong>Google Drive and Google Docs:</strong> Creating, organizing, and reading
                internal proposals, briefs, and client folders.
              </li>
              <li>
                <strong>Gmail:</strong> Reading and sending authorized sales communications and
                enquiry responses.
              </li>
              <li>
                <strong>Google Calendar:</strong> Reading and managing discovery call events and
                scheduling availability.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              3. How Information Is Used, Stored, Protected, and Shared
            </h2>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>
                <strong>Use:</strong> Data is used exclusively for internal lead management,
                appointment coordination, customer communications, document generation, and
                operational reporting.
              </li>
              <li>
                <strong>Authorized Staff Access:</strong> Access is restricted to authorized LBB
                staff members who require it for their operational duties.
              </li>
              <li>
                <strong>Storage &amp; Protection:</strong> Operational records are stored within
                LBB&apos;s authorized Google Workspace and internal infrastructure with access
                controls and encrypted transport (HTTPS/TLS).
              </li>
              <li>
                <strong>Sharing:</strong> Google user data is not sold, rented, or shared with
                unauthorized third parties. Data is shared only with infrastructure providers
                necessary to operate the application.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              4. Google API Services User Data Policy &amp; Limited Use
            </h2>
            <p className="leading-relaxed text-slate-300">
              SalesOps by Yadish&apos;s use and transfer to any other app of information received
              from Google APIs will adhere to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 underline hover:text-orange-300"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>
                <strong>No Advertising Use:</strong> Google user data is never used for serving
                advertisements, retargeting, or personalized ad profiling.
              </li>
              <li>
                <strong>No Unauthorized Disclosure:</strong> Google user data is not transferred
                or disclosed to third parties except as necessary to provide or improve internal
                operational functionality, comply with applicable law, or protect against security
                threats.
              </li>
              <li>
                <strong>No AI Model Training:</strong> Google user data obtained through Google
                Workspace APIs is not used to train generalized artificial intelligence or machine
                learning models.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              5. Data Retention, Deletion, and OAuth Revocation
            </h2>
            <p className="leading-relaxed text-slate-300">
              Operational records are retained in accordance with LBB&apos;s internal retention
              standards (12 months for unconverted leads, 24 months for former client project
              records, 90 days for technical logs, and 8 financial years for accounting records,
              subject to statutory obligations).
            </p>
            <p className="leading-relaxed text-slate-300">
              <strong>OAuth Revocation:</strong> Authorized users can revoke SalesOps by
              Yadish&apos;s access to their Google account at any time via their{" "}
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 underline hover:text-orange-300"
              >
                Google Account Permissions
              </a>{" "}
              page.
            </p>
            <p className="leading-relaxed text-slate-300">
              <strong>Deletion Requests:</strong> To request deletion of personal data, email{" "}
              <a
                href="mailto:info@letsbuildbrand.com?subject=SalesOps%20Data%20Deletion%20Request"
                className="text-orange-400 underline hover:text-orange-300"
              >
                info@letsbuildbrand.com
              </a>{" "}
              or{" "}
              <a
                href="mailto:letsbuildbrand.in@gmail.com?subject=SalesOps%20Data%20Deletion%20Request"
                className="text-orange-400 underline hover:text-orange-300"
              >
                letsbuildbrand.in@gmail.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">6. Contact Information</h2>
            <div className="space-y-2 text-sm text-slate-300">
              <p>
                <strong>Legal Entity:</strong> Lets Build Brand LLP
              </p>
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
