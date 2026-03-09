import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import type { PersonaId } from '../types';

/* ── Persona data ───────────────────────────────── */
const GOV_ICON = (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect x="2" y="25" width="24" height="2" rx="1" fill="currentColor" opacity="0.4"/>
    <rect x="6" y="11" width="2.5" height="14" rx="1" fill="currentColor"/>
    <rect x="11" y="11" width="2.5" height="14" rx="1" fill="currentColor"/>
    <rect x="16" y="11" width="2.5" height="14" rx="1" fill="currentColor"/>
    <rect x="21" y="11" width="2.5" height="14" rx="1" fill="currentColor"/>
    <path d="M14 2L3 9h22L14 2z" fill="currentColor"/>
    <rect x="3" y="9" width="22" height="2" rx="1" fill="currentColor" opacity="0.5"/>
  </svg>
);
const ENT_ICON = (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect x="4" y="3" width="20" height="23" rx="1.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <rect x="8" y="7" width="4" height="4" rx="1" fill="currentColor" opacity="0.5"/>
    <rect x="16" y="7" width="4" height="4" rx="1" fill="currentColor" opacity="0.5"/>
    <rect x="8" y="14" width="4" height="4" rx="1" fill="currentColor" opacity="0.5"/>
    <rect x="16" y="14" width="4" height="4" rx="1" fill="currentColor" opacity="0.5"/>
    <rect x="11" y="21" width="6" height="5" rx="1" fill="currentColor"/>
  </svg>
);
const RES_ICON = (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <circle cx="9" cy="9" r="4.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="19" cy="9" r="4.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M3 26c0-3.5 2.5-5.5 6-5.5h10c3.5 0 6 2 6 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M12 10.5l2 2 4-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PERSONAS = [
  {
    id: 'government' as PersonaId,
    icon: GOV_ICON,
    title: 'Government & DFI',
    subtitle: 'Ministries · Development Finance Institutions · MDAs',
    hook: 'Convert national coding programs into internationally employed AI engineers — with full donor-ready impact reporting.',
    dealSize: '$500K – $5M',
    salesCycle: '6–18 months',
    examples: 'Ministry of ICT · World Bank · Mastercard Foundation · AfDB · USAID',
  },
  {
    id: 'enterprise' as PersonaId,
    icon: ENT_ICON,
    title: 'Enterprise & Tech Companies',
    subtitle: 'CDOs · CHROs · L&D Leaders',
    hook: "Stop paying $15K+ per AI engineer hire. Get pre-vetted, job-ready talent at 40% lower total acquisition cost — with ESG impact reporting built in.",
    dealSize: '$50K – $500K',
    salesCycle: '1–3 months',
    examples: 'Africa-operating tech firms · FinTechs · Global companies with DEI mandates',
  },
  {
    id: 'reseller' as PersonaId,
    icon: RES_ICON,
    title: 'Reseller / White-Label Partner',
    subtitle: 'Training Providers · Universities · Regional Tech Hubs',
    hook: 'License the Tenx CAP platform under your brand. Build your own talent pipeline business with 1.8x wholesale markup and zero infrastructure overhead.',
    dealSize: 'Flexible TCU bundles',
    salesCycle: 'Immediate to 3 months',
    examples: 'Training providers · Universities · NGOs · Regional tech hubs',
  },
];

const ROLE_OPTIONS = [
  'Ministry / Government Official',
  'CDO / CHRO',
  'NGO Program Director',
  'University / Training Provider',
  'Tech Company HR',
  'Reseller / Partner',
  'Individual / Career Seeker',
  'Other',
];

/* ── Demo request form ──────────────────────────── */
function DemoForm() {
  const [form, setForm] = useState({ name: '', org: '', email: '', role: '', challenge: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const charMax = 300;

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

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

  const fieldClass = (key: string) =>
    `w-full border rounded-lg px-3 py-2.5 text-sm text-[#111827] bg-white outline-none transition-colors ${
      errors.includes(key) ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#E5E7EB] focus:border-[#DC2626]'
    }`;

  return (
    <div className="max-w-[640px] mx-auto">
      <div className="bg-white rounded-2xl border-t-4 border-[#DC2626] border border-t-4 shadow-sm px-8 py-10">
        {submitted ? (
          <div className="border border-emerald-300 bg-emerald-50 rounded-xl p-6 text-center">
            <svg className="mx-auto mb-3" width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="20" fill="#D1FAE5"/>
              <path d="M11 20l6 6 12-12" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p className="font-semibold text-emerald-800 text-base">
              Thank you! A Tenx advisor will reach out within 24 hours to schedule your personalised demo.
            </p>
          </div>
        ) : (
          <>
            <h3 className="font-display text-2xl font-bold text-[#111827] mb-2">
              Not sure where to start? Request a live demo.
            </h3>
            <p className="text-[#6B7280] text-sm leading-relaxed mb-8">
              Tell us about your organisation and we'll show you exactly what Tenx looks like in your context — live, personalised, and free.
            </p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">Full Name *</label>
                  <input name="name" type="text" placeholder="Dr. Amina Osei" value={form.name} onChange={onChange} className={fieldClass('name')} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">Organisation Name *</label>
                  <input name="org" type="text" placeholder="Ministry of ICT" value={form.org} onChange={onChange} className={fieldClass('org')} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1.5">Work Email *</label>
                <input name="email" type="email" placeholder="amina@ministry.gov" value={form.email} onChange={onChange} className={fieldClass('email')} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1.5">Your Role *</label>
                <select name="role" value={form.role} onChange={onChange} className={fieldClass('role')}>
                  <option value="">Select your role</option>
                  {ROLE_OPTIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="text-xs font-semibold text-[#374151]">What challenge are you trying to solve? <span className="font-normal text-[#9CA3AF]">(optional)</span></label>
                  <span className="text-xs text-[#9CA3AF] font-mono">{form.challenge.length}/{charMax}</span>
                </div>
                <textarea
                  name="challenge"
                  rows={4}
                  maxLength={charMax}
                  placeholder="e.g. We train 5,000 civil servants per year but have no visibility into whether skills are actually being applied..."
                  value={form.challenge}
                  onChange={onChange}
                  className="w-full border border-[#E5E7EB] focus:border-[#DC2626] rounded-lg px-3 py-2.5 text-sm text-[#111827] bg-white outline-none transition-colors resize-none"
                />
              </div>
              {errors.length > 0 && (
                <p className="text-xs text-[#DC2626]">Please fill in all required fields.</p>
              )}
              <button type="submit" className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold py-3.5 rounded-lg transition-colors text-sm interactive">
                Request My Demo
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* ── Page ───────────────────────────────────────── */
export default function WhoAreYou() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true, margin: '-80px' });

  const handleSelect = (id: string) => {
    setSelected(id);
    if (id === 'individual') {
      navigate('/career-path');
    } else {
      localStorage.setItem('tenx_persona', id);
      navigate('/calculate-impact');
    }
  };

  return (
    <div className="font-sans text-[#111827] bg-[#FEF2F2] min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-14">
        {/* Header */}
        <div className="bg-[#FEF2F2] px-6 pt-16 pb-12">
          <div className="max-w-screen-xl mx-auto" ref={headerRef}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
              <p className="font-mono text-xs text-[#DC2626] tracking-[0.15em] uppercase mb-3">Find Your Fit</p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-[#111827] leading-tight max-w-xl">
                Your outcome depends on your context. Tell us yours.
              </h1>
            </motion.div>
          </div>
        </div>

        {/* Persona cards — 4 cards in a responsive grid */}
        <div className="bg-[#FEF2F2] px-6 pb-20">
          <div className="max-w-screen-xl mx-auto grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* B2B personas */}
            {PERSONAS.map((p, i) => {
              const isActive = selected === p.id;
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  onClick={() => handleSelect(p.id)}
                  className={`relative cursor-pointer rounded-2xl border-2 p-7 bg-white transition-all duration-200 interactive ${
                    isActive ? 'border-[#DC2626] shadow-md' : 'border-[#E5E7EB] hover:border-[#DC2626]'
                  }`}
                >
                  {isActive && (
                    <span className="absolute top-4 right-4 w-5 h-5 rounded-full bg-[#DC2626] flex items-center justify-center">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  )}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors ${isActive ? 'bg-[#DC2626] text-white' : 'bg-[#F3F4F6] text-[#6B7280]'}`}>
                    {p.icon}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111827] mb-1">{p.title}</h3>
                  <p className="text-xs text-[#6B7280] font-mono mb-4">{p.subtitle}</p>
                  <p className="text-sm text-[#374151] leading-relaxed mb-5">{p.hook}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    <span className="text-[10px] font-mono bg-[#F3F4F6] text-[#374151] px-2.5 py-1 rounded-full">Deal: {p.dealSize}</span>
                    <span className="text-[10px] font-mono bg-[#F3F4F6] text-[#374151] px-2.5 py-1 rounded-full">Cycle: {p.salesCycle}</span>
                  </div>
                  <p className="text-[10px] text-[#9CA3AF] leading-relaxed mb-5">{p.examples}</p>
                  <button className={`w-full text-sm font-semibold py-2.5 px-4 rounded-lg transition-all duration-150 ${isActive ? 'bg-[#DC2626] text-white' : 'bg-[#F3F4F6] text-[#374151] hover:bg-[#DC2626] hover:text-white'}`}>
                    Calculate My Impact →
                  </button>
                </motion.div>
              );
            })}

            {/* Individual / Career Grower card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35, duration: 0.5 }}
              onClick={() => handleSelect('individual')}
              className={`relative cursor-pointer rounded-2xl border-2 p-7 bg-white transition-all duration-200 interactive ${
                selected === 'individual' ? 'border-[#DC2626] shadow-md' : 'border-[#E5E7EB] hover:border-[#DC2626]'
              }`}
            >
              {selected === 'individual' && (
                <span className="absolute top-4 right-4 w-5 h-5 rounded-full bg-[#DC2626] flex items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              )}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors ${selected === 'individual' ? 'bg-[#DC2626] text-white' : 'bg-[#F3F4F6] text-[#DC2626]'}`}>
                <TrendingUp size={24} />
              </div>
              <h3 className="font-display text-lg font-bold text-[#111827] mb-1">Individual / Career Grower</h3>
              <p className="text-xs text-[#6B7280] font-mono mb-4">Individual enrollment · Rolling cohorts</p>
              <p className="text-sm text-[#374151] leading-relaxed mb-5">
                In 12–16 weeks, you won't just learn AI tools. You'll become the engineer companies deploy directly into client problems on day one. 95% placement. Real projects. No toy datasets.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="text-[10px] font-mono bg-[#FEF2F2] text-[#DC2626] px-2.5 py-1 rounded-full border border-[#FECACA]">Individual enrollment</span>
                <span className="text-[10px] font-mono bg-[#FEF2F2] text-[#DC2626] px-2.5 py-1 rounded-full border border-[#FECACA]">Rolling cohorts</span>
              </div>
              <button className={`w-full text-sm font-semibold py-2.5 px-4 rounded-lg transition-all duration-150 ${selected === 'individual' ? 'bg-[#DC2626] text-white' : 'bg-[#F3F4F6] text-[#374151] hover:bg-[#DC2626] hover:text-white'}`}>
                See My Path →
              </button>
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#E5E7EB] mx-6 mb-20" />

        {/* Demo request form */}
        <div className="px-6 pb-24">
          <DemoForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
