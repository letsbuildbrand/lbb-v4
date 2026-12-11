import Link from "next/link";

export const metadata = {
  title: "SalesOps by Yadish | Lets Build Brand LLP",
  description:
    "SalesOps by Yadish is a private internal sales operations application operated by Lets Build Brand LLP for authorized staff.",
  alternates: {
    canonical: "https://letsbuildbrand.com/salesops",
  },
};

export default function SalesOpsPage() {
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
            <Link
              href="/salesops/privacy-policy"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Privacy Policy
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
              Internal Application Information
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              SalesOps by Yadish
            </h1>
            <p className="mt-3 text-sm text-slate-400">
              Operated by Lets Build Brand LLP | Private Internal Application for Authorized Staff
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">1. Overview</h2>
            <p className="leading-relaxed text-slate-300">
              SalesOps by Yadish is a private internal sales operations application operated by
              Lets Build Brand LLP (&quot;LBB&quot;). It is restricted to authorized internal
              staff and is not offered as a public software-as-a-service product.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">2. Core Operational Functions</h2>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>
                <strong>Lead Management:</strong> Tracking and qualifying inbound enquiries and
                sales pipeline stages.
              </li>
              <li>
                <strong>Appointment Coordination:</strong> Managing discovery calls and internal
                follow-up schedules.
              </li>
              <li>
                <strong>Customer Communications:</strong> Coordinating sales correspondence and
                responses to enquiries.
              </li>
              <li>
                <strong>CRM Records:</strong> Maintaining structured client and prospect records.
              </li>
              <li>
                <strong>Document Generation:</strong> Preparing internal proposals, briefs, and
                project documentation.
              </li>
              <li>
                <strong>Operational Reporting:</strong> Internal pipeline visibility and
                operational notifications for authorized staff.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">3. Google Workspace Integrations</h2>
            <p className="leading-relaxed text-slate-300">
              SalesOps by Yadish integrates with authorized Google Workspace accounts solely to
              support internal sales operations:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-300">
              <li>
                <strong>Google Sheets:</strong> Storing and updating internal CRM and sales
                pipeline records.
              </li>
              <li>
                <strong>Google Drive and Google Docs:</strong> Organizing folders and generating
                or managing internal proposals and client documents.
              </li>
              <li>
                <strong>Gmail:</strong> Supporting authorized staff sales communications and
                enquiry follow-ups.
              </li>
              <li>
                <strong>Google Calendar:</strong> Coordinating scheduled discovery calls and
                internal availability.
              </li>
            </ul>
          </section>

          <section className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">4. Documentation &amp; Support</h2>
            <div className="flex flex-wrap gap-4 text-sm">
              <Link
                href="/salesops/privacy-policy"
                className="text-orange-400 underline hover:text-orange-300"
              >
                Application Privacy Policy
              </Link>
              <Link
                href="/salesops/terms-of-service"
                className="text-orange-400 underline hover:text-orange-300"
              >
                Application Terms of Service
              </Link>
              <a
                href="mailto:info@letsbuildbrand.com"
                className="text-orange-400 underline hover:text-orange-300"
              >
                Support: info@letsbuildbrand.com
              </a>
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
