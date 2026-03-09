import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import CountUp from 'react-countup';

const STATS = [
  { end: 100000, prefix: '', suffix: '+', label: 'Simultaneous users handled on a single cohort', format: (n: number) => n.toLocaleString() },
  { end: 95, prefix: '', suffix: '%', label: 'Graduate placement rate within 12 months', format: (n: number) => n.toString() },
  { end: 71, prefix: '', suffix: '%', label: 'Learner engagement vs. 15% industry average', format: (n: number) => n.toString() },
  { end: 5, prefix: '', suffix: 'x', label: 'Average salary growth within 3 years of graduation', format: (n: number) => n.toString() },
  { end: 100, prefix: '', suffix: '%', label: 'Graduation rate for vulnerable/at-risk learners', format: (n: number) => n.toString() },
  { end: 450, prefix: '$', suffix: 'M+', label: 'Lifetime earnings generated across Tenx graduates', format: (n: number) => n.toString() },
];

const CASES = [
  {
    title: 'Ethiopia 5M Coders Initiative',
    body: "Ethiopia's national foundational coding program produced thousands of graduates. Tenx converted them into internationally employed AI engineers. In 8 cohorts, KAIM penetration grew from 5.4% to 27.1%. 7 full-pipeline completers are now in global AI roles.",
    tags: ['Government & DFI', 'National Scale'],
  },
  {
    title: 'KAIM to TRP Pipeline',
    body: '43.3% of all graduates accepted into the top-tier Talent Readiness Program (TRP) are KAIM-trained Tenx alumni. KAIM trainees are accepted at 2x the baseline acceptance rate — proof that the pipeline works end-to-end.',
    tags: ['Pipeline Proof', 'Elite Placement'],
  },
  {
    title: 'Global Employer Partners',
    body: 'Goldman Sachs, SAP, and Disney are among the companies that have hired directly from Tenx cohorts through dedicated hiring days. Tenx doesn\'t just train — it delivers pre-vetted, job-ready engineers with ESG impact documentation built in.',
    tags: ['Enterprise', 'Global Placement'],
  },
];

function StatCard({ stat, index }: { stat: typeof STATS[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-white border border-[#E5E7EB] rounded-xl p-6 hover:border-[#DC2626] transition-colors duration-200"
    >
      <div className="font-mono text-4xl font-bold text-[#DC2626] mb-2 tabular-nums leading-none">
        {inView ? (
          <>
            {stat.prefix}
            <CountUp
              end={stat.end}
              duration={2}
              separator=","
              useEasing
            />
            {stat.suffix}
          </>
        ) : (
          <span className="opacity-0">0</span>
        )}
      </div>
      <p className="text-sm text-[#6B7280] leading-relaxed">{stat.label}</p>
    </motion.div>
  );
}

export default function ProofLayer() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });
  const casesRef = useRef(null);
  const casesInView = useInView(casesRef, { once: true, margin: '-80px' });

  return (
    <section id="proof" className="bg-[#F9FAFB] py-24 px-6">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs text-[#DC2626] tracking-[0.15em] uppercase mb-3">
            Our Proof
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#111827] leading-tight">
            Not promises. Results.
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-20">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Case studies */}
        <div ref={casesRef}>
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            animate={casesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-display text-2xl font-bold text-[#111827] mb-8"
          >
            Programs We've Powered
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {CASES.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                animate={casesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="bg-white border border-[#E5E7EB] rounded-xl p-6"
              >
                <h4 className="font-semibold text-[#111827] mb-3 leading-snug">{c.title}</h4>
                <p className="text-sm text-[#6B7280] leading-relaxed mb-4">{c.body}</p>
                <div className="flex flex-wrap gap-2">
                  {c.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono font-semibold text-[#DC2626] bg-[#FEF2F2] px-2 py-1 rounded tracking-wide uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why no one else can do this — dark band */}
        <div className="bg-[#111827] rounded-2xl px-8 py-10 md:px-14 md:py-12">
          <p className="font-mono text-xs text-[#DC2626] tracking-[0.15em] uppercase mb-4">
            The structural advantage
          </p>
          <p className="text-white text-lg md:text-xl leading-relaxed font-light max-w-4xl">
            Coursera sells content. Andela places existing talent. Bootcamps train individuals.{' '}
            <strong className="font-semibold text-white">
              Tenx is the only platform that builds entire talent ecosystems
            </strong>{' '}
            — from government-funded intake through to corporate placement — at workforce scale.
            No competitor combines B2G + B2B + B2C with a closed-loop outcome measurement system.
          </p>
        </div>
      </div>
    </section>
  );
}
