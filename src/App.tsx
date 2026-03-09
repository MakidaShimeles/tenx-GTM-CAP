import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainPage from './pages/MainPage';
import WhoAreYou from './pages/WhoAreYou';
import CalculateImpact from './pages/CalculateImpact';
import ImpactBriefPage from './pages/ImpactBriefPage';
import CareerPath from './pages/CareerPath';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/who-are-you" element={<WhoAreYou />} />
        <Route path="/calculate-impact" element={<CalculateImpact />} />
        <Route path="/impact-brief" element={<ImpactBriefPage />} />
        <Route path="/career-path" element={<CareerPath />} />
      </Routes>
    </BrowserRouter>
  );
}
