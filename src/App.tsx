import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Dashboard from './pages/Dashboard';
import SleepPage from './pages/SleepPage';
import HabitsPage from './pages/HabitsPage';
import NutritionPage from './pages/NutritionPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/sleep" element={<SleepPage />} />
          <Route path="/habits" element={<HabitsPage />} />
          <Route path="/nutrition" element={<NutritionPage />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
