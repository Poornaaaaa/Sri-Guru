import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  Coffee,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { FloatingBlobs } from '../components/FloatingBlobs';
import { Button } from '../components/Button';
import { LocationPinScene } from '../components/three/LocationPinScene';

export default function Location() {
  usePageMeta(
    'Office Location',
    `Visit ${siteConfig.brandName} at ${siteConfig.contact.address}. Get directions, working hours, and contact info.`
  );

  const {
    address,
    phone,
    secondaryPhone,
    email,
    workingHours,
    googleMapsEmbedUrl,
    googleMapsDirectionsUrl,
  } = siteConfig.contact;

  return (
    <div className="relative pt-28 pb-24 min-h-screen bg-soft-radial overflow-hidden">
      <FloatingBlobs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit Us"
          title="Drop By Our Travel Studio"
          subtitle="Prefer planning your trip face-to-face over coffee? Find our office details and live directions below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 3D Pin + Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <LocationPinScene />

            <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-soft p-7 space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-brand-tint dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-brand-yellow-hover" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-base text-charcoal dark:text-white">
                    Office Address ({siteConfig.proprietorRole}: {siteConfig.proprietor})
                  </h2>
                  <p className="text-sm text-muted dark:text-gray-400 mt-1 leading-relaxed">
                    {address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-brand-tint dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-brand-yellow-hover" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-base text-charcoal dark:text-white">
                    Phone & WhatsApp
                  </h2>
                  <div className="mt-1 flex flex-col gap-0.5 text-sm text-muted dark:text-gray-400">
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="hover:text-charcoal dark:hover:text-brand-yellow transition-colors"
                    >
                      {phone}
                    </a>
                    {secondaryPhone && (
                      <a
                        href={`tel:${secondaryPhone.replace(/\s+/g, '')}`}
                        className="hover:text-charcoal dark:hover:text-brand-yellow transition-colors"
                      >
                        {secondaryPhone}
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-brand-tint dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-brand-yellow-hover" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-base text-charcoal dark:text-white">
                    Email Desk
                  </h2>
                  <a
                    href={`mailto:${email}`}
                    className="text-sm text-muted dark:text-gray-400 hover:text-charcoal dark:hover:text-brand-yellow transition-colors mt-1 inline-block"
                  >
                    {email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-brand-tint dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-brand-yellow-hover" />
                </div>
                <div className="w-full">
                  <h2 className="font-heading font-bold text-base text-charcoal dark:text-white">
                    Working Hours
                  </h2>
                  <ul className="mt-1.5 space-y-1 text-sm text-muted dark:text-gray-400">
                    {workingHours.map((slot) => (
                      <li
                        key={slot.days}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="font-medium text-charcoal dark:text-gray-200">
                          {slot.days}
                        </span>
                        <span>{slot.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Button
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 justify-center"
                >
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </Button>
                <Button
                  to="/contact"
                  variant="secondary"
                  className="flex-1 justify-center"
                >
                  <Coffee className="w-4 h-4" />
                  Book Appointment
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Right: Embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-soft p-3 sm:p-4"
          >
            <div className="rounded-2xl overflow-hidden bg-brand-tint/40 h-[420px] sm:h-[580px] relative">
              <iframe
                title={`${siteConfig.brandName} Office Location Map`}
                src={googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
