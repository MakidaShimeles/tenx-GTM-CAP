const NAV_LINKS = [
  { label: 'Overview',              id: 'hero' },
  { label: 'The Problem',           id: 'problem' },
  { label: 'Our Proof',             id: 'proof' },
  { label: 'vs. Competition',       id: 'competition' },
  { label: 'Who Are You?',          id: 'persona' },
  { label: 'Calculate Your Impact', id: 'calculators' },
  { label: 'Your Impact Brief',     id: 'brief' },
];

export default function Footer() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="border-t-4 border-[#DC2626] bg-white py-10 px-6">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Left */}
          <div>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="font-display font-bold text-xl text-[#DC2626]">tenx</span>
              <sup className="text-[10px] font-mono text-[#6B7280] uppercase tracking-widest">CAP</sup>
            </div>
            <p className="text-sm text-[#6B7280] leading-relaxed max-w-[240px]">
              tenx by 10 Academy — Career Acceleration Platform
            </p>
          </div>

          {/* Center nav */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
            {NAV_LINKS.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="text-xs text-[#6B7280] hover:text-[#DC2626] transition-colors"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Right */}
          <div className="md:text-right">
            <p className="text-xs font-mono text-[#9CA3AF]">
              © 2026 Tenx. Confidential — B2B Sales Tool.
            </p>
            <p className="text-xs text-[#9CA3AF] mt-1">Not for public distribution.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
