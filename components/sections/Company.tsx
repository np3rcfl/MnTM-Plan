"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";

const storefronts = [
  {
    domain: "mtmfg.com",
    tag: "VW Restoration",
    color: "#f97316",
    description:
      "Classic air-cooled and water-cooled VW parts. Beetle, Bus, Karmann Ghia, Rabbit, Type 3, Thing. Manufactures convertible wood top bows in-house. 45+ year brand with deep catalog.",
    audience: "50+ hobbyist restorers. Niche, passionate, high spend. These buyers know exactly what they want and will pay for the right part.",
  },
  {
    domain: "convertibletopguys.com",
    tag: "Multi-Make Catalog",
    color: "#3b82f6",
    description:
      "Convertible tops, headliners, tonneau covers, hydraulics, seals, and pumps across 60+ makes. Alfa Romeo to Lamborghini. Make/model selector on the homepage.",
    audience: "Anyone with a convertible who needs a part. Much wider age range, lower brand loyalty than the VW crowd. A completely different buyer.",
  },
  {
    domain: "carupholsteryguys.com",
    tag: "Auto Upholstery",
    color: "#a855f7",
    description:
      "Seat covers, headliners, sun visors, and general auto upholstery across a wide range of vehicles. Third storefront on the same shared backend.",
    audience: "General auto upholstery buyers. Broadest audience of the three. Catalog depth here is a real competitive asset.",
  },
];

const socialStatus = [
  {
    platform: "Facebook",
    status: "One combined page",
    handle: "facebook.com/mtmfg.ctg.cug",
    note: "All three brands share one page. No segmentation.",
    color: "#3b82f6",
    exists: true,
  },
  {
    platform: "Instagram",
    status: "No account found",
    handle: "Across all three brands",
    note: "Starting from zero. This is the gap.",
    color: "#ec4899",
    exists: false,
  },
];

export default function Company() {
  return (
    <SectionWrapper id="company">
      <div className="mb-12">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#475569] mb-3 font-[family-name:var(--font-space)]">
          The Company
        </p>
        <h2 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
          One company.
          <br />
          <span className="text-[#334155]">Three storefronts. Two audiences.</span>
        </h2>
        <p className="text-[#475569] max-w-xl font-[family-name:var(--font-space)] leading-relaxed">
          South Kingstown, RI. Family-owned, 45+ years in business. Appointment-only physical shop. The catalog depth and brand history is there. The digital presence is not.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {storefronts.map((s, i) => (
          <div
            key={s.domain}
            className="border border-white/6 bg-white/2 rounded-2xl p-6 card-hover cursor-default flex flex-col gap-5"
          >
            <div>
              <div
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full mb-3 text-[0.6rem] font-bold tracking-widest uppercase"
                style={{ background: `${s.color}12`, color: s.color, border: `1px solid ${s.color}22` }}
              >
                {s.tag}
              </div>
              <p className="text-white font-bold text-sm font-[family-name:var(--font-space)]">{s.domain}</p>
            </div>
            <p className="text-[#475569] text-sm leading-relaxed font-[family-name:var(--font-space)] flex-1">
              {s.description}
            </p>
            <div
              className="pt-4 border-t"
              style={{ borderColor: "rgba(255,255,255,0.04)" }}
            >
              <p className="text-[0.6rem] font-bold tracking-widest uppercase mb-1.5 font-[family-name:var(--font-space)]" style={{ color: s.color }}>
                Buyer profile
              </p>
              <p className="text-[#334155] text-xs leading-relaxed font-[family-name:var(--font-space)]">
                {s.audience}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-white/5 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5 bg-white/2">
          <p className="text-xs font-bold tracking-widest uppercase text-[#475569] font-[family-name:var(--font-space)]">
            Current social reality
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/5">
          {socialStatus.map((s) => (
            <div key={s.platform} className="p-6 flex items-start gap-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold"
                style={{ background: `${s.color}15`, color: s.color }}
              >
                {s.platform[0]}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-white font-semibold text-sm font-[family-name:var(--font-space)]">{s.platform}</p>
                  <span
                    className="text-[0.55rem] font-bold px-2 py-0.5 rounded-full"
                    style={
                      s.exists
                        ? { background: "rgba(34,197,94,0.1)", color: "#22c55e" }
                        : { background: "rgba(239,68,68,0.1)", color: "#ef4444" }
                    }
                  >
                    {s.exists ? "EXISTS" : "NONE"}
                  </span>
                </div>
                <p className="text-[#475569] text-xs mb-1 font-[family-name:var(--font-space)]">{s.handle}</p>
                <p className="text-[#334155] text-xs italic font-[family-name:var(--font-space)]">{s.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
