/**
 * Central Brand & Integration Configuration
 * -----------------------------------------
 * Updated with Sri Guru Holidays, Mangalore business details.
 */
export const siteConfig = {
  brandName: 'Sri Guru Holidays',
  brandShort: 'Sri Guru',
  tagline: 'Your Smile Our Destination',
  proprietor: 'Lohith Kumar',
  proprietorRole: 'Proprietor',
  description:
    'Mangalore’s trusted travel partner for School & College Packages, Honeymoon Escapes, International Holidays, Family Tours, and all types of Vehicle Rentals.',

  services: [
    {
      title: 'School & College Package',
      desc: 'Safe, well-organized educational tours, industrial visits, and fun campus group trips with dedicated coordinators.',
    },
    {
      title: 'Honeymoon Package',
      desc: 'Romantic beach villas, misty hill stations, and private candlelit stays tailored for newlyweds.',
    },
    {
      title: 'International Package',
      desc: 'Hassle-free global getaways with flights, visas, curated sightseeing, and 24/7 trip support.',
    },
    {
      title: 'Family Tour',
      desc: 'Relaxed, multi-generational domestic and coastal holidays designed for comfort at every pace.',
    },
    {
      title: 'All Types of Vehicle Rentals',
      desc: 'Well-maintained sedans, SUVs, Tempo Travellers, and luxury coaches with experienced chauffeurs.',
    },
  ],

  contact: {
    address: 'Garodi, Nethravathi Nagar, Mangalore, Karnataka - 575 002',
    cityCountry: 'Mangalore, Karnataka',
    phone: '+91 81471 90878',
    secondaryPhone: '+91 81979 90878',
    // Digits only with country code for https://wa.me/<number>
    whatsappNumber: '918147190878',
    whatsappDisplay: '+91 81471 90878',
    whatsappDefaultMessage:
      'Hello Sri Guru Holidays! I would like to enquire about a travel package / vehicle rental.',
    email: 'sriguruholidays2@gmail.com',
    workingHours: [
      { days: 'Mon – Sat', hours: '9:30 AM – 8:00 PM' },
      { days: 'Sunday', hours: '10:00 AM – 4:00 PM (On Call)' },
    ],
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Garodi%2C%20Nethravathi%20Nagar%2C%20Mangalore%2C%20Karnataka%20575002&t=&z=15&ie=UTF8&iwloc=&output=embed',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Garodi+Nethravathi+Nagar+Mangalore+Karnataka+575002',
  },

  socials: {
    instagram: 'https://www.instagram.com/sri_guru_holidays_official',
    instagramHandle: '@sri_guru_holidays_official',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
  },

  /**
   * Contact Form Provider Config (Formspree or EmailJS)
   * ---------------------------------------------------
   * Choose provider: 'formspree' | 'emailjs'
   * While keys remain as 'YOUR_...' placeholders, submissions smoothly
   * simulate a successful response in demo mode so you can preview the UX.
   */
  formIntegration: {
    provider: 'formspree',
    formspreeEndpoint: 'https://formspree.io/f/YOUR_FORMSPREE_ID',
    emailjs: {
      serviceId: 'YOUR_EMAILJS_SERVICE_ID',
      templateId: 'YOUR_EMAILJS_TEMPLATE_ID',
      publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
    },
  },
};
