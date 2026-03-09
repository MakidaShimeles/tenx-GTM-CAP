import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ROWS = [
  {
    label: 'Grading Speed',
    lms: '2–14 days manual review',
    cap: '2 minutes via Smart Grader AI',
  },
  {
    label: 'Completion Rates',
    lms: 'Industry average: 15% engagement',
    cap: 'Tenx average: 71% engagement',
  },
  {
    label: 'Placement Proof',
    lms: 'Certificate issued. Outcome unknown.',
    cap: '95% of graduates employed within 12 months',
  },
  {
    label: 'Reporting',
    lms: 'Manual spreadsheets for donors',
    cap: 'Eagle Engine: auto-generated impact reports',
  },
  {
    label: 'Scale',
    lms: 'Server crashes at 500 concurrent users',
    cap: '100,000+ simultaneous users, zero downtime',
  },
  {
    label: 'Revenue Model',
    lms: 'Training is a cost center',
    cap: 'Training becomes a revenue engine',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ProblemComparison() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="problem" className="bg-white py-24 px-6">
      <div className="max-w-screen-xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0}
          className="mb-14"
        >
          <p className="font-mono text-xs text-[#DC2626] tracking-[0.15em] uppercase mb-3">
            The Problem
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#111827] leading-tight max-w-2xl">
            Your current training infrastructure is costing you more than you think.
          </h2>
        </motion.div>

        {/* Comparison grid */}
        <div className="grid lg:grid-cols-[auto_1fr_1fr] gap-0 border border-[#E5E7EB] rounded-xl overflow-hidden">
          {/* Column headers */}
          <div className="hidden lg:block bg-white border-b border-[#E5E7EB] p-4" />
          <div className="hidden lg:block bg-[#FEF2F2] border-b border-l border-[#E5E7EB] p-4">
            <p className="text-sm font-semibold text-[#6B7280]">The LMS World (Status Quo)</p>
          </div>
          <div className="hidden lg:block bg-white border-b border-l-[3px] border-[#DC2626] p-4">
            <p className="text-sm font-bold text-[#DC2626]">The CAP World (Tenx)</p>
          </div>

          {/* Rows */}
          {ROWS.map((row, i) => (
            <motion.div
              key={row.label}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={fadeUp}
              custom={i + 1}
              className="contents"
            >
              {/* Label */}
              <div className={`flex items-center px-5 py-4 bg-white ${i < ROWS.length - 1 ? 'border-b border-[#F3F4F6]' : ''}`}>
                <span className="font-mono text-xs font-semibold text-[#6B7280] uppercase tracking-wide whitespace-nowrap">
                  {row.label}
                </span>
              </div>
              {/* LMS */}
              <div className={`flex items-center gap-3 px-5 py-4 bg-[#FEF2F2] lg:border-l border-[#E5E7EB] ${i < ROWS.length - 1 ? 'border-b border-[#F5D0D0]' : ''}`}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0 text-[#DC2626]">
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span className="text-sm text-[#6B7280]">{row.lms}</span>
              </div>
              {/* CAP */}
              <div className={`flex items-center gap-3 px-5 py-4 bg-white lg:border-l-[3px] lg:border-[#DC2626] border-l border-[#E5E7EB] ${i < ROWS.length - 1 ? 'border-b border-[#F3F4F6]' : ''}`}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0 text-emerald-600">
                  <path d="M1.5 7.5l4 4 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-sm font-medium text-[#111827]">{row.cap}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Callout */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={ROWS.length + 2}
          className="mt-10 border border-[#DC2626] bg-[#FEF2F2] rounded-xl px-6 py-5 max-w-3xl"
        >
          <p className="text-sm text-[#111827] leading-relaxed">
            <strong>The average organization loses $13.5M annually</strong> to undertrained staff,
            slow grading cycles, and zero placement accountability. That's not a training problem.
            That's an infrastructure problem.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
