import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const SCROLL_ITEMS = [
  { label: 'The Problem We Solve', id: 'problem' },
  { label: 'Our Proof',            id: 'proof' },
  { label: 'vs. The Competition',  id: 'competition' },
];

const BUSINESS_CASE_ITEMS = [
  { label: 'Run the Numbers', path: '/calculate-impact' },
  { label: 'Impact Brief',    path: '/impact-brief' },
];

export default function Navbar() {
  const [active, setActive] = useState('problem');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isMain = location.pathname === '/';

  const isBusinessCaseActive = BUSINESS_CASE_ITEMS.some(i => location.pathname === i.path);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isMain) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (vis) setActive(vis.target.id);
      },
      { threshold: 0.25, rootMargin: '-60px 0px 0px 0px' },
    );
    SCROLL_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isMain]);

  // Close dropdown when clicking outside (mobile)
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleScrollItem = (id: string) => {
    if (isMain) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 250);
    }
    setMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-200 ${scrolled ? 'shadow-sm' : ''}`}>
      <nav className="max-w-screen-xl mx-auto px-6 h-14 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link to="/" className="flex items-baseline gap-1 flex-shrink-0">
          <span className="font-display font-bold text-xl text-[#DC2626] tracking-tight">tenx</span>
          <sup className="text-[10px] font-mono text-[#6B7280] font-medium tracking-widest uppercase">CAP</sup>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
          {SCROLL_ITEMS.map(({ label, id }) => (
            <li key={id}>
              <button
                onClick={() => handleScrollItem(id)}
                className={`relative px-3 py-1.5 text-sm font-medium transition-all duration-150 rounded ${
                  isMain && active === id ? 'text-[#DC2626]' : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                {label}
                {isMain && active === id && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#DC2626] rounded-full" />
                )}
              </button>
            </li>
          ))}

          <li aria-hidden><span className="mx-1 h-4 w-px bg-[#E5E7EB] inline-block align-middle" /></li>

          {/* Find Your Fit */}
          <li>
            <Link
              to="/who-are-you"
              className={`relative px-3 py-1.5 text-sm font-medium transition-all duration-150 rounded ${
                location.pathname === '/who-are-you' ? 'text-[#DC2626]' : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              Find Your Fit
              {location.pathname === '/who-are-you' && (
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#DC2626] rounded-full" />
              )}
            </Link>
          </li>

          {/* Your Business Case dropdown */}
          <li
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              className={`relative px-3 py-1.5 text-sm font-medium transition-all duration-150 rounded flex items-center gap-1 ${
                isBusinessCaseActive ? 'text-[#DC2626]' : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              Your Business Case
              <ChevronDown
                size={13}
                className={`transition-transform duration-150 ${dropdownOpen ? 'rotate-180' : ''}`}
              />
              {isBusinessCaseActive && (
                <span className="absolute bottom-0 left-3 right-8 h-[2px] bg-[#DC2626] rounded-full" />
              )}
            </button>

            {dropdownOpen && (
              <div className="absolute top-full left-0 mt-0.5 w-44 bg-white border border-[#E5E7EB] rounded-lg shadow-md overflow-hidden z-10">
                {BUSINESS_CASE_ITEMS.map(({ label, path }) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setDropdownOpen(false)}
                    className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                      location.pathname === path
                        ? 'bg-[#DC2626] text-white'
                        : 'text-[#111827] hover:bg-[#DC2626] hover:text-white'
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </li>
        </ul>

        {/* Desktop CTA */}
        <Link
          to="/impact-brief"
          className="hidden lg:flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold px-4 py-2 rounded transition-all duration-150 interactive flex-shrink-0"
        >
          Get Your Impact Brief
        </Link>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(o => !o)} className="lg:hidden p-2 text-[#111827]" aria-label="Toggle menu">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            {menuOpen ? (
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#F3F4F6] bg-white px-6 pb-4">
          <p className="text-[10px] font-mono text-[#9CA3AF] uppercase tracking-widest pt-3 pb-1">Sections</p>
          {SCROLL_ITEMS.map(({ label, id }) => (
            <button key={id} onClick={() => handleScrollItem(id)}
              className={`block w-full text-left py-2.5 text-sm border-b border-[#F9FAFB] ${isMain && active === id ? 'text-[#DC2626] font-semibold' : 'text-[#6B7280]'}`}>
              {label}
            </button>
          ))}
          <p className="text-[10px] font-mono text-[#9CA3AF] uppercase tracking-widest pt-4 pb-1">Pages</p>
          <Link to="/who-are-you" onClick={() => setMenuOpen(false)}
            className={`block py-2.5 text-sm border-b border-[#F9FAFB] ${location.pathname === '/who-are-you' ? 'text-[#DC2626] font-semibold' : 'text-[#6B7280]'}`}>
            Find Your Fit
          </Link>

          {/* Your Business Case expandable */}
          <button
            onClick={() => setMobileDropdownOpen(o => !o)}
            className={`flex items-center justify-between w-full py-2.5 text-sm border-b border-[#F9FAFB] ${isBusinessCaseActive ? 'text-[#DC2626] font-semibold' : 'text-[#6B7280]'}`}
          >
            Your Business Case
            <ChevronDown size={13} className={`transition-transform duration-150 ${mobileDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          {mobileDropdownOpen && (
            <>
              {BUSINESS_CASE_ITEMS.map(({ label, path }) => (
                <Link key={path} to={path} onClick={() => { setMenuOpen(false); setMobileDropdownOpen(false); }}
                  className={`block py-2.5 pl-4 text-sm border-b border-[#F9FAFB] ${location.pathname === path ? 'text-[#DC2626] font-semibold' : 'text-[#6B7280]'}`}>
                  {label}
                </Link>
              ))}
            </>
          )}

          <Link to="/impact-brief" onClick={() => setMenuOpen(false)}
            className="mt-3 block w-full bg-[#DC2626] text-white text-sm font-semibold py-3 rounded text-center">
            Get Your Impact Brief
          </Link>
        </div>
      )}
    </header>
  );
}
