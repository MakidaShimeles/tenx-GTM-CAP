import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProblemComparison from '../components/ProblemComparison';
import ProofLayer from '../components/ProofLayer';
import CompetitorAutopsy from '../components/CompetitorAutopsy';
import Footer from '../components/Footer';

export default function MainPage() {
  // Handle hash scrolling when navigated here from another page (e.g. /#problem)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.slice(1);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 150);
    }
  }, []);

  return (
    <div className="font-sans text-[#111827] bg-white">
      <Navbar />
      <main>
        <Hero />
        <ProblemComparison />
        <ProofLayer />
        <CompetitorAutopsy />
      </main>
      <Footer />
    </div>
  );
}
