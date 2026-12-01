import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SimulationProvider } from './context/SimulationContext.jsx';
import HomePage from './pages/HomePage.jsx';
import SimulationPage from './pages/SimulationPage.jsx';
import BilanPage from './pages/BilanPage.jsx';
import PotionsPage from './pages/PotionsPage.jsx';
import ExperiencesPage from './pages/ExperiencesPage.jsx';
import ModerationPage from './pages/ModerationPage.jsx';

export default function App() {
  return (
    <SimulationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/simulation" element={<SimulationPage />} />
          <Route path="/bilan" element={<BilanPage />} />
          <Route path="/potions" element={<PotionsPage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/moderation" element={<ModerationPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SimulationProvider>
  );
}
