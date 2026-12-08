import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import logoImg from '../assets/sri-guru-logo.png';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 pt-16 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-100 dark:border-gray-800">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <img
                src={logoImg}
                alt={siteConfig.brandName}
                className="h-14 w-auto object-contain brightness-0 dark:brightness-100 dark:drop-shadow-[0_2px_6px_rgba(255,193,7,0.16)]"
              />
            </Link>
            <p className="text-sm text-muted dark:text-gray-400 leading-relaxed mb-5">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-brand-tint dark:bg-gray-800 text-charcoal dark:text-brand-yellow hover:bg-brand-yellow hover:text-charcoal transition-colors flex items-center justify-center"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-brand-tint dark:bg-gray-800 text-charcoal dark:text-brand-yellow hover:bg-brand-yellow hover:text-charcoal transition-colors flex items-center justify-center"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-xl bg-brand-tint dark:bg-gray-800 text-charcoal dark:text-brand-yellow hover:bg-brand-yellow hover:text-charcoal transition-colors flex items-center justify-center"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-charcoal dark:text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-muted dark:text-gray-400">
              <li>
                <Link to="/" className="hover:text-charcoal dark:hover:text-brand-yellow transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/packages"
                  className="hover:text-charcoal dark:hover:text-brand-yellow transition-colors"
                >
                  Travel Packages
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="hover:text-charcoal dark:hover:text-brand-yellow transition-colors"
                >
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/location"
                  className="hover:text-charcoal dark:hover:text-brand-yellow transition-colors"
                >
                  Office Location
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-charcoal dark:hover:text-brand-yellow transition-colors"
                >
                  Contact & Enquire
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-charcoal dark:text-white mb-4">
              Reach Us
            </h3>
            <ul className="space-y-3 text-sm text-muted dark:text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-yellow-hover shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-yellow-hover shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                    className="hover:text-charcoal dark:hover:text-brand-yellow transition-colors"
                  >
                    {siteConfig.contact.phone}
                  </a>
                  {siteConfig.contact.secondaryPhone && (
                    <a
                      href={`tel:${siteConfig.contact.secondaryPhone.replace(/\s+/g, '')}`}
                      className="hover:text-charcoal dark:hover:text-brand-yellow transition-colors"
                    >
                      {siteConfig.contact.secondaryPhone}
                    </a>
                  )}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-yellow-hover shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-charcoal dark:hover:text-brand-yellow transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              {siteConfig.proprietor && (
                <li className="text-xs text-charcoal/80 dark:text-gray-300 pt-1">
                  <span className="font-semibold">{siteConfig.proprietorRole}:</span>{' '}
                  {siteConfig.proprietor}
                </li>
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-heading font-semibold text-charcoal dark:text-white mb-4">
              Travel Deals Newsletter
            </h3>
            <p className="text-sm text-muted dark:text-gray-400 mb-4">
              Seasonal flight drops and curated holiday offers straight to your inbox.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-brand-tint dark:bg-gray-800 text-charcoal dark:text-gray-100 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Subscribed! Watch for sunlit deals soon.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-charcoal dark:text-gray-100 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="px-3.5 py-2.5 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-charcoal font-semibold transition-colors shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted dark:text-gray-400">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>Crafted with care for unforgettable journeys.</p>
        </div>
      </div>
    </footer>
  );
}
