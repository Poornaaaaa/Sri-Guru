import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import logoImg from '../assets/sri-guru-logo.png';

const statusStages = [
  { threshold: 0, text: 'Packing your journey...' },
  { threshold: 35, text: 'Curating sunlit destinations...' },
  { threshold: 70, text: 'Mapping routes & stays...' },
  { threshold: 95, text: 'Ready for takeoff!' },
];

const INTRO_DURATION_MS = 3000;

export function Loader({ show = true, onComplete, onSkip }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!show) return;
    setProgress(0);

    const start = performance.now();
    let rafId;
    let done = false;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / INTRO_DURATION_MS) * 100));
      setProgress(pct);

      if (elapsed < INTRO_DURATION_MS) {
        rafId = requestAnimationFrame(tick);
      } else if (!done) {
        done = true;
        setProgress(100);
        if (onComplete) onComplete();
      }
    };

    rafId = requestAnimationFrame(tick);

    // Backup timeout in case tab is backgrounded and RAF pauses
    const fallbackTimer = setTimeout(() => {
      if (!done) {
        done = true;
        setProgress(100);
        if (onComplete) onComplete();
      }
    }, INTRO_DURATION_MS + 100);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(fallbackTimer);
    };
  }, [show, onComplete]);

  const activeStatus =
    [...statusStages].reverse().find((s) => progress >= s.threshold)?.text ||
    statusStages[0].text;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="global-intro-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -24,
            transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-soft-radial dark:bg-gray-950 px-6 overflow-hidden"
          role="status"
          aria-live="polite"
        >
          {/* Ambient floating yellow glow blobs */}
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-brand-yellow/20 blur-3xl animate-pulse"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-brand-tint dark:bg-brand-yellow/10 blur-3xl animate-pulse"
          />

          {/* Brand Logo Reveal */}
          <motion.img
            src={logoImg}
            alt={siteConfig.brandName}
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="h-20 sm:h-24 w-auto object-contain brightness-0 dark:brightness-100 relative z-10"
          />

          {/* Tagline Reveal */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-muted dark:text-gray-300 text-center relative z-10"
          >
            {siteConfig.tagline}
          </motion.p>

          {/* Prominent 5-Second Loading Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-10 w-72 sm:w-96 relative z-10"
          >
            {/* Plane riding along the top of the loading bar */}
            <div className="relative h-7 mb-1.5">
              <div
                className="absolute top-0 -translate-x-1/2 flex items-center justify-center w-7 h-7 rounded-full bg-yellow-gradient text-charcoal shadow-glow"
                style={{ left: `${Math.max(4, Math.min(96, progress))}%` }}
              >
                <Plane className="w-3.5 h-3.5 rotate-45" />
              </div>
            </div>

            {/* Progress Bar Track */}
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label="Loading Sri Guru Holidays"
              className="h-3 w-full rounded-full bg-gray-200/85 dark:bg-gray-800 p-0.5 overflow-hidden shadow-inner border border-gray-200/60 dark:border-gray-700"
            >
              <div
                className="h-full rounded-full bg-yellow-gradient relative overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-pulse" />
              </div>
            </div>

            {/* Status & Percentage */}
            <div className="mt-3 flex items-center justify-between text-xs font-medium text-muted dark:text-gray-400">
              <span>{activeStatus}</span>
              <span className="font-heading font-bold text-sm text-charcoal dark:text-brand-yellow tabular-nums">
                {progress}%
              </span>
            </div>
          </motion.div>

          {/* Accessible Skip Button */}
          {onSkip && (
            <button
              type="button"
              onClick={onSkip}
              className="mt-8 text-xs font-medium text-muted dark:text-gray-400 hover:text-charcoal dark:hover:text-white underline underline-offset-4 cursor-pointer relative z-10"
            >
              Skip intro
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
