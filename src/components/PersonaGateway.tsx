import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { PersonaId } from '../types';

const PERSONAS = [
  {
    id: 'government' as PersonaId,
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="28" width="28" height="2" rx="1" fill="currentColor" opacity="0.4" />
        <rect x="7" y="12" width="3" height="16" rx="1" fill="currentColor" />
        <rect x="12.5" y="12" width="3" height="16" rx="1" fill="currentColor" />
        <rect x="18" y="12" width="3" height="16" rx="1" fill="currentColor" />
        <rect x="23.5" y="12" width="3" height="16" rx="1" fill="currentColor" />
        <path d="M16 2L4 10h24L16 2z" fill="currentColor" />
        <rect x="4" y="10" width="24" height="2" rx="1" fill="currentColor" opacity="0.5" />
      </svg>
    ),
    title: 'Government & DFI',
    subtitle: 'Ministries · Development Finance Institutions · MDAs',
    hook: 'Convert national coding programs into internationally employed AI engineers — with full donor-ready impact reporting.',
    dealSize: '$500K – $5M',
    salesCycle: '6–18 months',
    examples: 'Ministry of ICT · World Bank · Mastercard Foundation · AfDB · USAID',
    ctaLabel: 'Calculate My Impact →',
  },
  {
    id: 'enterprise' as PersonaId,
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="5" y="4" width="22" height="26" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <rect x="10" y="9" width="4" height="4" rx="1" fill="currentColor" opacity="0.5" />
        <rect x="18" y="9" width="4" height="4" rx="1" fill="currentColor" opacity="0.5" />
        <rect x="10" y="17" width="4" height="4" rx="1" fill="currentColor" opacity="0.5" />
        <rect x="18" y="17" width="4" height="4" rx="1" fill="currentColor" opacity="0.5" />
        <rect x="13" y="24" width="6" height="6" rx="1" fill="currentColor" />
      </svg>
    ),
    title: 'Enterprise & Tech Companies',
    subtitle: 'CDOs · CHROs · L&D Leaders',
    hook: "Stop paying $15K+ per AI engineer hire. Get pre-vetted, job-ready talent at 40% lower total acquisition cost — with ESG impact reporting built in.",
    dealSize: '$50K – $500K',
    salesCycle: '1–3 months',
    examples: 'Africa-operating tech firms · FinTechs · Global companies with Africa DEI mandates',
    ctaLabel: 'Calculate My Impact →',
  },
  {
    id: 'reseller' as PersonaId,
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="10" cy="10" r="5" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle cx="22" cy="10" r="5" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M4 28c0-4 3-6 6-6h12c3 0 6 2 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M13 12l2 2 4-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Reseller / White-Label Partner',
    subtitle: 'Training Providers · Universities · Regional Tech Hubs',
    hook: 'License the Tenx CAP platform under your brand. Build your own talent pipeline business with 1.8x wholesale markup and zero infrastructure overhead.',
    dealSize: 'Flexible TCU bundles',
    salesCycle: 'Immediate to 3 months',
    examples: 'Training providers · Universities · NGOs · Regional tech hubs',
    ctaLabel: 'Calculate My Impact →',
  },
];

interface Props {
  persona: PersonaId | null;
  setPersona: (p: PersonaId) => void;
}

export default function PersonaGateway({ persona, setPersona }: Props) {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true, margin: '-80px' });

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const handleSelect = (id: PersonaId) => {
    setPersona(id);
    setTimeout(() => scrollTo('calculators'), 80);
  };

  return (
    <section id="persona" className="bg-[#FEF2F2] py-24 px-6">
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
            Who Are You?
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#111827] leading-tight max-w-xl">
            Your outcome depends on your context. Tell us yours.
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {PERSONAS.map((p, i) => {
            const isActive = persona === p.id;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.55 }}
                onClick={() => handleSelect(p.id)}
                className={`relative cursor-pointer rounded-2xl border-2 p-7 transition-all duration-200 interactive ${
                  isActive
                    ? 'border-[#DC2626] bg-white shadow-md'
                    : 'border-[#E5E7EB] bg-white hover:border-[#DC2626]'
                }`}
              >
                {isActive && (
                  <span className="absolute top-4 right-4 w-5 h-5 rounded-full bg-[#DC2626] flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors ${isActive ? 'bg-[#DC2626] text-white' : 'bg-[#F3F4F6] text-[#6B7280]'}`}>
                  {p.icon}
                </div>

                <h3 className="font-display text-xl font-bold text-[#111827] mb-1">{p.title}</h3>
                <p className="text-xs text-[#6B7280] font-mono mb-4">{p.subtitle}</p>
                <p className="text-sm text-[#374151] leading-relaxed mb-5">{p.hook}</p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-5">
                  <span className="text-[10px] font-mono bg-[#F3F4F6] text-[#374151] px-2.5 py-1 rounded-full">
                    Deal: {p.dealSize}
                  </span>
                  <span className="text-[10px] font-mono bg-[#F3F4F6] text-[#374151] px-2.5 py-1 rounded-full">
                    Cycle: {p.salesCycle}
                  </span>
                </div>

                <p className="text-[10px] text-[#9CA3AF] leading-relaxed mb-5">{p.examples}</p>

                <button
                  className={`w-full text-sm font-semibold py-2.5 px-4 rounded-lg transition-all duration-150 ${
                    isActive
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-[#F3F4F6] text-[#374151] hover:bg-[#DC2626] hover:text-white'
                  }`}
                >
                  {p.ctaLabel}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
