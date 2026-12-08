import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import packagesData from '../data/packages.json';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { PackageCard } from '../components/PackageCard';
import { PackageModal } from '../components/PackageModal';
import { FloatingBlobs } from '../components/FloatingBlobs';

const categories = [
  'All',
  'Domestic',
  'International',
  'Honeymoon',
  'Adventure',
  'Family',
];

export default function Packages() {
  usePageMeta(
    'Travel Packages',
    'Browse domestic, international, honeymoon, adventure, and family travel packages crafted for unforgettable experiences.'
  );

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [modalTab, setModalTab] = useState('overview');

  const filteredPackages = useMemo(() => {
    return packagesData.filter((pkg) => {
      const matchesCategory =
        activeCategory === 'All' ||
        pkg.category === activeCategory ||
        (pkg.tags && pkg.tags.includes(activeCategory));

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.destination.toLowerCase().includes(q) ||
        pkg.summary.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const openModal = (pkg, tab = 'overview') => {
    setModalTab(tab);
    setSelectedPkg(pkg);
  };

  return (
    <div className="relative pt-28 pb-24 min-h-screen bg-soft-radial overflow-hidden">
      <FloatingBlobs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated Collection"
          title="Explore Our Travel Packages"
          subtitle="Filter by travel style or search your dream destination. Every itinerary can be personalized to your schedule."
        />

        {/* Filter & Search Bar */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur rounded-3xl border border-gray-100 dark:border-gray-800 shadow-soft p-4 sm:p-5 mb-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Animated Category Pills */}
          <div
            role="tablist"
            aria-label="Filter packages by category"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-charcoal'
                      : 'text-muted dark:text-gray-300 hover:text-charcoal dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="packageFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-brand-yellow rounded-xl -z-0 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-muted dark:text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <label htmlFor="package-search" className="sr-only">
              Search packages
            </label>
            <input
              id="package-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Bali, Kerala, Swiss..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-charcoal dark:text-gray-100 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
            />
          </div>
        </div>

        {/* Packages Grid */}
        {filteredPackages.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-soft">
            <SlidersHorizontal className="w-10 h-10 text-brand-yellow mx-auto mb-3" />
            <h3 className="font-heading font-bold text-xl text-charcoal dark:text-white">
              No matching packages found
            </h3>
            <p className="text-sm text-muted dark:text-gray-400 mt-1">
              Try another category or clear your search filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 rounded-xl bg-brand-yellow font-semibold text-sm text-charcoal cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredPackages.map((pkg, idx) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  index={idx}
                  onViewDetails={(p) => openModal(p, 'overview')}
                  onEnquire={(p) => openModal(p, 'enquire')}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <PackageModal
        pkg={selectedPkg}
        initialTab={modalTab}
        onClose={() => setSelectedPkg(null)}
      />
    </div>
  );
}
