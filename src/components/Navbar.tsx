import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO, buildWhatsAppUrl } from '../config/business';

const NAV_LINKS = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Layanan', href: '#services' },
  { label: 'Portofolio', href: '#portfolio' },
  { label: 'Paket Perawatan', href: '#maintenance' },
  { label: 'Kontak', href: '#contact' },
];

const SERVICE_WHATSAPP_URL = buildWhatsAppUrl(
  'Halo SS Maintenance, saya ingin mengajukan servis untuk mesin espresso saya.'
);

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-[#292929] transition-colors duration-200 ${
        scrolled ? 'bg-[#090909]/92 backdrop-blur-md' : 'bg-[#090909]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line Brand Lockup with Official Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-[#F5F5F5] whitespace-nowrap shrink-0 group"
          aria-label="Beranda SS Maintenance"
        >
          <img
            src={BRAND_LOGO}
            alt="Logo SS Maintenance"
            className="h-9 w-9 object-contain mix-blend-screen shrink-0"
          />
          <span className="font-[var(--font-display)] text-sm font-medium tracking-[-0.02em] text-[#F5F5F5]">
            SS MAINTENANCE
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-mono uppercase tracking-[0.06em] text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#F97316]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Direct WhatsApp CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SERVICE_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-[6px] bg-[#F97316] text-[#090909] font-mono text-xs font-semibold uppercase tracking-[0.06em] hover:bg-[#ea680c] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Ajukan Servis
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center w-11 h-11 rounded-[6px] border border-[#292929] bg-[#151515] text-[#F5F5F5] hover:border-[#737373] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#292929] bg-[#101010] px-5 py-4">
          <nav aria-label="Navigasi Seluler" className="flex flex-col divide-y divide-[#292929]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-3 font-mono text-xs uppercase tracking-[0.07em] text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={SERVICE_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center rounded-[6px] bg-[#F97316] text-[#090909] font-mono text-xs font-semibold uppercase tracking-[0.06em] hover:bg-[#ea680c] transition-colors"
          >
            Ajukan Servis
          </a>
        </div>
      )}
    </header>
  );
};
