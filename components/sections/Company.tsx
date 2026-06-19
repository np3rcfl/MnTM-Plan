"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";

const storefronts = [
  {
    domain: "mtmfg.com",
    name: "M&T Manufacturing",
    description:
      "Classic air-cooled and water-cooled VW parts. Beetle, Bus, Karmann Ghia, Rabbit, Thing, Type 3. Started in VW upholstery and convertible tops, expanded into full restoration catalog. Still manufactures convertible wood top bows in-house.",
    audience: "50+ hobbyist restorers. Niche, passionate, brand-loyal. These people know what they want and spend real money on it.",
    tag: "VW Restoration",
  },
  {
    domain: "convertibletopguys.com",
    name: "Convertible Top Guys",
    description:
      "Broad multi-make catalog: tops, headliners, tonneau covers, hydraulics, seals, and pumps across 60+ makes. Alfa Romeo to Lamborghini. Make/model selector on the homepage.",
    audience: "Anyone with a convertible who needs a part. Much wider age range, much less brand loyalty than the VW crowd. A different buyer entirely.",
    tag: "Multi-Make Catalog",
  },
  {
    domain: "carupholsteryguys.com",
    name: "Car Upholstery Guys",
    description:
      "Seat covers, headliners, sun visors, general auto upholstery across a wide range of vehicles. Third storefront on the same shared backend.",
    audience: "General auto upholstery buyers. Broadest audience of the three.",
    tag: "Auto Upholstery",
  },
];

export default function Company() {
  return (
    <SectionWrapper id="company">
      <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#737373] mb-4 font-[family-name:var(--font-space)]">
        The Company
      </p>
      <h2 className="font-[family-name:var(--font-bricolage)] text-3xl md:text-4xl font-bold text-white mb-4">
        One company. Three storefronts. Two distinct audiences.
      </h2>
      <p className="text-[#737373] mb-12 max-w-2xl font-[family-name:var(--font-space)]">
        South Kingstown, RI. Family-owned, 45+ years in business, appointment-only physical shop. The digital presence has not kept pace with the catalog depth or the history.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {storefronts.map((s) => (
          <div
            key={s.domain}
            className="border border-[#1f1f1f] bg-[#111111] rounded-lg p-6 flex flex-col gap-4"
          >
            <div>
              <span className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[#525252] font-[family-name:var(--font-space)]">
                {s.tag}
              </span>
              <p className="text-white font-semibold mt-1 font-[family-name:var(--font-space)]">
                {s.domain}
              </p>
            </div>
            <p className="text-[#a3a3a3] text-sm leading-relaxed font-[family-name:var(--font-space)]">
              {s.description}
            </p>
            <div className="border-t border-[#1f1f1f] pt-4">
              <p className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[#525252] mb-1 font-[family-name:var(--font-space)]">
                Audience
              </p>
              <p className="text-[#737373] text-sm font-[family-name:var(--font-space)]">
                {s.audience}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-[#1f1f1f] bg-[#0d0d0d] rounded-lg p-6">
        <p className="text-[#e5e5e5] font-medium mb-3 font-[family-name:var(--font-space)]">
          Current social reality
        </p>
        <div className="flex flex-col md:flex-row gap-6 text-sm font-[family-name:var(--font-space)]">
          <div>
            <span className="text-[#525252] uppercase text-[0.65rem] tracking-widest font-bold">Facebook</span>
            <p className="text-[#a3a3a3] mt-1">
              One combined page (facebook.com/mtmfg.ctg.cug) covering all three brands. Exists. Activity and follower count not yet pulled.
            </p>
          </div>
          <div className="w-px bg-[#1f1f1f] hidden md:block" />
          <div>
            <span className="text-[#525252] uppercase text-[0.65rem] tracking-widest font-bold">Instagram</span>
            <p className="text-[#a3a3a3] mt-1">
              No account found for any of the three brands. Starting from zero.
            </p>
          </div>
        </div>
        <p className="text-[#525252] text-sm mt-4 italic font-[family-name:var(--font-space)]">
          One shared Facebook page for three brands with 45+ years of catalog depth is a thin presence. That is the gap this scope addresses.
        </p>
      </div>
    </SectionWrapper>
  );
}
