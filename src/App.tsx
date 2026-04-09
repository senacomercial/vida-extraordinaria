import { useEffect, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import { useAppStore } from './services/store';
import { getCurrentUser, getUserProfile } from './lib/supabase';
import './styles/globals.css';

// Lazy load other page components
const Shop = lazy(() => import('./pages/Shop'));
const Journal = lazy(() => import('./pages/Journal'));
const Identity = lazy(() => import('./pages/Identity'));
const Planning = lazy(() => import('./pages/Planning'));
const Mentor = lazy(() => import('./pages/Mentor'));
const Admin = lazy(() => import('./pages/Admin'));

// Loading fallback component
function PageLoader() {
  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-400">Carregando...</p>
      </div>
    </div>
  );
}

function App() {
  const { currentPage, setUser, setIsAuthenticated, setIsLoading } = useAppStore();

  // Initialize auth
  useEffect(() => {
    const initAuth = async () => {
      try {
        const currentUser = await getCurrentUser();

        if (currentUser) {
          // Get user profile from database
          const profile = await getUserProfile(currentUser.id);
          setUser(profile);
          setIsAuthenticated(true);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Auth error:', error);
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, [setUser, setIsAuthenticated, setIsLoading]);

  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        {currentPage === 'dashboard' && <Dashboard key="dashboard" />}
        {currentPage === 'planning' && (
          <Suspense fallback={<PageLoader />}>
            <Planning key="planning" />
          </Suspense>
        )}
        {currentPage === 'identity' && (
          <Suspense fallback={<PageLoader />}>
            <Identity key="identity" />
          </Suspense>
        )}
        {currentPage === 'journal' && (
          <Suspense fallback={<PageLoader />}>
            <Journal key="journal" />
          </Suspense>
        )}
        {currentPage === 'shop' && (
          <Suspense fallback={<PageLoader />}>
            <Shop key="shop" />
          </Suspense>
        )}
        {currentPage === 'mentor' && (
          <Suspense fallback={<PageLoader />}>
            <Mentor key="mentor" />
          </Suspense>
        )}
        {currentPage === 'admin' && (
          <Suspense fallback={<PageLoader />}>
            <Admin key="admin" />
          </Suspense>
        )}
      </AnimatePresence>
    </MainLayout>
  );
}

export default App;
