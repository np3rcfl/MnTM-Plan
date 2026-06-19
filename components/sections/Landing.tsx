"use client";

import { motion } from "framer-motion";

export default function Landing() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 max-w-5xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#737373] mb-8 font-[family-name:var(--font-space)]">
          Marketing Scope / M&T Manufacturing
        </p>
        <h1 className="font-[family-name:var(--font-bricolage)] text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight mb-8">
          45 years of real business.
          <br />
          <span className="text-[#737373]">The digital side is catching up.</span>
        </h1>
        <p className="text-[#a3a3a3] text-lg md:text-xl max-w-2xl leading-relaxed font-[family-name:var(--font-space)]">
          M&T Manufacturing runs three storefronts, one shared Facebook page, and no Instagram. Owen is migrating the website. This is the plan for everything around it: migration oversight, social build, and Meta ads.
        </p>
        <div className="mt-12 flex items-center gap-3 text-[#525252] text-sm font-[family-name:var(--font-space)]">
          <span>Scroll to walk through the scope</span>
          <span className="text-[#404040]">&#8595;</span>
        </div>
      </motion.div>
    </section>
  );
}
