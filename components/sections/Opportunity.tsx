"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

const metrics = [
  {
    value: "$15B+",
    label: "Collector auto parts market (US)",
    detail: "Classic and vintage vehicle restoration is growing as baby boomers reach peak discretionary spend. The VW restoration niche specifically is documented, brand-loyal, and online.",
    color: "#f97316",
  },
  {
    value: "1.5x",
    label: "ROAS floor target (Phase 3)",
    detail: "For every $1,000 in ad spend, the goal is $1,500+ in attributed revenue. Industry benchmarks for catalog-based auto parts on Meta typically run 1.8x to 3.5x once retargeting audiences are built.",
    color: "#3b82f6",
  },
  {
    value: "73%",
    label: "Auto buyers research online first",
    detail: "Across automotive categories, the majority of purchases begin with online research. A brand with no Instagram and a thin Facebook presence is invisible to this discovery phase.",
    color: "#a855f7",
  },
  {
    value: "3x",
    label: "Brand reach with consistent social posting",
    detail: "Niche product businesses that post consistently on Instagram see significantly higher organic discovery compared to those that do not. Follower growth compounds once retargeting audiences are large enough to activate.",
    color: "#22c55e",
  },
];

const roasTable = [
  { spend: "$500", floor: "$750", at2x: "$1,000", at3x: "$1,500" },
  { spend: "$1,000", floor: "$1,500", at2x: "$2,000", at3x: "$3,000" },
  { spend: "$2,500", floor: "$3,750", at2x: "$5,000", at3x: "$7,500" },
  { spend: "$5,000", floor: "$7,500", at2x: "$10,000", at3x: "$15,000" },
];

function MetricCard({ metric, i }: { metric: typeof metrics[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      className="border border-white/6 bg-white/2 rounded-2xl p-6 card-hover cursor-default"
    >
      <p
        className="font-[family-name:var(--font-bricolage)] text-4xl font-extrabold mb-2"
        style={{ color: metric.color }}
      >
        {metric.value}
      </p>
      <p className="text-white text-sm font-semibold mb-3 font-[family-name:var(--font-space)]">
        {metric.label}
      </p>
      <p className="text-[#475569] text-xs leading-relaxed font-[family-name:var(--font-space)]">
        {metric.detail}
      </p>
    </motion.div>
  );
}

export default function Opportunity() {
  return (
    <SectionWrapper id="opportunity">
      <div className="mb-12">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#475569] mb-3 font-[family-name:var(--font-space)]">
          The Economic Case
        </p>
        <h2 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
          Why this investment
          <br />
          <span className="text-[#334155]">makes sense on the numbers.</span>
        </h2>
        <p className="text-[#475569] max-w-xl font-[family-name:var(--font-space)] leading-relaxed">
          M&T Manufacturing has catalog depth, brand longevity, and two distinct buyer audiences. The only thing missing is a digital channel that can reach them. Here is what closing that gap looks like economically.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
        {metrics.map((m, i) => (
          <MetricCard key={m.label} metric={m} i={i} />
        ))}
      </div>

      <div className="border border-white/6 rounded-2xl overflow-hidden mb-6">
        <div className="px-6 py-4 border-b border-white/5 bg-white/2 flex items-center justify-between">
          <p className="text-sm font-bold text-white font-[family-name:var(--font-space)]">
            What 1.5x ROAS looks like in dollars
          </p>
          <span className="text-[0.6rem] font-bold tracking-widest uppercase px-2 py-1 rounded bg-[#f97316]/10 text-[#f97316] font-[family-name:var(--font-space)]">
            Phase 3 projection
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-[family-name:var(--font-space)]">
            <thead>
              <tr className="border-b border-white/5">
                <th className="px-6 py-3 text-left text-[#334155] text-xs font-bold tracking-widest uppercase">Ad Spend</th>
                <th className="px-6 py-3 text-left text-[#f97316] text-xs font-bold tracking-widest uppercase">1.5x (floor)</th>
                <th className="px-6 py-3 text-left text-[#94a3b8] text-xs font-bold tracking-widest uppercase">2x</th>
                <th className="px-6 py-3 text-left text-[#94a3b8] text-xs font-bold tracking-widest uppercase">3x</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/3">
              {roasTable.map((row) => (
                <tr key={row.spend} className="hover:bg-white/2 transition-colors">
                  <td className="px-6 py-3.5 text-[#475569]">{row.spend}</td>
                  <td className="px-6 py-3.5 text-[#f97316] font-semibold">{row.floor}</td>
                  <td className="px-6 py-3.5 text-[#64748b]">{row.at2x}</td>
                  <td className="px-6 py-3.5 text-[#64748b]">{row.at3x}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 border-t border-white/5 bg-white/1">
          <p className="text-[#334155] text-xs font-[family-name:var(--font-space)]">
            Ad spend billed separately. Retargeting audiences need to be built first through social (Phase 2) before Phase 3 ad performance reaches its ceiling. The floor projections above are conservative.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
