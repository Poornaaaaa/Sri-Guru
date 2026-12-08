import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Loader } from './components/Loader';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { useTheme } from './hooks/useTheme';

// Lazy-loaded route pages for optimal bundle splitting
const Home = lazy(() => import('./pages/Home'));
const Packages = lazy(() => import('./pages/Packages'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Location = lazy(() => import('./pages/Location'));
const Contact = lazy(() => import('./pages/Contact'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function PageTransition({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
    >
      {children}
    </motion.main>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/packages"
          element={
            <PageTransition>
              <Packages />
            </PageTransition>
          }
        />
        <Route
          path="/gallery"
          element={
            <PageTransition>
              <Gallery />
            </PageTransition>
          }
        />
        <Route
          path="/location"
          element={
            <PageTransition>
              <Location />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <Contact />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [booting, setBooting] = useState(true);
  const { isDark, toggleTheme } = useTheme();
  const finishIntro = useCallback(() => setBooting(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Loader show={booting} onComplete={finishIntro} onSkip={finishIntro} />
        <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-charcoal dark:text-gray-100 transition-colors duration-300">
          <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
          <div className="flex-1">
            <Suspense
              fallback={
                <div className="min-h-[60vh] flex items-center justify-center pt-28">
                  <div className="w-10 h-10 rounded-full border-4 border-brand-tint border-t-brand-yellow animate-spin" />
                </div>
              }
            >
              <AnimatedRoutes />
            </Suspense>
          </div>
          <Footer />
          <WhatsAppFloat />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
