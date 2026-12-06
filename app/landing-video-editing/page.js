import Link from "next/link";
import Hero from "../components/Hero";
import ProblemSection from "../components/ProblemSection";
import ComparisonSection from "../components/ComparisonSection";
import WorkflowSection from "../components/WorkflowSection";
import TestimonialSection from "../components/TestimonialSection";
import CapabilitiesSection from "../components/CapabilitiesSection";
import RepeatableWorkflowSection from "../components/RepeatableWorkflowSection";
import ClientTestimonialsSection from "../components/ClientTestimonialsSection";
import PricingSection from "../components/PricingSection";
import FaqSection from "../components/FaqSection";
import FinalCtaSection from "../components/FinalCtaSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF7F2]">
      <Hero />
      <ProblemSection />
      <ComparisonSection />
      <TestimonialSection />
      <WorkflowSection />
      <CapabilitiesSection />
      <RepeatableWorkflowSection />
      <ClientTestimonialsSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
      <footer className="border-t border-slate-200 bg-[#FAF7F2] py-8 text-center text-xs text-slate-600">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Lets Build Brand LLP. All rights reserved.</p>
          <Link
            href="/privacy-policy"
            className="font-medium text-slate-700 underline underline-offset-4 hover:text-slate-950"
          >
            Privacy Policy
          </Link>
        </div>
      </footer>
    </main>
  );
}
