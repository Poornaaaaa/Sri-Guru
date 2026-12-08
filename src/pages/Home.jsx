import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Sparkles,
  ShieldCheck,
  Headphones,
  Award,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  Plane,
  Sun,
  GraduationCap,
  Heart,
  Globe2,
  Users,
  Car,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import packagesData from '../data/packages.json';
import { usePageMeta } from '../hooks/usePageMeta';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { HeroTravelScene } from '../components/three/HeroTravelScene';
import { FloatingBlobs } from '../components/FloatingBlobs';
import { SectionHeading } from '../components/SectionHeading';
import { PackageCard } from '../components/PackageCard';
import { PackageModal } from '../components/PackageModal';
import { Button } from '../components/Button';
import { BlurImage } from '../components/BlurImage';

const whyChooseItems = [
  {
    icon: Sparkles,
    title: 'Tailored Itineraries',
    desc: 'Every route is custom-paced around your travel style—never cookie-cutter checklists.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Pricing',
    desc: 'Clear inclusions upfront with zero surprise surcharges or hidden local fees.',
  },
  {
    icon: Headphones,
    title: '24/7 Trip Concierge',
    desc: 'Dedicated WhatsApp and phone support from airport pickup until you land back home.',
  },
  {
    icon: Award,
    title: 'Handpicked Stays',
    desc: 'Vetted boutique resorts, heritage havelis, and scenic villas tested by our own team.',
  },
];

const popularDestinations = [
  {
    name: 'Bali, Indonesia',
    tag: 'Island Villas',
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Swiss Alps',
    tag: 'Scenic Rail',
    image:
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Kerala Backwaters',
    tag: 'Houseboats',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Santorini, Greece',
    tag: 'Caldera Sunsets',
    image:
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Ladakh, India',
    tag: 'High Passes',
    image:
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Maldives Atolls',
    tag: 'Overwater Bliss',
    image:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=700&q=80',
  },
];

const testimonials = [
  {
    name: 'Ananya & Rohan Mehta',
    trip: 'Bali Sunlit Island Retreat',
    rating: 5,
    quote:
      'From our private pool villa in Ubud to the Uluwatu sunset drive, every pickup was right on time. Zero stress—just pure holiday magic.',
  },
  {
    name: 'Vikramaditya Nair',
    trip: 'Swiss Alps & Scenic Rail Escape',
    rating: 5,
    quote:
      'Our parents and kids both loved the pace. Having the Swiss Travel Pass and seat reservations sorted in advance saved hours.',
  },
  {
    name: 'Priya Sharma',
    trip: 'Kerala Backwaters & Misty Hills',
    rating: 5,
    quote:
      'The houseboat food and Munnar boutique resort exceeded expectations. Whenever we pinged WhatsApp, we got an answer in minutes.',
  },
];

const stats = [
  { target: 12500, suffix: '+', label: 'Happy Travelers' },
  { target: 85, suffix: '+', label: 'Curated Destinations' },
  { target: 14, suffix: '+', label: 'Years of Experience' },
  { target: 98, suffix: '%', label: 'Repeat & Referral Rate' },
];

function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const { prefersReducedMotion } = useDeviceCapabilities();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    let startTime = null;
    const duration = 1400;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [inView, target, prefersReducedMotion]);

  return (
    <span ref={ref} className="font-heading font-extrabold text-3xl sm:text-4xl text-charcoal dark:text-white">
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function Home() {
  usePageMeta(
    'Home',
    `${siteConfig.brandName} — ${siteConfig.tagline}. Discover curated domestic & international travel packages.`
  );

  const { prefersReducedMotion } = useDeviceCapabilities();
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [modalTab, setModalTab] = useState('overview');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Auto-play testimonials
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const featuredPackages = packagesData.filter((p) => p.featured).slice(0, 3);

  const openModal = (pkg, tab = 'overview') => {
    setModalTab(tab);
    setSelectedPkg(pkg);
  };

  return (
    <div className="relative overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-28 pb-16 lg:pt-32 lg:pb-24 bg-soft-radial">
        <FloatingBlobs />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-tint dark:bg-brand-yellow/15 border border-brand-yellow/40 text-xs font-semibold text-charcoal dark:text-brand-yellow mb-6 shadow-xs"
            >
              <Sun className="w-4 h-4 text-brand-yellow-hover" />
              <span>{siteConfig.tagline}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-charcoal dark:text-white tracking-tight leading-[1.12]"
            >
              Travel Light.{' '}
              <span className="relative inline-block">
                <span className="relative z-10">Collect Sunlit</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1.5 left-0 right-0 h-3.5 bg-brand-yellow/45 dark:bg-brand-yellow/35 -z-0 rounded-full"
                />
              </span>{' '}
              Memories.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-5 text-base sm:text-lg text-muted dark:text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              {siteConfig.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <Button to="/packages" size="lg">
                Explore Packages
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/contact" variant="secondary" size="lg">
                Plan a Custom Trip
              </Button>
            </motion.div>

            {/* Quick trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-muted dark:text-gray-400"
            >
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-brand-yellow text-brand-yellow" />
                <strong className="text-charcoal dark:text-white">4.9/5</strong> traveler rating
              </div>
              <span className="hidden sm:inline text-gray-300 dark:text-gray-700">•</span>
              <div>100% customizable departures</div>
            </motion.div>
          </div>

          {/* Right Interactive 3D Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <HeroTravelScene />
          </motion.div>
        </div>
      </section>

      {/* 2. OUR SERVICES & WHY CHOOSE US */}
      <section className="py-20 bg-white dark:bg-gray-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Everything You Need for Every Mile"
            subtitle="From student excursions and romantic honeymoons to family holidays and chauffeur-driven vehicle rentals from Mangalore."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-20">
            {siteConfig.services.map((service, idx) => {
              const serviceIcons = [GraduationCap, Heart, Globe2, Users, Car];
              const Icon = serviceIcons[idx % serviceIcons.length];
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ y: -6 }}
                  className="p-6 rounded-3xl bg-brand-tint/45 dark:bg-gray-900 border border-brand-yellow/30 dark:border-gray-800 hover:border-brand-yellow hover:bg-white dark:hover:bg-gray-800/80 shadow-xs hover:shadow-soft transition-all flex flex-col"
                >
                  <div className="w-11 h-11 rounded-2xl bg-brand-yellow text-charcoal flex items-center justify-center mb-4 shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-charcoal dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted dark:text-gray-400 leading-relaxed">
                    {service.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <SectionHeading
            eyebrow="Why Choose Us"
            title="Crafted for Peace of Mind"
            subtitle="Every itinerary blends seamless logistics with warm personal attention so you simply enjoy the journey."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -8 }}
                  className="p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-soft hover:border-brand-yellow/60 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-tint dark:bg-gray-800 text-charcoal dark:text-brand-yellow flex items-center justify-center mb-5 shadow-xs">
                    <Icon className="w-6 h-6 text-brand-yellow-hover" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-charcoal dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted dark:text-gray-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PACKAGES */}
      <section className="py-20 bg-brand-tint/40 dark:bg-gray-900/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              align="left"
              eyebrow="Featured Escapes"
              title="Most-Loved Holiday Packages"
              subtitle="Handpicked bestsellers ready to customize for couples, families, and explorers."
              className="mb-0"
            />
            <Button to="/packages" variant="secondary" className="self-start md:self-auto">
              View All Packages
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredPackages.map((pkg, idx) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                index={idx}
                onViewDetails={(p) => openModal(p, 'overview')}
                onEnquire={(p) => openModal(p, 'enquire')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. POPULAR DESTINATIONS MARQUEE / DRAG STRIP */}
      <section className="py-20 bg-white dark:bg-gray-950 overflow-hidden transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Popular Destinations"
            title="Where Will Sunshine Take You Next?"
            subtitle="Drag or scroll through our signature destinations across the globe."
          />
        </div>

        <div className="relative w-full overflow-hidden py-2">
          <motion.div
            drag="x"
            dragConstraints={{ left: -600, right: 0 }}
            animate={
              prefersReducedMotion
                ? undefined
                : { x: ['0%', '-50%'] }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : { repeat: Infinity, duration: 32, ease: 'linear' }
            }
            whileHover={{ transition: { duration: 0 } }}
            className="flex gap-5 w-max px-4 cursor-grab active:cursor-grabbing"
          >
            {[...popularDestinations, ...popularDestinations].map((dest, idx) => (
              <div
                key={`${dest.name}-${idx}`}
                className="relative w-64 sm:w-72 h-80 rounded-3xl overflow-hidden shadow-soft shrink-0 group select-none"
              >
                <BlurImage
                  src={dest.image}
                  alt={dest.name}
                  wrapperClassName="w-full h-full"
                  className="group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-brand-yellow text-charcoal text-[11px] font-semibold mb-1.5">
                    {dest.tag}
                  </span>
                  <h3 className="font-heading font-bold text-lg">{dest.name}</h3>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. STATS COUNTER */}
      <section className="py-16 bg-brand-tint/60 dark:bg-gray-900/80 border-y border-brand-yellow/25 dark:border-gray-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="p-4">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                <p className="mt-1.5 text-sm font-medium text-muted dark:text-gray-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SLIDER */}
      <section className="py-20 bg-white dark:bg-gray-950 transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Traveler Stories"
            title="Loved by Explorers Like You"
          />

          <div className="relative bg-brand-tint/50 dark:bg-gray-900 border border-brand-yellow/35 dark:border-gray-800 rounded-3xl p-8 sm:p-12 shadow-soft text-center">
            <Quote className="w-10 h-10 text-brand-yellow mx-auto mb-5" />

            <motion.div
              key={testimonialIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-lg sm:text-xl text-charcoal dark:text-gray-100 font-medium leading-relaxed max-w-2xl mx-auto">
                “{testimonials[testimonialIdx].quote}”
              </p>

              <div className="mt-6 flex items-center justify-center gap-1">
                {Array.from({ length: testimonials[testimonialIdx].rating }).map(
                  (_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-brand-yellow text-brand-yellow"
                    />
                  )
                )}
              </div>

              <div className="mt-3">
                <p className="font-heading font-bold text-charcoal dark:text-white">
                  {testimonials[testimonialIdx].name}
                </p>
                <p className="text-xs text-muted dark:text-gray-400">
                  {testimonials[testimonialIdx].trip}
                </p>
              </div>
            </motion.div>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx(
                    (i) => (i - 1 + testimonials.length) % testimonials.length
                  )
                }
                className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-brand-yellow text-charcoal dark:text-gray-100 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`View testimonial ${i + 1}`}
                    onClick={() => setTestimonialIdx(i)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      i === testimonialIdx
                        ? 'w-7 bg-brand-yellow'
                        : 'w-2.5 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setTestimonialIdx((i) => (i + 1) % testimonials.length)
                }
                className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-brand-yellow text-charcoal dark:text-gray-100 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION BANNER */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto rounded-3xl bg-yellow-gradient p-8 sm:p-14 relative overflow-hidden shadow-glow"
        >
          {/* Floating decorative shapes */}
          <div
            aria-hidden="true"
            className="absolute -top-10 -right-10 w-52 h-52 rounded-full bg-white/25 blur-xl animate-float-slow"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-12 left-1/3 w-40 h-40 rounded-full bg-white/20 blur-lg animate-float-slow"
            style={{ animationDelay: '2s' }}
          />
          <Plane
            aria-hidden="true"
            className="hidden md:block absolute right-14 top-10 w-16 h-16 text-charcoal/10 -rotate-12"
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-2xl">
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-charcoal leading-tight">
                Ready for Your Next Sunlit Escape?
              </h2>
              <p className="mt-3 text-charcoal/85 text-base sm:text-lg">
                Tell us your dream dates and destination—our travel designers will
                prepare a tailored proposal within hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button to="/contact" variant="dark" size="lg">
                Start Planning
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                to="/packages"
                variant="secondary"
                size="lg"
                className="border-white/80"
              >
                Browse Packages
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Package Details / Enquiry Modal */}
      <PackageModal
        pkg={selectedPkg}
        initialTab={modalTab}
        onClose={() => setSelectedPkg(null)}
      />
    </div>
  );
}
