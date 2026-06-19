"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "45+", label: "Years in business", sub: "South Kingstown, RI" },
  { value: "3", label: "Active storefronts", sub: "One shared backend" },
  { value: "0", label: "Instagram accounts", sub: "Starting from zero" },
];

export default function Landing() {
  return (
    <section
      id="top"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-16"
    >
      <div className="grid-bg absolute inset-0 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(249,115,22,0.08) 0%, transparent 60%)"
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 md:px-12 lg:px-16 w-full py-24">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="inline-flex items-center gap-2.5 mb-10 px-3.5 py-1.5 rounded-full border border-[#f97316]/25 bg-[#f97316]/6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" style={{ boxShadow: "0 0 6px #f97316" }} />
            <span className="text-[#f97316] text-xs font-bold tracking-[0.18em] uppercase font-[family-name:var(--font-space)]">
              Marketing Scope / M&T Manufacturing
            </span>
          </motion.div>

          <h1 className="font-[family-name:var(--font-bricolage)] text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold text-white leading-[1.03] tracking-tight mb-8">
            45 years of real{" "}
            <span style={{ color: "#f97316" }}>business.</span>
            <br />
            <span className="text-[#334155]">Time to build the</span>
            <br />
            <span className="text-[#334155]">digital side.</span>
          </h1>

          <p className="text-[#64748b] text-lg md:text-xl max-w-xl leading-relaxed mb-12 font-[family-name:var(--font-space)]">
            Three storefronts. One Facebook page. No Instagram. Owen is rebuilding the website. This is the plan for everything around it.
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-md mb-12">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.35 + i * 0.1 }}
                className="border border-white/6 rounded-xl p-4 bg-white/2"
              >
                <p className="font-[family-name:var(--font-bricolage)] text-3xl font-bold text-white mb-0.5">
                  {stat.value}
                </p>
                <p className="text-[#475569] text-xs leading-tight font-[family-name:var(--font-space)]">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.65 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#plan"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#f97316] text-white text-sm font-bold rounded-xl hover:bg-[#ea580c] active:scale-95 transition-all duration-200 cursor-pointer font-[family-name:var(--font-space)]"
              style={{ boxShadow: "0 0 24px rgba(249,115,22,0.25)" }}
            >
              View the plan
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M7 2.5L11.5 7 7 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#number"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-[#94a3b8] hover:text-white hover:border-white/20 text-sm font-bold rounded-xl transition-all duration-200 cursor-pointer font-[family-name:var(--font-space)]"
            >
              See the number
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="text-[#1e293b] text-xs font-[family-name:var(--font-space)]">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3v10M4 9l4 4 4-4" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
