"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import TBD from "@/components/ui/TBD";

const phases = [
  {
    number: "01",
    name: "Migration Oversight",
    tagline: "Keep the lights on during the move.",
    color: "#f97316",
    what: "Business-side project management while contracted freelancers handle the technical migration. Keeping the owners informed, flagging risks early, managing timelines, and making sure nothing breaks in the transition. Not the technical migration itself.",
    why: "Nothing else in this plan works if the migration creates dead links, breaks the catalog, or leaves customers landing on error pages. Someone needs to own the business-side of this handoff.",
    depends: "Starts immediately. Runs in parallel with the freelancers.",
    open: (
      <TBD label="does migration scope cover all three storefronts or just mtmfg.com? Three storefronts sharing a backend is a materially bigger oversight job. This needs to be resolved with Owen before pricing is final." />
    ),
  },
  {
    number: "02",
    name: "Social Build",
    tagline: "Build the audience before spending on ads.",
    color: "#3b82f6",
    what: "Build Instagram from zero. Grow Facebook with consistent, on-brand content. Content mix: AI-generated product and lifestyle posts plus A-Wing's existing high-quality video and photo assets.",
    why: "Running ads to a brand with no social proof is expensive and inefficient. The audience built in Phase 2 becomes the retargeting pool that makes Phase 3 ads perform above the 1.5x floor.",
    depends: "Begins alongside or shortly after the migration. Driving traffic to a mid-migration site is a waste.",
    open: (
      <TBD label="content usage rights: A-Wing's existing assets would be repurposed for MTM's social. Need to confirm ownership before committing to an asset-heavy content calendar." />
    ),
  },
  {
    number: "03",
    name: "Meta Ads",
    tagline: "Spend on a warm audience, not a cold one.",
    color: "#a855f7",
    what: "Brand awareness and follower growth campaigns on Facebook and Instagram. Retargeting existing site visitors and social followers. Target floor: 1.5x ROAS. The real ceiling depends on retargeting audience size and AOV once both are known.",
    why: "Paid media on top of an established social presence and a live, stable website will outperform cold traffic campaigns significantly. The sequencing is the strategy.",
    depends: "Migration must be live. No exceptions. Running paid traffic to a mid-migration site burns every dollar.",
    open: null,
    note: "AOV is still unknown. Once confirmed, break-even ad spend and realistic ROAS upside can be modeled precisely. The 1.5x floor is conservative given the catalog depth.",
  },
];

export default function ThePlan() {
  const [open, setOpen] = useState<number>(0);

  return (
    <SectionWrapper id="plan">
      <div className="mb-12">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#475569] mb-3 font-[family-name:var(--font-space)]">
          The Plan
        </p>
        <h2 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
          Three phases.
          <br />
          <span className="text-[#334155]">Each one unlocks the next.</span>
        </h2>
        <p className="text-[#475569] max-w-xl font-[family-name:var(--font-space)] leading-relaxed">
          The sequencing is not arbitrary. Social does not run while the site is broken. Ads do not run while social has no audience. The dependency chain is the strategy.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {phases.map((phase, i) => (
          <motion.div
            key={phase.number}
            className="border rounded-2xl overflow-hidden cursor-pointer"
            style={{
              borderColor: open === i ? `${phase.color}30` : "rgba(255,255,255,0.06)",
              background: open === i ? `${phase.color}05` : "rgba(255,255,255,0.01)",
            }}
            onClick={() => setOpen(open === i ? -1 : i)}
            whileHover={{ borderColor: `${phase.color}25` }}
            transition={{ duration: 0.15 }}
          >
            <div className="flex items-center justify-between px-6 py-5 gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-[family-name:var(--font-space)]"
                  style={{ background: `${phase.color}15`, color: phase.color }}
                >
                  {phase.number}
                </span>
                <div className="min-w-0">
                  <p className="font-[family-name:var(--font-bricolage)] font-bold text-white text-lg leading-tight">
                    {phase.name}
                  </p>
                  <p className="text-[#475569] text-xs mt-0.5 font-[family-name:var(--font-space)]">{phase.tagline}</p>
                </div>
              </div>
              <motion.div
                animate={{ rotate: open === i ? 45 : 0 }}
                transition={{ duration: 0.2 }}
                className="flex-shrink-0"
                style={{ color: open === i ? phase.color : "#334155" }}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 4v10M4 9h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </motion.div>
            </div>

            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div
                    className="px-6 pb-6 border-t"
                    style={{ borderColor: `${phase.color}15` }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
                      <div>
                        <p className="text-[0.6rem] font-bold tracking-widest uppercase mb-2 font-[family-name:var(--font-space)]" style={{ color: phase.color }}>
                          What happens
                        </p>
                        <p className="text-[#64748b] text-sm leading-relaxed font-[family-name:var(--font-space)]">
                          {phase.what}
                        </p>
                      </div>
                      <div>
                        <p className="text-[0.6rem] font-bold tracking-widest uppercase mb-2 font-[family-name:var(--font-space)]" style={{ color: phase.color }}>
                          Why this order
                        </p>
                        <p className="text-[#64748b] text-sm leading-relaxed font-[family-name:var(--font-space)]">
                          {phase.why}
                        </p>
                      </div>
                      <div>
                        <p className="text-[0.6rem] font-bold tracking-widest uppercase mb-2 font-[family-name:var(--font-space)]" style={{ color: phase.color }}>
                          Dependency
                        </p>
                        <p className="text-[#64748b] text-sm leading-relaxed font-[family-name:var(--font-space)]">
                          {phase.depends}
                        </p>
                      </div>
                    </div>
                    {phase.open && <div className="mt-5">{phase.open}</div>}
                    {phase.note && (
                      <p className="text-[#334155] text-xs italic mt-4 font-[family-name:var(--font-space)]">
                        {phase.note}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
