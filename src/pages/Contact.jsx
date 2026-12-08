import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  Instagram,
  Facebook,
  Youtube,
  AlertCircle,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import packagesData from '../data/packages.json';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { FloatingBlobs } from '../components/FloatingBlobs';
import { Button } from '../components/Button';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  destination: '',
  travelDate: '',
  travelers: '2',
  message: '',
};

export default function Contact() {
  usePageMeta(
    'Contact & Enquire',
    `Get in touch with ${siteConfig.brandName} to plan your dream vacation, honeymoon, or family trip.`
  );

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [statusNote, setStatusNote] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.destination) {
      nextErrors.destination = 'Please choose a destination or package interest.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      nextErrors.message = 'Tell us a little about your ideal trip (at least 8 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setStatusNote('');

    const { provider, formspreeEndpoint, emailjs } = siteConfig.formIntegration;
    const isFormspreePlaceholder = formspreeEndpoint.includes('YOUR_FORMSPREE_ID');
    const isEmailJsPlaceholder =
      emailjs.serviceId.includes('YOUR_') ||
      emailjs.templateId.includes('YOUR_') ||
      emailjs.publicKey.includes('YOUR_');

    try {
      if (provider === 'formspree' && !isFormspreePlaceholder) {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Formspree submission failed.');
      } else if (provider === 'emailjs' && !isEmailJsPlaceholder) {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: emailjs.serviceId,
            template_id: emailjs.templateId,
            user_id: emailjs.publicKey,
            template_params: form,
          }),
        });
        if (!res.ok) throw new Error('EmailJS submission failed.');
      } else {
        // Graceful demo mode while Formspree / EmailJS keys are placeholders
        await new Promise((r) => setTimeout(r, 700));
        setStatusNote(
          'Demo preview mode active — add your Formspree or EmailJS keys in src/data/siteConfig.js for live inbox delivery.'
        );
      }

      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      setStatus('error');
      setStatusNote(err.message || 'Something went wrong. Please try WhatsApp instead.');
    }
  };

  const whatsappUrl = `https://wa.me/${
    siteConfig.contact.whatsappNumber
  }?text=${encodeURIComponent(siteConfig.contact.whatsappDefaultMessage)}`;

  return (
    <div className="relative pt-28 pb-24 min-h-screen bg-soft-radial overflow-hidden">
      <FloatingBlobs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let’s Design Your Next Journey"
          subtitle="Share your preferred dates and travel style. Our specialists reply within a few sunlit hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Quick Contact Cards & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-5"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-soft hover:border-[#25D366] transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#25D366]/15 text-[#1ebe5d] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1ebe5d]">
                    Fastest Response
                  </span>
                  <h2 className="font-heading font-bold text-lg text-charcoal dark:text-white">
                    Chat on WhatsApp
                  </h2>
                  <p className="text-sm text-muted dark:text-gray-400">
                    {siteConfig.contact.whatsappDisplay}
                  </p>
                </div>
              </div>
            </a>

            <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-soft hover:border-brand-yellow transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-tint dark:bg-gray-800 text-brand-yellow-hover flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted dark:text-gray-400">
                    Call {siteConfig.proprietor} ({siteConfig.proprietorRole})
                  </span>
                  <div className="mt-0.5 flex flex-col gap-0.5">
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                      className="font-heading font-bold text-lg text-charcoal dark:text-white hover:text-brand-yellow-hover transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                    {siteConfig.contact.secondaryPhone && (
                      <a
                        href={`tel:${siteConfig.contact.secondaryPhone.replace(/\s+/g, '')}`}
                        className="font-heading font-bold text-lg text-charcoal dark:text-white hover:text-brand-yellow-hover transition-colors"
                      >
                        {siteConfig.contact.secondaryPhone}
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-muted dark:text-gray-400 mt-1">
                    {siteConfig.contact.cityCountry} • Mon – Sat, 9:30 AM – 8:00 PM
                  </p>
                </div>
              </div>
            </div>

            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="block p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-soft hover:border-brand-yellow transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-tint dark:bg-gray-800 text-brand-yellow-hover flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted dark:text-gray-400">
                    Email Us
                  </span>
                  <h2 className="font-heading font-bold text-lg text-charcoal dark:text-white break-all">
                    {siteConfig.contact.email}
                  </h2>
                  <p className="text-sm text-muted dark:text-gray-400">Detailed custom proposals</p>
                </div>
              </div>
            </a>

            {/* Social Strip */}
            <div className="p-6 rounded-3xl bg-brand-tint/60 dark:bg-gray-900 border border-brand-yellow/30 dark:border-gray-800">
              <h3 className="font-heading font-semibold text-charcoal dark:text-white mb-3">
                Follow Our Journeys
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-gray-800 text-sm font-medium text-charcoal dark:text-gray-100 hover:bg-brand-yellow hover:text-charcoal transition-colors shadow-xs"
                >
                  <Instagram className="w-4 h-4" />
                  {siteConfig.socials.instagramHandle || 'Instagram'}
                </a>
                <a
                  href={siteConfig.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-gray-800 text-sm font-medium text-charcoal dark:text-gray-100 hover:bg-brand-yellow hover:text-charcoal transition-colors shadow-xs"
                >
                  <Facebook className="w-4 h-4" />
                  Facebook
                </a>
                <a
                  href={siteConfig.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-gray-800 text-sm font-medium text-charcoal dark:text-gray-100 hover:bg-brand-yellow hover:text-charcoal transition-colors shadow-xs"
                >
                  <Youtube className="w-4 h-4" />
                  YouTube
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-soft p-7 sm:p-10"
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="font-heading font-bold text-2xl text-charcoal dark:text-white">
                  Thank You! Your Enquiry Is In Flight
                </h2>
                <p className="text-muted dark:text-gray-400 max-w-md mx-auto text-sm sm:text-base">
                  A dedicated travel advisor from {siteConfig.brandName} will reach
                  out shortly with curated options.
                </p>
                {statusNote && (
                  <p className="text-xs text-muted dark:text-gray-300 bg-brand-tint dark:bg-gray-800 px-4 py-2 rounded-xl max-w-md mx-auto">
                    {statusNote}
                  </p>
                )}
                <div className="pt-2">
                  <Button
                    variant="secondary"
                    onClick={() => setStatus('idle')}
                  >
                    Send Another Enquiry
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-heading font-bold text-2xl text-charcoal dark:text-white mb-1">
                  Trip Enquiry Form
                </h2>
                <p className="text-sm text-muted dark:text-gray-400 mb-6">
                  Fill in the details below and we’ll tailor an itinerary around your budget and dates.
                </p>

                {status === 'error' && (
                  <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-red-50 text-red-700 text-sm">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{statusNote}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-charcoal dark:text-gray-200 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Aarav Kapoor"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-charcoal dark:text-gray-100 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-charcoal dark:text-gray-200 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="aarav@example.com"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-charcoal dark:text-gray-100 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-charcoal dark:text-gray-200 mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-charcoal dark:text-gray-100 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-destination"
                      className="block text-xs font-semibold text-charcoal dark:text-gray-200 mb-1.5"
                    >
                      Destination Interest *
                    </label>
                    <select
                      id="contact-destination"
                      value={form.destination}
                      onChange={(e) =>
                        setForm({ ...form, destination: e.target.value })
                      }
                      className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-charcoal dark:text-gray-100 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                    >
                      <option value="">Select a package or service</option>
                      {siteConfig.services.map((svc) => (
                        <option key={svc.title} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      {packagesData.map((pkg) => (
                        <option key={pkg.id} value={pkg.title}>
                          {pkg.title} ({pkg.destination})
                        </option>
                      ))}
                      <option value="Custom Itinerary">Custom Itinerary</option>
                    </select>
                    {errors.destination && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.destination}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-xs font-semibold text-charcoal dark:text-gray-200 mb-1.5"
                    >
                      Preferred Travel Date
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      value={form.travelDate}
                      onChange={(e) =>
                        setForm({ ...form, travelDate: e.target.value })
                      }
                      className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-charcoal dark:text-gray-100 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-travelers"
                      className="block text-xs font-semibold text-charcoal dark:text-gray-200 mb-1.5"
                    >
                      Number of Travelers
                    </label>
                    <input
                      id="contact-travelers"
                      type="number"
                      min="1"
                      max="50"
                      value={form.travelers}
                      onChange={(e) =>
                        setForm({ ...form, travelers: e.target.value })
                      }
                      className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-charcoal dark:text-gray-100 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-charcoal dark:text-gray-200 mb-1.5"
                  >
                    Tell Us About Your Trip *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Departure city, hotel star preference, honeymoon/family celebration notes..."
                    className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-charcoal dark:text-gray-100 focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/30"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={status === 'submitting'}
                  className="w-full justify-center"
                >
                  <Send className="w-4 h-4" />
                  {status === 'submitting' ? 'Sending Enquiry...' : 'Send Enquiry'}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
