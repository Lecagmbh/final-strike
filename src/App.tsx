import { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import CinematicIntro from './components/CinematicIntro';

// Lazy load pages
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const WorldSelect = lazy(() => import('./pages/WorldSelect'));
const NationCreate = lazy(() => import('./pages/NationCreate'));
const Dashboard = lazy(() => import('./pages/Dashboard'));

// Loading fallback
const Loading = () => (
  <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a' }}>
    <div style={{ textAlign: 'center' }}>
      <h1 style={{ fontFamily: 'Orbitron', fontSize: 32, background: 'linear-gradient(180deg, #fff, #22c55e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        FINAL STRIKE
      </h1>
      <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: 20, letterSpacing: 4, fontSize: 12 }}>LOADING...</p>
    </div>
  </div>
);

// Protected route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = useAuthStore((s) => s.token);
  const isLoading = useAuthStore((s) => s.isLoading);
  
  if (isLoading) return <Loading />;
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

// Intro wrapper - shows intro on every page load
function IntroWrapper({ children }: { children: React.ReactNode }) {
  const [showIntro, setShowIntro] = useState(true);
  const location = useLocation();
  const token = useAuthStore((s) => s.token);

  // Reset intro on route change (optional - remove if you want intro only once)
  useEffect(() => {
    // Only show intro on public pages (login/register) or first visit
    const isPublicPage = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/';
    if (!isPublicPage && token) {
      setShowIntro(false);
    }
  }, [location.pathname, token]);

  if (showIntro) {
    return <CinematicIntro onComplete={() => setShowIntro(false)} />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <IntroWrapper>
        <Suspense fallback={<Loading />}>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected routes */}
            <Route path="/worlds" element={<ProtectedRoute><WorldSelect /></ProtectedRoute>} />
            <Route path="/world/:worldId/nation" element={<ProtectedRoute><NationCreate /></ProtectedRoute>} />
            <Route path="/world/:worldId" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Suspense>
      </IntroWrapper>
    </BrowserRouter>
  );
}
