"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import TBD from "@/components/ui/TBD";

const milestones = [
  {
    phase: "Now",
    label: "Migration oversight starts",
    detail: "Project management begins. Freelancers working on the technical migration.",
    color: "#f97316",
    status: "ready",
  },
  {
    phase: "TBD",
    label: "Migration complete",
    detail: "Owen's new site is live and stable. All catalog data transferred. This date drives everything below.",
    color: "#fbbf24",
    status: "tbd",
  },
  {
    phase: "Phase 2",
    label: "Social build launches",
    detail: "Instagram account created. Consistent posting begins. Facebook strategy activated. Content calendar running.",
    color: "#3b82f6",
    status: "locked",
  },
  {
    phase: "Phase 3",
    label: "Meta ads go live",
    detail: "Brand awareness campaigns launch. Retargeting audiences activated. Monthly reporting begins.",
    color: "#a855f7",
    status: "locked",
  },
];

export default function Timeline() {
  return (
    <SectionWrapper id="timeline">
      <div className="mb-12">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#475569] mb-3 font-[family-name:var(--font-space)]">
          Timeline
        </p>
        <h2 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
          Sequenced against
          <br />
          <span className="text-[#334155]">Owen&apos;s migration.</span>
        </h2>
        <p className="text-[#475569] max-w-xl font-[family-name:var(--font-space)] leading-relaxed">
          Every date below Phase 1 pivots off the migration completion date. Once that is confirmed, all phase timing locks in.
        </p>
      </div>

      <div className="mb-8">
        <TBD label="real migration timeline from Owen. This one date sets everything else in motion.">
          <p className="text-[#475569] text-xs mt-2">
            The placeholder sequence below shows the structure. Do not treat these as committed dates.
          </p>
        </TBD>
      </div>

      <div className="relative">
        <div className="absolute left-[1.1rem] top-4 bottom-4 w-px bg-gradient-to-b from-[#f97316] via-[#3b82f6] to-[#a855f7] opacity-30" />

        <div className="flex flex-col gap-0">
          {milestones.map((m, i) => (
            <div key={i} className="relative flex gap-6 pb-8 last:pb-0">
              <div
                className="relative z-10 flex-shrink-0 w-[2.2rem] h-[2.2rem] rounded-full flex items-center justify-center mt-0.5"
                style={{
                  background: m.status === "locked" ? "rgba(255,255,255,0.03)" : `${m.color}15`,
                  border: `1px solid ${m.status === "locked" ? "rgba(255,255,255,0.06)" : m.color + "40"}`,
                }}
              >
                {m.status === "locked" ? (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <rect x="2" y="4" width="6" height="5" rx="1" stroke="#1e293b" strokeWidth="1" />
                    <path d="M3.5 4V3a1.5 1.5 0 013 0v1" stroke="#1e293b" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                ) : (
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: m.color, boxShadow: `0 0 6px ${m.color}` }}
                  />
                )}
              </div>

              <div className="flex-1 border border-white/4 rounded-xl p-4 bg-white/1 hover:bg-white/2 transition-colors">
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className="text-[0.6rem] font-bold tracking-widest uppercase px-2 py-0.5 rounded font-[family-name:var(--font-space)]"
                    style={
                      m.status === "tbd"
                        ? { background: "rgba(251,191,36,0.1)", color: "#fbbf24" }
                        : m.status === "locked"
                        ? { background: "rgba(255,255,255,0.04)", color: "#334155" }
                        : { background: `${m.color}15`, color: m.color }
                    }
                  >
                    {m.phase}
                  </span>
                  <p
                    className={`font-[family-name:var(--font-bricolage)] font-bold text-base ${
                      m.status === "locked" ? "text-[#334155]" : "text-white"
                    }`}
                  >
                    {m.label}
                  </p>
                </div>
                <p className="text-[#334155] text-xs leading-relaxed font-[family-name:var(--font-space)]">
                  {m.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
