import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Button } from './components/ui/Button';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { PredictionFormPage } from './pages/PredictionFormPage';
import { PredictionResultsPage } from './pages/PredictionResultsPage';
import { AboutPage } from './pages/AboutPage';
import { AuthPage } from './pages/AuthPage';
import { AuthProvider } from './context/AuthContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="band band-light" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: 520 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 18,
            background: 'var(--indigo-50)',
            color: 'var(--indigo-600)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 20,
          }}
        >
          <Compass size={32} />
        </div>
        <h1 style={{ fontSize: '2.2rem', marginBottom: 12 }}>Page not found</h1>
        <p style={{ color: 'var(--text-light-secondary)', marginBottom: 26 }}>
          The page you looked for does not exist in this frontend preview. Head back home or jump
          straight to the analytics dashboard.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Button to="/" icon={ArrowLeft}>
            Back to Home
          </Button>
          <Link to="/dashboard" className="edu-btn edu-btn-secondary edu-btn-md">
            Open Dashboard
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <div className="app-shell">
        <ScrollToTop />
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/predict" element={<PredictionFormPage />} />
            <Route path="/results" element={<PredictionResultsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/signin" element={<AuthPage defaultMode="signin" />} />
            <Route path="/signup" element={<AuthPage defaultMode="signup" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
