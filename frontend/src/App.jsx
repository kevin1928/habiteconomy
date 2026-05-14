import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import Leaderboard from './pages/Leaderboard';
import HabitDetails from './pages/HabitDetails';
import Pricing from './pages/Pricing';
import CommunityHub from './pages/CommunityHub';
import PrivacyPolicy from './pages/Privacy';
import TermsOfService from './pages/Terms';
import Support from './pages/Support';
import CookiePolicy from './pages/Cookies';
import CaseStudies from './pages/CaseStudies';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';
import UserProfile from './pages/UserProfile';
import Analytics from './pages/Analytics';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/habit/:id" element={<HabitDetails />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/community" element={<CommunityHub />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/support" element={<Support />} />
        <Route path="/cookies" element={<CookiePolicy />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </Router>
  );
}

export default App;
