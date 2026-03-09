import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ImpactSimulators from '../components/ImpactSimulators';
import Footer from '../components/Footer';
import type { PersonaId, CalcResults } from '../types';

export default function CalculateImpact() {
  const saved = localStorage.getItem('tenx_persona') as PersonaId | null;
  const [persona] = useState<PersonaId | null>(saved);

  const handleResults = (r: CalcResults) => {
    localStorage.setItem('tenx_calc_results', JSON.stringify(r));
  };

  return (
    <div className="font-sans text-[#111827] bg-white min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-14">
        {!persona && (
          <div className="max-w-screen-xl mx-auto px-6 py-20 text-center">
            <p className="text-[#6B7280] text-lg mb-6">
              You haven't selected a persona yet. Tell us who you are first.
            </p>
            <Link
              to="/who-are-you"
              className="inline-flex items-center gap-2 bg-[#DC2626] text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#B91C1C] transition-colors"
            >
              Choose Your Lens →
            </Link>
          </div>
        )}

        {persona && (
          <>
            {/* Persona context bar */}
            <div className="border-b border-[#F3F4F6] bg-[#F9FAFB] px-6 py-3">
              <div className="max-w-screen-xl mx-auto flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#6B7280] uppercase tracking-wide">Viewing as:</span>
                  <span className="font-semibold text-sm text-[#111827] capitalize">
                    {persona === 'government' ? 'Government / DFI' : persona === 'enterprise' ? 'Enterprise & Tech' : 'Reseller / Partner'}
                  </span>
                </div>
                <Link to="/who-are-you" className="text-xs text-[#DC2626] hover:underline font-medium">
                  Change persona →
                </Link>
              </div>
            </div>

            <ImpactSimulators persona={persona} onResults={handleResults} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
