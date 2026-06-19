"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import TBD from "@/components/ui/TBD";

const included = [
  "Migration oversight and stakeholder communication",
  "Social content strategy and publishing",
  "Instagram account setup and growth",
  "Facebook page management",
  "Meta ad campaign management",
  "Monthly performance reporting",
];

const notIncluded = [
  "Ad spend (billed separately, client holds budget)",
  "Content production costs if any",
  "Website development (Owen's scope)",
];

export default function TheNumber() {
  return (
    <SectionWrapper id="number">
      <div className="mb-12">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#475569] mb-3 font-[family-name:var(--font-space)]">
          Pricing
        </p>
        <h2 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
          One number.
          <br />
          <span className="text-[#334155]">No surprises.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div
          className="rounded-2xl p-8 border"
          style={{
            background: "linear-gradient(135deg, rgba(249,115,22,0.06) 0%, rgba(249,115,22,0.02) 100%)",
            borderColor: "rgba(249,115,22,0.2)",
          }}
        >
          <p className="text-[#f97316] text-xs font-bold tracking-widest uppercase mb-4 font-[family-name:var(--font-space)]">
            Monthly retainer
          </p>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="font-[family-name:var(--font-bricolage)] text-7xl font-extrabold text-white leading-none">
              $2,200
            </span>
            <span className="text-[#475569] font-[family-name:var(--font-space)]">/mo</span>
          </div>
          <div className="mt-6 pt-6 border-t border-white/6 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[#475569] text-sm font-[family-name:var(--font-space)]">Minimum commitment</span>
              <TBD label="is 3 months right? still deciding" />
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-[#475569] text-sm font-[family-name:var(--font-space)]">Ad spend</span>
              <span className="text-[#94a3b8] text-sm font-[family-name:var(--font-space)]">Billed separately</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="border border-white/5 rounded-2xl p-6 bg-white/1 flex-1">
            <p className="text-xs font-bold tracking-widest uppercase text-[#22c55e] mb-4 font-[family-name:var(--font-space)]">
              Included
            </p>
            <ul className="space-y-2.5">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#475569] font-[family-name:var(--font-space)]">
                  <svg className="flex-shrink-0 mt-0.5" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7l3 3 6-6" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-white/5 rounded-2xl p-6 bg-white/1">
            <p className="text-xs font-bold tracking-widest uppercase text-[#ef4444] mb-4 font-[family-name:var(--font-space)]">
              Not included
            </p>
            <ul className="space-y-2.5">
              {notIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#334155] font-[family-name:var(--font-space)]">
                  <svg className="flex-shrink-0 mt-0.5" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 3l8 8M11 3l-8 8" stroke="#ef4444" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div
        className="rounded-2xl p-6 border"
        style={{ borderColor: "rgba(251,191,36,0.2)", background: "rgba(251,191,36,0.03)" }}
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#fbbf24]/10 flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1.5L8.5 5.5H13L9.5 8L11 12L7 9.5L3 12L4.5 8L1 5.5H5.5L7 1.5Z" stroke="#fbbf24" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <p className="text-[#fbbf24] text-xs font-bold tracking-widest uppercase mb-2 font-[family-name:var(--font-space)]">
              Important caveat
            </p>
            <p className="text-[#64748b] text-sm leading-relaxed font-[family-name:var(--font-space)]">
              This number was scoped assuming single-site migration oversight for mtmfg.com. If the migration covers all three storefronts sharing the same backend, the real oversight scope is materially larger and this retainer needs to be revisited before signing. That conversation needs to happen with Owen first.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
