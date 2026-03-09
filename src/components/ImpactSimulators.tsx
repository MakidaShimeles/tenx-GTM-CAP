import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import type { PersonaId, CalcResults } from '../types';

/* ── Shared helpers ──────────────────────────────── */
const fmt = (n: number) =>
  n >= 1_000_000
    ? '$' + (n / 1_000_000).toFixed(1) + 'M'
    : n >= 1_000
    ? '$' + (n / 1_000).toFixed(0) + 'K'
    : '$' + n.toFixed(0);

const fmtFull = (n: number) =>
  '$' + Math.round(n).toLocaleString('en-US');

function SliderRow({
  label, value, min, max, step = 1, onChange, displayVal,
}: {
  label: string; value: number; min: number; max: number;
  step?: number; onChange: (v: number) => void; displayVal: string;
}) {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <label className="text-sm font-medium text-[#374151]">{label}</label>
        <span className="font-mono text-sm font-bold text-[#DC2626]">{displayVal}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
      />
    </div>
  );
}

function NumberInput({
  label, value, prefix = '', onChange,
}: {
  label: string; value: number; prefix?: string; onChange: (v: number) => void;
}) {
  return (
    <div className="mb-5">
      <label className="block text-sm font-medium text-[#374151] mb-2">{label}</label>
      <div className="flex items-center border border-[#E5E7EB] rounded-lg overflow-hidden focus-within:border-[#DC2626] transition-colors">
        {prefix && (
          <span className="font-mono text-sm text-[#6B7280] bg-[#F9FAFB] px-3 py-2.5 border-r border-[#E5E7EB]">
            {prefix}
          </span>
        )}
        <input
          type="number" value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="flex-1 px-3 py-2.5 text-sm font-mono text-[#111827] bg-white outline-none"
        />
      </div>
    </div>
  );
}

function ResultBand({ label, value, big = false, sub, icon }: {
  label: string; value: string; big?: boolean; sub?: string; icon?: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, type: 'spring', stiffness: 200 }}
      className="flex items-center justify-between py-3 border-b border-[#F3F4F6] last:border-0"
    >
      <div>
        <p className="text-sm text-[#6B7280]">{label}</p>
        {sub && <p className="text-xs text-[#9CA3AF] mt-0.5">{sub}</p>}
      </div>
      <div className="flex items-center gap-1.5">
        {icon}
        <span className={`font-mono font-bold tabular-nums ${big ? 'text-2xl text-[#DC2626]' : 'text-base text-[#111827]'}`}>
          {value}
        </span>
      </div>
    </motion.div>
  );
}

/* ── Government Calculators ─────────────────────── */
function GovCalcA({ onResult }: { onResult: (r: Partial<CalcResults>) => void }) {
  const [learners, setLearners] = useState(1000);
  const [months, setMonths] = useState(18);
  const [costPerLearner, setCostPerLearner] = useState(200);
  const [results, setResults] = useState<null | {
    annualDebt: number;
    debtEliminated: number;
    currentTotalSpend: number;
    netROI: number;
  }>(null);

  const calculate = () => {
    const annualDebt = learners * 13500 * (months / 12);
    const debtEliminated = annualDebt * 0.70;
    const currentTotalSpend = learners * costPerLearner;
    const netROI = debtEliminated - currentTotalSpend;
    const r = { annualDebt, debtEliminated, currentTotalSpend, netROI };
    setResults(r);
    onResult({
      annualKnowledgeDebt: annualDebt,
      debtEliminated,
      currentPlatformCost: currentTotalSpend,
      netROI,
    });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <SliderRow
          label="Active learners in your program"
          value={learners} min={100} max={50000} step={100}
          onChange={setLearners}
          displayVal={learners.toLocaleString()}
        />
        <SliderRow
          label="Avg. time-to-employment after graduation (months)"
          value={months} min={6} max={36}
          onChange={setMonths}
          displayVal={`${months} mo`}
        />
        <NumberInput
          label="Current platform cost per learner/year (USD)"
          value={costPerLearner} prefix="$"
          onChange={setCostPerLearner}
        />
        <button
          onClick={calculate}
          className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold py-3 rounded-lg transition-colors interactive"
        >
          Calculate Knowledge Debt
        </button>
      </div>

      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5 min-h-[280px] flex flex-col">
        {!results ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-sm text-[#9CA3AF] text-center">
              Your numbers will appear here after you calculate.
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <p className="font-mono text-[10px] text-[#DC2626] tracking-widest uppercase mb-4">
              Your Numbers
            </p>
            <ResultBand
              label="Annual Knowledge Debt"
              value={fmtFull(results.annualDebt)}
              big
            />
            <ResultBand
              label="Projected Debt Eliminated with Tenx"
              value={fmtFull(results.debtEliminated)}
              sub="Based on 95% placement rate + 3–5x completion lift across comparable cohorts"
            />
            <ResultBand
              label="Your current annual platform spend"
              value={fmtFull(results.currentTotalSpend)}
            />
            {results.netROI > 0 ? (
              <ResultBand
                label="Estimated Net Annual ROI"
                value={fmtFull(results.netROI)}
                big
                sub="Value recovered minus your current spend"
                icon={<TrendingUp size={18} className="text-[#DC2626]" />}
              />
            ) : (
              <ResultBand
                label="Estimated Value Recovered"
                value={fmtFull(results.debtEliminated)}
                big
              />
            )}
            <div className="mt-4 inline-flex items-center gap-1.5 bg-[#DC2626] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              <TrendingUp size={12} />
              Payback period: under 3 months
            </div>
            <p className="text-xs text-[#6B7280] mt-4 leading-relaxed">
              Your foundational coding investment is generating graduates. Tenx converts them into
              internationally employed AI engineers.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function GovCalcB({ onResult }: { onResult: (r: Partial<CalcResults>) => void }) {
  const [cohorts, setCohorts] = useState(3);
  const [hoursPerCohort, setHoursPerCohort] = useState(40);
  const [hourlyRate, setHourlyRate] = useState(25);
  const [results, setResults] = useState<null | { hours: number; cost: number }>(null);

  const calculate = () => {
    const hours = cohorts * hoursPerCohort;
    const cost = hours * hourlyRate;
    setResults({ hours, cost });
    onResult({ annualReportHours: hours, annualReportCost: cost });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <SliderRow
          label="Number of cohorts per year"
          value={cohorts} min={1} max={12}
          onChange={setCohorts}
          displayVal={cohorts.toString()}
        />
        <NumberInput
          label="Hours spent manually compiling donor reports per cohort"
          value={hoursPerCohort}
          onChange={setHoursPerCohort}
        />
        <NumberInput
          label="Staff hourly cost (USD)"
          value={hourlyRate} prefix="$"
          onChange={setHourlyRate}
        />
        <button
          onClick={calculate}
          className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold py-3 rounded-lg transition-colors interactive"
        >
          Calculate Reporting Waste
        </button>
      </div>

      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5"
          >
            <p className="font-mono text-[10px] text-[#DC2626] tracking-widest uppercase mb-4">
              Time & Money Lost
            </p>
            <ResultBand label="Annual hours lost to manual reporting" value={`${results.hours} hrs`} big />
            <ResultBand label="Annual cost of manual reporting" value={fmtFull(results.cost)} />
            <div className="mt-4 bg-[#DC2626] text-white rounded-lg p-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wide mb-1">
                With Tenx Eagle Engine
              </p>
              <p className="text-sm font-semibold">Automated. Zero hours. Zero cost.</p>
              <p className="font-mono text-2xl font-bold mt-2">{fmtFull(results.cost)} / yr saved</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Enterprise Calculators ─────────────────────── */
function EntCalcA({ onResult }: { onResult: (r: Partial<CalcResults>) => void }) {
  const [engineers, setEngineers] = useState(20);
  const [costPerHire, setCostPerHire] = useState(15000);
  const [months, setMonths] = useState(6);
  const [results, setResults] = useState<null | {
    current: number; tenx: number; savings: number;
  }>(null);

  const calculate = () => {
    const current = engineers * costPerHire;
    const tenx = current * 0.6;
    const savings = current - tenx;
    setResults({ current, tenx, savings });
    onResult({ currentHireCost: current, tenxHireCost: tenx, hireSavings: savings });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <SliderRow
          label="AI engineers you hire per year"
          value={engineers} min={1} max={200}
          onChange={setEngineers}
          displayVal={engineers.toString()}
        />
        <NumberInput
          label="Current avg. cost-per-hire incl. recruiting + onboarding (USD)"
          value={costPerHire} prefix="$"
          onChange={setCostPerHire}
        />
        <SliderRow
          label="Months until new hire reaches full productivity"
          value={months} min={1} max={12}
          onChange={setMonths}
          displayVal={`${months} mo`}
        />
        <button
          onClick={calculate}
          className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold py-3 rounded-lg transition-colors interactive"
        >
          Calculate Acquisition Cost
        </button>
      </div>

      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5"
          >
            <p className="font-mono text-[10px] text-[#DC2626] tracking-widest uppercase mb-4">
              Talent Cost Comparison
            </p>
            <ResultBand label="Current annual talent acquisition cost" value={fmtFull(results.current)} big />
            <ResultBand label="With Tenx pre-vetted graduates (−40%)" value={fmtFull(results.tenx)} />
            <ResultBand label="Annual savings" value={fmtFull(results.savings)} big />
            <div className="mt-4 space-y-2">
              <p className="text-xs text-[#6B7280]">
                <strong className="text-[#111827]">Productivity from day 1:</strong> Tenx graduates
                arrive pre-trained — {months} months of ramp-up time eliminated.
              </p>
              <p className="text-xs text-[#6B7280]">
                <strong className="text-[#111827]">ESG bonus:</strong> Every hire comes with an
                auto-generated Africa DEI impact report for your ESG disclosure.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function EntCalcB({ onResult }: { onResult: (r: Partial<CalcResults>) => void }) {
  const [learners, setLearners] = useState(100);
  const [gradingDays, setGradingDays] = useState(7);
  const [hourlyRate, setHourlyRate] = useState(35);
  const [results, setResults] = useState<null | {
    currentAnnual: number; tenxAnnual: number; savings: number; extraGrads: number;
  }>(null);

  const calculate = () => {
    const hoursPerLearner = 2;
    const currentHoursPerCohort = learners * hoursPerLearner;
    const tenxHoursPerCohort = learners * (2 / 60);
    const costDiff = (currentHoursPerCohort - tenxHoursPerCohort) * hourlyRate;
    const cyclesPerYear = 12;
    const savings = costDiff * cyclesPerYear;
    const extraGrads = Math.round(learners * 2); // 3x completion lift means 2x extra
    setResults({
      currentAnnual: currentHoursPerCohort * hourlyRate * cyclesPerYear,
      tenxAnnual: tenxHoursPerCohort * hourlyRate * cyclesPerYear,
      savings,
      extraGrads,
    });
    onResult({ annualGradingSavings: savings, additionalGrads: extraGrads });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <NumberInput
          label="Learners in your internal upskilling program"
          value={learners}
          onChange={setLearners}
        />
        <SliderRow
          label="Current grading turnaround (days)"
          value={gradingDays} min={1} max={21}
          onChange={setGradingDays}
          displayVal={`${gradingDays} days`}
        />
        <NumberInput
          label="Hourly cost of internal L&D staff (USD)"
          value={hourlyRate} prefix="$"
          onChange={setHourlyRate}
        />
        <button
          onClick={calculate}
          className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold py-3 rounded-lg transition-colors interactive"
        >
          Calculate Grading ROI
        </button>
      </div>

      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5"
          >
            <p className="font-mono text-[10px] text-[#DC2626] tracking-widest uppercase mb-4">
              Grading Cost Reality
            </p>
            <ResultBand label={`Current grading cost (${gradingDays}-day cycle)`} value={fmtFull(results.currentAnnual)} />
            <ResultBand label="With Tenx Smart Grader (2 min/learner)" value={fmtFull(results.tenxAnnual)} />
            <ResultBand label="Annual savings" value={fmtFull(results.savings)} big />
            <ResultBand
              label="Additional graduates from same cohort"
              value={`+${results.extraGrads}`}
              sub="3x completion lift from instant feedback"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Reseller Calculators ───────────────────────── */
const MODULE_PRICES: Record<string, { label: string; price: number }> = {
  base:     { label: 'Base',            price: 30 },
  learning: { label: 'Tenx Learning',   price: 17 },
  leap:     { label: 'Leap',            price: 34 },
  apply:    { label: 'Apply',           price: 14 },
  suite:    { label: 'Full Suite',       price: 95 },
};

function ResCalcA({ onResult }: { onResult: (r: Partial<CalcResults>) => void }) {
  const [users, setUsers] = useState(500);
  const [module, setModule] = useState('suite');
  const [markup, setMarkup] = useState(1.8);
  const [annual, setAnnual] = useState(false);
  const [results, setResults] = useState<null | {
    wholesale: number; revenue: number; profit: number; margin: number;
  }>(null);

  const calculate = () => {
    const price = MODULE_PRICES[module].price;
    const wholesale = users * price;
    const revenue = wholesale * markup;
    const profit = revenue - wholesale;
    const margin = (profit / revenue) * 100;
    setResults({ wholesale, revenue, profit, margin });
    onResult({
      wholesaleCost: wholesale * (annual ? 12 : 1),
      resaleRevenue: revenue * (annual ? 12 : 1),
      grossProfit: profit * (annual ? 12 : 1),
      grossMarginPct: margin,
      annualGrossProfit: profit * 12,
    });
  };

  const mult = annual ? 12 : 1;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <SliderRow
          label="Users you want to serve"
          value={users} min={50} max={10000} step={50}
          onChange={setUsers}
          displayVal={users.toLocaleString()}
        />
        <div className="mb-5">
          <label className="block text-sm font-medium text-[#374151] mb-2">Module bundle</label>
          <select
            value={module}
            onChange={e => setModule(e.target.value)}
            className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm font-mono text-[#111827] bg-white focus:border-[#DC2626] outline-none transition-colors"
          >
            {Object.entries(MODULE_PRICES).map(([k, v]) => (
              <option key={k} value={k}>{v.label} (${v.price}/user/mo)</option>
            ))}
          </select>
        </div>
        <SliderRow
          label="Your resale markup"
          value={markup} min={1.5} max={3.0} step={0.1}
          onChange={setMarkup}
          displayVal={`${markup.toFixed(1)}x`}
        />
        <div className="flex items-center gap-3 mb-5">
          <button
            onClick={() => setAnnual(false)}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${!annual ? 'bg-[#111827] text-white' : 'bg-[#F3F4F6] text-[#6B7280]'}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${annual ? 'bg-[#111827] text-white' : 'bg-[#F3F4F6] text-[#6B7280]'}`}
          >
            Annual
          </button>
        </div>
        <button
          onClick={calculate}
          className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold py-3 rounded-lg transition-colors interactive"
        >
          Calculate My Revenue
        </button>
      </div>

      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5"
          >
            <p className="font-mono text-[10px] text-[#DC2626] tracking-widest uppercase mb-4">
              {annual ? 'Annual' : 'Monthly'} Revenue Breakdown
            </p>
            <ResultBand label="Your wholesale cost" value={fmtFull(results.wholesale * mult)} />
            <ResultBand label="Your resale revenue" value={fmtFull(results.revenue * mult)} />
            <ResultBand label="Gross profit" value={fmtFull(results.profit * mult)} big />
            <ResultBand label="Gross margin" value={`${results.margin.toFixed(1)}%`} />
            <p className="text-xs text-[#6B7280] mt-4 italic">
              "You own the brand. Tenx owns the infrastructure. You keep the margin."
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ResCalcB({ onResult }: { onResult: (r: Partial<CalcResults>) => void }) {
  const [year1Users, setYear1Users] = useState(200);
  const [growthRate, setGrowthRate] = useState(30);
  const [markup, setMarkup] = useState(1.8);
  const [results, setResults] = useState<null | {
    rows: { users: number; revenue: number; profit: number }[];
  }>(null);

  const calculate = () => {
    const price = MODULE_PRICES['suite'].price;
    const y1u = year1Users;
    const y2u = Math.floor(y1u * (1 + growthRate / 100));
    const y3u = Math.floor(y2u * (1 + growthRate / 100));
    const row = (u: number) => {
      const wholesale = u * price * 12;
      const revenue = wholesale * markup;
      return { users: u, revenue, profit: revenue - wholesale };
    };
    const rows = [row(y1u), row(y2u), row(y3u)];
    setResults({ rows });
    onResult({ year1Revenue: rows[0].revenue, year2Revenue: rows[1].revenue, year3Revenue: rows[2].revenue });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <NumberInput label="Year 1 users" value={year1Users} onChange={setYear1Users} />
        <SliderRow
          label="Expected annual growth rate"
          value={growthRate} min={5} max={100}
          onChange={setGrowthRate}
          displayVal={`${growthRate}%`}
        />
        <SliderRow
          label="Markup multiplier"
          value={markup} min={1.5} max={3.0} step={0.1}
          onChange={setMarkup}
          displayVal={`${markup.toFixed(1)}x`}
        />
        <button
          onClick={calculate}
          className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold py-3 rounded-lg transition-colors interactive"
        >
          Project 3-Year Growth
        </button>
      </div>

      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5"
          >
            <p className="font-mono text-[10px] text-[#DC2626] tracking-widest uppercase mb-4">
              3-Year Revenue Projection
            </p>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] font-mono text-[#9CA3AF] uppercase tracking-wide">
                  <th className="text-left pb-2">Year</th>
                  <th className="text-right pb-2">Users</th>
                  <th className="text-right pb-2">Revenue</th>
                  <th className="text-right pb-2">Profit</th>
                </tr>
              </thead>
              <tbody>
                {results.rows.map((r, i) => (
                  <tr key={i} className={`border-t border-[#F3F4F6] ${i === 2 ? 'font-bold text-[#DC2626]' : ''}`}>
                    <td className="py-2.5 font-mono">Y{i + 1}</td>
                    <td className="py-2.5 text-right font-mono">{r.users.toLocaleString()}</td>
                    <td className="py-2.5 text-right font-mono">{fmt(r.revenue)}</td>
                    <td className="py-2.5 text-right font-mono">{fmt(r.profit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Section titles by persona ──────────────────── */
const SECTION_TITLES: Record<PersonaId, string> = {
  government: 'What does Tenx mean for your national program?',
  enterprise: 'What does Tenx mean for your talent acquisition cost?',
  reseller:   'What does your Tenx revenue look like?',
};

const GOV_TABS  = ['Knowledge Debt', 'Donor Report Time Saved'];
const ENT_TABS  = ['Talent Acquisition Cost', 'Zero-Latency Grading ROI'];
const RES_TABS  = ['TCU Bundle Revenue', 'White-Label Growth Projector'];

/* ── Main export ────────────────────────────────── */
interface Props {
  persona: PersonaId | null;
  onResults: (r: CalcResults) => void;
}

export default function ImpactSimulators({ persona, onResults }: Props) {
  const [activeTab, setActiveTab] = useState(0);
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true, margin: '-80px' });
  const [partial, setPartial] = useState<Partial<CalcResults>>({});

  const merge = (r: Partial<CalcResults>) => {
    const next = { ...partial, ...r };
    setPartial(next);
    if (persona) onResults({ persona, ...next });
  };

  const tabs = persona === 'government' ? GOV_TABS
    : persona === 'enterprise' ? ENT_TABS
    : persona === 'reseller'   ? RES_TABS
    : [];

  return (
    <section id="calculators" className="bg-white py-24 px-6">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-xs text-[#DC2626] tracking-[0.15em] uppercase mb-3">
            Run the Numbers
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#111827] leading-tight max-w-2xl">
            {persona ? SECTION_TITLES[persona] : 'Your numbers. Your reality.'}
          </h2>
        </motion.div>

        {/* No persona selected */}
        {!persona && (
          <div className="border border-dashed border-[#E5E7EB] rounded-2xl p-14 text-center">
            <p className="text-[#6B7280] text-lg mb-4">
              Select who you are above to see your personalised calculators.
            </p>
            <button
              onClick={() => document.getElementById('persona')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-sm font-semibold text-[#DC2626] hover:underline"
            >
              ↑ Choose your lens
            </button>
          </div>
        )}

        {/* Calculators */}
        {persona && (
          <>
            {/* Tabs */}
            <div className="flex gap-1 border-b border-[#E5E7EB] mb-10">
              {tabs.map((tab, i) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(i)}
                  className={`px-5 py-3 text-sm font-semibold transition-colors relative ${
                    activeTab === i
                      ? 'text-[#111827]'
                      : 'text-[#6B7280] hover:text-[#111827]'
                  }`}
                >
                  {tab}
                  {activeTab === i && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#DC2626]" />
                  )}
                </button>
              ))}
            </div>

            {/* Calculator body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${persona}-${activeTab}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                {persona === 'government' && activeTab === 0 && <GovCalcA onResult={merge} />}
                {persona === 'government' && activeTab === 1 && <GovCalcB onResult={merge} />}
                {persona === 'enterprise' && activeTab === 0 && <EntCalcA onResult={merge} />}
                {persona === 'enterprise' && activeTab === 1 && <EntCalcB onResult={merge} />}
                {persona === 'reseller'   && activeTab === 0 && <ResCalcA onResult={merge} />}
                {persona === 'reseller'   && activeTab === 1 && <ResCalcB onResult={merge} />}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </section>
  );
}
