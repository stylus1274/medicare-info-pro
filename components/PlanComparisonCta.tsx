import Link from "next/link";
import { Phone } from "lucide-react";

type Props = {
  placement: string;
  heading: string;
  description: string;
};

export default function PlanComparisonCta({ placement, heading, description }: Props) {
  return (
    <section
      id="request-plan-comparison"
      data-cta="plan-comparison"
      data-cta-placement={placement}
      aria-labelledby="request-plan-comparison-heading"
      className="scroll-mt-28 rounded-2xl border-t-4 border-[#f5a800] bg-[#0d1f5c] p-6 sm:p-8 shadow-sm"
    >
      <p className="text-xs font-bold uppercase tracking-widest text-[#f5a800] mb-3">
        Personal help from a licensed agent
      </p>
      <h2 id="request-plan-comparison-heading" className="text-2xl font-bold text-white leading-tight mb-4" style={{ fontFamily: "'Merriweather', serif" }}>
        {heading}
      </h2>
      <p className="text-base text-white/90 leading-relaxed mb-6">{description}</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/contact/" data-track="Plan Comparison: Request"
          className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-xl bg-[#f5a800] px-5 py-3 text-center text-sm font-bold text-[#0d1f5c] hover:bg-amber-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          Request a Plan Comparison
        </Link>
        <a href="tel:+18136995559" data-track="Plan Comparison: Call"
          className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/60 px-5 py-3 text-center text-sm font-bold text-white hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <Phone size={16} className="shrink-0" aria-hidden="true" />
          Call 813-699-5559
        </a>
      </div>
      <p className="text-sm text-white/80 mt-4">No-cost consultation. No obligation to enroll.</p>
    </section>
  );
}
