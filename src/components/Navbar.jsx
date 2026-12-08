import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Button } from './Button';
import logoImg from '../assets/sri-guru-logo.png';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/packages', label: 'Packages' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar({ isDark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-2' : 'py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Main navigation"
          className={`glass-nav rounded-2xl border transition-all duration-300 flex items-center justify-between px-4 sm:px-6 ${
            scrolled
              ? 'py-2 border-gray-200/80 dark:border-gray-800 shadow-soft'
              : 'py-2.5 border-white/60 dark:border-gray-800/80 shadow-sm'
          }`}
        >
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded-xl shrink-0"
            aria-label={`${siteConfig.brandName} Home`}
          >
            <img
              src={logoImg}
              alt={`${siteConfig.brandName} — ${siteConfig.tagline}`}
              className={`w-auto object-contain transition-all duration-300 brightness-0 dark:brightness-100 dark:drop-shadow-[0_2px_6px_rgba(255,193,7,0.18)] group-hover:scale-[1.03] ${
                scrolled ? 'h-10 sm:h-11' : 'h-11 sm:h-13'
              }`}
            />
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative px-4 py-2 rounded-xl text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow ${
                      isActive
                        ? 'text-charcoal dark:text-brand-yellow font-semibold bg-brand-tint dark:bg-brand-yellow/15'
                        : 'text-muted dark:text-gray-300 hover:text-charcoal dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800/70'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right Controls: Book Now + Dark Mode Toggle + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Button
              to="/contact"
              size="sm"
              className="hidden sm:inline-flex rounded-xl"
            >
              Book Now
            </Button>

            {/* Dark Mode Toggle (Top Right Corner) */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl bg-brand-tint/80 dark:bg-gray-800 border border-brand-yellow/35 dark:border-gray-700 text-charcoal dark:text-brand-yellow hover:bg-brand-yellow hover:text-charcoal dark:hover:bg-gray-700 transition-colors flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
            >
              {isDark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-xl text-charcoal dark:text-gray-100 hover:bg-brand-tint dark:hover:bg-gray-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-2 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg rounded-2xl border border-gray-100 dark:border-gray-800 shadow-soft p-4"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-brand-tint dark:bg-brand-yellow/15 text-charcoal dark:text-brand-yellow font-semibold'
                            : 'text-muted dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-charcoal dark:hover:text-white'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                <Button to="/contact" className="w-full justify-center">
                  Book Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
