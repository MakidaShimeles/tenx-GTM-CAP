import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const BASE = 8_500_000_000_000;
const PER_SECOND = 270_000;

export default function Hero() {
  const startRef = useRef(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const navigate = useNavigate();

  // Always running — never resets, even when user scrolls away
  useEffect(() => {
    const id = setInterval(() => {
      setElapsed((Date.now() - startRef.current) / 1000);
    }, 100);
    return () => clearInterval(id);
  }, []);

  const total = Math.floor(BASE + elapsed * PER_SECOND);
  const totalStr = total.toString();
  // Stable prefix: first 4 digits "8500" → "$8,500,"
  // Ticking suffix: last 9 digits → "XXX,XXX,XXX"
  const stable = '$8,500,';
  const tickingRaw = totalStr.slice(4); // 9 digits
  const ticking = tickingRaw.replace(/(\d{3})(\d{3})(\d{3})/, '$1,$2,$3');


  return (
    <section id="hero" className="relative min-h-screen bg-white flex flex-col justify-center pt-14">
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#F3F4F6 1px, transparent 1px), linear-gradient(90deg, #F3F4F6 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          opacity: 0.4,
        }}
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <span className="block w-10 h-[2px] bg-[#DC2626]" />
            <span className="font-mono text-xs text-[#DC2626] tracking-[0.15em] uppercase">
              Career Acceleration Platform
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[1.05] tracking-tight text-[#111827] mb-4">
            The world doesn't need
            <br />
            another LMS.
          </h1>
          <p className="font-display text-3xl md:text-4xl font-semibold text-[#DC2626] mb-8 leading-tight">
            It needs a Career Acceleration Platform.
          </p>

          {/* Body */}
          <p className="text-[#6B7280] text-lg leading-relaxed max-w-[600px] mb-12">
            Tenx is the only platform that takes a learner from foundational coding to an
            internationally employed AI engineer — with full-pipeline traceability, AI-powered
            grading, and guaranteed outcomes. Not a course. Not a bootcamp. Not a recruiter.{' '}
            <strong className="text-[#111827]">Infrastructure.</strong>
          </p>

          {/* Live counter */}
          <div className="mb-12">
            <p className="font-mono text-xs text-[#6B7280] tracking-wide uppercase mb-3">
              Estimated cost of the global AI talent gap accumulating right now:
            </p>
            <div className="flex items-baseline gap-0 flex-wrap">
              <span className="font-mono text-3xl md:text-5xl font-semibold text-[#111827] tabular-nums">
                {stable}
              </span>
              <span className="font-mono text-3xl md:text-5xl font-bold text-[#DC2626] tabular-nums">
                {ticking}
              </span>
            </div>
            <p className="font-mono text-[10px] text-[#9CA3AF] mt-2 tracking-widest uppercase">
              +$270,000 every second · Source: World Economic Forum estimate
            </p>
          </div>

          {/* CTA */}
          <button
            onClick={() => navigate('/who-are-you')}
            className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold text-base px-8 py-4 rounded interactive"
          >
            See What Tenx Means For You
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] text-[#9CA3AF] tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
            <path d="M8 2v16M2 12l6 6 6-6" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
