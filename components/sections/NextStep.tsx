"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import TBD from "@/components/ui/TBD";

const openItems = [
  "Migration scope: one storefront or all three?",
  "A-Wing content usage rights confirmed?",
  "AOV: what does M&T's average order actually look like?",
  "Who is in the room when this goes to the parents?",
  "Real migration timeline from Owen",
];

export default function NextStep() {
  return (
    <SectionWrapper id="next">
      <div className="mb-12">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#475569] mb-3 font-[family-name:var(--font-space)]">
          Next Step
        </p>
        <h2 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
          Five questions
          <br />
          <span className="text-[#334155]">before this goes to the parents.</span>
        </h2>
        <p className="text-[#475569] max-w-xl font-[family-name:var(--font-space)] leading-relaxed">
          The plan is solid. The number is right on current assumptions. Before this becomes a real proposal, these need answers.
        </p>
      </div>

      <div className="border border-white/5 rounded-2xl overflow-hidden mb-8">
        {openItems.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-4 px-6 py-4 border-b border-white/4 last:border-b-0 hover:bg-white/2 transition-colors"
          >
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#fbbf24]/10 text-[#fbbf24] text-xs font-bold flex items-center justify-center font-[family-name:var(--font-space)] mt-0.5">
              {i + 1}
            </span>
            <p className="text-[#64748b] text-sm font-[family-name:var(--font-space)]">{item}</p>
          </div>
        ))}
      </div>

      <div className="mb-10">
        <TBD label="what is the actual CTA? Call to confirm scope, contract link, or Owen scheduling time with the parents?">
          <p className="text-[#475569] text-xs mt-2">Placeholder button below. Layout is final. Destination is not.</p>
        </TBD>
      </div>

      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.15 }}
        className="inline-block"
      >
        <button
          disabled
          className="inline-flex items-center gap-3 px-8 py-4 bg-[#f97316] text-white font-bold rounded-xl text-base cursor-not-allowed opacity-60 font-[family-name:var(--font-space)]"
          style={{ boxShadow: "0 0 30px rgba(249,115,22,0.2)" }}
        >
          Confirm Scope with Owen
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </motion.div>
      <p className="text-[#1e293b] text-xs mt-3 font-[family-name:var(--font-space)]">
        Button destination not yet defined.
      </p>

      <div className="mt-24 pt-10 border-t border-white/4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[#1e293b] text-sm font-[family-name:var(--font-space)]">
            MTM FG Marketing Scope
          </p>
          <p className="text-[#1e293b] text-sm font-[family-name:var(--font-space)]">
            Built by Noah Perkins
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
