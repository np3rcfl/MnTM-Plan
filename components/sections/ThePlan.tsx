"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import TBD from "@/components/ui/TBD";

const phases = [
  {
    number: "01",
    name: "Migration Oversight",
    what: "Business-side project management while contracted freelancers handle the technical migration. Keeping the owners informed, flagging risks early, managing timelines, and making sure nothing breaks in the handoff. Not the technical migration itself.",
    depends: "Nothing. This starts immediately and runs in parallel with the freelancers' work.",
    open: (
      <TBD label="does this cover all three storefronts or just mtmfg.com? Three storefronts sharing a backend is a materially bigger oversight job than one. This needs to be resolved with Owen before the number is final." />
    ),
  },
  {
    number: "02",
    name: "Social Build",
    what: "Build Instagram from zero. Grow Facebook. Content mix: AI-generated content plus A-Wing's existing high-quality video and photo assets. Consistent publishing cadence across both platforms.",
    depends: "Starts alongside or after migration progress. Driving social traffic to a mid-migration site is a bad idea. Timeline here tracks Owen's build.",
    open: (
      <TBD label="content usage rights: A-Wing's existing assets would be repurposed for MTM's social presence. Need to confirm who owns what before planning the content calendar." />
    ),
  },
  {
    number: "03",
    name: "Meta Ads",
    what: "Brand awareness and follower growth campaigns. Target floor: 1.5x ROAS. That is a minimum, not a ceiling. The real number depends on what the funnel looks like once social has an audience to retarget.",
    depends: "Migration must be live before ads run. No exceptions. Running paid traffic to a site mid-migration wastes every dollar.",
    open: null,
    note: "The 1.5x ROAS floor is honest given we do not yet know AOV. Once average order value is confirmed and retargeting audiences are built, the upside on this is real.",
  },
];

export default function ThePlan() {
  return (
    <SectionWrapper id="plan">
      <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#737373] mb-4 font-[family-name:var(--font-space)]">
        The Plan
      </p>
      <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold text-white mb-4">
        Three phases, each gated on the one before it.
      </h2>
      <p className="text-[#737373] mb-12 max-w-2xl font-[family-name:var(--font-space)]">
        The sequencing is not arbitrary. Social does not run while the site is broken. Ads do not run while social has no audience. The dependency chain is the strategy.
      </p>

      <div className="flex flex-col gap-0">
        {phases.map((phase, i) => (
          <div key={phase.number} className="relative">
            {i < phases.length - 1 && (
              <div className="absolute left-[1.85rem] top-[4.5rem] bottom-0 w-px bg-[#1f1f1f] z-0" />
            )}
            <div className="relative z-10 flex gap-6 pb-12">
              <div className="flex-shrink-0 w-14 h-14 rounded-full border border-[#1f1f1f] bg-[#0a0a0a] flex items-center justify-center">
                <span className="font-[family-name:var(--font-bricolage)] text-sm font-bold text-[#525252]">
                  {phase.number}
                </span>
              </div>
              <div className="flex-1 pt-3">
                <h3 className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-white mb-4">
                  {phase.name}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                  <div>
                    <p className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[#525252] mb-2 font-[family-name:var(--font-space)]">
                      What happens
                    </p>
                    <p className="text-[#a3a3a3] text-sm leading-relaxed font-[family-name:var(--font-space)]">
                      {phase.what}
                    </p>
                  </div>
                  <div>
                    <p className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[#525252] mb-2 font-[family-name:var(--font-space)]">
                      Why this order
                    </p>
                    <p className="text-[#a3a3a3] text-sm leading-relaxed font-[family-name:var(--font-space)]">
                      {phase.depends}
                    </p>
                  </div>
                </div>
                {phase.open && (
                  <div className="mb-2">{phase.open}</div>
                )}
                {phase.note && (
                  <p className="text-[#525252] text-sm italic font-[family-name:var(--font-space)]">
                    {phase.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
