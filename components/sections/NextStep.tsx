"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import TBD from "@/components/ui/TBD";

export default function NextStep() {
  return (
    <SectionWrapper id="next">
      <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#737373] mb-4 font-[family-name:var(--font-space)]">
        Next Step
      </p>
      <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold text-white mb-6">
        One question left to answer.
      </h2>
      <p className="text-[#a3a3a3] mb-10 max-w-2xl font-[family-name:var(--font-space)]">
        Before this goes to the parents, the three-storefront question needs to be answered with Owen. That changes the real scope, which changes the number, which changes the conversation.
      </p>

      <TBD label="what is the actual next step? Is this a call to confirm scope, a contract link, Owen scheduling a call with the parents?">
        <p className="mt-3 text-[#737373] text-sm">
          Placeholder CTA below. Layout is final. Destination is not.
        </p>
      </TBD>

      <div className="mt-8">
        <button
          disabled
          className="inline-flex items-center gap-3 bg-white text-black font-bold px-8 py-4 rounded-lg text-base cursor-not-allowed opacity-60 font-[family-name:var(--font-space)]"
        >
          Confirm Scope
          <span className="text-xs font-normal opacity-60">[TBD]</span>
        </button>
        <p className="text-[#525252] text-xs mt-3 font-[family-name:var(--font-space)]">
          Button destination not yet defined.
        </p>
      </div>

      <div className="mt-20 pt-10 border-t border-[#1f1f1f]">
        <p className="text-[#2a2a2a] text-sm font-[family-name:var(--font-space)]">
          MTM FG Marketing Scope / Built by Noah Perkins
        </p>
      </div>
    </SectionWrapper>
  );
}
