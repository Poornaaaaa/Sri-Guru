import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Expand, MapPin } from 'lucide-react';
import galleryData from '../data/gallery.json';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { FloatingBlobs } from '../components/FloatingBlobs';
import { BlurImage } from '../components/BlurImage';
import { Lightbox } from '../components/Lightbox';
import { GalleryCarousel3D } from '../components/three/GalleryCarousel3D';

const categories = ['All', 'Beaches', 'Mountains', 'Nature', 'Heritage', 'Cityscapes'];

const aspectHeights = {
  tall: 'h-80 sm:h-96',
  wide: 'h-56 sm:h-64',
  square: 'h-64 sm:h-72',
};

export default function Gallery() {
  usePageMeta(
    'Travel Gallery',
    'Browse sunlit moments from our travelers across beaches, mountain passes, heritage palaces, and vibrant cities.'
  );

  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return galleryData;
    return galleryData.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="relative pt-28 pb-24 min-h-screen bg-soft-radial overflow-hidden">
      <FloatingBlobs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visual Postcards"
          title="Moments Captured Around the World"
          subtitle="Click any photograph to open our fullscreen gallery with keyboard navigation and mobile swipe."
        />

        {/* 3D Rotating Showcase */}
        <div className="mb-12">
          <GalleryCarousel3D />
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'text-charcoal'
                    : 'text-muted dark:text-gray-300 hover:text-charcoal dark:hover:text-white bg-white/80 dark:bg-gray-900 border border-gray-100 dark:border-gray-800'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="galleryCategoryPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-brand-yellow rounded-xl -z-0 shadow-xs"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2) }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full text-left break-inside-avoid rounded-3xl overflow-hidden bg-white dark:bg-gray-900 shadow-soft hover:shadow-xl transition-shadow cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
            >
              <BlurImage
                src={item.src}
                alt={item.alt || item.title}
                wrapperClassName={`w-full ${aspectHeights[item.aspect] || 'h-72'}`}
                className="group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-charcoal flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                <Expand className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-brand-yellow text-charcoal text-[11px] font-semibold mb-1.5">
                  {item.category}
                </span>
                <h3 className="font-heading font-bold text-base sm:text-lg leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-white/80 inline-flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-brand-yellow" />
                  {item.location}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <Lightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
