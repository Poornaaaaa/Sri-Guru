import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  MinusCircle,
  Clock,
  MapPin,
  Star,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { Button } from './Button';

function formatPrice(price, currency = 'INR') {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export function PackageModal({ pkg, initialTab = 'overview', onClose }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    travelers: '2',
    date: '',
    notes: '',
  });

  useEffect(() => {
    setSlideIdx(0);
    setSubmitted(false);
  }, [pkg]);

  useEffect(() => {
    if (!pkg) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [pkg, onClose]);

  if (!pkg) return null;

  const images = pkg.gallery?.length ? pkg.gallery : [pkg.image];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="package-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-package-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-gray-900 text-charcoal dark:text-gray-100 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative border border-transparent dark:border-gray-800"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close package details"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-brand-yellow text-charcoal flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Image Carousel */}
          <div className="relative h-64 sm:h-80 bg-brand-tint overflow-hidden rounded-t-3xl">
            <img
              src={images[slideIdx]}
              alt={`${pkg.title} highlight ${slideIdx + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/15 to-transparent" />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setSlideIdx((i) => (i - 1 + images.length) % images.length)
                  }
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-charcoal flex items-center justify-center shadow cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => setSlideIdx((i) => (i + 1) % images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-charcoal flex items-center justify-center shadow cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="absolute bottom-5 left-6 right-6 text-white">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-brand-yellow text-charcoal text-xs font-semibold">
                  {pkg.category}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  {pkg.duration}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-medium">
                  <Star className="w-3.5 h-3.5 fill-brand-yellow text-brand-yellow" />
                  {pkg.rating} ({pkg.reviews} reviews)
                </span>
              </div>
              <h2
                id="modal-package-title"
                className="font-heading font-bold text-2xl sm:text-3xl"
              >
                {pkg.title}
              </h2>
              <p className="text-sm text-white/90 flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-brand-yellow" />
                {pkg.destination}
              </p>
            </div>
          </div>

          {/* Content Grid */}
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left: Itinerary & Inclusions */}
            <div className="lg:col-span-3 space-y-8">
              <div>
                <h3 className="font-heading font-semibold text-lg text-charcoal dark:text-white mb-2">
                  Trip Overview
                </h3>
                <p className="text-sm sm:text-base text-muted dark:text-gray-300 leading-relaxed">
                  {pkg.summary}
                </p>
              </div>

              {/* Itinerary Timeline */}
              <div>
                <h3 className="font-heading font-semibold text-lg text-charcoal dark:text-white mb-4">
                  Day-by-Day Itinerary
                </h3>
                <ol className="relative border-l-2 border-brand-yellow/50 ml-3 space-y-5">
                  {pkg.itinerary.map((step, i) => (
                    <li key={i} className="pl-6 relative">
                      <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-brand-yellow border-2 border-white dark:border-gray-900 shadow" />
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-yellow-hover">
                        {step.day}
                      </span>
                      <h4 className="font-heading font-semibold text-charcoal dark:text-white text-sm sm:text-base">
                        {step.title}
                      </h4>
                      <p className="text-sm text-muted dark:text-gray-400 mt-0.5 leading-relaxed">
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-brand-tint/60 dark:bg-gray-800/70 border border-brand-yellow/25 dark:border-gray-700">
                  <h4 className="font-heading font-semibold text-sm text-charcoal dark:text-white mb-3">
                    What’s Included
                  </h4>
                  <ul className="space-y-2 text-sm text-charcoal dark:text-gray-200">
                    {pkg.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800">
                  <h4 className="font-heading font-semibold text-sm text-charcoal dark:text-white mb-3">
                    Exclusions
                  </h4>
                  <ul className="space-y-2 text-sm text-muted dark:text-gray-400">
                    {pkg.exclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <MinusCircle className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right: Price & Quick Enquiry Form */}
            <div className="lg:col-span-2">
              <div
                className={`p-5 rounded-3xl border sticky top-6 ${
                  initialTab === 'enquire'
                    ? 'bg-brand-tint/70 dark:bg-gray-800/90 border-brand-yellow'
                    : 'bg-brand-tint/40 dark:bg-gray-800/70 border-brand-yellow/40 dark:border-gray-700'
                }`}
              >
                <div className="pb-4 mb-4 border-b border-brand-yellow/30 dark:border-gray-700">
                  <span className="text-xs uppercase tracking-wider text-muted dark:text-gray-400 block">
                    Package Price
                  </span>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="font-heading font-bold text-3xl text-charcoal dark:text-white">
                      {formatPrice(pkg.price, pkg.currency)}
                    </span>
                    <span className="text-sm text-muted dark:text-gray-400">/ person</span>
                  </div>
                </div>

                {submitted ? (
                  <div className="py-6 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="font-heading font-bold text-charcoal dark:text-white">
                      Enquiry Received!
                    </h4>
                    <p className="text-sm text-muted dark:text-gray-300">
                      Our travel specialist will send a customized quote for{' '}
                      <strong className="text-charcoal dark:text-white">{pkg.title}</strong> within
                      2 hours.
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Note
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <h4 className="font-heading font-semibold text-base text-charcoal dark:text-white">
                      Request Custom Quote
                    </h4>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-gray-900 text-charcoal dark:text-gray-100 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-gray-900 text-charcoal dark:text-gray-100 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone / WhatsApp"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-gray-900 text-charcoal dark:text-gray-100 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="date"
                        aria-label="Preferred travel date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full px-3 py-2.5 text-sm bg-white dark:bg-gray-900 text-charcoal dark:text-gray-100 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-brand-yellow"
                      />
                      <input
                        type="number"
                        min="1"
                        max="30"
                        placeholder="Travelers"
                        aria-label="Number of travelers"
                        value={form.travelers}
                        onChange={(e) =>
                          setForm({ ...form, travelers: e.target.value })
                        }
                        className="w-full px-3 py-2.5 text-sm bg-white dark:bg-gray-900 text-charcoal dark:text-gray-100 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-brand-yellow"
                      />
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Any hotel or departure preferences?"
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-gray-900 text-charcoal dark:text-gray-100 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                    />
                    <Button type="submit" className="w-full justify-center">
                      <Send className="w-4 h-4" />
                      Enquire Now
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
