import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import type { PersonaId, CalcResults } from '../types';

const PERSONA_LABELS: Record<PersonaId, string> = {
  government: 'Government / DFI',
  enterprise: 'Enterprise / Technology',
  reseller:   'Reseller / White-Label Partner',
};

const ROLE_OPTIONS = [
  'Minister / Government Official',
  'CDO / CHRO / CLO',
  'NGO Program Director',
  'University / Training Provider',
  'Tech Company HR / L&D',
  'Reseller / Partner',
  'Other',
];

const PILOT = [
  {
    month: 'Month 1',
    title: 'Platform onboarding + first cohort launch',
    desc: 'Your team is set up, learners enrolled, and cohort one goes live on Tenx infrastructure.',
  },
  {
    month: 'Month 2',
    title: 'Live dashboard tracking + mid-cohort interventions',
    desc: 'Eagle Engine surfaces real-time performance data. Underperforming learners are identified and supported before they drop out.',
  },
  {
    month: 'Month 3',
    title: 'Placement outcomes + Eagle Engine impact report',
    desc: 'First employment outcomes tracked. Auto-generated impact report ready for your board, donor, or C-suite.',
  },
];

const fmtFull = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

function BriefMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-[#F3F4F6] last:border-0 py-3 flex justify-between items-center">
      <span className="text-sm text-[#6B7280]">{label}</span>
      <span className="font-mono text-sm font-bold text-[#DC2626]">{value}</span>
    </div>
  );
}

interface Props {
  persona: PersonaId | null;
  results: CalcResults | null;
}

export default function ImpactBrief({ persona, results }: Props) {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true, margin: '-80px' });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', org: '', email: '', role: '' });
  const [errors, setErrors] = useState<string[]>([]);

  const hasResults = results !== null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];
    if (!form.name.trim())  errs.push('name');
    if (!form.org.trim())   errs.push('org');
    if (!form.email.trim()) errs.push('email');
    if (!form.role)         errs.push('role');
    setErrors(errs);
    if (errs.length) return;
    setSubmitted(true);
  };

  // Build brief metrics from results
  const metrics: { label: string; value: string }[] = [];
  if (results) {
    if (results.annualKnowledgeDebt)  metrics.push({ label: 'Annual Knowledge Debt', value: fmtFull(results.annualKnowledgeDebt) });
    if (results.debtEliminated)       metrics.push({ label: 'Projected Debt Eliminated with Tenx', value: fmtFull(results.debtEliminated) });
    if (results.netROI && results.netROI > 0) metrics.push({ label: 'Estimated Net Annual ROI', value: fmtFull(results.netROI) });
    if (results.annualReportCost)     metrics.push({ label: 'Reporting Cost Eliminated', value: fmtFull(results.annualReportCost) });
    if (results.hireSavings)          metrics.push({ label: 'Annual Hiring Savings', value: fmtFull(results.hireSavings) });
    if (results.annualGradingSavings) metrics.push({ label: 'Annual Grading Savings', value: fmtFull(results.annualGradingSavings) });
    if (results.annualGrossProfit)    metrics.push({ label: 'Annual Gross Profit', value: fmtFull(results.annualGrossProfit) });
    if (results.grossMarginPct)       metrics.push({ label: 'Gross Margin', value: `${results.grossMarginPct.toFixed(1)}%` });
  }

  return (
    <section id="brief" className="bg-[#FEF2F2] py-24 px-6">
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
            Your Impact Brief
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#111827] leading-tight max-w-2xl">
            Your personalised business case — ready for your board.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-10">
          {/* Impact Brief Preview */}
          <div id="impact-brief-print">
            {!hasResults && (
              <div className="border border-dashed border-[#FECACA] rounded-2xl p-12 text-center bg-white">
                <p className="text-[#6B7280] mb-3">
                  Run at least one calculator above to generate your personalised brief.
                </p>
                <button
                  onClick={() => document.getElementById('calculators')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-sm font-semibold text-[#DC2626] hover:underline"
                >
                  ↑ Go to Impact Calculators
                </button>
              </div>
            )}

            {hasResults && persona && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E5E7EB]"
              >
                {/* Red header band */}
                <div className="bg-[#DC2626] px-8 py-5 flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] text-white/70 tracking-widest uppercase mb-0.5">
                      Tenx CAP — Confidential Impact Brief
                    </p>
                    <p className="font-display text-xl font-bold text-white">
                      {PERSONA_LABELS[persona]} Segment
                    </p>
                  </div>
                  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                    <rect width="36" height="36" rx="8" fill="rgba(255,255,255,0.15)" />
                    <path d="M18 8l2.5 6.5H27l-5.5 4 2 6.5L18 21l-5.5 4 2-6.5L9 14.5h6.5L18 8z"
                      fill="white" />
                  </svg>
                </div>

                {/* Metrics */}
                <div className="px-8 py-6 border-b border-[#F3F4F6]">
                  <p className="font-mono text-[10px] text-[#DC2626] tracking-widest uppercase mb-4">
                    Your Calculated Impact
                  </p>
                  {metrics.length > 0 ? (
                    metrics.map(m => <BriefMetric key={m.label} {...m} />)
                  ) : (
                    <p className="text-sm text-[#6B7280]">Run the calculators to populate your numbers.</p>
                  )}
                </div>

                {/* 3-month pilot */}
                <div className="px-8 py-6">
                  <p className="font-mono text-[10px] text-[#DC2626] tracking-widest uppercase mb-5">
                    3-Month Tenx Pilot Pathway
                  </p>
                  <div className="space-y-5">
                    {PILOT.map((p, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#DC2626] text-white flex items-center justify-center font-mono text-xs font-bold">
                          {i + 1}
                        </div>
                        <div>
                          <p className="font-mono text-[10px] text-[#DC2626] uppercase tracking-wide mb-0.5">
                            {p.month}
                          </p>
                          <p className="font-semibold text-sm text-[#111827] mb-1">{p.title}</p>
                          <p className="text-xs text-[#6B7280] leading-relaxed">{p.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Brief footer */}
                <div className="bg-[#F9FAFB] px-8 py-4 border-t border-[#F3F4F6]">
                  <p className="text-[10px] text-[#9CA3AF] font-mono">
                    tenx by 10 Academy · Career Acceleration Platform · Confidential B2B Document
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Lead capture form */}
          <div>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl border border-[#E5E7EB] p-10 text-center"
              >
                <div className="w-14 h-14 bg-[#DC2626] rounded-full flex items-center justify-center mx-auto mb-5">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l5 5L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold text-[#111827] mb-3">
                  Your brief is being generated.
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  Check your email within 2 minutes. If you don't see it, check your spam folder.
                </p>
              </motion.div>
            ) : (
              <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8">
                <h3 className="font-display text-xl font-bold text-[#111827] mb-1">
                  Download My Impact Brief
                </h3>
                <p className="text-sm text-[#6B7280] mb-7">
                  We'll send your personalised business case to your inbox.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { name: 'name',  label: 'Full Name',          type: 'text',  placeholder: 'Dr. Amina Osei' },
                    { name: 'org',   label: 'Organisation Name',   type: 'text',  placeholder: 'Ministry of ICT' },
                    { name: 'email', label: 'Work Email',          type: 'email', placeholder: 'amina@ministry.gov' },
                  ].map(f => (
                    <div key={f.name}>
                      <label className="block text-xs font-semibold text-[#374151] mb-1.5">{f.label} *</label>
                      <input
                        name={f.name}
                        type={f.type}
                        placeholder={f.placeholder}
                        value={(form as Record<string, string>)[f.name]}
                        onChange={handleChange}
                        className={`w-full border rounded-lg px-3 py-2.5 text-sm text-[#111827] outline-none transition-colors ${
                          errors.includes(f.name)
                            ? 'border-[#DC2626] bg-[#FEF2F2]'
                            : 'border-[#E5E7EB] focus:border-[#DC2626]'
                        }`}
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5">Your Role *</label>
                    <select
                      name="role"
                      value={form.role}
                      onChange={handleChange}
                      className={`w-full border rounded-lg px-3 py-2.5 text-sm text-[#111827] bg-white outline-none transition-colors ${
                        errors.includes('role')
                          ? 'border-[#DC2626] bg-[#FEF2F2]'
                          : 'border-[#E5E7EB] focus:border-[#DC2626]'
                      }`}
                    >
                      <option value="">Select your role</option>
                      {ROLE_OPTIONS.map(r => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>

                  {errors.length > 0 && (
                    <p className="text-xs text-[#DC2626]">Please fill in all required fields.</p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold py-3.5 rounded-lg transition-colors interactive text-sm mt-2"
                  >
                    Download My Impact Brief
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="w-full border border-[#E5E7EB] hover:border-[#DC2626] text-[#6B7280] hover:text-[#DC2626] font-semibold py-3 rounded-lg transition-colors text-sm"
                  >
                    Print / Save as PDF
                  </button>
                </form>
              </div>
            )}

            {/* Secondary CTA */}
            <div className="mt-5 border border-[#DC2626] rounded-2xl p-6 text-center">
              <p className="text-sm text-[#111827] mb-4">
                Ready to run a real pilot?
              </p>
              <a
                href="https://cal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-[#DC2626] text-[#DC2626] hover:bg-[#DC2626] hover:text-white font-semibold text-sm px-6 py-3 rounded-lg transition-all duration-150 interactive"
              >
                Book a 30-Minute Strategy Call
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
