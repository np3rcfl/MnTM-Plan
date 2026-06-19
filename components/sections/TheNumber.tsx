"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";

export default function TheNumber() {
  return (
    <SectionWrapper id="number">
      <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#737373] mb-4 font-[family-name:var(--font-space)]">
        The Number
      </p>
      <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold text-white mb-12">
        Flat retainer. No surprises.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div>
          <p className="font-[family-name:var(--font-bricolage)] text-6xl md:text-7xl font-bold text-white leading-none mb-2">
            $2,200
          </p>
          <p className="text-[#737373] text-lg font-[family-name:var(--font-space)]">per month</p>
        </div>
        <div className="flex flex-col justify-center gap-4">
          <div className="border-b border-[#1f1f1f] pb-4">
            <p className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[#525252] mb-1 font-[family-name:var(--font-space)]">
              Minimum commitment
            </p>
            <p className="text-[#e5e5e5] font-[family-name:var(--font-space)]">3 months</p>
          </div>
          <div className="border-b border-[#1f1f1f] pb-4">
            <p className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[#525252] mb-1 font-[family-name:var(--font-space)]">
              Ad spend
            </p>
            <p className="text-[#e5e5e5] font-[family-name:var(--font-space)]">
              Billed separately. Not included in the retainer.
            </p>
          </div>
          <div>
            <p className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[#525252] mb-1 font-[family-name:var(--font-space)]">
              Covers
            </p>
            <p className="text-[#e5e5e5] font-[family-name:var(--font-space)]">
              Migration oversight, social build, Meta ads management
            </p>
          </div>
        </div>
      </div>

      <div className="border border-[#fbbf24]/30 bg-[#fbbf24]/5 rounded-lg p-6">
        <p className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[#fbbf24] mb-3 font-[family-name:var(--font-space)]">
          Important caveat
        </p>
        <p className="text-[#e5e5e5] font-[family-name:var(--font-space)] leading-relaxed">
          This number was scoped assuming single-site migration oversight for mtmfg.com. If the migration covers all three storefronts sharing the same backend, the real oversight hours are meaningfully larger and this retainer should be revisited before anything is signed.
        </p>
        <p className="text-[#737373] text-sm mt-3 font-[family-name:var(--font-space)]">
          That conversation needs to happen with Owen first.
        </p>
      </div>
    </SectionWrapper>
  );
}
