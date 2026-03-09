import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { COMPETITORS } from '../data/competitors';

const TENX = {
  strength: 'AI-Native, job-linked, white-label Career Acceleration Platform',
  complete:
    'Unified pipeline from applicant screening to employer placement. Radical unit cost efficiency at under $30/user. Full-cohort analytics. Eagle Engine impact reporting. 100,000+ simultaneous users. Outcome-based pricing available.',
  verdict:
    "Every competitor fills one box. Tenx is the only platform where screening, training, grading, placement, and impact reporting are one system — not five integrations.",
};

export default function CompetitorAutopsy() {
  const [selected, setSelected] = useState(COMPETITORS[0].id);
  const [hovered, setHovered] = useState<string | null>(null);
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true, margin: '-80px' });

  const competitor = COMPETITORS.find(c => c.id === selected)!;

  return (
    <section id="competition" className="bg-white py-24 px-6">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs text-[#DC2626] tracking-[0.15em] uppercase mb-3">
            vs. The Competition
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#111827] leading-tight max-w-2xl">
            They all do one thing well. Tenx does the one thing that matters.
          </h2>
        </motion.div>

        {/* Main layout */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Left sidebar — competitor pills */}
          <div className="lg:w-56 flex-shrink-0">
            <p className="font-mono text-[10px] text-[#9CA3AF] tracking-widest uppercase mb-3 px-1">
              Select a platform
            </p>
            <div className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {COMPETITORS.map(c => (
                <button
                  key={c.id}
                  onClick={() => setSelected(c.id)}
                  onMouseEnter={() => setHovered(c.id)}
                  onMouseLeave={() => setHovered(null)}
                  className={`relative flex-shrink-0 flex items-center gap-2 w-auto lg:w-full text-left px-4 py-3 rounded-lg transition-all duration-150 group ${
                    selected === c.id
                      ? 'bg-[#FEF2F2] text-[#111827] font-semibold'
                      : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  {/* Growing left border */}
                  <motion.span
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#DC2626] rounded-l-lg origin-top"
                    initial={{ scaleY: 0 }}
                    animate={{
                      scaleY: selected === c.id || hovered === c.id ? 1 : 0,
                    }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                  />
                  <span className="text-sm">{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right panel — competitor detail */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-4"
              >
                {/* Competitor name + tagline */}
                <div className="flex items-start gap-4 flex-wrap">
                  <h3 className="font-display text-3xl font-bold text-[#111827]">
                    {competitor.name}
                  </h3>
                  <span className="mt-1 text-xs font-mono bg-[#F3F4F6] text-[#6B7280] px-3 py-1.5 rounded-full">
                    What they're known for
                  </span>
                </div>

                {/* Core strength card */}
                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5">
                  <p className="font-mono text-[10px] text-[#9CA3AF] tracking-widest uppercase mb-2">
                    Core Strength
                  </p>
                  <p className="text-[#6B7280] leading-relaxed">{competitor.strength}</p>
                </div>

                {/* The Gap — red sweep animation */}
                <div className="overflow-hidden rounded-xl">
                  <motion.div
                    key={selected + '-gap'}
                    initial={{ clipPath: 'inset(0 100% 0 0)' }}
                    animate={{ clipPath: 'inset(0 0% 0 0)' }}
                    transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-5"
                  >
                    <p className="font-mono text-[10px] text-[#DC2626] tracking-widest uppercase mb-2">
                      The Gap They Can't Fill
                    </p>
                    <p className="text-[#111827] leading-relaxed text-sm">{competitor.gap}</p>
                  </motion.div>
                </div>

                {/* Verdict */}
                <motion.p
                  key={selected + '-verdict'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  className="font-display text-lg font-bold italic text-[#DC2626] pl-1"
                >
                  "{competitor.verdict}"
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Tenx contrast row */}
        <div className="border-l-[6px] border-[#DC2626] bg-white border border-l-[6px] rounded-r-xl rounded-bl-none pl-8 pr-6 py-7 shadow-sm mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-display text-2xl font-bold text-[#111827]">Tenx</span>
            <span className="text-xs font-mono bg-[#DC2626] text-white px-3 py-1 rounded-full tracking-wide uppercase">
              Career Acceleration Platform
            </span>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div>
              <p className="font-mono text-[10px] text-[#DC2626] tracking-widest uppercase mb-2">
                Core Strength
              </p>
              <p className="text-[#6B7280] text-sm leading-relaxed">{TENX.strength}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] text-[#DC2626] tracking-widest uppercase mb-2">
                What Makes It Complete
              </p>
              <p className="text-[#111827] text-sm leading-relaxed">{TENX.complete}</p>
            </div>
          </div>
          <p className="font-display text-xl font-bold text-[#DC2626] border-t border-[#FEE2E2] pt-4">
            "{TENX.verdict}"
          </p>
        </div>

        {/* Bottom callout */}
        <div className="border border-[#DC2626] rounded-xl px-6 py-5">
          <p className="text-sm text-[#111827] leading-relaxed">
            Your buyers aren't choosing between Tenx and "the best LMS." They're choosing between{' '}
            <strong>a platform that proves outcomes and one that doesn't.</strong> Only one of these
            has a 95% placement rate backed by traceable cohort data.
          </p>
        </div>
      </div>
    </section>
  );
}
