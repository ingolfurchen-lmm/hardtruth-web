import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { Marked } from './pages/Marked';
import { Settings } from './pages/Settings';
import { Appearance } from './pages/Appearance';
import { ContentVerification } from './pages/ContentVerification';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfService } from './pages/TermsOfService';
import { BottomNav } from './components/BottomNav';
import { useStore } from './store/useStore';
import { useEffect } from 'react';

function AppContent() {
  const { theme } = useStore();
  const location = useLocation();

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, [theme]);

  const isPublicPage = location.pathname.startsWith('/privacy') || location.pathname.startsWith('/terms');

  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/marked" element={<Marked />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/appearance" element={<Appearance />} />
        <Route path="/settings/verification" element={<ContentVerification />} />
        <Route path="/settings/privacy" element={<PrivacyPolicy />} />
        <Route path="/settings/terms" element={<TermsOfService />} />
        <Route path="/privacy" element={<PrivacyPolicy isPublic />} />
        <Route path="/terms" element={<TermsOfService isPublic />} />
      </Routes>
      {!isPublicPage && <BottomNav />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
