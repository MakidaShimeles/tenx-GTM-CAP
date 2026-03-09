import Navbar from '../components/Navbar';
import ImpactBrief from '../components/ImpactBrief';
import Footer from '../components/Footer';
import type { PersonaId, CalcResults } from '../types';

export default function ImpactBriefPage() {
  const savedPersona = localStorage.getItem('tenx_persona') as PersonaId | null;
  const savedResults = localStorage.getItem('tenx_calc_results');
  const results: CalcResults | null = savedResults ? JSON.parse(savedResults) as CalcResults : null;

  return (
    <div className="font-sans text-[#111827] bg-white min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-14">
        <ImpactBrief persona={savedPersona} results={results} />
      </main>
      <Footer />
    </div>
  );
}
