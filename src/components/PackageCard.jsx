import { motion } from 'framer-motion';
import {
  Clock,
  Star,
  MapPin,
  Plane,
  Hotel,
  Utensils,
  Car,
  ArrowRight,
} from 'lucide-react';
import { BlurImage } from './BlurImage';
import { Button } from './Button';

function formatPrice(price, currency = 'INR') {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

const inclusionIconMap = [
  { match: /flight/i, icon: Plane, label: 'Flights' },
  { match: /hotel|villa|resort|camp|houseboat|haveli|suite/i, icon: Hotel, label: 'Stay' },
  { match: /breakfast|meal|dinner/i, icon: Utensils, label: 'Meals' },
  { match: /transfer|cab|suv|pass|ferry|speedboat/i, icon: Car, label: 'Transfers' },
];

export function PackageCard({ pkg, onViewDetails, onEnquire, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
      whileHover={{ y: -6, rotateX: 1.5, rotateY: -1.5 }}
      style={{ transformPerspective: 1000 }}
      className="group bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-soft hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col"
    >
      {/* Image Container with Hover Zoom */}
      <div className="relative h-56 overflow-hidden">
        <BlurImage
          src={pkg.image}
          alt={`${pkg.title} — ${pkg.destination}`}
          wrapperClassName="w-full h-full"
          className="group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />

        {/* Badge & Rating */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-brand-yellow text-charcoal text-xs font-semibold shadow-sm">
            {pkg.badge || pkg.category}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur text-xs font-semibold text-charcoal shadow-sm">
            <Star className="w-3.5 h-3.5 fill-brand-yellow text-brand-yellow" />
            {pkg.rating.toFixed(1)}
          </span>
        </div>

        {/* Duration pill */}
        <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur text-xs font-medium text-charcoal">
          <Clock className="w-3.5 h-3.5 text-brand-yellow-hover" />
          {pkg.duration}
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-xs font-medium text-muted dark:text-gray-400 mb-1.5">
          <MapPin className="w-3.5 h-3.5 text-brand-yellow-hover shrink-0" />
          <span className="truncate">{pkg.destination}</span>
        </div>

        <h3 className="font-heading font-bold text-lg text-charcoal dark:text-white leading-snug mb-2 group-hover:text-brand-yellow-hover transition-colors">
          {pkg.title}
        </h3>

        <p className="text-sm text-muted dark:text-gray-400 line-clamp-2 mb-4">{pkg.summary}</p>

        {/* Inclusion Icons Strip */}
        <div className="flex flex-wrap gap-2 mb-5">
          {inclusionIconMap.map(({ match, icon: Icon, label }) => {
            const has = pkg.inclusions.some((inc) => match.test(inc));
            if (!has) return null;
            return (
              <span
                key={label}
                title={label}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-brand-tint/80 dark:bg-gray-800 text-xs font-medium text-charcoal dark:text-gray-200"
              >
                <Icon className="w-3.5 h-3.5 text-brand-yellow-hover" />
                {label}
              </span>
            );
          })}
        </div>

        {/* Price + Actions */}
        <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800 flex items-end justify-between gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-muted dark:text-gray-400 block">
              Starting from
            </span>
            <span className="font-heading font-bold text-xl text-charcoal dark:text-white">
              {formatPrice(pkg.price, pkg.currency)}
            </span>
            <span className="text-xs text-muted dark:text-gray-400"> / person</span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onViewDetails(pkg)}
              aria-label={`View details for ${pkg.title}`}
            >
              View Details
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => onEnquire(pkg)}
              aria-label={`Enquire about ${pkg.title}`}
            >
              Enquire
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
