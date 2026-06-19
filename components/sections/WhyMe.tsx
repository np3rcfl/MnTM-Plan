"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";

const stats = [
  {
    value: "~$3",
    label: "CPL on the winning ad",
    sub: "In the first 36 hours of the campaign",
  },
  {
    value: "Full funnel",
    label: "Built from scratch",
    sub: "Meta ads, lead form, Zapier automation, Meta CAPI tracking",
  },
];

export default function WhyMe() {
  return (
    <SectionWrapper id="why">
      <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#737373] mb-4 font-[family-name:var(--font-space)]">
        Proof of Execution
      </p>
      <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold text-white mb-4">
        Here is what I have already built and proven.
      </h2>
      <p className="text-[#737373] mb-12 max-w-2xl font-[family-name:var(--font-space)]">
        Frank Marie is a recording engineer and music producer. I ran Meta lead gen for his offer. These are the real numbers from that pilot. Nothing invented for this client.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="border border-[#1f1f1f] bg-[#111111] rounded-lg p-8"
          >
            <p className="font-[family-name:var(--font-bricolage)] text-5xl font-bold text-white mb-2">
              {stat.value}
            </p>
            <p className="text-[#e5e5e5] font-medium mb-1 font-[family-name:var(--font-space)]">
              {stat.label}
            </p>
            <p className="text-[#525252] text-sm font-[family-name:var(--font-space)]">
              {stat.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="border border-[#1f1f1f] bg-[#0d0d0d] rounded-lg p-6">
        <p className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[#525252] mb-3 font-[family-name:var(--font-space)]">
          What was built
        </p>
        <ul className="space-y-2 text-[#a3a3a3] text-sm font-[family-name:var(--font-space)]">
          <li className="flex gap-3">
            <span className="text-[#525252] mt-0.5">01</span>
            <span>Meta ad campaigns with creative testing from day one</span>
          </li>
          <li className="flex gap-3">
            <span className="text-[#525252] mt-0.5">02</span>
            <span>Lead capture form connected to a live CRM pipeline</span>
          </li>
          <li className="flex gap-3">
            <span className="text-[#525252] mt-0.5">03</span>
            <span>Zapier automation routing leads to follow-up sequences</span>
          </li>
          <li className="flex gap-3">
            <span className="text-[#525252] mt-0.5">04</span>
            <span>Meta CAPI (Conversions API) tracking for accurate attribution</span>
          </li>
        </ul>
      </div>
    </SectionWrapper>
  );
}
