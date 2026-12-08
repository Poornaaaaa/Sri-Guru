import { siteConfig } from '../data/siteConfig';

export function WhatsAppFloat() {
  const { whatsappNumber, whatsappDefaultMessage } = siteConfig.contact;
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappDefaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] hover:scale-105 active:scale-95 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.651 2.667 2.667 8.65 2.667 16c0 2.353.619 4.651 1.793 6.674L2.667 29.333l6.819-1.787A13.283 13.283 0 0 0 16.004 29.333C23.356 29.333 29.333 23.35 29.333 16c0-7.35-5.977-13.333-13.329-13.333Zm7.783 18.87c-.329.927-1.916 1.77-2.648 1.878-.675.101-1.529.144-2.467-.155-.569-.181-1.298-.422-2.226-.823-3.916-1.69-6.473-5.635-6.669-5.896-.196-.262-1.592-2.117-1.592-4.039 0-1.922 1.007-2.866 1.365-3.257.358-.391.781-.489 1.041-.489.26 0 .521.002.749.013.24.012.562-.091.879.671.326.782 1.106 2.704 1.204 2.899.098.196.163.424.033.685-.13.261-.195.424-.391.652-.195.228-.411.509-.586.684-.195.195-.399.407-.171.798.228.391 1.013 1.672 2.176 2.708 1.495 1.333 2.755 1.747 3.146 1.942.391.196.619.163.846-.098.228-.261.976-1.14 1.237-1.531.26-.391.521-.326.879-.196.358.131 2.279 1.075 2.67 1.27.391.196.651.294.749.457.098.163.098.944-.231 1.871Z" />
      </svg>
    </a>
  );
}
