import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Processing } from './pages/Processing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { SearchLeads } from './pages/SearchLeads';
import { Results } from './pages/Results';
import { MyLeads } from './pages/MyLeads';
import { Analytics } from './pages/Analytics';
import { Exports } from './pages/Exports';
import { Settings } from './pages/Settings';
import { Billing } from './pages/Billing';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/processing" element={<Processing />} />
        
        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="search" element={<SearchLeads />} />
          <Route path="results" element={<Results />} />
          <Route path="leads" element={<MyLeads />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="exports" element={<Exports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="billing" element={<Billing />} />
        </Route>
      </Routes>
    </Router>
  );
}
