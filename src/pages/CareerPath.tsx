import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Code2, GitBranch, Zap, MessageSquare } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/* ═══════════════ SHARED ═════════════════════════ */

function Steps({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center mb-14">
      {[1, 2, 3].map((n, i) => (
        <div key={n} className="flex items-center">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-mono font-bold border-2 transition-all duration-300 ${
              n <= current ? 'bg-[#DC2626] border-[#DC2626] text-white' : 'bg-white border-[#E5E7EB] text-[#9CA3AF]'
            }`}
          >
            {n < current ? '✓' : n}
          </motion.div>
          {i < 2 && (
            <div className={`h-[2px] w-20 mx-1 transition-all duration-500 ${n < current ? 'bg-[#DC2626]' : 'bg-[#E5E7EB]'}`} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ═══════════════ STEP 1 ═════════════════════════ */

const Q1_OPTIONS = ['Yes, I have a degree', "I'm currently studying", 'No formal degree yet'];
const Q2_CHIPS = ['Software Development', 'Computer Science', 'IT / Systems Administration', 'Mathematics / Statistics', 'Engineering (other field)', 'Business / Economics', 'Completely new to tech'];
const Q3_CHIPS = ['Build AI systems that solve real problems', 'Work with global tech companies', 'Career change + salary growth', 'I want to understand how AI actually works in production', 'I was told AI is the future and I believe it'];

function Step1({ onNext }: { onNext: () => void }) {
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3, setQ3] = useState('');

  const canNext = q1 && q2 && q3;

  return (
    <motion.div key="step1" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-[#111827] mb-10">
        Let's understand where you're starting from.
      </h2>

      {/* Q1 */}
      <div className="mb-8">
        <p className="font-semibold text-[#111827] mb-4">Do you have an undergraduate degree?</p>
        <div className="flex flex-col sm:flex-row gap-3">
          {Q1_OPTIONS.map(opt => (
            <button
              key={opt}
              onClick={() => setQ1(opt)}
              className={`flex-1 px-5 py-4 rounded-xl border-2 text-sm font-medium text-left transition-all duration-150 interactive ${
                q1 === opt ? 'border-[#DC2626] bg-[#FEF2F2] text-[#111827] font-semibold' : 'border-[#E5E7EB] text-[#6B7280] hover:border-[#DC2626]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        <p className="text-xs text-[#9CA3AF] mt-3 italic">
          All backgrounds are welcome. What matters is your commitment to doing real work on real systems.
        </p>
      </div>

      {/* Q2 */}
      <AnimatePresence>
        {q1 && (
          <motion.div key="q2" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <p className="font-semibold text-[#111827] mb-4">What is your current field or background?</p>
            <div className="flex flex-wrap gap-2">
              {Q2_CHIPS.map(chip => (
                <button
                  key={chip}
                  onClick={() => setQ2(chip)}
                  className={`px-4 py-2 rounded-full border text-sm transition-all duration-150 ${
                    q2 === chip ? 'border-[#DC2626] bg-[#DC2626] text-white font-semibold' : 'border-[#E5E7EB] text-[#6B7280] hover:border-[#DC2626]'
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Q3 */}
      <AnimatePresence>
        {q2 && (
          <motion.div key="q3" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <p className="font-semibold text-[#111827] mb-4">What is pulling you toward AI?</p>
            <div className="flex flex-col gap-2">
              {Q3_CHIPS.map(chip => (
                <button
                  key={chip}
                  onClick={() => setQ3(chip)}
                  className={`px-5 py-3 rounded-xl border text-sm text-left transition-all duration-150 ${
                    q3 === chip ? 'border-[#DC2626] bg-[#FEF2F2] text-[#111827] font-semibold' : 'border-[#E5E7EB] text-[#6B7280] hover:border-[#DC2626]'
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={onNext}
        disabled={!canNext}
        className={`px-10 py-3.5 rounded-xl font-semibold text-sm transition-all duration-150 ${
          canNext ? 'bg-[#DC2626] text-white hover:bg-[#B91C1C] interactive' : 'bg-[#F3F4F6] text-[#9CA3AF] cursor-not-allowed'
        }`}
      >
        Next →
      </button>
    </motion.div>
  );
}

/* ═══════════════ STEP 2 ═════════════════════════ */

function Step2({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  return (
    <motion.div key="step2" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
      <p className="font-mono text-xs text-[#DC2626] tracking-[0.15em] uppercase mb-4">Here is the role you are training for</p>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-[#111827] mb-8">
        One role. Maximum leverage.
      </h2>

      {/* FDE role card */}
      <div className="border-l-[6px] border-[#DC2626] bg-white rounded-r-2xl p-8 mb-8 shadow-sm">
        <h3 className="font-display text-3xl md:text-4xl font-bold text-[#111827] mb-2">
          Forward Deployed AI Engineer <span className="text-[#9CA3AF] text-xl font-normal">(FDE)</span>
        </h3>
        <p className="font-display text-lg italic text-[#DC2626] mb-6">
          The highest-leverage role in the current AI transition.
        </p>
        <p className="text-[#374151] leading-relaxed max-w-3xl">
          An FDE is the engineer a company sends directly into a client's environment to deploy, fix, and govern AI systems — often in a domain they've never worked in before, with systems that are partially broken, on timelines they didn't set. This is not a junior role. It is the role that cannot be produced by traditional bootcamps or online courses. Tenx trains you for exactly this.
        </p>
      </div>

      {/* Three FDE conditions */}
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {[
          {
            title: 'Domain Unfamiliarity',
            body: "You'll learn to achieve useful domain expertise in 24–72 hours. Every project drops you into an unfamiliar field on purpose.",
          },
          {
            title: 'System Opacity',
            body: "You'll work with systems that are partially undocumented and partially broken. Making opaque systems legible is the skill.",
          },
          {
            title: 'Accountability Without Authority',
            body: "You're responsible for outcomes in organisations you don't control. You build trust through demonstrable competence, not titles.",
          },
        ].map(c => (
          <div key={c.title} className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5">
            <p className="font-mono text-[10px] text-[#DC2626] uppercase tracking-widest mb-2">{c.title}</p>
            <p className="text-sm text-[#374151] leading-relaxed">{c.body}</p>
          </div>
        ))}
      </div>

      {/* 4 competency dimensions */}
      <p className="font-semibold text-[#111827] mb-4">
        You will be measured on four dimensions — not quizzes, not MCQs:
      </p>
      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        {[
          { title: 'Technical Depth',       body: 'Production-grade systems. No toy inputs. No tutorial repos.' },
          { title: 'Systems Thinking',      body: 'Understand what breaks when any single component changes.' },
          { title: 'Domain Onboarding',     body: 'Master any domain fast enough to make engineering decisions.' },
          { title: 'Client Communication',  body: "Write and speak in a language your client's board can act on." },
        ].map(d => (
          <div key={d.title} className="border border-[#E5E7EB] rounded-xl p-5 bg-white">
            <p className="font-semibold text-sm text-[#111827] mb-1">{d.title}</p>
            <p className="text-sm text-[#6B7280]">{d.body}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <button onClick={onBack} className="px-6 py-3 rounded-xl border border-[#E5E7EB] text-sm font-medium text-[#6B7280] hover:border-[#DC2626] hover:text-[#111827] transition-all">
          ← Back
        </button>
        <button onClick={onNext} className="px-10 py-3.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold text-sm interactive">
          Next →
        </button>
      </div>
    </motion.div>
  );
}

/* ═══════════════ STEP 3 — ARC FLOW ═════════════ */

const ARC_NODES = [
  { type: 'endpoint', label: 'You —\nToday',                                          tooltip: '' },
  { type: 'arc', num: 1, label: 'AI-Native\nEngineering\nFoundations',                tooltip: 'Govern and audit AI agents at production scale.' },
  { type: 'arc', num: 2, label: 'Knowledge\nInfrastructure',                          tooltip: 'Make enterprise knowledge legible to AI systems.' },
  { type: 'arc', num: 3, label: 'Production\nIntelligence\n& Trust',                  tooltip: 'Prove your systems work before production breaks them.' },
  { type: 'arc', num: 4, label: 'Context\nEngineering\n& Evaluation',                 tooltip: 'Optimize how AI thinks. Then try to break it.' },
  { type: 'arc', num: 5, label: 'Integration\n& Protocol\nArchitecture',              tooltip: 'Connect AI systems across tools, APIs, and languages.' },
  { type: 'arc', num: 6, label: 'Synthesis\n& Deployment',                            tooltip: 'From client brief to deployed system. Full engagement.' },
  { type: 'endpoint', label: 'Forward\nDeployed\nAI Engineer',                        tooltip: '' },
];

// Staggered delays match when the scaleX animation reaches each node (8 nodes = 0/7 … 6/7 … 7/7 × 3s)
const NODE_DELAYS = ARC_NODES.map((_, i) => (i / (ARC_NODES.length - 1)) * 3);

const COMPETENCIES = [
  { Icon: Code2,         title: 'Technical Depth',      line: "Build production-grade AI systems in domains you've never worked in." },
  { Icon: GitBranch,     title: 'Systems Thinking',     line: 'See what breaks when anything changes — before it breaks.' },
  { Icon: Zap,           title: 'Domain Onboarding',    line: 'Achieve useful expertise in any field within 72 hours.' },
  { Icon: MessageSquare, title: 'Client Communication', line: 'Translate between technical reality and the language of decisions.' },
];

const JOBS = [
  {
    title: 'Forward Deployed AI Engineer',
    employers: 'Consulting firms · AI-first startups · Enterprise tech companies',
    salary: '$65K–$110K entry | $90K–$150K with 1 year experience',
    demand: 'Fastest-growing engineering role in 2025–2026',
  },
  {
    title: 'AI Systems Engineer',
    employers: 'FinTech · HealthTech · Telecom · Global enterprises',
    salary: '$60K–$100K entry',
    demand: 'Every company deploying AI needs this role',
  },
  {
    title: 'ML Platform / Infrastructure Engineer',
    employers: 'AI product companies · Cloud platforms · Research labs',
    salary: '$70K–$120K entry',
    demand: 'High demand, low supply globally',
  },
  {
    title: 'Technical AI Consultant',
    employers: 'Consulting firms · DFIs · Government digital agencies',
    salary: 'Project-based: $5K–$30K per engagement',
    demand: "Critical for Africa's AI transformation",
  },
];

function ArcFlow() {
  const [hovered, setHovered] = useState<number | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref}>
      {/* Desktop horizontal flow */}
      <div className="hidden md:block relative w-full py-12">
        {/* Background track */}
        <div className="absolute left-4 right-4 top-[52px] h-1 bg-[#E5E7EB] rounded-full" />
        {/* Animated red track */}
        {inView && (
          <motion.div
            className="absolute left-4 top-[52px] h-1 bg-[#DC2626] rounded-full origin-left"
            style={{ right: '1rem' }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 3, ease: 'easeInOut' }}
          />
        )}

        {/* Nodes */}
        <div className="flex items-start justify-between w-full relative z-10">
          {ARC_NODES.map((node, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: NODE_DELAYS[i], type: 'spring', stiffness: 300, damping: 20 }}
              className="relative flex flex-col items-center group"
              style={{ maxWidth: i === 0 || i === ARC_NODES.length - 1 ? '80px' : '90px' }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Circle */}
              {node.type === 'endpoint' ? (
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-mono text-xs font-bold text-white mb-2 ${i === 0 ? 'bg-[#111827]' : 'bg-[#DC2626]'}`}>
                  {i === 0 ? 'NOW' : 'FDE'}
                </div>
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#DC2626] flex items-center justify-center font-mono text-lg font-bold text-white mb-2 ring-4 ring-white">
                  {'num' in node ? node.num : ''}
                </div>
              )}
              {/* Label */}
              <p className="text-[10px] text-[#6B7280] text-center leading-tight whitespace-pre-line font-mono">
                {node.label}
              </p>
              {/* Tooltip */}
              {node.tooltip && hovered === i && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-48 bg-[#111827] text-white text-xs px-3 py-2 rounded-lg text-center pointer-events-none z-20"
                >
                  {node.tooltip}
                  <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#111827]" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile vertical flow */}
      <div className="md:hidden flex flex-col gap-0 relative my-8 pl-8">
        <div className="absolute left-5 top-0 bottom-0 w-1 bg-[#E5E7EB] rounded-full" />
        {inView && (
          <motion.div
            className="absolute left-5 top-0 w-1 bg-[#DC2626] rounded-full origin-top"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 3, ease: 'easeInOut' }}
            style={{ height: '100%' }}
          />
        )}
        {ARC_NODES.map((node, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: NODE_DELAYS[i], duration: 0.4 }}
            className="flex items-start gap-4 py-4 relative z-10"
          >
            <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-mono text-sm font-bold text-white -ml-[46px] mr-2 ${node.type === 'endpoint' ? (i === 0 ? 'bg-[#111827] rounded-xl' : 'bg-[#DC2626] rounded-xl') : 'bg-[#DC2626]'}`}>
              {node.type === 'endpoint' ? (i === 0 ? '→' : '★') : ('num' in node ? node.num : '')}
            </div>
            <div>
              <p className="font-semibold text-sm text-[#111827] leading-snug">{node.label.replace(/\n/g, ' ')}</p>
              {node.tooltip && <p className="text-xs text-[#9CA3AF] mt-0.5">{node.tooltip}</p>}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Step3({ onBack }: { onBack: () => void }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const jobsRef = useRef(null);
  const jobsInView = useInView(jobsRef, { once: true, margin: '-60px' });

  return (
    <motion.div key="step3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
      {/* Arc section */}
      <div className="mb-6">
        <p className="font-mono text-xs text-[#DC2626] tracking-[0.15em] uppercase mb-3">Your Transformation</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-[#111827] mb-2">
          Your transformation in 12–16 weeks.
        </h2>
        <p className="font-display text-lg italic text-[#DC2626] mb-8">
          Not content. Not lectures. Six arcs. Twelve real deployments. One career.
        </p>
        <ArcFlow />
      </div>

      {/* Competency outcomes */}
      <div ref={ref} className="mb-14">
        <h3 className="font-display text-2xl font-bold text-[#111827] mb-2">What you walk out with.</h3>
        <p className="text-[#6B7280] mb-8">
          Not a certificate. Four capabilities that make you deployable anywhere, in any domain, on day one.
        </p>
        <div className="grid sm:grid-cols-2 gap-5">
          {COMPETENCIES.map(({ Icon, title, line }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 3.2 + i * 0.15, duration: 0.5 }}
              className="bg-white border border-[#E5E7EB] rounded-xl p-6 flex gap-4 items-start"
            >
              <div className="w-10 h-10 rounded-lg bg-[#FEF2F2] flex items-center justify-center flex-shrink-0">
                <Icon size={20} color="#DC2626" />
              </div>
              <div>
                <p className="font-semibold text-sm text-[#111827] mb-1">{title}</p>
                <p className="text-sm text-[#6B7280] leading-relaxed">{line}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Final statement */}
      <div className="max-w-3xl mx-auto text-center mb-16 px-4">
        <p className="font-display text-xl md:text-2xl font-bold text-[#111827] leading-relaxed mb-3">
          "The deepest purpose of this program is not to produce engineers who know the current tools. It is to produce engineers who can learn any tool, in any domain, under any constraint."
        </p>
        <p className="text-sm italic text-[#9CA3AF]">— TRP Program Blueprint, February 2026</p>
      </div>

      {/* Job cards */}
      <div ref={jobsRef} className="mb-14">
        <h3 className="font-display text-2xl font-bold text-[#111827] mb-2">Roles you qualify for after graduation</h3>
        <div className="grid sm:grid-cols-2 gap-5 mt-6">
          {JOBS.map((job, i) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, y: 16 }}
              animate={jobsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-white border border-[#E5E7EB] rounded-xl p-6"
            >
              <h4 className="font-semibold text-[#111827] mb-3 leading-snug">{job.title}</h4>
              <div className="space-y-1.5">
                <p className="text-xs text-[#6B7280]"><span className="font-semibold text-[#374151]">Employers: </span>{job.employers}</p>
                <p className="text-xs font-mono font-bold text-[#DC2626]">{job.salary}</p>
                <p className="text-xs text-[#6B7280] italic">{job.demand}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <button onClick={onBack} className="mb-8 px-6 py-3 rounded-xl border border-[#E5E7EB] text-sm font-medium text-[#6B7280] hover:border-[#DC2626] hover:text-[#111827] transition-all">
        ← Back
      </button>

      {/* Final CTA — red section */}
      <div className="bg-[#DC2626] rounded-2xl px-8 py-14 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-10">
          You don't train to pass a test.<br />You train to be deployed.
        </h2>
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <a
            href="https://tenx.10academy.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#DC2626] font-bold px-8 py-4 rounded-xl text-base hover:bg-[#F9FAFB] transition-colors interactive"
          >
            Apply to Tenx →
          </a>
          <Link
            to="/who-are-you"
            className="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-8 py-4 rounded-xl text-base hover:bg-white/10 transition-colors interactive"
          >
            Talk to an advisor first →
          </Link>
        </div>
        <p className="text-white/60 text-sm">
          12 real projects on production systems &nbsp;·&nbsp; Daily standups with practicing engineers &nbsp;·&nbsp; 95% placement within 12 months of graduation
        </p>
      </div>
    </motion.div>
  );
}

/* ═══════════════ MAIN PAGE ══════════════════════ */

export default function CareerPath() {
  const [step, setStep] = useState(1);

  return (
    <div className="font-sans text-[#111827] bg-[#F9FAFB] min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-14">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <Steps current={step} />
          <AnimatePresence mode="wait">
            {step === 1 && <Step1 onNext={() => setStep(2)} />}
            {step === 2 && <Step2 onNext={() => setStep(3)} onBack={() => setStep(1)} />}
            {step === 3 && <Step3 onBack={() => setStep(2)} />}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>
  );
}
