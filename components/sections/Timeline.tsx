"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import TBD from "@/components/ui/TBD";

const steps = [
  {
    label: "Phase 1 starts",
    sub: "Migration oversight begins. Freelancers working.",
    ready: true,
  },
  {
    label: "Migration complete",
    sub: "Owen's new site is live and stable.",
    ready: false,
    tbd: true,
  },
  {
    label: "Phase 2 ramps",
    sub: "Social build begins. Instagram launched. Facebook active.",
    ready: false,
  },
  {
    label: "Phase 3 launches",
    sub: "Meta ads go live. Brand awareness campaigns start.",
    ready: false,
  },
];

export default function Timeline() {
  return (
    <SectionWrapper id="timeline">
      <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#737373] mb-4 font-[family-name:var(--font-space)]">
        Timeline
      </p>
      <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold text-white mb-4">
        Sequenced against Owen&apos;s migration.
      </h2>
      <p className="text-[#737373] mb-12 max-w-2xl font-[family-name:var(--font-space)]">
        Everything below Phase 1 gates on the migration completion date. That date is not confirmed yet, which means exact timing is not confirmed yet either.
      </p>

      <div className="mb-10">
        <TBD label="real migration timeline from Owen. This entire sequence pivots off that date. Once confirmed, all phase dates follow.">
          <p className="mt-2 text-[#737373] text-sm">
            Placeholder sequence shown below. Do not treat these as confirmed dates.
          </p>
        </TBD>
      </div>

      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-[#1f1f1f]" />
        <div className="flex flex-col gap-0">
          {steps.map((step, i) => (
            <div key={i} className="relative flex gap-6 pb-10 last:pb-0">
              <div
                className={`relative z-10 flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center ${
                  step.ready
                    ? "border-[#e5e5e5] bg-[#1a1a1a]"
                    : "border-[#2a2a2a] bg-[#0a0a0a]"
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    step.ready ? "bg-[#e5e5e5]" : "bg-[#2a2a2a]"
                  }`}
                />
              </div>
              <div className="pt-1">
                <p
                  className={`font-[family-name:var(--font-bricolage)] font-semibold mb-1 ${
                    step.ready ? "text-white" : "text-[#525252]"
                  }`}
                >
                  {step.label}
                  {step.tbd && (
                    <span className="ml-3 text-[0.6rem] font-bold tracking-widest uppercase text-[#fbbf24] font-[family-name:var(--font-space)]">
                      [TBD]
                    </span>
                  )}
                </p>
                <p className="text-[#525252] text-sm font-[family-name:var(--font-space)]">
                  {step.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
